# Construir o chat no Firebase custa menos que alugar

A resposta curta: **construir o chat 1:1 vet–tutor no próprio Firebase é a opção mais barata e a de menor risco regulatório para este projeto.** Nos preços oficiais de São Paulo (southamerica-east1) consultados em 28/10/2026, o chat custa **quase zero com 50 vets e 500 tutores** (de US$ 0,02 a ~US$ 7/mês, até ~R$ 39). Com **500 vets e 10 mil tutores** fica entre **US$ 0,40 e ~US$ 182/mês** (R$ 2 a ~R$ 1.000). Com **5 mil vets e 100 mil tutores** fica entre **US$ 10 e ~US$ 1.900/mês** (R$ 58 a ~R$ 10.400). Os SaaS de chat prontos (Stream, Sendbird, CometChat, TalkJS) têm um **piso de US$ 239 a 499/mês (R$ 1.300 a 2.700)** assim que o app entra em produção, e chegam a vários milhares de dólares em 100 mil usuários. Nenhum deles tem região de dados no Brasil por padrão. No Firebase, o maior custo variável não são as mensagens: é **o download de fotos e arquivos anexados, que chega a ~70% da conta no cenário de uso intenso**. Por isso, comprimir imagens e usar cache vale mais que qualquer outra otimização. O motivo mais forte para ficar no Firebase é jurídico, mais do que financeiro. Pelas resoluções do CFMV, as mensagens clínicas trocadas no chat **fazem parte do prontuário e devem ser guardadas por no mínimo 5 anos após o último atendimento**, sem exclusão unilateral. Manter esses dados no seu próprio banco em São Paulo, com suas regras, é mais simples do que negociar retenção, exportação e transferência internacional com um fornecedor estrangeiro. Há uma ressalva importante: **as regras atuais de `conversas/{id}/mensagens` permitem que vet ou tutor apaguem e editem mensagens livremente**, e isso precisa mudar antes de o chat ir ao ar com dados reais.

Uma nota sobre números: todos os preços estão em dólar, sem impostos. A conversão usa a **premissa de R$ 5,50 por US$ 1**, que não foi verificada para outubro de 2026. Impostos sobre a fatura do Google no Brasil e IOF/tributos de importação de serviço (no caso de SaaS estrangeiros) não entraram na conta e podem somar uma porcentagem relevante. Vale consultar um contador.

## Mensagens custam centavos; o que pesa são fotos baixadas e consultas sem limite

### Como o Firebase cobra (preços oficiais de São Paulo)

