# Padrões de implementação de chat 1:1 em tempo real com Cloud Firestore (web, React, Firebase JS SDK modular) para SaaS veterinário

> Escopo: conversa entre 1 veterinário e 1 tutor, opcionalmente atrelada a um pet. Pesquisa feita em 28/10/2026 em documentação oficial do Firebase. Trechos de código marcados como "proposta" são inferências de design, não citações literais.

## 1. Modelo de dados (conversas/{id} + subcoleção mensagens, IDs determinísticos, desnormalização, contadores, índices)

### Takeaway
O padrão recomendado é `conversas/{conversaId}` pequeno (metadados + `participantes` + `lastMessage*` + não lidas por participante), com `conversas/{id}/mensagens/{autoId}`. Use ID de conversa determinístico (`vetUid_tutorUid[_petId]`) para impedir duplicatas, mas IDs de **mensagens** com auto-ID (nunca sequenciais). Mantenha os documentos pequenos e as coleções particionadas por conversa — isso também melhora latência dos listeners.

### Cited Findings
- Não use IDs de documento monotonicamente crescentes; isso pode gerar hotspots que afetam latência. Criar documentos em taxa muito alta com IDs sequenciais autoatribuídos é um gatilho de contenção — [Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices)
- Campos indexados com valores sequenciais (ex.: timestamps) limitam a coleção a **500 escritas/s**; recomenda-se isentar de índice campos que não são consultados — [Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices)
- Regra "500/50/5": iniciar com no máximo 500 ops/s numa coleção nova e aumentar 50% a cada 5 minutos — [Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices)
- Para listeners: "Keep the datasets for real-time queries small"; evitar ter a maior parte dos dados em uma única coleção grande (o listener pode precisar se conectar a muitos servidores mesmo com filtro); dividir em coleções menores com taxas de escrita menores; documentos menores propagam mais rápido — [Understand real-time queries at scale](https://firebase.google.com/docs/firestore/real-time_queries_at_scale)
- Tamanho máximo de documento: 1 MiB; valor indexado máximo 1.500 bytes (truncado acima disso); índices compostos: 200 sem billing / 1.000 com billing; 40.000 entradas de índice por documento — [Quotas and limits](https://firebase.google.com/docs/firestore/quotas)
- Limite de 500 transformações de campo (ex.: `increment`, `serverTimestamp`) por documento em um commit/transação — [Quotas and limits](https://firebase.google.com/docs/firestore/quotas)
- Um único documento não pode ser atualizado a uma taxa ilimitada; incrementos frequentes causam contenção. Solução de contador distribuído: shards em subcoleção, throughput cresce linearmente com nº de shards — [Distributed counters](https://firebase.google.com/docs/firestore/solutions/counters)
- A extensão Distributed Counter afirma que o Firestore tem limite de **uma escrita sustentada por segundo por documento** — [Distributed Counter extension](https://firebase.google.cn/products/extensions/firestore-counter). Observação: a página atual de Best Practices diz apenas que a taxa máxima "depends highly on the workload" e recomenda load test — [Best Practices](https://firebase.google.com/docs/firestore/best-practices). Um post de blog de fev/2026 fala em "10 writes/s", não confirmado por fonte oficial — [OneUptime](https://oneuptime.com/blog/post/2026-02-17-how-to-handle-firestore-10-write-per-second-document-limit/markdown)

### Inferences
- Modelo proposto:
  ```
  conversas/{vetUid_tutorUid} ou {vetUid_tutorUid_petId}
    participantes: [vetUid, tutorUid]        // para array-contains
    vetUid, tutorUid, petId?                 // campos explícitos p/ rules
    createdAt, lastMessageAt (serverTimestamp)
    lastMessage: { texto (truncado ~140 chars), senderId, tipo }
    unread: { [vetUid]: 0, [tutorUid]: 3 }
    lastReadAt: { [vetUid]: ts, [tutorUid]: ts }
    mutedBy: [uid?]
  conversas/{id}/mensagens/{autoId}
    senderId, texto, tipo ('texto'|'imagem'|'arquivo'), anexo?{path,contentType,size}
    createdAt (serverTimestamp), editedAt?, deletedAt?, expireAt? (TTL)
  ```
- ID determinístico: como o papel é assimétrico (vet x tutor), não é preciso ordenar UIDs — sempre `vet_tutor`. Se o produto exige uma conversa por pet, inclua `petId`; senão um único fio por par vet–tutor reduz fragmentação (e o pet vai como campo/tag na mensagem). Criar com `setDoc(..., {merge:true})` ou transação "get-or-create" torna a operação idempotente.
- Consulta da lista de conversas: `where('participantes','array-contains', uid), orderBy('lastMessageAt','desc'), limit(20)` exige **índice composto** (participantes array-contains + lastMessageAt desc). Alternativa: `where('vetUid','==',uid)` / `where('tutorUid','==',uid)` com índice simples+ordem — evita array e facilita rules por papel.
- Em chat 1:1 humano a taxa de escrita por conversa é muito abaixo de 1/s, então atualizar `lastMessage`/`unread` no documento da conversa a cada mensagem é seguro; o hot-document só vira problema em canais em grupo/bots. Não use contador distribuído aqui.
- Contadores de não lidas: opção A (cliente) — `writeBatch` criando a mensagem e fazendo `updateDoc(conversa, {['unread.'+outroUid]: increment(1), lastMessage..., lastMessageAt: serverTimestamp()})`; barato (1 operação a mais) e atômico, mas a rule precisa validar que o remetente só incrementa o contador do outro em +1 e zera o seu. Opção B (Cloud Function `onDocumentCreated`) — mais simples de proteger (cliente não escreve no doc da conversa), custo de 1 invocação + 1 leitura/escrita por mensagem, latência de ~centenas de ms na lista. Para um SaaS com muitas outras CFs, B é mais robusta; A é mais barata.
- `createdAt` em mensagens é indexado e sequencial, mas o limite de 500 w/s vale por coleção — com subcoleção por conversa e consultas sem collection group, isso não é gargalo. Se usar collectionGroup('mensagens') para moderação/exportação, o índice é por collection group; ainda assim improvável atingir 500 w/s.

### Gaps
- Não encontrei, na documentação oficial atual (out/2026), um número explícito para o limite por documento; o "1/s" vem da página da extensão e de agregadores.
- Não foi verificado o codelab FriendlyChat atual (estrutura usada lá é coleção única `messages`, segundo conhecimento prévio — não confirmado nesta pesquisa).

## 2. Regras de segurança (participantes, criação de mensagem, imutabilidade, limites, criação de conversa só com vínculo vet–pet)

### Takeaway
Regras devem: (1) permitir leitura/escrita só a quem está em `participantes`; (2) exigir `senderId == request.auth.uid`, `createdAt == request.time` e tamanho limitado na criação; (3) proibir update/delete exceto campos de soft-delete/edição em janela curta; (4) na criação de conversa, verificar via `get()`/`exists()` que o vet está vinculado ao pet/tutor. Cada `get()` é cobrado como leitura (mesmo se negar) e há limite de 10 por requisição de documento único/consulta (20 em batch/transação).

### Cited Findings
- Limites de `exists()/get()/getAfter()`: 10 para requisições de documento único e consultas; 20 para leituras multi-documento, transações e batched writes; o limite de 10 também vale por operação; exceder → permission denied; chamadas em cache não contam — [Rules conditions](https://firebase.google.com/docs/firestore/security/rules-conditions)
- Cada `get()`/`exists()` gera leitura cobrada, "even if your rules reject the request" — [Rules conditions](https://firebase.google.com/docs/firestore/security/rules-conditions)
- Cobra-se apenas uma leitura por documento dependente mesmo que a regra o referencie várias vezes; regras com get() são reavaliadas (e cobradas) quando a query é emitida, a cada atualização de resultado, na reconexão, quando as rules mudam e quando um documento dependente é atualizado — [Firestore billing](https://firebase.google.com/docs/firestore/pricing)
- `getAfter()` lê o estado do documento após o batch/transação (antes do commit) — útil para exigir que um conjunto de escritas ocorra junto — [Rules conditions](https://firebase.google.com/docs/firestore/security/rules-conditions)
- Caminhos em `get()` devem ser totalmente especificados, com variáveis escapadas via `$(var)` — [Rules conditions](https://firebase.google.com/docs/firestore/security/rules-conditions)
- Limites de rules: 1.000 expressões avaliadas por requisição, função com no máx. 7 argumentos, 10 `let` por função, sem recursão, ruleset 256 KB — [Quotas and limits](https://firebase.google.com/docs/firestore/quotas)

### Inferences
- Snippet proposto (não oficial):
  ```
  rules_version = '2';
  service cloud.firestore {
    match /databases/{db}/documents {
      function signedIn() { return request.auth != null; }
      function isParticipant(c) { return request.auth.uid in c.participantes; }

      match /conversas/{cid} {
        allow read: if signedIn() && isParticipant(resource.data);
        // criação: id determinístico + vínculo vet–pet comprovado
        allow create: if signedIn()
          && request.resource.data.participantes.size() == 2
          && request.resource.data.participantes.hasAll([request.resource.data.vetUid, request.resource.data.tutorUid])
          && request.auth.uid in request.resource.data.participantes
          && cid == request.resource.data.vetUid + '_' + request.resource.data.tutorUid
                       + (request.resource.data.get('petId', null) == null ? '' : '_' + request.resource.data.petId)
          && vinculoValido(request.resource.data);
        // update só de campos "de leitura" pelo próprio usuário (se contadores via CF)
        allow update: if signedIn() && isParticipant(resource.data)
          && request.resource.data.diff(resource.data).affectedKeys()
               .hasOnly(['lastReadAt', 'unread', 'mutedBy'])
          && request.resource.data.lastReadAt[request.auth.uid] == request.time
          && request.resource.data.unread[request.auth.uid] == 0;
        allow delete: if false;

        match /mensagens/{mid} {
          function conv() { return get(/databases/$(db)/documents/conversas/$(cid)).data; }
          allow read: if signedIn() && isParticipant(conv());
          allow create: if signedIn() && isParticipant(conv())
            && request.resource.data.senderId == request.auth.uid
            && request.resource.data.createdAt == request.time
            && request.resource.data.texto is string
            && request.resource.data.texto.size() <= 4000
            && request.resource.data.keys().hasOnly(['senderId','texto','tipo','anexo','createdAt']);
          // soft delete / edição em janela de 15 min, só pelo autor
          allow update: if signedIn() && resource.data.senderId == request.auth.uid
            && request.time < resource.data.createdAt + duration.value(15, 'm')
            && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['texto','editedAt','deletedAt']);
          allow delete: if false;
        }
      }
      // vínculo: ex. pets/{petId}.vetsAutorizados contém vetUid e pets/{petId}.tutorUid == tutorUid
      function vinculoValido(d) {
        let pet = get(/databases/$(db)/documents/pets/$(d.petId)).data;
        return pet.tutorUid == d.tutorUid && d.vetUid in pet.vetsAutorizados;
      }
    }
  }
  ```
- Custo: a regra de leitura de `mensagens` faz 1 `get()` da conversa por avaliação; em listeners isso é cobrado na emissão e a cada atualização do resultado (ver billing). Alternativa que zera esse custo: copiar `participantes` em cada mensagem (rule usa `resource.data.participantes`), ao preço de desnormalização. Para chat 1:1 de baixo volume a diferença é pequena; para alto volume, desnormalizar compensa.
- Para "vet só conversa com tutor vinculado": a forma mais robusta é **criar a conversa por Cloud Function callable** (Admin SDK, que ignora rules) após validar o vínculo no servidor, e deixar `allow create: if false` no cliente. Evita lógica complexa e gets extras nas rules; combina com o padrão do projeto (S4/CRMV via /admin) de validação server-side.
- Se a conversa não depender de pet, o vínculo pode ser checado via um doc de relação `vinculos/{vetUid_tutorUid}` com `exists()` (1 leitura).
- Limitar spam: rules não fazem rate limit nativamente; um padrão é exigir `request.time > ultimoEnvio + duration` num doc por usuário escrito no mesmo batch com `getAfter()` (ver padrão em [Fireship rate limiting](https://fireship.io/lessons/how-to-rate-limit-writes-firestore) — não verificado em detalhe nesta pesquisa).

### Gaps
- Não verifiquei se `request.time` em comparação com `duration` (janela de edição) tem alguma restrição documentada adicional; o padrão é amplamente usado, mas não foi buscado na doc nesta sessão.
- Restrição `cid == concatenação` é uma inferência; não há exemplo oficial de ID determinístico em rules.

## 3. Paginação, listeners, persistência offline e custo de listeners

### Takeaway
Escute só as últimas N mensagens (`orderBy('createdAt','desc'), limit(30)`) e carregue anteriores com `getDocs` + `startAfter(ultimoSnapshot)` (consulta pontual, não listener). A lista de conversas usa um listener limitado (ex.: 20). Listeners são cobrados por documento adicionado/alterado no resultado; reconexão após >30 min (com persistência) ou qualquer reconexão (sem persistência) é cobrada como nova consulta.

### Cited Findings
- Listener: cobra-se 1 leitura cada vez que um documento do conjunto é adicionado ou atualizado; documentos que saem do resultado por mudança também cobram; deleção não — [Firestore billing](https://firebase.google.com/docs/firestore/pricing)
- Com persistência offline, se o listener ficar desconectado **mais de 30 minutos**, é cobrado como nova consulta; sem persistência, toda reconexão é cobrada como nova consulta — [Firestore billing](https://firebase.google.com/docs/firestore/pricing)
- Mínimo de 1 leitura por consulta, mesmo sem resultados — [Firestore billing](https://firebase.google.com/docs/firestore/pricing)
- Prefira listeners de longa duração: cobra-se por documentos retornados, não por conexão aberta; para consumo de alta taxa por longo período, considere consultas pontuais — [Real-time queries at scale](https://firebase.google.com/docs/firestore/real-time_queries_at_scale)
- Listeners podem cair para polling durante rebalanceamento/hotspots; manter consultas rápidas (índices adequados, resultados pequenos) — [Real-time queries at scale](https://firebase.google.com/docs/firestore/real-time_queries_at_scale)
- Cursores: `startAt()` inclui o ponto inicial, `startAfter()` exclui; um DocumentSnapshot pode ser usado como cursor — [Query cursors](https://firebase.google.com/docs/firestore/query-data/query-cursors)
- Persistência web (modular): memória é o padrão; `initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) })` para multi-aba; `cacheSizeBytes: CACHE_SIZE_UNLIMITED` desativa limpeza; persistência web vem desativada por padrão; cache não é limpo entre sessões — perguntar se é dispositivo confiável; suportado em Chrome, Safari e Firefox — [Enable offline data](https://firebase.google.com/docs/firestore/manage-data/enable-offline)
- `onSnapshot(..., { includeMetadataChanges: true })` + `snapshot.metadata.fromCache` indica dados possivelmente desatualizados — [Enable offline data](https://firebase.google.com/docs/firestore/manage-data/enable-offline)

### Inferences
- Padrão React proposto:
  ```js
  const q = query(collection(db, 'conversas', cid, 'mensagens'),
                  orderBy('createdAt', 'desc'), limit(30));
  const unsub = onSnapshot(q, snap => {
    setRecentes(snap.docs.map(d => ({ id: d.id, ...d.data({ serverTimestamps: 'estimate' }) })).reverse());
    cursorRef.current ??= snap.docs.at(-1); // mais antigo do bloco inicial
  });
  // carregar mais antigas (consulta pontual)
  const older = await getDocs(query(collection(db,'conversas',cid,'mensagens'),
                   orderBy('createdAt','desc'), startAfter(cursorRef.current), limit(30)));
  ```
  Desinscrever (`unsub()`) ao sair da conversa; não manter listener por conversa na lista — a lista usa só o doc da conversa (`lastMessage`).
- Custo estimado por abertura de conversa: 30 leituras + 1 por mensagem nova recebida; a lista: 20 leituras + 1 por conversa atualizada. Num SaaS em que a aba fica aberta o dia todo, o maior custo oculto é a reconexão (notebook dormindo >30 min → releitura de 30 + 20 docs). Com persistência habilitada as reconexões curtas não custam.
- Em dispositivos compartilhados de clínica (recepção), considere não habilitar persistência ou chamar `clearIndexedDbPersistence`/`terminate` no logout, pela observação de "trusted device".

### Gaps
- Não há na documentação um limite numérico de listeners por cliente.
- A página de cursores não mostrou o exemplo modular completo com `startAfter(lastVisible)` no trecho lido (conteúdo truncado), mas a API é a mesma do `startAt`.

## 4. Confirmação de leitura e indicador de digitação/presença

### Takeaway
Em 1:1, use `lastReadAt[uid]` no documento da conversa (1 escrita ao abrir/ler) em vez de flags por mensagem (N escritas). Mensagem lida = `createdAt <= lastReadAt[outro]`. Para "digitando"/presença, use Realtime Database com `onDisconnect()` (cobrança por banda/armazenamento, não por operação) — o Firestore não tem presença nativa.

### Cited Findings
- "Cloud Firestore doesn't natively support presence"; a solução oficial usa Realtime Database (`.info/connected` + `onDisconnect()` em `/status/{uid}`) e uma Cloud Function para espelhar no Firestore, que descarta escritas com `last_changed` mais antigo — [Build presence in Cloud Firestore](https://firebase.google.com/docs/firestore/solutions/presence)
- Ressalvas: listeners podem disparar várias mudanças (debounce); a solução mede conexão com RTDB, não com Firestore; exemplos da página usam API namespaced/1ª geração — [Build presence](https://firebase.google.com/docs/firestore/solutions/presence)
- Cada atualização de documento num resultado de listener cobra 1 leitura para cada ouvinte — [Firestore billing](https://firebase.google.com/docs/firestore/pricing)

### Inferences
- Flags `readBy` por mensagem custam 1 escrita por mensagem + 1 leitura no listener do remetente por mensagem; `lastReadAt` custa 1 escrita por "sessão de leitura" (debounce ao focar a janela) e 1 leitura do doc da conversa.
- "Digitando" no Firestore: cada pulso = 1 escrita + 1 leitura no outro lado; com debounce de ~3 s ainda gera dezenas de operações por conversa ativa. No RTDB, nó `typing/{cid}/{uid}: true` com `onDisconnect().remove()` e expiração no cliente é praticamente gratuito em escala de clínica. Para MVP, é aceitável omitir "digitando" e mostrar só "visto".
- Presença online do vet (útil para "veterinário online") segue o padrão oficial; se não for requisito, pule para evitar RTDB + CF extra.

### Gaps
- Preços atuais do RTDB (GB armazenado/baixado) não foram verificados nesta pesquisa.

## 5. Anexos (Cloud Storage, rules com firestore.get, limites, compressão, URLs, EXIF/malware)

### Takeaway
Salve em `chat/{conversaId}/{mensagemId}/{arquivo}`; nas Storage Rules valide `request.resource.size`, `contentType` e participação via `firestore.get()` (máx. 2 documentos por avaliação, cobrado como leitura do Firestore). Para dados clínicos, prefira `getBlob()` (respeita rules) a `getDownloadURL()` (URL com token compartilhável). Comprima no cliente; EXIF e malware não são tratados nativamente.

### Cited Findings
- `firestore.get()` e `firestore.exists()` em Storage Rules exigem caminho completo com `$(var)`; leituras contam na cota/billing do Firestore; **no máximo 2 documentos Firestore por avaliação**; só acessa o banco default; requer habilitar permissão IAM ao conectar os produtos — [Storage rules conditions](https://firebase.google.com/docs/storage/security/rules-conditions)
- Exemplo oficial de validação: upload < 5 MB e `request.resource.contentType.matches('image/.*')`; `request.resource` só existe em escrita — [Storage rules conditions](https://firebase.google.com/docs/storage/security/rules-conditions)
- `getBlob()`/`getBytes()`/`getStream()` (desde v9.5) baixam dados no código, permitindo "finer-grained access control via Firebase Security Rules"; download direto no browser exige CORS no bucket — [Download files (web)](https://firebase.google.com/docs/storage/web/download-files)
- Extensão Resize Images: redimensiona, converte (JPEG/PNG/WebP/GIF/AVIF/TIFF), opção de apagar original, filtro de conteúdo por IA (Genkit) com falsos positivos/negativos; gera novo token de download se o original tem; recomenda bucket dedicado; requer Blaze; a página **não menciona remoção de EXIF** — [Resize Images extension](https://extensions.dev/extensions/firebase/storage-resize-images)
- Aviso na página da extensão: "Firebase Extensions will shut down on March 31, 2027", recomendando fork e manutenção própria — [Resize Images extension](https://extensions.dev/extensions/firebase/storage-resize-images)

### Inferences
- Storage rule proposta:
  ```
  match /chat/{cid}/{mid}/{file} {
    function conv() { return firestore.get(/databases/(default)/documents/conversas/$(cid)).data; }
    allow read: if request.auth != null && request.auth.uid in conv().participantes;
    allow create: if request.auth != null && request.auth.uid in conv().participantes
      && request.resource.size < 10 * 1024 * 1024
      && request.resource.contentType.matches('image/(jpeg|png|webp)|application/pdf');
    allow update, delete: if false;
  }
  ```
- Fluxo: gerar `mid` com `doc(collection(...)).id` no cliente → upload → criar mensagem com `anexo.path` (não URL). Exibir com `getBlob()` + `URL.createObjectURL`, que respeita rules e não vaza link permanente. `getDownloadURL()` gera link que funciona para qualquer pessoa com a URL (conhecimento prévio, não confirmado na página lida) — inadequado para exames/laudos.
- Compressão no cliente (ex.: canvas/`browser-image-compression`) para ~1600 px/JPEG 0,8 reduz custo de armazenamento e banda; o re-encode via canvas também descarta EXIF (GPS do tutor) — inferência técnica, não citada.
- Malware: não há scanner nativo no Firebase; opções são CF com ClamAV/serviço externo em pasta de quarentena antes de liberar. Dado o anúncio do fim das Extensions em 2027, prefira escrever a CF de redimensionamento própria (sharp) em vez de instalar a extensão.

### Gaps
- Não verificado nesta sessão: comportamento exato/revogação do token de `getDownloadURL()` e URLs assinadas via Admin SDK (`getSignedUrl`) — documentação do Google Cloud Storage não consultada.
- Nenhuma fonte oficial sobre varredura de malware em Firebase Storage foi consultada.

## 6. Notificações (CF onDocumentCreated → FCM web push, e-mail com throttling, mute)

### Takeaway
Uma Cloud Function `onDocumentCreated('conversas/{cid}/mensagens/{mid}')` lê a conversa, ignora o remetente e quem silenciou, e envia FCM ao destinatário; e-mail só como digest (ex.: se não lido após X min), com throttling. FCM web exige HTTPS, chave VAPID, `firebase-messaging-sw.js` na raiz; a doc atual recomenda o novo fluxo `register()`/Installation ID (FID) em vez de `getToken()` (marcado como deprecated).

### Cited Findings
- FCM web: só em HTTPS (service workers); `getMessaging(app)`; gerar par VAPID no console; `register(messaging, { vapidKey })` e tratar em `onRegistered()`; `firebase-messaging-sw.js` na raiz do domínio; `Notification.requestPermission()` quando precisar; `getToken()` ainda funciona mas está marcado para remoção; não misturar as duas APIs — [FCM JS client setup](https://firebase.google.com/docs/cloud-messaging/js/client)
- Gestão de registros: salvar FID com timestamp (ex.: coleção `fcmRegistrations` por usuário) e atualizar a cada upload; registro é considerado stale após ~1 mês sem conexão; Android expira após 270 dias inativo; tratar `UNREGISTERED` (404) e `INVALID_ARGUMENT` (400, se payload válido) como inválidos e apagar; job diário para podar registros fora da janela; tokens legados: re-enviar mensalmente — [Manage FCM registrations](https://firebase.google.com/docs/cloud-messaging/manage-tokens)

### Inferences
- Estrutura: `usuarios/{uid}/fcmRegistrations/{fid}` {createdAt, updatedAt, userAgent}. Rules: só o dono escreve.
- UX de permissão: pedir após ação explícita (botão "Ativar notificações" no chat), nunca no carregamento — browsers penalizam prompts sem gesto (conhecimento geral; a página oficial não trata disso).
- Throttling: na CF, não enviar push se `lastReadAt[dest]` é recente (usuário com a conversa aberta) e agrupar com `tag: cid` para substituir notificações anteriores. E-mail: Cloud Task/scheduled function a cada 15–30 min envia digest só de conversas com `unread[dest] > 0` e `lastEmailAt` antigo.
- `mutedBy` (ou `mutedUntil[uid]`) no doc da conversa é checado pela CF antes de enviar.
- Conteúdo do push: evitar texto clínico completo no payload (aparece na tela bloqueada) — mostrar "Nova mensagem de Dr(a). X".

### Gaps
- Página de recepção de mensagens (onMessage em foreground, `onBackgroundMessage` no SW) não foi lida; detalhes do novo fluxo FID/`register()` são recentes e convém conferir a referência de API antes de implementar.

## 7. Moderação e retenção (soft delete, denúncia, filtros, TTL, exportação)

### Takeaway
Use soft delete (`deletedAt`, conteúdo ocultado) em vez de delete físico — consistente com prontuário/registro clínico; denúncias em coleção separada `denuncias` visível só a admin; filtros de PII/palavrões numa CF (ou moderação por IA) no `onDocumentCreated`. TTL do Firestore serve para retenção (expiração em até ~24 h após a data), mas não apaga subcoleções e é cobrado como delete.

### Cited Findings
- TTL: política por collection group + campo timestamp, configurável no console ou `gcloud firestore fields ttls update`; ativação leva ≥10 min; exclusão normalmente em até 24 h após expirar; documentos expirados continuam visíveis até serem apagados; ordem não garantida, não transacional — [TTL policies](https://firebase.google.com/docs/firestore/ttl)
- TTL não apaga subcoleções; deletes contam como deletes normais; só 1 campo TTL por collection group; campo ausente/null desativa expiração; atualizar o campo para data futura evita a expiração; TTL dispara listeners e triggers de Cloud Functions; indexar o campo TTL pode criar hotspot — isentar do índice — [TTL policies](https://firebase.google.com/docs/firestore/ttl)
- Resize Images oferece filtro de conteúdo por IA com níveis Off/Low/Medium/High e prompts customizados, sujeito a falsos positivos/negativos — [Resize Images extension](https://extensions.dev/extensions/firebase/storage-resize-images)

### Inferences
- Para retenção de mensagens: definir `expireAt` na mensagem (collection group `mensagens`) quando a política de retenção for decidida; como TTL não apaga subcoleções, apagar a conversa não apaga mensagens — use TTL em `mensagens` e uma CF para limpar anexos no Storage quando o trigger de delete disparar (TTL aciona triggers). Para prontuário veterinário, avaliar obrigações legais (CFMV/LGPD) antes de definir prazo — retenção longa pode ser exigida.
- Como queries devem filtrar documentos expirados ainda não apagados, inclua `where('expireAt','>',now)` ou filtre no cliente, se a expiração for relevante para UX.
- Denúncia: `denuncias/{id}` {cid, mid, reporterUid, motivo, createdAt}; create permitido a participante; read só a admin (custom claim). Moderador acessa via Admin SDK/painel /admin.
- Filtragem de PII (CPF, telefone) e palavrões: CF que, no onCreate, marca `flagged:true` ou mascara; filtros por regex são baratos; modelos de IA (Gemini via Genkit/Vertex) são opção mais robusta mas com custo por chamada.
- Exportação (LGPD — direito de acesso/portabilidade): CF callable que faz `collectionGroup`/subcoleção da conversa e gera JSON/PDF no Storage; ou `gcloud firestore export` para backup completo.

### Gaps
- Não foram consultadas fontes sobre requisitos de retenção de comunicação clínica do CFMV, nem sobre a API Perspective/moderação nativa no Firebase.

## 8. Armadilhas conhecidas (hot docs, serverTimestamp pendente, reconexão)

### Takeaway
Os principais riscos práticos são: ordenação/`null` de `serverTimestamp` em escritas pendentes (use `serverTimestamps: 'estimate'` ao ler), cobrança de releitura na reconexão (>30 min ou sem persistência), gets de rules cobrados por atualização de listener, e contenção em documentos muito escritos (relevante só fora do 1:1).

### Cited Findings
- `SnapshotOptions.serverTimestamps`: `'estimate'` preenche timestamps pendentes com o relógio local (valor muda quando o servidor responde); `'previous'` retorna o valor anterior; padrão/`'none'` retorna `null` até o servidor definir — [SnapshotOptions reference](https://firebase.google.com/docs/reference/js/firestore.snapshotoptions)
- Reconexão: >30 min desconectado com persistência = cobrança de nova consulta; sem persistência, toda reconexão — [Firestore billing](https://firebase.google.com/docs/firestore/pricing)
- Rules com `get()` reavaliadas e cobradas a cada atualização do resultado, reconexão, mudança de rules ou de documento dependente — [Firestore billing](https://firebase.google.com/docs/firestore/pricing)
- Escritas contendidas/estranguladas também desaceleram leituras e respostas de queries (writes e listeners estão acoplados) — [Real-time queries at scale](https://firebase.google.com/docs/firestore/real-time_queries_at_scale)
- 500 w/s por coleção com campo indexado sequencial; contenção com IDs sequenciais — [Best Practices](https://firebase.google.com/docs/firestore/best-practices)
- Limite por documento: "1 escrita sustentada/s" segundo a extensão Distributed Counter — [Distributed Counter](https://firebase.google.cn/products/extensions/firestore-counter); a doc de Best Practices atual não fixa número — [Best Practices](https://firebase.google.com/docs/firestore/best-practices)

### Inferences
- Mensagem otimista: com `serverTimestamps: 'estimate'`, a mensagem recém-enviada aparece no fim da lista imediatamente; use `doc.metadata.hasPendingWrites` para mostrar "enviando…". Relógio local errado pode fazê-la "pular" de posição quando o servidor confirmar — aceitável.
- A rule `createdAt == request.time` impede o cliente de forjar ordem; nunca use `Date.now()` para `createdAt`.
- `onDocumentCreated` pode ser entregue mais de uma vez (at-least-once — conhecimento geral de Cloud Functions, não verificado aqui): torne o envio de push/incremento idempotente (ex.: gravar `notifiedAt` na mensagem ou usar o event ID).
- Abrir várias abas sem `persistentMultipleTabManager` causa erro de persistência ou listeners duplicados (cada aba paga suas leituras).
- Firebase Extensions serão desligadas em 31/03/2027 (segundo a página da extensão): não basear a arquitetura do chat em extensões (Resize Images, Trigger Email, Distributed Counter); usar CFs próprias.

### Gaps
- Garantias de entrega de triggers de Cloud Functions 2ª geração (at-least-once) não foram verificadas na documentação nesta pesquisa.
- O comunicado geral de descontinuação das Firebase Extensions só foi visto na página de uma extensão; não foi buscada a nota oficial no blog do Firebase.
