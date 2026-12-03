# Custo de um chat 1:1 veterinário–tutor 100% Firebase (Firestore + Cloud Functions v2 + Cloud Storage + FCM), região southamerica-east1, plano Blaze — preços de 2026

> Todos os preços foram acessados em **28/10/2026**. As tabelas oficiais do Google Cloud carregam os preços por região via JavaScript. Os valores de São Paulo foram extraídos do HTML bruto das páginas oficiais (o JSON embutido no seletor de região) e conferidos pela consistência entre as tabelas mensal e horária e entre o preço de lista e os descontos de CUD. Os preços estão em USD, sem impostos. Para BRL usei a **premissa de câmbio R$ 5,50/US$** (não verificada para out/2026; ajuste conforme o câmbio do dia). Contas brasileiras pagas em BRL são cobradas pelos preços de SKU na moeda local ("If you pay in a currency other than USD, the prices listed in your currency on Cloud Platform SKUs apply"). Impostos (ISS/PIS/COFINS/IOF) **não estão incluídos**.

## 1. Preços oficiais do Firestore (Standard edition) em southamerica-east1, cota gratuita e regras de cobrança de listeners

### Takeaway
Em São Paulo, o Firestore Standard cobra **US$ 0,045 por 100 mil leituras, US$ 0,135 por 100 mil gravações e US$ 0,015 por 100 mil exclusões**. Isso é **50% acima de us-central1** (US$ 0,03 / 0,09 / 0,01). O armazenamento custa US$ 0,135/GiB-mês. A cota gratuita diária (50 mil leituras, 20 mil gravações, 20 mil exclusões, 1 GiB) vale apenas para **um banco por projeto** (o `(default)`). Listeners cobram uma leitura por documento no resultado inicial e uma leitura por documento adicionado ou alterado. Uma reconexão depois de mais de 30 min offline cobra a consulta inteira de novo.