O Firestore, que é o banco onde ficam as mensagens, não cobra por mensagem nem por usuário. Ele cobra por **operação**: cada documento lido, gravado ou apagado. Em São Paulo os preços são **US$ 0,045 por 100 mil leituras, US$ 0,135 por 100 mil gravações e US$ 0,015 por 100 mil exclusões**, mais US$ 0,135 por GiB armazenado por mês. Isso é **50% mais caro que a região de Iowa (us-central1)** ([Firestore pricing](https://cloud.google.com/firestore/pricing)). Uma curiosidade que não consegui confirmar numa segunda fonte: na tabela oficial, o armazenamento em São Paulo sai mais barato que em Iowa (US$ 0,135 contra US$ 0,15/GiB). Vale conferir na calculadora do Google.

Os anexos ficam no Cloud Storage, cobrado à parte: **US$ 0,035/GB-mês** para guardar, US$ 0,005 por mil uploads, US$ 0,0004 por mil downloads e **US$ 0,12 por GB baixado pela internet** ([Cloud Storage pricing](https://cloud.google.com/storage/pricing)). Baixar um arquivo uma vez custa 3,4 vezes mais que guardá-lo por um mês. As notificações push (FCM) são **gratuitas** ([Firebase pricing](https://firebase.google.com/pricing)). As Cloud Functions de 2ª geração (o código que roda no servidor, por exemplo para disparar o push a cada mensagem) são cobradas como Cloud Run. **São Paulo está no "Tier 2"**, a faixa mais cara: US$ 0,0000336 por vCPU-segundo, US$ 0,0000035 por GiB-segundo e US$ 0,40 por milhão de chamadas ([Cloud Run pricing](https://cloud.google.com/run/pricing)). Cada mensagem processada custa de US$ 7 a 18 por milhão de mensagens, num cálculo conservador.

### A cota gratuita ajuda só no começo

A cota gratuita do Firestore continua valendo no plano Blaze. São **50 mil leituras, 20 mil gravações e 20 mil exclusões por dia, mais 1 GiB armazenado**. Ela vale só para o banco `(default)` do projeto e reinicia por volta da meia-noite no horário do Pacífico ([Firestore pricing](https://cloud.google.com/firestore/pricing)). Na prática, isso dá ~1,5 milhão de leituras e ~0,6 milhão de gravações por mês, o que vale **apenas ~US$ 1,49/mês** a preço de São Paulo. Como a cota é diária, ela não absorve picos. As Cloud Functions têm uma cota mensal (180 mil vCPU-s, 360 mil GiB-s e 2 milhões de chamadas) aplicada como desconto de ~US$ 6/mês ([Cloud Run pricing](https://cloud.google.com/run/pricing)). Um detalhe que pega muita gente: **a cota gratuita do Cloud Storage só existe para buckets nos EUA** (us-central1, us-east1, us-west1). Um bucket em São Paulo paga desde o primeiro byte ([Firebase pricing](https://firebase.google.com/pricing)). Além disso, desde **03/02/2026** o bucket padrão do Firebase exige o plano Blaze ([FAQ do Cloud Storage for Firebase](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024)). Como o projeto já está no Blaze, isso não muda nada.

### O que é um "listener" e por que ele define a conta

O chat em tempo real usa *listeners* (no código, `onSnapshot`): o app "escuta" uma consulta e recebe automaticamente cada mudança. A cobrança funciona assim. Ao abrir, **cada documento do resultado conta como uma leitura**. Depois, **cada mensagem nova ou alterada conta mais uma leitura para cada pessoa que está escutando**. Se o app fica desconectado por **mais de 30 minutos** (notebook dormindo, aba em segundo plano), a reconexão cobra a consulta inteira de novo. Sem cache offline ativado, isso acontece a cada reconexão. Cada consulta cobra no mínimo uma leitura, mesmo sem resultados ([Firebase docs – Firestore pricing](https://firebase.google.com/docs/firestore/pricing)).

Daí vem a otimização mais importante, a **paginação**. Abrir uma conversa com `limit(30)` (carregar só as 30 últimas mensagens) custa 30 leituras, tanto faz se a conversa tem 30 ou 5.000 mensagens. Para ver mensagens antigas, usa-se um *cursor* (`startAfter`), que é **gratuito**. Já o `offset` (pular N mensagens) **cobra cada documento pulado** ([Firebase docs – Firestore pricing](https://firebase.google.com/docs/firestore/pricing)).

### Estimativas mensais nos três cenários

As estimativas abaixo se baseiam em hipóteses de comportamento que não vêm de nenhum benchmark público, porque não há dados abertos de uso de chat em telemedicina veterinária. Por isso, cada cenário tem uma faixa "baixo" e "alto":

| Premissa | Baixo | Alto |
|---|---|---|
| Tutores que conversam no mês | 20% | 50% |
| Conversas por tutor ativo | 1 | 2 |
| Dias ativos por conversa | 3 | 6 |
| Mensagens por dia ativo | 10 | 20 |
| Aberturas de tela por pessoa por dia ativo | 3 | 6 |
| Mensagens com anexo | 5% | 15% |
| Tamanho médio do anexo | 300 KB | 1 MB |
| Vezes que cada pessoa baixa cada anexo | 1,5 | 3 |
| Leituras extras por mensagem (listeners dos dois lados) | 2 | 5 |
| Gravações por mensagem (mensagem + resumo da conversa + contador) | 2 | 3 |

As estimativas também assumem que a tela de chat carrega 20–30 mensagens (`limit`), que a lista de conversas carrega 5–20 itens e que existe uma Cloud Function por mensagem para o push.

| Cenário | Mensagens/mês | Leituras | Firestore (ops + rede) | Anexos (Storage) | Functions | **Total US$/mês** | **Total R$/mês** |
|---|---|---|---|---|---|---|---|
| A baixo: 50 vets / 500 tutores | 3 mil | 0,08 M | 0 (cota grátis) | 0,02 | 0 | **~0,02** | ~0,10 |
| A alto | 60 mil | 2,3 M | 0,36 | 6,70 | 0 | **~7** | ~39 |
| B baixo: 500 vets / 10 mil tutores | 60 mil | 1,4 M | 0 | 0,37 | 0 | **~0,40** | ~2 |
| B alto | 1,2 M | 44,7 M | 32,52 | 134,05 | 15,14 | **~182** | ~1.000 |
| C baixo: 5 mil vets / 100 mil tutores | 600 mil | 13,8 M | 6,72 | 3,66 | 0 | **~10,50** | ~58 |
| C alto | 12 M | 447 M | 349,37 | 1.340,47 | 205,63 | **~1.899** | ~10.440 |

Como ler a tabela: a distância entre "baixo" e "alto" chega a **100–200 vezes**, porque as premissas se multiplicam umas pelas outras. O orçamento real depende de três números que só um piloto mostra: **mensagens por conversa, percentual de mensagens com anexo e quantas vezes cada anexo é baixado**. Nos cenários altos, os anexos dominam. **Sem anexos, o B alto cairia para ~US$ 48 (R$ 264) e o C alto para ~US$ 560 (R$ 3.080).**

Há também um custo que cresce com o tempo, porque o armazenamento é cumulativo. No C alto, depois de 12 meses haveria ~21 TB de anexos, ou **~US$ 740/mês só para guardá-los**, mais ~US$ 37/mês de mensagens no Firestore. Duas medidas controlam esse crescimento. A primeira é mover arquivos antigos para classes mais baratas (Nearline a US$ 0,02/GB, Coldline a US$ 0,007/GB) ([Cloud Storage pricing](https://cloud.google.com/storage/pricing)). A segunda é comprimir as fotos no celular antes do envio.

### As armadilhas que multiplicam a conta por dez

Os erros de implementação custam mais que o volume de uso. Fiz as contas com os preços acima, no cenário C alto:

| Erro | Com o erro | Feito do jeito certo |
|---|---|---|
| Abrir conversas sem `limit` (conversa de 500 mensagens) | ~US$ 1.600/mês só em leituras | ~US$ 160 |
| Lista de conversas sem `limit` (vet com 2 mil conversas abrindo 5x/dia) | ~US$ 675/mês | ~US$ 7 com `limit(20)` |
| "Digitando…" gravado no Firestore, a cada 2 s | US$ 200–400/mês | ~US$ 43 só com início e fim da digitação |
| `minInstances: 1` para evitar demora no primeiro acesso | ~US$ 11,50/mês por função | US$ 0 |

Para presença e digitação, a solução oficial do Firebase é o Realtime Database (RTDB), que cobra por GB trafegado (US$ 1/GB depois de 10 GB/mês) e não por operação ([Firebase pricing](https://firebase.google.com/pricing)). No C alto, isso sairia por US$ 0 a 13/mês. Porém **o RTDB não existe em São Paulo**: só em us-central1, europe-west1 e asia-southeast1 ([RTDB locations](https://firebase.google.com/docs/database/locations)). Isso traz latência maior e dados fora do Brasil. Para começar, recomendo **não ter "digitando…"** e mostrar só "visto". Também recomendo **configurar alertas de orçamento no Cloud Billing desde o primeiro dia**, como as próprias páginas de preços sugerem ([Firestore pricing](https://cloud.google.com/firestore/pricing)).

## SaaS prontos cobram um piso de R$ 1.300 antes do primeiro tutor

### Preços por MAU nos três cenários

MAU (*monthly active users*) é o número de usuários que usaram o chat no mês. Num chat vet–tutor, **vets e tutores contam**, então os cenários viram ~550, ~10.500 e ~105.000 MAU. Os fornecedores "completos" vêm com interface pronta, moderação e push. Os de "infraestrutura" entregam o transporte das mensagens e deixam a interface por sua conta. Valores de tabela, sem descontos nem impostos:

| Provedor | ~550 MAU | ~10.500 MAU | ~105.000 MAU |
|---|---|---|---|
| **Stream** | US$ 0 no Build (1.000 MAU) ou na conta Maker (2.000 MAU), se aprovado | Start anual: **US$ 444** (~R$ 2.440) | ~US$ 8.950 (~R$ 49.200) de tabela; na prática, Enterprise via vendas |
| **Sendbird** | Starter **US$ 349** (~R$ 1.920) | Excedente sem preço publicado: falar com vendas | Enterprise, via vendas |
| **CometChat** | Basic **US$ 239** (~R$ 1.315) | Não calculável: MAU incluído não publicado | Enterprise, via vendas |
| **TalkJS** | Basic **US$ 279** (~R$ 1.535) | **US$ 299** (~R$ 1.645) | Growth: **~US$ 2.970** (~R$ 16.330) |
| **Twilio Conversations** | **US$ 17,50–27,50** (~R$ 96–150) | **~US$ 470–500** (~R$ 2.600–2.750) | Acima de 20 mil, via vendas (~US$ 4.700 indicativo) |
| **PubNub** | Starter **US$ 98** (~R$ 540) | **US$ 517,50** (~R$ 2.850) | Acima de 50 mil, via contrato |
| **Ably** | **~US$ 27,50** (mínimo do plano não verificado) | **US$ 525** (~R$ 2.890) | US$ 5.250 de tabela; até ~US$ 1.050 com desconto de volume |

Fontes: [Stream](https://getstream.io/chat/pricing/), [Stream Maker](https://getstream.io/maker-account/), [Sendbird](https://sendbird.com/pricing/chat), [CometChat](https://www.cometchat.com/pricing), [TalkJS](https://talkjs.com/pricing/), [Twilio](https://www.twilio.com/en-us/messaging/pricing/conversations-api), [PubNub](https://www.pubnub.com/pricing), [Ably](https://ably.com/docs/pricing).

Alguns detalhes mudam a leitura da tabela. Para quem está começando, **a conta Maker do Stream é a única opção completa com custo zero em produção**. Ela exige no máximo 5 pessoas no time, menos de US$ 100 mil de investimento e menos de US$ 10 mil de receita mensal. A aprovação é discricionária e o limite é rígido de 2.000 MAU ([Stream Maker](https://getstream.io/maker-account/)). Ao sair dessas condições, o custo salta direto para US$ 399–499/mês. No Twilio, a página não esclarece se o preço por faixa vale só para os usuários dentro da faixa ou para todos, daí a faixa de valores na tabela ([Twilio](https://www.twilio.com/en-us/messaging/pricing/conversations-api)). Outro ponto: no Twilio, **basta fazer login no SDK** para o usuário contar como ativo. Conectar o chat só quando a pessoa abre a tela de conversas reduz o MAU cobrado. Nenhum fornecedor publica o mínimo contratual do plano Enterprise.

### Funcionalidades e onde estão as pegadinhas

Stream, Sendbird, CometChat e TalkJS cobrem tudo o que um chat 1:1 precisa: confirmação de leitura, digitação, anexos, push e interface pronta. As diferenças estão em qual plano libera cada recurso. No Sendbird, **busca de mensagens e webhooks** (avisos automáticos para o seu servidor) só existem a partir do Pro, e a retenção padrão é de **6 meses** ([Sendbird](https://sendbird.com/pricing/chat)). O CometChat também guarda mensagens por **6 meses** em todos os planos, com extensão paga ([CometChat](https://www.cometchat.com/pricing)). Para um produto em que a mensagem clínica precisa existir por pelo menos 5 anos, isso é um problema estrutural. O TalkJS tem **retenção ilimitada** e **mascaramento de contato**, que bloqueia a troca de telefone e e-mail e evita que vet e tutor saiam da plataforma. Em compensação, a busca parece estar só nos planos maiores ([TalkJS](https://talkjs.com/pricing/)). No Stream, busca avançada só aparece no Elevate ([Stream](https://getstream.io/chat/pricing/)).

A integração com o Firebase Auth segue o mesmo padrão em todos: uma Cloud Function confere o login do usuário no Firebase e devolve um "token" do fornecedor. O Stream é o único com **Firebase Extension oficial**, que sincroniza usuários e gera tokens ([Firebase Extensions Hub](https://firebase.google.cn/products/extensions/stream-auth-chat)). Mas ela está na versão 0.2.0, e **o Google anunciou que as Firebase Extensions serão desligadas em 31/03/2027** ([Resize Images extension](https://extensions.dev/extensions/firebase/storage-resize-images)). Não vale apoiar a arquitetura nela. Exportar o histórico também costuma ficar em planos altos (no Sendbird, Pro ou add-on), o que aumenta a dependência do fornecedor.

### Dados fora do Brasil e o peso da LGPD

**Nenhum SaaS pesquisado tem região no Brasil por padrão.** O Sendbird roda em 9 regiões da AWS, sem nenhuma na América do Sul. O TalkJS guarda tudo na União Europeia. O Stream lista EUA, Europa e Ásia. Servidores dedicados em São Paulo talvez existam em contratos Enterprise ([Sendbird](https://sendbird.com/pricing/chat); [TalkJS Subprocessors](https://talkjs.com/resources/subprocessors/); [Stream support](https://support.getstream.io/hc/en-us/articles/360041490794)). Hospedar na UE ficou mais simples, porque a **Res. CD/ANPD 32/2026 reconheceu a União Europeia como destino adequado**. Os EUA não foram reconhecidos ([Legismap](https://legismap.com.br/leis-e-normas/resolucao-anpd-n-032-de-26-01-2026)). Mesmo assim, entra mais um suboperador no contrato e na política de privacidade.

### Auto-hospedados: grátis na licença, caros na operação

Hospedar o chat no seu próprio servidor elimina a cobrança por MAU, mas o time passa a responder por atualizações, backups, segurança e push. **Rocket.Chat e Mattermost são ferramentas de comunicação interna de equipes**, não chats para embutir no app de clientes. Além disso, as versões gratuitas têm limites que inviabilizam ter tutores como usuários. Na v11, o Mattermost Team ficou limitado a **250 usuários** ([Fórum Mattermost](https://forum.mattermost.com/t/when-was-the-1-000-user-limit-first-applied-to-the-free-self-hosted-team-edition/25425)). O Rocket.Chat não publica mais preços na página oficial ([Rocket.Chat](https://www.rocket.chat/pricing)). O **Matrix (servidor Synapse)** é o mais adequado tecnicamente: protocolo aberto e login por JWT nativo ([Synapse JWT](https://element-hq.github.io/synapse/latest/jwt.html)). Mas exigiria construir a interface React do zero e manter um servidor de push próprio. Uma VM pequena custa ~US$ 12–40/mês (o preço de São Paulo não foi confirmado) ([vpsbenchmarks](https://www.vpsbenchmarks.com/hosters/amazon_lightsail/plans/2gb-2cores)). O custo que domina, porém, são as horas mensais de operação, sem SLA (garantia contratual de disponibilidade). É o único caminho que **garante** dados 100% no Brasil, mas para este projeto o Firestore em São Paulo já resolve isso com muito menos trabalho.

## O modelo de dados enxuto no Firestore resolve quase tudo

### O que já existe e o que precisa mudar

As regras atuais do projeto (`C:/kayque/pets/Pets/firestore.rules`, linhas 286–302) liberam a conversa para quem é `vetId` ou `tutorId`, e só o vet pode criá-la. A base está certa, mas há três problemas. **Primeiro**, qualquer participante pode **apagar a conversa** (`allow delete`) e **editar ou apagar mensagens** (`allow write` na subcoleção). Isso conflita com a guarda de prontuário do CFMV e com o padrão "sem hard delete" que o projeto já adotou para vacinas. **Segundo**, a criação só confere se o criador é o vet. Ela não confere se o `tutorId` é de fato um tutor vinculado àquele vet. Um vet poderia abrir conversa com qualquer usuário cujo ID conheça. **Terceiro**, nada valida remetente, horário ou tamanho da mensagem. Um cliente adulterado poderia gravar mensagens em nome do outro participante ou com data falsa.

### Estrutura recomendada

O modelo recomendado mantém o nome atual das coleções. O documento `conversas/{vetId_tutorId}` usa um **ID determinístico**, ou seja, sempre montado do mesmo jeito a partir dos dois participantes, o que impede conversas duplicadas. Se o produto quiser uma conversa por pet, o ID ganha `_petId`. Esse documento é pequeno: participantes, `vetId`, `tutorId`, `petId` opcional, um resumo da última mensagem (texto truncado em ~140 caracteres), `lastMessageAt`, contadores de não lidas por participante e `lastReadAt` por participante. As mensagens ficam em `conversas/{id}/mensagens/{autoId}`, com `senderId`, `texto`, `tipo`, `anexo` (caminho do arquivo, nunca uma URL pública) e `createdAt` gerado pelo servidor. O Google recomenda IDs automáticos para as mensagens, e não sequenciais, para evitar gargalos. Também recomenda manter documentos e coleções de listeners pequenos, o que melhora a velocidade ([Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices); [Real-time queries at scale](https://firebase.google.com/docs/firestore/real-time_queries_at_scale)). Num chat entre duas pessoas, a taxa de escrita por conversa fica muito abaixo do limite prático de ~1 gravação por segundo por documento ([Distributed Counter](https://firebase.google.cn/products/extensions/firestore-counter)). Por isso, atualizar o resumo da conversa a cada mensagem é seguro, e não é preciso usar contadores distribuídos.

### Regras de segurança

As regras devem fazer quatro coisas. Primeiro, **criar a conversa só por uma Cloud Function chamável**, que valida no servidor o vínculo vet–tutor–pet. No cliente, a regra fica `allow create: if false`. É o mesmo padrão de validação no servidor que o projeto já usa para o CRMV via /admin. Segundo, na criação de mensagem, exigir `senderId == request.auth.uid`, `createdAt == request.time`, texto de até ~4.000 caracteres e uma lista fechada de campos. Terceiro, permitir update só para soft delete ou edição pelo próprio autor numa janela curta, com histórico. Quarto, **proibir delete** tanto em conversas quanto em mensagens.

Um detalhe de custo: cada `get()` dentro de uma regra é **cobrado como leitura, mesmo quando a regra nega o acesso**. Em listeners, ele é reavaliado a cada atualização. O limite é de 10 `get()` por requisição, ou 20 em transações ([Rules conditions](https://firebase.google.com/docs/firestore/security/rules-conditions); [Firestore billing](https://firebase.google.com/docs/firestore/pricing)). A regra atual faz **dois** `get()` da mesma conversa. Como o Firebase só cobra uma leitura por documento referenciado, o custo é baixo. Em escala alta, copiar os participantes para dentro de cada mensagem elimina esse custo.

### Paginação, leitura e "digitando"

Na tela da conversa, o app escuta só as **últimas 30 mensagens** e busca as anteriores sob demanda, com uma consulta pontual e cursor. A lista de conversas escuta no máximo 20 itens, ordenados por `lastMessageAt`, o que exige um índice composto. Ao sair da conversa, o listener deve ser encerrado. Ao ler os timestamps, use `serverTimestamps: 'estimate'`. Sem isso, a mensagem recém-enviada aparece com data vazia até o servidor confirmar ([SnapshotOptions](https://firebase.google.com/docs/reference/js/firestore.snapshotoptions)). Na web, o cache offline vem desligado por padrão. Ligá-lo com `persistentLocalCache` e `persistentMultipleTabManager` evita cobrança de releitura em reconexões curtas. A documentação alerta, porém, que o cache não é limpo entre sessões ([Enable offline data](https://firebase.google.com/docs/firestore/manage-data/enable-offline)). Em computadores compartilhados de recepção de clínica, limpe o cache no logout.

Para a **confirmação de leitura**, guarde um único campo `lastReadAt[uid]` na conversa. Uma mensagem foi lida se `createdAt <= lastReadAt` do outro participante. Isso custa uma gravação por sessão de leitura, contra uma gravação por mensagem com marcadores individuais. O Firestore não tem presença nativa. A solução oficial usa o Realtime Database com `onDisconnect()` e uma função para espelhar o status ([Build presence](https://firebase.google.com/docs/firestore/solutions/presence)). Pelas razões de custo e região já explicadas, isso fica para uma fase posterior.

### Anexos

Os arquivos vão em `chat/{conversaId}/{mensagemId}/{arquivo}`. As regras do Storage validam tamanho (por exemplo, até 10 MB), tipo (JPEG, PNG, WebP, PDF) e participação na conversa, consultando o Firestore com `firestore.get()`. Essa consulta é cobrada como leitura, aceita no máximo 2 documentos por avaliação e só funciona no banco `(default)` ([Storage rules conditions](https://firebase.google.com/docs/storage/security/rules-conditions)). Para exames e laudos, **exiba os arquivos com `getBlob()`**, que respeita as regras de acesso a cada download ([Download files](https://firebase.google.com/docs/storage/web/download-files)). Não use `getDownloadURL()`, que gera um link utilizável por qualquer pessoa que o tenha.

Comprimir a foto no navegador antes do envio (por exemplo, ~1600 px em JPEG de qualidade 0,8) ataca diretamente o maior custo do chat. A recodificação também tende a remover metadados EXIF, como a localização GPS da casa do tutor. Essa remoção é uma inferência técnica que não confirmei em documentação. O Firebase não tem antivírus nativo. Se isso for exigência, uma Cloud Function pode colocar os arquivos em quarentena até a verificação. Como as Extensions serão desligadas em 2027, escreva o redimensionamento de imagens numa Cloud Function própria, em vez de instalar a extensão Resize Images.

### Notificações

Uma função `onDocumentCreated` na subcoleção `mensagens` lê a conversa, ignora o remetente e quem silenciou a conversa, e envia o push ao destinatário. O push web exige HTTPS, chave VAPID e o arquivo `firebase-messaging-sw.js` na raiz do site. A documentação atual recomenda o novo fluxo `register()` em vez de `getToken()`, que está marcado para remoção. Ela também orienta guardar os registros com data e apagar os inválidos (erros 404/400) e os parados há mais de ~1 mês ([FCM JS client](https://firebase.google.com/docs/cloud-messaging/js/client); [Manage FCM registrations](https://firebase.google.com/docs/cloud-messaging/manage-tokens)). **No iPhone, o push web só funciona se o site estiver instalado na tela inicial como app (PWA)**, com iOS 16.4 ou superior, e a permissão precisa ser pedida dentro do app instalado, após um toque do usuário ([Firebase blog](https://firebase.blog/posts/2023/08/fcm-for-safari)). Para tutores com iPhone, isso torna o **e-mail de resumo** um complemento necessário: uma função agendada envia aviso só das conversas com mensagens não lidas há 15–30 minutos. O texto do push não deve trazer conteúdo clínico, porque ele aparece na tela bloqueada. Algo como "Nova mensagem de Dr(a). X" basta. A função pode ser executada mais de uma vez para o mesmo evento, então o envio precisa ser idempotente (seguro contra repetição), por exemplo gravando `notifiedAt` na mensagem.

### Moderação e retenção

A exclusão deve ser lógica (*soft delete*): a mensagem ganha `deletedAt` e some da tela, mas continua no banco. Denúncias vão para uma coleção `denuncias` que só o admin lê. Um filtro na mesma função `onDocumentCreated` pode marcar mensagens com CPF, telefone ou palavrões. Expressões regulares custam quase nada, e modelos de IA são mais robustos mas cobram por chamada. O Firestore tem **TTL** (exclusão automática por data de validade), que apaga em até ~24 h depois da data, é cobrado como exclusão normal e **não apaga subcoleções** ([TTL policies](https://firebase.google.com/docs/firestore/ttl)). Ele serve para apagar mensagens não clínicas ou expiradas, mas o prazo só deve ser ligado depois que a política jurídica estiver definida.

## Mensagem clínica é prontuário: cinco anos de guarda e nada de apagar

Um aviso antes: esta seção é informativa, não é parecer jurídico. Os artigos da LGPD e do Marco Civil foram citados do texto da lei e não foram reconferidos no Planalto nesta pesquisa. Termos de uso e telas de consentimento devem passar por um advogado antes de ir ao ar.

### O que o CFMV exige

A **Res. CFMV 1.465/2022** continua sendo a norma de telemedicina veterinária. A pesquisa não encontrou alteração até 2026. Ela trata o atendimento presencial como "padrão ouro" e define seis modalidades ([Legisweb, Res. 1465](https://www.legisweb.com.br/legislacao/?id=433219)). Para o chat, duas importam. A **teleorientação** é orientação geral, em que é "vedado qualquer tipo de definição diagnóstica ou conduta terapêutica". A **teleconsulta** só é permitida com RPVAR, a relação prévia veterinário–animal–responsável apoiada em atendimento presencial registrado no prontuário, e é **vedada em urgência e emergência** (art. 7º). Uma receita remota exige assinatura eletrônica avançada ou qualificada. Para medicamentos controlados, só a qualificada vale (art. 12). Uma foto de receita no chat não substitui isso. O art. 13 é o que mais afeta o produto: as ferramentas usadas devem garantir "integridade, segurança, sigilo e fidelidade". Documentos assinados devem permitir detectar alterações. E **"informações, sinais e imagens" do atendimento remoto integram o prontuário e devem ser preservados**. O tutor pode pedir cópia dos registros (art. 14), e empresas que *prestam* telemedicina precisam de registro no CRMV e responsável técnico (art. 15).

A **Res. 1.321/2020**, alterada pela 1.653/2025, fixa a guarda do prontuário em **no mínimo 5 anos após o último atendimento, mesmo se o animal morrer** (art. 9º, §3º). Ela também exige entregar cópia ao responsável em **até 5 dias úteis**, prorrogáveis até 30 com justificativa ([Legisweb, Res. 1321](https://www.legisweb.com.br/legislacao/?id=480427); [Migalhas, Res. 1653](https://www.migalhas.com.br/depeso/435877/resolucao-1-653-25-do-cfmv-na-visao-do-prontuario-medico-veterinario)). Não confunda com a medicina humana, em que a guarda é de 20 anos ([Legisweb, CFM 1639](https://www.legisweb.com.br/legislacao/?id=98098)).

Para o produto, isso se traduz em quatro decisões. Primeiro, **mensagens clínicas não podem ser apagadas** por vet nem por tutor durante o prazo de guarda. Segundo, o chat precisa **registrar se existe RPVAR**: sem ela, a conversa é só "Orientação", e o envio de receita fica bloqueado. Terceiro, o chat mostra **nome e CRMV/UF do vet**, verificado como inscrição ativa, o que o projeto já faz. Quarto, deve haver uma forma de **anexar ou exportar a conversa ao prontuário do pet**, com data, hora, CRMV e um hash (impressão digital do conteúdo que prova que ele não foi alterado). Quanto ao Termo de Consentimento para Telemedicina (Anexo I da Res. 1465), a leitura literal do art. 6º o restringe a algumas modalidades, mas a imprensa o descreve como exigência geral ([Mobile Time](https://www.mobiletime.com.br/noticias/29/06/2022/conselho-federal-de-medicina-veterinaria-regulamenta-telemedicina/)). O caminho conservador é colher o aceite eletrônico antes da primeira conversa, registrando versão do termo, data, hora, IP e hash do texto. Se a plataforma for vendida como "consulta online com veterinário", e não como ferramenta do vet, talvez precise ela própria de registro no CRMV. Essa decisão de posicionamento comercial deve ser tomada com o jurídico.

### LGPD: base legal certa evita conflito com a guarda

Os dados clínicos do animal sozinhos não são dados sensíveis, porque a LGPD fala de saúde da *pessoa natural*. Mas as mensagens são dados pessoais do tutor ([LGPD, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)). Base legal é a justificativa jurídica para tratar o dado. Para prestar o chat, a base é a **execução de contrato** (art. 7º, V). Para guardar mensagens clínicas, é **obrigação regulatória** (art. 7º, II, apoiada no CFMV). Para segurança e moderação, é **legítimo interesse** (art. 7º, IX). O consentimento fica só para usos acessórios, como marketing ou análise de conteúdo. Esse desenho importa. Se o chat inteiro dependesse de consentimento, o tutor poderia revogá-lo e exigir a exclusão de um registro que o CFMV manda guardar. Com a base certa, o art. 16, I permite conservar os dados para cumprir a obrigação regulatória. Os direitos do tutor viram funcionalidades concretas. Acesso e portabilidade: exportar a conversa em PDF ou JSON. Eliminação: apagar o que não é clínico. Correção: anotar a correção, sem reescrever a mensagem original.

Do lado contratual, há três pontos. Incidentes de segurança devem ser comunicados à ANPD em **3 dias úteis** (prazo dobrado para agentes de pequeno porte) ([Mattos Filho](https://www.mattosfilho.com.br/unico/regulamento-incidente-seguranca/)). Transferências para fora do Brasil exigem, desde **23/08/2025**, as cláusulas-padrão da ANPD (Res. 19/2024) ou um destino reconhecido como adequado ([Lefosse](https://lefosse.com/noticias/transferencia-internacional-de-dados-prazo-para-adocao-das-clausulas-padrao-da-anpd-se-encerra-em-23-de-agosto/)). E os termos do Firebase dizem que os dados "may be processed in any country" onde a Google tem instalações, sem mencionar LGPD nem as cláusulas brasileiras ([Firebase DPST](https://firebase.google.com/terms/data-processing-terms)). **Não encontrei um aditivo da Google com as cláusulas da ANPD para o Firebase.** Esse é um risco em aberto para levar ao jurídico, e vale para qualquer opção baseada em Firebase, inclusive o app atual. Usar São Paulo como região reduz o problema, mas não o elimina.

### Marco Civil: guardar logs, não conteúdo

Como provedora de aplicação com fins econômicos, a plataforma deve guardar **registros de acesso (data, hora e IP) por 6 meses**, em sigilo (art. 15). O conteúdo das comunicações privadas só pode ser entregue por ordem judicial (art. 10, §2º) ([Marco Civil, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm)). A guarda do conteúdo vem do CFMV, não do Marco Civil. Na prática, a política de retenção fica em camadas:

| O quê | Prazo | Fundamento |
|---|---|---|
| Logs de acesso (IP, data/hora) | 6 meses, depois exclusão | Marco Civil, art. 15 |
| Mensagens e anexos clínicos | Mínimo de 5 anos após o último atendimento do animal | Res. CFMV 1321/2020, art. 9º §3º; Res. 1465, art. 13 §3º; LGPD, art. 16 I |
| Mensagens administrativas (agenda, pagamento) | Enquanto a conta existir, mais 6–12 meses (decisão de negócio) | LGPD, art. 6º III |
| Aceite do Termo de Telemedicina | Mesmo prazo do prontuário | Prova do consentimento, LGPD, art. 8º |

Não verifiquei se os logs padrão do Firebase Auth e do Cloud Logging duram 6 meses. Pode ser necessário exportá-los para BigQuery ou Storage.

## Recomendação: Firestore próprio, em quatro fases

### Comparação das opções para este projeto

| Critério | Firestore próprio | SaaS pronto (ex.: TalkJS, Stream) | Auto-hospedado (Matrix) |
|---|---|---|---|
| Custo no cenário A / B / C | ~R$ 0–39 / R$ 2–1.000 / R$ 58–10.400 | ~R$ 0–1.900 / ~R$ 1.650–2.900 / R$ 16 mil–49 mil+ | ~R$ 100–300 de infra + horas de operação |
| Esforço inicial | Médio: a tela já existe e as regras precisam ser refeitas | Baixo a médio: trocar a tela pelo kit do fornecedor e manter o vínculo vet–pet | Alto: interface e push do zero, mais servidor |
| Retenção de 5 anos e sem exclusão | Controle total | Depende do plano (6 meses no Sendbird e no CometChat) | Controle total |
| Dados no Brasil | Sim (southamerica-east1), com a ressalva das cláusulas da Google | Não por padrão (UE, EUA ou Ásia) | Sim |
| Dependência do fornecedor | Baixa: já é a stack do app | Alta: exportação costuma ser recurso pago | Baixa, mas o time vira operador |

A conta favorece o Firestore em todos os cenários prováveis. No cenário B "alto", o pior caso do Firestore (~R$ 1.000) ainda fica abaixo do plano mais barato de qualquer SaaS completo nessa escala. O SaaS só compensaria se o time quisesse funções avançadas (busca, tradução, moderação por IA, presença) **já no lançamento** e aceitasse pagar o piso e manter os dados na UE. Esse não parece ser o caso de um MVP de vet–tutor. Os riscos do Firestore são de implementação: consultas sem `limit`, regras permissivas e anexos sem compressão. Todos são evitáveis com as práticas descritas acima. As estimativas de esforço abaixo são **minha avaliação**, para um desenvolvedor que já conhece o projeto, e não vêm das fontes pesquisadas.

### Plano em fases

**Fase 0, antes de qualquer dado real (~2–3 dias).** Reescrever as regras de `conversas` e `mensagens`: sem delete, remetente e horário validados, campos fechados, criação de conversa via Cloud Function que confere o vínculo vet–tutor–pet. Também configurar alertas de orçamento no Cloud Billing e levar ao jurídico três perguntas: plataforma como ferramenta ou como prestadora de telemedicina, controladora ou operadora dos dados, e a existência de aditivo da Google com as cláusulas da ANPD.

**Fase 1, MVP de texto (~1–2 semanas).** Ligar a tela existente aos dados reais com listener de 30 mensagens, paginação por cursor, lista de conversas com `limit(20)`, "visto" via `lastReadAt` e contador de não lidas. Incluir o banner "não use em emergências", o selo com o CRMV, o rótulo "Orientação" ou "Teleconsulta" conforme a RPVAR e o aceite versionado do Termo de Telemedicina. Sem anexos, o custo esperado fica em centavos a dezenas de reais por mês até ~10 mil tutores.

**Fase 2, anexos e notificações (~1–2 semanas).** Upload com compressão no navegador, regras de Storage por participante, exibição via `getBlob()` e miniaturas geradas por Cloud Function própria. Push via `onDocumentCreated`, idempotente e sem conteúdo clínico no texto, e e-mail de resumo para não lidas (necessário por causa do iPhone sem PWA). É aqui que o custo começa a crescer. Meça no piloto as três variáveis que definem o orçamento: mensagens por conversa, percentual com anexo e downloads por anexo.

**Fase 3, conformidade e escala (~2–3 semanas, conforme a demanda).** "Anexar ao prontuário" com hash e CRMV, exportação PDF/JSON para o tutor (atende LGPD e o prazo de 5 dias úteis do CFMV), denúncias e filtro de dados pessoais, retenção em camadas com TTL só nas mensagens não clínicas, regra de ciclo de vida dos anexos antigos para Nearline/Coldline, e logs de acesso guardados por 6 meses. Presença e "digitando…" só entram se houver pedido claro dos usuários, e de preferência sem RTDB fora do Brasil.

## Conclusão

O custo do chat não depende do número de usuários. Depende de quatro decisões de engenharia: limitar as consultas, comprimir e armazenar em cache os anexos, não gravar estados efêmeros como "digitando" no Firestore e manter o cache offline ativo. Com essas decisões tomadas, o Firebase em São Paulo é, até onde dá para medir, mais barato que qualquer SaaS em todas as escalas pesquisadas. Sem elas, o mesmo chat pode custar dez vezes mais. Por isso o investimento mais rentável é gastar alguns dias acertando regras e consultas antes do lançamento e acompanhar o custo do piloto para substituir as premissas por números reais.

A pesquisa também mostrou que o chat de um SaaS veterinário é, juridicamente, uma extensão do prontuário, e não um "WhatsApp embutido". Isso pesa mais na escolha da arquitetura do que o preço. A retenção curta de vários fornecedores, a facilidade de apagar mensagens nas regras atuais e a falta de região no Brasil são problemas de conformidade, não só de custo. As perguntas que continuam em aberto são de natureza jurídica: o papel da plataforma perante o CFMV e a ANPD, e as cláusulas de transferência internacional com a Google. Elas devem ser respondidas por um advogado antes da Fase 3. Também não há dados públicos sobre o uso real de chat em veterinária, e só o piloto vai mostrar qual faixa das estimativas se aplica a este produto.