### Cited Findings
**Preços por região (Standard edition, preço "Default", sem CUD)**
- southamerica-east1: Document Reads **US$ 0,045 /100.000 docs**; Writes **US$ 0,135 /100.000**; Deletes **US$ 0,015 /100.000**; TTL Deletes US$ 0,015 /100.000; Stored Data **US$ 0,135 /GiB-mês** (tabela horária: US$ 0,000184932/GiB-hora × 730 h ≈ 0,135); PITR US$ 0,225/GiB; Backup US$ 0,045/GiB; Restore US$ 0,30/GiB — [Firestore pricing](https://cloud.google.com/firestore/pricing) (acesso 28/10/2026, valores extraídos do JSON do seletor de região)
- CUD em São Paulo: leituras US$ 0,036 (1 ano) / 0,027 (3 anos); gravações 0,108 / 0,081; exclusões 0,012 / 0,009 por 100 mil — [Firestore pricing](https://cloud.google.com/firestore/pricing)
- us-central1 (Iowa): Reads **US$ 0,03**, Writes **US$ 0,09**, Deletes **US$ 0,01** /100.000; Stored Data US$ 0,15/GiB-mês (horário US$ 0,000205479) — [Firestore pricing](https://cloud.google.com/firestore/pricing)
- Comparação: São Paulo custa **1,5×** us-central1 em operações. Também fica acima de Santiago (southamerica-west1, leitura US$ 0,043) e Frankfurt (US$ 0,039) — [Firestore pricing](https://cloud.google.com/firestore/pricing)
- **Anomalia a conferir:** pela tabela, o armazenamento em São Paulo (US$ 0,135/GiB) sai *mais barato* que em us-central1 (US$ 0,15/GiB). As tabelas mensal e horária concordam entre si, mas o resultado é contraintuitivo. Vale validar no Pricing Calculator ou no catálogo de SKUs.

**Cota gratuita**
- "Stored data 1 GiB; Document reads 50,000 per day; Document writes 20,000 per day; Document deletes 20,000 per day; Outbound data transfer 10 GiB per month". "Quotas are applied daily and reset around midnight Pacific time." "Firestore allows exactly one free database per project." — [Firestore pricing](https://cloud.google.com/firestore/pricing); [Firebase docs – Firestore pricing](https://firebase.google.com/docs/firestore/pricing)
- "No free quota for named databases … those databases do not qualify for the free quota." TTL deletes, PITR, backup, restore e clone não têm cota gratuita — [Firestore pricing](https://cloud.google.com/firestore/pricing)
- A página não diferencia a cota gratuita por região: ela aparece com os mesmos números (50.000/20.000/20.000/1 GiB) na linha de São Paulo da tabela — [Firestore pricing](https://cloud.google.com/firestore/pricing)
- A cota continua valendo no Blaze (a página de preços do Firebase lista "No-cost up to 50K reads/day" etc. para o plano pay-as-you-go) — [Firebase pricing](https://firebase.google.com/pricing)

**Rede (egress)**
- O tamanho da resposta é calculado sobre a mensagem serializada. "Protocol overhead, such as SSL overhead, does not count". "Requests denied by your Firestore Security Rules do not count towards network bandwidth usage." — [Firestore pricing](https://cloud.google.com/firestore/pricing)
- Saída para a internet (por exemplo, para o celular do usuário), destinos "APAC, Europe, Americas": 0–10 GiB grátis; 10–1.024 GiB **US$ 0,12/GiB**; 1–10 TiB US$ 0,11; >10 TiB US$ 0,08 — [Firestore pricing](https://cloud.google.com/firestore/pricing)

**Regras de cobrança de consultas e listeners (onSnapshot)**
- "You are charged for documents and index entries read to satisfy a query." "There is a minimum charge of one document read for each query that you perform, even if the query returns no results." — [Firebase docs – Firestore pricing](https://firebase.google.com/docs/firestore/pricing)
- Listeners: "you are charged for a read each time a document in the result set is added or updated"; "when a document is deleted, you are not charged for a read." — [Firebase docs – Firestore pricing](https://firebase.google.com/docs/firestore/pricing)
- Reconexão: com persistência offline ativa, "If … the listener is disconnected for more than 30 minutes … you will be charged for documents and index entries read as if you had issued a brand-new query". Sem persistência, isso acontece "whenever the listener disconnects and reconnects" — [Firebase docs – Firestore pricing](https://firebase.google.com/docs/firestore/pricing)
- Paginação: "There are no additional costs for using cursors, page tokens, and limits." Com **offset**, "you are charged a read for each skipped document" — [Firebase docs – Firestore pricing](https://firebase.google.com/docs/firestore/pricing)
- Índices: uma leitura por lote de até 1.000 entradas de índice. "Queries that have up to one range field are not charged for index entries read." — [Firebase docs – Firestore pricing](https://firebase.google.com/docs/firestore/pricing)
- Gravações: "each set or update operation counts as a single write" — [Firestore pricing](https://cloud.google.com/firestore/pricing)

**Enterprise edition (para referência)**
- O modelo é diferente: unidades de leitura de 4 KiB e de gravação de 1 KiB, mais uma unidade extra por campo indexado. us-central1: US$ 0,05/milhão de read units, US$ 0,26/milhão de write units, US$ 0,30/milhão de real-time read units. Em São Paulo, a linha visível mostrou US$ 0,476/milhão (default), e o resumo atribuiu esse valor a real-time updates. Cota grátis: 50 mil leituras, 40 mil write units e 50 mil real-time updates por dia, mais 1 GB — [Firestore Enterprise pricing (Firebase)](https://firebase.google.com/docs/firestore/enterprise/pricing)

### Inferences
- Com `orderBy('createdAt','desc').limit(30)`, abrir uma conversa custa **30 leituras**, não importa se ela tem 30 ou 5.000 mensagens. Sem `limit`, o custo cresce linearmente com o histórico. Para carregar mensagens antigas, use `startAfter` (cursor), que é grátis, e nunca `offset`, que cobra cada documento pulado.
- Cada mensagem nova gera uma leitura **para cada listener ativo** cujo resultado inclua aquela mensagem: o chat aberto do destinatário, normalmente o do remetente também, e as listas de conversas se o documento-resumo da conversa for atualizado.
- Com a persistência offline ligada (padrão no Android/iOS e opcional na web), o app que volta do background em menos de 30 min paga só as mudanças. Depois de 30 min, paga a consulta inteira (por exemplo, 30 leituras do chat + 20 da lista).
- A cota diária grátis equivale a cerca de 1,5 M leituras e 0,6 M gravações por mês. Ao preço de São Paulo, isso vale só ~US$ 0,68 + US$ 0,81 ≈ **US$ 1,49/mês**. Ela é útil apenas no cenário pequeno, e por ser diária não absorve picos.

### Gaps
- Não consegui confirmar se o lado **remetente** é cobrado por uma leitura quando o próprio listener recebe a confirmação do servidor da mensagem que ele mesmo gravou. As estimativas assumem que sim no cenário alto e que não no cenário baixo.
- A anomalia de armazenamento (São Paulo mais barato que Iowa) não foi validada em uma segunda fonte.

## 2. Cloud Storage (anexos) em southamerica-east1 e mudanças 2024–2026 no bucket padrão do Firebase

### Takeaway
Para um bucket regional Standard em São Paulo, os custos são: **US$ 0,035/GB-mês** de armazenamento, **US$ 0,005 por 1.000 uploads** (Classe A), **US$ 0,0004 por 1.000 downloads** (Classe B) e **US$ 0,12/GB** de saída para a internet. A cota gratuita do Cloud Storage **vale só para buckets em us-central1, us-east1 e us-west1**, então um bucket em São Paulo paga desde o primeiro byte. Desde **03/02/2026**, o bucket padrão do Firebase exige o plano Blaze.

### Cited Findings
- Standard storage, southamerica-east1: **US$ 0,035 / GiB-mês** (Nearline 0,02; Coldline 0,007; Archive 0,003). Em us-central1: US$ 0,02 — [Cloud Storage pricing](https://cloud.google.com/storage/pricing) (acesso 28/10/2026; o pareamento entre rótulo e valor no JSON da tabela horária de São Paulo ficou ambíguo, mas o valor mensal de 0,035 é coerente com a tabela)
- Operações, bucket de região única, namespace plano: Standard **Classe A US$ 0,005 /1.000 ops**; **Classe B US$ 0,0004 /1.000 ops**. Com namespace hierárquico: 0,0065 / 0,0005 — [Cloud Storage pricing](https://cloud.google.com/storage/pricing)
- Saída geral para a internet: "Data transfer to Worldwide Destinations (excluding Asia & Australia)": 0–10 TiB **US$ 0,12/GB**; 10–150 TiB US$ 0,11; >150 TiB US$ 0,08 — [Cloud Storage pricing](https://cloud.google.com/storage/pricing)
- Respostas 307/4xx/5xx em geral não são cobradas como operação — [Cloud Storage pricing](https://cloud.google.com/storage/pricing)
- Firebase: "No-cost quotas are only available for buckets in the following regions: us-central1, us-west1, us-east1". Para `*.firebasestorage.app`: 5 GB-mês, 100 GB/mês de download, 5 mil uploads/mês e 50 mil downloads/mês. Buckets legados `*.appspot.com`: 5 GB, 1 GB/dia, 20 mil uploads/dia, 50 mil downloads/dia — [Firebase pricing](https://firebase.google.com/pricing)
- A exigência do Blaze "went into effect starting February 03, 2026": para provisionar um bucket padrão novo, e também para manter acesso aos existentes, o projeto precisa estar no Blaze. No Spark, as chamadas retornam 402/403. Buckets criados depois de set/2024 usam `PROJECT_ID.firebasestorage.app`. Buckets `*.appspot.com` mantêm o nível sem custo mesmo no Blaze — [FAQ mudanças do Cloud Storage for Firebase](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024)

### Inferences
- No chat, a **saída (download) de anexos** é o item que mais pesa no cenário alto. Ela custa 3,4× mais por GB que armazenar o mesmo arquivo por um mês (0,12 vs 0,035). Comprimir fotos no cliente (~200–400 KB), gerar miniaturas e usar cache local (`cacheControl` longo nos metadados) reduz o custo diretamente.
- Opção a avaliar: um bucket em us-central1 teria a cota grátis e armazenamento a US$ 0,02, mas a latência a partir do Brasil é maior e há implicações de LGPD e localização de dados. Para anexos clínicos, provavelmente vale manter São Paulo.

### Gaps
- Não verifiquei se existe tarifa de saída menor para destinos na América do Sul. A tabela consultada agrupa "Worldwide (excluding Asia & Australia)".
- Não verifiquei custos de Cloud CDN / Firebase Hosting como alternativa para servir anexos.

## 3. FCM (push) e Cloud Functions v2 (Cloud Run) para trigger onCreate por mensagem

### Takeaway
O FCM é **gratuito** ("No-cost"). O Cloud Functions 2nd gen é cobrado como Cloud Run. **southamerica-east1 está no Tier 2**, com preços de request-based billing de **US$ 0,0000336/vCPU-s**, **US$ 0,0000035/GiB-s** e **US$ 0,40/milhão de requisições**. A cota grátis mensal (180 mil vCPU-s, 360 mil GiB-s e 2 milhões de requisições) é calculada a preço de Tier 1 e aplicada como desconto em dólares, ~US$ 6,02/mês. Na web, o push no iPhone só funciona com o PWA instalado na tela inicial (iOS 16.4+).

### Cited Findings
- Cloud Messaging: "No-cost" — [Firebase pricing](https://firebase.google.com/pricing)
- Cloud Functions na página do Firebase: invocações "No-cost up to 2M/month", depois "$0.40/million"; GB-seconds "No-cost up to 400K/month"; CPU-seconds "No-cost up to 200K/month"; rede de saída "No-cost up to 5 GB/month", depois "$0.12/GB" — [Firebase pricing](https://firebase.google.com/pricing)
- A página do Cloud Run informa outra cota grátis para "Services (Requests-based billing)": "CPU - First 180,000 vCPU-seconds … RAM - First 360,000 GiB-seconds … Requests - 2 million requests free per month" (based on us-central1 active pricing), aplicada "as a spending based discount using Tier 1 pricing", por conta de faturamento e renovada todo mês — [Cloud Run pricing](https://cloud.google.com/run/pricing). **Conflito:** o Firebase cita 200K CPU-s / 400K GB-s (números da 1ª geração) e o Cloud Run cita 180K / 360K. Usei os números do Cloud Run, que são os que se aplicam à 2ª geração.
- Tiers: "Subject to Tier 2 pricing … southamerica-east1 (Sao Paulo, Brazil)"; us-central1 está no Tier 1 — [Cloud Run pricing](https://cloud.google.com/run/pricing)
- Request-based billing em São Paulo: CPU active **US$ 0,0000336/vCPU-s**, memória active **US$ 0,0000035/GiB-s**, CPU idle (min instance) US$ 0,0000035, **requisições US$ 0,40/milhão**. Em us-central1: US$ 0,000024 / 0,0000025 / 0,40 — [Cloud Run pricing](https://cloud.google.com/run/pricing)
- A cobrança arredonda para cima, em múltiplos de 100 ms. Com concorrência > 1, várias requisições compartilham a CPU e a memória da mesma instância. A saída para a internet usa o Premium Tier, com 1 GiB/mês grátis "within North America". O tráfego para recursos do Google Cloud na mesma região não é cobrado — [Cloud Run pricing](https://cloud.google.com/run/pricing)
- Web push no iOS: o app precisa estar adicionado à tela inicial, com `display: standalone`/`fullscreen` no manifest, iOS/iPadOS ≥ 16.4, e a permissão deve ser pedida dentro do app instalado, após um toque do usuário — [Firebase blog – FCM for Safari](https://firebase.blog/posts/2023/08/fcm-for-safari); [Pushpad](https://pushpad.xyz/blog/ios-special-requirements-for-web-push-notifications); [Netmera](https://user.netmera.com/netmera-user-guide/omnichannel-engagement/web-push/mobile-web-push-for-ios)

### Inferences
- **Cálculo de uma invocação** (premissa: 1 vCPU, 256 MiB, 200–500 ms cobrados, concorrência 1, que é o pior caso): 0,2 s × 0,0000336 + 0,2 × 0,25 × 0,0000035 + 0,0000004 ≈ **US$ 0,0000073** (baixo); 0,5 s → ≈ **US$ 0,0000176** (alto). Ou seja, US$ 7 a 18 por milhão de mensagens antes da cota grátis.
- A cota grátis de ~US$ 6,02 cobre ~0,35–0,8 M mensagens/mês com essa configuração. A concorrência padrão da v2 (80) e a configuração `cpu: 'gcf_gen1'` ou fracionária reduzem bastante o custo efetivo. Os valores acima são um teto conservador.
- **Armadilha:** `minInstances: 1` (para evitar cold start) em São Paulo, com 1 vCPU e 0,25 GiB ociosos o mês todo, custa ≈ 2,63 M s × (0,0000035 + 0,25 × 0,0000035) ≈ **US$ 11,5/mês por função**.
- O trigger onCreate tipicamente lê o documento do destinatário (tokens FCM), o que soma 1 leitura do Firestore por mensagem, e chama a API do FCM. O FCM em si não custa nada.

### Gaps
- Não verifiquei os custos acessórios da implantação de Functions v2 (armazenamento de imagens no Artifact Registry e minutos de Cloud Build). Costumam ser centavos, mas não confirmei os preços atuais.
- O padrão exato de vCPU por memória da v2 (1 vCPU vs fracionário com 256 MiB) não foi confirmado na documentação nesta pesquisa.

## 4. Estimativas mensais para os cenários A, B e C

### Takeaway
Com as premissas abaixo, o chat custa **praticamente zero no cenário A** (US$ 0,02–7/mês, até ~R$ 39). No **cenário B** fica entre **US$ 0,4 e 182/mês (R$ 2–1.000)**. No **cenário C** fica entre **US$ 10 e 1.900/mês (R$ 58–10.400)**. No cenário alto, **o download de anexos responde por ~70% do custo**. Firestore e Functions são secundários quando as consultas são paginadas.

### Cited Findings
- Preços usados (fontes nas seções 1–3): Firestore SP US$ 0,045/0,135 por 100 mil leituras/gravações e US$ 0,135/GiB; egress US$ 0,12/GiB após 10 GiB — [Firestore pricing](https://cloud.google.com/firestore/pricing). GCS SP US$ 0,035/GB, Classe A 0,005/1k, Classe B 0,0004/1k, saída 0,12/GB — [Cloud Storage pricing](https://cloud.google.com/storage/pricing). Cloud Run Tier 2 US$ 0,0000336 vCPU-s, 0,0000035 GiB-s, 0,40/M requisições, cota grátis ≈ US$ 6,02 — [Cloud Run pricing](https://cloud.google.com/run/pricing). FCM grátis — [Firebase pricing](https://firebase.google.com/pricing)

### Inferences

**Modelo de dados assumido:** `conversations/{id}` guarda participantes, lastMessage e contadores. `conversations/{id}/messages/{msgId}` guarda as mensagens. A tela de chat usa `limit(30)` e a lista de conversas usa `limit(20)`.

**Premissas (baixo / alto):**

| Parâmetro | Baixo | Alto |
|---|---|---|
| % de tutores que conversam no mês | 20% | 50% |
| Conversas por tutor ativo/mês | 1 | 2 |
| Dias ativos por conversa | 3 | 6 |
| Mensagens por conversa por dia ativo | 10 | 20 |
| Aberturas de tela por participante por dia ativo | 3 | 6 |
| Mensagens carregadas por abertura | 20 | 30 |
| Docs lidos da lista de conversas por abertura | 5 | 20 |
| Leituras de listener por mensagem (chat + lista dos dois lados) | 2 | 5 |
| Gravações por mensagem (msg + resumo + contador) | 2 | 3 |
| Leitura de tokens pela Function | 1/msg | 1/msg |
| Aberturas da caixa de entrada pelo vet/dia (fora das conversas) | 2 × 10 docs | 5 × 20 docs |
| % de mensagens com anexo | 5% | 15% |
| Tamanho médio do anexo | 300 KB | 1 MB |
| Downloads por anexo, por participante | 1,5 | 3 |
| Tamanho de doc (com índices) | 1 KB | 2 KB |
| Function: tempo cobrado (1 vCPU, 256 MiB, concorrência 1) | 200 ms | 500 ms |

**Fórmulas:** Conversas C = tutores × % × conv. Mensagens M = C × dias × msgs/dia. Aberturas O = C × dias × 2 × aberturas/dia. Leituras = M × (leituras de listener + 1) + O × (msgs carregadas + docs da lista) + vets × caixa de entrada × 30. Gravações = M × gravações/msg. Ao custo do Firestore se descontam 1,5 M leituras e 0,6 M gravações por mês de cota grátis.

**Resultados (US$/mês; BRL a R$ 5,50):**

| Cenário | Mensagens/mês | Leituras | Gravações | Firestore ops | Firestore egress | Storage (anexos) | Functions (líquido) | **Total US$** | **Total R$** |
|---|---|---|---|---|---|---|---|---|---|
| A baixo (50 vets/500 tutores) | 3 mil | 0,08 M | 0,01 M | 0 (cota grátis) | 0 | 0,02 | 0 | **~0,02** | ~0,10 |
| A alto | 60 mil | 2,31 M | 0,18 M | 0,36 | 0 | 6,70 (53 GB baixados) | 0 (bruto 1,06) | **~7,1** | ~39 |
| B baixo (500/10.000) | 60 mil | 1,38 M | 0,12 M | 0 | 0 | 0,37 | 0 (bruto 0,44) | **~0,4** | ~2 |
| B alto | 1,2 M | 44,7 M | 3,6 M | 23,49 | 9,03 (85 GiB) | 134,05 (176 GB enviados, 1.055 GB baixados) | 15,14 | **~182** | ~1.000 |
| C baixo (5.000/100.000) | 600 mil | 13,8 M | 1,2 M | 6,34 | 0,38 | 3,66 | 0 (bruto 4,38) | **~10,5** | ~58 |
| C alto | 12 M | 447 M | 36 M | 248,26 | 101,11 (853 GiB) | 1.340,47 (1,76 TB enviados, 10,5 TB baixados) | 205,63 | **~1.899** | ~10.442 |

**Exemplo da conta (B alto):** C = 10.000 × 0,5 × 2 = 10.000 conversas. M = 10.000 × 6 × 20 = 1,2 M mensagens. O = 10.000 × 6 × 2 × 6 = 720 mil aberturas. Leituras = 1,2 M × 6 + 720 mil × 50 + 500 × 5 × 30 × 20 = 7,2 M + 36 M + 1,5 M = 44,7 M → (44,7 M − 1,5 M) × 0,045/100 mil = US$ 19,4. Gravações = 3,6 M → (3,6 M − 0,6 M) × 0,135/100 mil = US$ 4,05. Anexos: 180 mil × 1 MB = 176 GB enviados e 1.055 GB baixados → 1.055 × 0,12 = US$ 126,6, mais armazenamento de US$ 6,2 e operações de ~US$ 1,3.

**Observações:**
- O armazenamento é **cumulativo**. No C alto, depois de 12 meses haveria ~21 TB de anexos → ~US$ 740/mês só de armazenamento GCS, e ~275 GiB de mensagens no Firestore → ~US$ 37/mês. Retenção, compressão ou migração para Nearline/Coldline depois de N dias (com taxa de recuperação: Nearline US$ 0,01/GB) reduzem esse custo — [Cloud Storage pricing](https://cloud.google.com/storage/pricing).
- Sem anexos, o C alto cairia para ~US$ 560/mês, e o B alto para ~US$ 48/mês.
- Comparado com a cota grátis: o cenário A cabe inteiro no grátis do Firestore e das Functions. O que se paga no A são os anexos, porque o bucket em São Paulo não tem cota grátis. O B baixo também cabe quase todo. O B alto e todo o C passam bastante da cota (no C alto, as leituras são ~300× a cota grátis).
- A faixa baixo–alto é multiplicativa (cerca de 100–200× entre os extremos). Antes de orçar, o dono do SaaS deveria medir no piloto três números: mensagens/conversa, % de mensagens com anexo e downloads por anexo.

### Gaps
- As premissas comportamentais (porcentagem de tutores ativos, mensagens por dia, aberturas de tela) são hipóteses minhas. Não encontrei benchmarks públicos de uso de chat em telemedicina veterinária.
- O câmbio de R$ 5,50 não foi verificado para out/2026.
- Os impostos sobre a fatura do Google Cloud no Brasil não foram levantados.

## 5. Armadilhas de custo (write/read amplification) e RTDB para presença e digitação

### Takeaway
Os maiores riscos são: listeners sem `limit`, uma lista de conversas sem `limit` para vets com milhares de conversas, contadores atualizados a cada mensagem em documentos observados por vários listeners, e indicadores de "digitando…" gravados no Firestore. Para presença e digitação, o Realtime Database cobra por GB baixado (US$ 1/GB após 10 GB/mês) e não por operação, o que costuma sair mais barato. Mas **o RTDB não existe em southamerica-east1**: as únicas regiões são us-central1, europe-west1 e asia-southeast1.

### Cited Findings
- RTDB: armazenamento "$5/GB" (1 GB grátis); download "$1/GB" após "360 MB/day" (~10 GB/mês); "200K per database" conexões simultâneas — [Firebase pricing](https://firebase.google.com/pricing)
- RTDB: "Firebase bills for the data you store in your database and all outbound network traffic at the session layer (layer 5) … Outbound traffic includes connection and encryption overhead". "All traffic to and from your database, including operations denied by security rules, leads to billable costs." "Billing is not affected by the location of your database." Cota grátis de 1 GB e 10 GB/mês mantida no Blaze — [RTDB billing](https://firebase.google.com/docs/database/usage/billing)
- Locais suportados do RTDB: us-central1, europe-west1, asia-southeast1. southamerica-east1 não aparece — [RTDB locations](https://firebase.google.com/docs/database/locations)
- Firestore cobra uma leitura por documento adicionado ou alterado no resultado de cada listener, e cobra a consulta inteira de novo após mais de 30 min desconectado. Offsets cobram os documentos pulados — [Firebase docs – Firestore pricing](https://firebase.google.com/docs/firestore/pricing)

### Inferences
(contas com os preços de São Paulo das seções acima)
- **Chat sem `limit`:** abrir uma conversa com 500 mensagens custa 500 leituras em vez de 30 (16×). No C alto (7,2 M aberturas), isso levaria as leituras de abertura de ~360 M para até ~3,6 bilhões → **~US$ 1.600/mês só em leituras**, contra ~US$ 160.
- **Lista de conversas sem `limit`:** um vet com 2.000 conversas, abrindo a caixa 5×/dia, gera 2.000 × 5 × 30 = 300 mil leituras/mês. Com 5.000 vets são **1,5 bilhão de leituras ≈ US$ 675/mês**, contra ~US$ 7 com `limit(20)`. Agravante: o listener da lista recebe +1 leitura a cada atualização de qualquer conversa do vet.
- **Contadores a cada mensagem:** gravar `unreadCount` e `lastMessage` no documento da conversa e também um total de não lidas em `users/{uid}` adiciona 1–2 gravações por mensagem (C alto: +12–24 M gravações = **+US$ 16–32/mês**). Cada listener ativo nesses documentos soma mais uma leitura. Atualizar o resumo da conversa uma vez por mensagem é aceitável. Evite manter um documento de usuário observado e com contadores duplicados.
- **"Digitando…" no Firestore:** com 2 gravações por mensagem (início e fim) e 1 leitura no lado oposto, o C alto teria 24 M gravações + 24 M leituras ≈ US$ 32 + US$ 11 = **~US$ 43/mês**. Gravando com debounce mais agressivo (a cada tecla ou a cada 2 s), o custo multiplica fácil por 5–10 (US$ 200–400). Há também o limite prático de ~1 gravação/s por documento.
- **"Digitando…" e presença no RTDB:** o mesmo volume (24 M eventos de ~0,3–1 KB entregues, contando overhead) ≈ 7–23 GB → **US$ 0–13/mês** após os 10 GB grátis. A presença com `onDisconnect()` é nativa. O custo é a latência maior (servidor em us-central1, longe do Brasil) e um segundo banco para proteger com regras. Alternativa sem banco: não mostrar "digitando…" ou mostrá-lo só com o chat aberto e com TTL.
- **Reconexões:** apps que voltam do background depois de 30 min pagam a consulta inteira de novo. Manter `limit` baixo na lista e no chat limita esse custo, e a persistência offline ativa evita recobranças em reconexões curtas.
- **Egress de anexos sem cache:** baixar a imagem original a cada renderização, sem `cacheControl` e sem miniatura, é a maior alavanca de custo no cenário alto (ver seção 4).
- Recomendo configurar alertas de orçamento no Cloud Billing desde o início, como as próprias páginas de preços sugerem — [Firestore pricing](https://cloud.google.com/firestore/pricing); [RTDB billing](https://firebase.google.com/docs/database/usage/billing).

### Gaps
- O tamanho real do overhead por evento do RTDB (TLS/WebSocket) não foi medido. A faixa de 0,3–1 KB por evento é estimativa.
- Não verifiquei se o Firestore Enterprise edition, que tem "real-time update units", ficaria mais barato que o Standard para esse padrão de chat em São Paulo. A tabela de preços do Enterprise em SP não foi extraída por completo.
