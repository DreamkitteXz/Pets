# Alternativas prontas ao chat 1:1 veterinário–tutor em Firebase (provedores SaaS e self-hosted)

Data de acesso de todas as fontes: 28/10/2026. Câmbio de referência usado nas conversões: **US$ 1 = R$ 5,50**. Essa taxa é uma premissa e não foi verificada nesta sessão. Antes de decidir, confirme a PTAX do dia e some o IOF e os tributos sobre importação de serviço (ver Gaps).

Faixas de MAU usadas nas simulações: ~550, 10.500 e 105.000.

---

## 1. Preços em 2026: modelo de cobrança, planos grátis/startup, custo em ~550 / 10.500 / 105.000 MAU, mínimos contratuais

### Takeaway
Os SaaS "completos" (Stream, Sendbird, CometChat, TalkJS) cobram um **piso mensal de US$ 239 a 499** (cerca de R$ 1.300 a 2.700) assim que o app vai para produção. A exceção é o Stream, que tem plano grátis/Maker se a empresa for elegível. Os provedores "infra" (Twilio Conversations, PubNub, Ably) cobram por MAU e começam perto de zero. Em ~550 MAU, a opção mais barata é Stream Build/Maker (grátis) ou Twilio (~US$ 17–28). Em 10.500 MAU, TalkJS (~US$ 299) e Stream Start (~US$ 444) ficam próximos de Twilio, PubNub e Ably (~US$ 470–525). Em 105.000 MAU, todos viram "fale com vendas". O preço de tabela vai de ~US$ 3.000 (TalkJS) a ~US$ 9.000 (Stream).

### Cited Findings

**Stream Chat (getstream.io)**
- Planos: Build (grátis), Start (US$ 399/mês no anual ou US$ 499 no mensal), Elevate (US$ 599 no anual ou US$ 675 no mensal) e Enterprise (custom). — [Stream Chat Pricing](https://getstream.io/chat/pricing/)
- Build inclui 1.000 MAU e 100 conexões simultâneas, com "limits apply". Start e Elevate incluem 10.000 MAU e 500 conexões simultâneas. O excedente custa **US$ 0,09 por MAU** e **US$ 0,99 por conexão simultânea**. — [Stream Chat Pricing](https://getstream.io/chat/pricing/)
- Start armazena até 5M mensagens e Elevate até 10M. O excedente custa US$ 5 por 1M mensagens. Start inclui 2M chamadas de API por mês e Elevate 10M; depois disso, US$ 7 por 1M. — [Stream Chat Pricing](https://getstream.io/chat/pricing/)
- O CDN de imagens e arquivos é cobrado à parte em todos os planos: US$ 0,17/GB de banda, US$ 0,07/GB de armazenamento e US$ 5,80 por 1.000 imagens redimensionadas. — [Stream Chat Pricing](https://getstream.io/chat/pricing/)
- **Conta Maker:** a página dedicada exige no máximo 5 pessoas no time, menos de US$ 100k de funding e menos de US$ 10k de receita mensal. O Chat vem no plano Start modificado para **2.000 MAU e 100 conexões simultâneas**, com limites rígidos ("sem surpresas na fatura"). Há também crédito de US$ 100/mês para AI Moderation. A disponibilidade é limitada e a conta passa por aprovação. — [Stream Maker Account](https://getstream.io/maker-account/)
- A página de preços descreve o Maker de outro jeito: "menos de 5 membros" e "menos de US$ 10k de receita mensal", com crédito de US$ 100/mês. Ela não menciona o teto de funding, e "menos de 5" difere de "5 ou menos". — [Stream Chat Pricing](https://getstream.io/chat/pricing/) vs. [Maker Account](https://getstream.io/maker-account/)

**Sendbird**
- Free trial: até 1.000 MAU e 20 conexões simultâneas, "sem overage permitido". Starter custa US$ 349/mês no anual ou US$ 399 no mensal, com 5K MAU. Pro custa US$ 499 no anual ou US$ 599 no mensal, com 5K MAU. Enterprise é custom. — [Sendbird Chat Pricing](https://sendbird.com/pricing/chat)
- Conexões simultâneas são limitadas a 5% do MAU contratado. Acima do limite de MAU "you will be charged an overage fee", **sem valor unitário publicado**. — [Sendbird Chat Pricing](https://sendbird.com/pricing/chat)
- Mensagens são ilimitadas e a retenção padrão é de **6 meses**; retenção estendida só no Enterprise. — [Sendbird Chat Pricing](https://sendbird.com/pricing/chat)
- O FAQ cita um plano Developer grátis, mas sob o título "Latest Sendbird pricing (June, 2021)". A informação pode estar desatualizada. — [Sendbird Chat Pricing](https://sendbird.com/pricing/chat)

**CometChat**
- Build custa US$ 0, mas serve só para desenvolvimento: 100 usuários, 25 conexões simultâneas e todas as features. É preciso assinar um plano pago para entrar em produção. — [CometChat Pricing](https://www.cometchat.com/pricing)
- Basic custa US$ 239/mês e Advanced US$ 359/mês, ambos no anual. O MAU incluído aparece como "as per tier", **sem número publicado** no texto extraído. O excedente custa US$ 0,10 por MAU (cai em tiers maiores) e US$ 1 por conexão simultânea. A concorrência incluída é 5% do MAU. — [CometChat Pricing](https://www.cometchat.com/pricing)
- O Enterprise começa em 10k MAU, via vendas, sem overage e com 10% de concorrência incluída. A retenção de mensagens é de 6 meses em todos os planos, extensível com custo extra. Armazenamento de mensagens e arquivos é "Unlimited". — [CometChat Pricing](https://www.cometchat.com/pricing)

**TalkJS**
- Basic custa **US$ 279/mês com 10.000 MAU**, e cada MAU extra custa US$ 0,04. Growth custa **US$ 569/mês com 25.000 MAU**, e cada MAU extra custa US$ 0,03. Enterprise é custom. — [TalkJS Pricing](https://talkjs.com/pricing/)
- O modo de desenvolvimento é grátis por tempo indeterminado. Produção exige cartão. A concorrência não tem limite rígido, com fair use de cerca de 10% do MAU. Cada assinatura (AppID) cobre um site ou app. A retenção de mensagens é ilimitada. — [TalkJS Pricing](https://talkjs.com/pricing/)

**Twilio Conversations**
- Faixas por usuário ativo mensal: até 200 é grátis; 201–5.000 custa US$ 0,05; 5.001–10.000 custa US$ 0,0475; 10.001–20.000 custa US$ 0,045. **Acima de 20.000, é preciso falar com vendas.** Mídia armazenada custa a partir de US$ 0,25/GB/mês. A página informa "current as of August 2026" e **não traz aviso de descontinuação**. — [Twilio Conversations API pricing](https://www.twilio.com/en-us/messaging/pricing/conversations-api)
- A página não diz se cada faixa é marginal (só os usuários dentro dela pagam aquele valor) ou se vale para todos os usuários. — [Twilio Conversations API pricing](https://www.twilio.com/en-us/messaging/pricing/conversations-api)
- Segundo a Twilio, um usuário conta como "ativo" quando faz login num SDK front-end, é adicionado a uma conversa ou participa dela, ou tem o registro editado. Fontes de terceiros usam definições diferentes. — [Twilio pricing (busca)](https://www.twilio.com/en-us/messaging/pricing/conversations-api); [Telphi (terceiro)](https://www.telphiconsulting.com/blog/twilio-conversations-api-pricing)

**PubNub (opcional)**
- Free custa US$ 0 até 200 MAU. Starter custa US$ 98/mês com 1.000 MAU. O Pro tem dois tiers: Tier 1 (até 10K MAU) custa US$ 130 + US$ 0,04/MAU, com teto de US$ 500; Tier 2 (10K–50K MAU) custa US$ 500 + US$ 0,035 por MAU adicional. Os termos do Pro são definidos em contrato. — [PubNub Pricing](https://www.pubnub.com/pricing); [PubNub pricing docs](https://www.pubnub.com/docs/pricing/overview)
- Um terceiro cita Starter "a partir de US$ 49", o que conflita com o site oficial. — [frontdeskreview (terceiro)](https://frontdeskreview.com/software/chat-api/pubnub/)

**Ably Chat (opcional)**
- O modelo por MAU custa **US$ 0,05 por usuário**, podendo cair até US$ 0,01 com volume. Há também um modelo alternativo por consumo (mensagens, minutos de canal e minutos de conexão). — [Ably pricing docs](https://ably.com/docs/pricing)
- Pelo comparativo do PubNub, o consumo no Ably custa US$ 2,50 por 1M mensagens, US$ 1 por 1M minutos de canal e US$ 1 por 1M minutos de conexão. Trata-se de material de concorrente. — [PubNub vs Ably](https://www.pubnub.com/compare/ably/)

### Simulação de custo mensal (preço de tabela, sem descontos, sem impostos BR)

| Provedor | ~550 MAU | 10.500 MAU | 105.000 MAU |
|---|---|---|---|
| **Stream** | US$ 0 no Build (1.000 MAU) ou no Maker (2.000 MAU), se elegível | Start anual: US$ 399 + 500 × 0,09 = **US$ 444** (~R$ 2.442). No mensal, US$ 544 (~R$ 2.992) | US$ 399 + 95.000 × 0,09 = **US$ 8.949** (~R$ 49.220) de tabela; na prática, Enterprise via vendas |
| **Sendbird** | Free trial (1.000 MAU, 20 simultâneos; "trial", não está claro se pode ir a produção) ou Starter **US$ 349** (~R$ 1.920) | Não publicado: os planos de 5K não têm valor de overage informado. **Contate vendas** | Enterprise, **contate vendas** |
| **CometChat** | Basic **US$ 239** (~R$ 1.315) no anual; o Build não vai a produção | Não calculável: MAU incluído por tier não publicado; overage de US$ 0,10/MAU | Enterprise, **contate vendas** |
| **TalkJS** | Basic **US$ 279** (~R$ 1.535) | US$ 279 + 500 × 0,04 = **US$ 299** (~R$ 1.645) | Growth: US$ 569 + 80.000 × 0,03 = **US$ 2.969** (~R$ 16.330); Basic daria US$ 4.079; Enterprise provável |
| **Twilio Conversations** | Faixa marginal: 350 × 0,05 = **US$ 17,50** (~R$ 96). Sem faixa marginal: US$ 27,50 | Faixa marginal ≈ **US$ 500** (~R$ 2.750). Sem faixa marginal: ~US$ 472,50. Mídia à parte | > 20k exige vendas; a US$ 0,045 linear daria ~US$ 4.725 (indicativo) |
| **PubNub** | Starter **US$ 98** (~R$ 539) | Tier 2: US$ 500 + 500 × 0,035 = **US$ 517,50** (~R$ 2.846) | > 50k exige contrato / vendas |
| **Ably** | 550 × 0,05 = **US$ 27,50**; mínimo/base do plano não verificado | **US$ 525** (~R$ 2.888) | **US$ 5.250** de tabela (até ~US$ 1.050 se chegar a US$ 0,01 com volume) |

### Inferences
- Para um SaaS veterinário brasileiro no início (~550 MAU), a **Conta Maker do Stream** é a única opção "completa" com custo zero em produção. O risco: a aprovação é discricionária e a conta é perdida quando o time passa de 5 pessoas ou a receita passa de US$ 10k/mês. Depois disso, o salto é direto para ~US$ 399–499/mês.
- Os SaaS completos têm um **piso de ~R$ 1.300–2.700/mês** que provavelmente pesa muito mais que o custo de Firestore na escala de centenas a poucos milhares de usuários. Em 10.500 MAU, TalkJS é o mais barato entre os completos. Em 105k, todos dependem de negociação.
- A conta de MAU num chat veterinário 1:1 inclui tutores **e** veterinários. Usuários que só abrem o app (login no SDK) também podem contar como ativos: no Twilio, o login no SDK já conta. Por isso, conectar o SDK de chat só quando o usuário abre o chat reduz o MAU faturado.
- Sendbird e CometChat têm retenção padrão de 6 meses. Para histórico clínico de conversas, isso é um problema: vira custo extra ou exige exportação periódica.

### Gaps
- MAU incluído por tier do CometChat e preço de overage do Sendbird acima de 5K: não publicados no texto extraído (provavelmente aparecem num slider). **Contate vendas.**
- Se o Build do Stream (grátis, 1.000 MAU) pode rodar em produção comercial: a página diz "limits apply", sem detalhes. Não verifiquei.
- Mínimos contratuais de Enterprise (volume anual mínimo) não são publicados por nenhum fornecedor.
- O câmbio de R$ 5,50 não foi verificado. Não pesquisei IOF sobre cartão internacional nem tributação de importação de serviço (PIS/COFINS-importação, ISS, CIDE, IRRF). Isso pode adicionar uma porcentagem relevante ao custo efetivo; consulte um contador.
- A "Ably Chat" como produto específico pode ter pacotes próprios. Só verifiquei o modelo genérico por MAU da plataforma Ably.

---

## 2. Cobertura de funcionalidades (1:1, leitura, digitação, presença, anexos, push, busca, moderação, retenção/deleção, webhooks, UI kit React)

### Takeaway
Stream, Sendbird, CometChat e TalkJS cobrem praticamente tudo o que um chat 1:1 precisa e têm UI pronta. As diferenças estão em **qual plano libera busca e webhooks** e na **retenção**. Twilio, PubNub e Ably são mais "infra": exigem montar mais UI e lógica.

### Cited Findings
- **Stream:** moderação avançada e filtros, papéis de moderador, flagging, filtro de palavrões, pre-send hooks e mute/ban vêm em todos os planos. Webhooks e push também estão em todos os planos. "Advanced Search" aparece listado só no Elevate. AI Moderation é add-on só no Enterprise. Multi-tenancy e HIPAA ficam no Elevate e no Enterprise. — [Stream Chat Pricing](https://getstream.io/chat/pricing/)
- **Sendbird:** os "messaging essentials" incluem indicador de digitação, confirmação de leitura, push e UIKit. O Pro adiciona tradução, exportação de dados, moderação de imagem, **busca de mensagens, automoderação e webhooks**. Ou seja, no Starter não há busca nem webhooks. Arquivos são criptografados com AES256. Data Export é add-on no Enterprise. — [Sendbird Chat Pricing](https://sendbird.com/pricing/chat)
- **CometChat:** o Basic tem chat rico, push e moderação básica. O Advanced adiciona moderação por regras com IA, notificações por e-mail/SMS, **busca avançada**, tradução e HIPAA/BAA. A tabela mostra busca em conversas e detalhes de leitura em grupos como indisponíveis no Basic. Arquivos e imagens têm armazenamento "Unlimited". — [CometChat Pricing](https://www.cometchat.com/pricing)
- **TalkJS:** todos os planos têm UI customizável, notificações por e-mail, SMS e push, resposta por e-mail, transferência de arquivos, localização, mensagens de voz, mascaramento de contato e retenção ilimitada. Webhooks: Basic 1, Growth 3, Enterprise 3. **A busca em mensagens e conversas parece ser só do Growth e do Enterprise** (a tabela extraída é ambígua). — [TalkJS Pricing](https://talkjs.com/pricing/)
- **Twilio Conversations:** a página de preços cobre só usuário ativo e mídia (US$ 0,25/GB/mês). SMS e WhatsApp são cobrados à parte, mas podem compor a mesma conversa. — [Twilio Conversations API pricing](https://www.twilio.com/en-us/messaging/pricing/conversations-api)

### Inferences
- O "mascaramento de contato" do TalkJS é relevante para um marketplace vet–tutor porque pode bloquear troca de telefone e e-mail e evitar desintermediação. O Stream tem algo semelhante ("platform circumvention"), mas como add-on de IA só no Enterprise.
- Pelo que conheço dessas plataformas (**não verificado nesta sessão**), Stream (stream-chat-react), Sendbird (UIKit React), CometChat (React UI Kit) e TalkJS (@talkjs/react) têm UI React pronta. Twilio, PubNub e Ably dependem mais de componentes próprios. Recibos de leitura, digitação e presença são nativos nos quatro completos.

### Gaps
- Não verifiquei nas docs de cada fornecedor: limites de tamanho por anexo, suporte a web push (vs. só FCM/APNs), APIs de deleção e expurgo (hard delete) de mensagens e de usuários (importante para LGPD) e o UI kit oficial de Twilio, PubNub e Ably.

---

## 3. Integração com Firebase Auth, sincronização de usuários, Firebase Extensions e lock-in/exportação

### Takeaway
O padrão em todos é o mesmo: uma **Cloud Function** valida o ID token do Firebase e devolve um token do provedor (JWT assinado com a chave secreta do provedor). O Stream é o único com **Firebase Extension oficial**, que sincroniza usuários e gera tokens. O lock-in é real: exportar histórico em lote é recurso de plano mais alto (no Sendbird, Pro ou add-on).

### Cited Findings
- **Extension "Authenticate with Stream Chat"** (publicada pela Stream, Apache-2.0, v0.2.0 na listagem): sincroniza os usuários do Firebase Auth com o Stream e cria e revoga tokens. Ela usa Cloud Functions, Secret Manager e Auth, e exige o plano **Blaze**. Criação e exclusão de usuários no Firebase refletem automaticamente no Stream, e há uma função pronta para gerar token. — [Firebase Extensions Hub – Stream Auth Chat](https://firebase.google.cn/products/extensions/stream-auth-chat); [Stream blog – Firebase extensions](https://getstream.io/blog/stream-firebase-extensions/); [Stream iOS demo](https://getstream.io/blog/firebase-extension-ios-demo/)
- O Stream tem um guia oficial de geração de token com Firebase e Cloud Functions. — [Stream – Token generation with Firebase](https://getstream.io/chat/docs/sdk/flutter/guides/token-generation-with-firebase/)
- **Sendbird:** Data Export fica no Pro, e no Enterprise "some features, such as Data Export, are sold as add-ons". — [Sendbird Chat Pricing](https://sendbird.com/pricing/chat)
- **TalkJS:** a REST API documentada cobre "Start a conversation", "Send a message" e "Create or update a user". A página índice não detalhou exportação nem deleção. — [TalkJS Docs](https://talkjs.com/docs/)

### Inferences
- Esforço estimado: Stream com a Extension leva cerca de 1–2 dias para autenticação e sincronização. Os outros pedem uma Cloud Function de emissão de token, mais um trigger `onCreate`/`onDelete` de usuário, cerca de 1–3 dias. O resto do esforço (UI, regras de quem pode falar com quem e vínculo do chat à consulta) é parecido entre fornecedores, e muito menor que construir do zero em Firestore.
- A versão 0.2.0 da Extension e a menção a "email/password" na listagem sugerem que ela é pouco mantida. Valide se funciona com os provedores de login do projeto e com o Node runtime atual antes de depender dela.
- Para reduzir lock-in, mantenha no Firestore os metadados do vínculo vet–tutor (quem conversa com quem, qual consulta) e use webhooks para espelhar as mensagens que precisam de guarda (por exemplo, prontuário).

### Gaps
- Não verifiquei endpoints de exportação completa em Stream, CometChat e TalkJS, nem formatos e custos. Não encontrei Firebase Extensions oficiais de Sendbird, CometChat, TalkJS ou Twilio (a busca focou no Stream).

---

## 4. Opções self-hosted (Matrix/Synapse ou Conduit, Rocket.Chat, Mattermost): licença, infraestrutura em São Paulo, operação e autenticação

### Takeaway
O self-hosted elimina a cobrança por MAU, mas coloca no time a operação (atualizações, backups, segurança, push mobile). Além disso, Rocket.Chat e Mattermost são ferramentas de **colaboração de equipes**, não SDKs de chat embutível para clientes finais. O Matrix/Synapse é o mais adequado tecnicamente (protocolo aberto, login JWT), mas exige construir ou adaptar a UI no React.

### Cited Findings
- **Rocket.Chat:** a página de preços atual mostra só os segmentos Commercial ("Get pricing"), Government e Defense, sem preço por usuário. Há uma opção "free self-managed workspace", via "Try Starter", sem limite de usuários informado nesse texto. — [Rocket.Chat Pricing](https://www.rocket.chat/pricing)
- Buscas e fontes anteriores trazem Starter grátis até 50 usuários (self-managed, 1 workspace) e Pro a US$ 8/usuário/mês no anual. Em 2023 o limite do Starter era de 25 usuários. **Isso conflita com a página oficial atual**, que não exibe esses valores. — [Rocket.Chat forum – Starter](https://forums.rocket.chat/t/introducing-the-starter-plan-free-access-to-premium-features-for-limited-scale-use/18736); [Emitrr (terceiro)](https://emitrr.com/blog/rocket-chat-pricing/)
- **Mattermost:** a Team Edition é open source (MIT), roda como binário Linux com PostgreSQL. Na v11, o limite de usuários ativados caiu de 1.000 para **250** (relato no fórum oficial). Sem licença, a Enterprise Edition roda como "Entry", que limita o histórico visível a **10.000 mensagens** no servidor. Terceiros discordam desses números. — [Mattermost Editions](https://docs.mattermost.com/product-overview/editions-and-offerings); [Fórum Mattermost – limite 1.000→250](https://forum.mattermost.com/t/when-was-the-1-000-user-limit-first-applied-to-the-free-self-hosted-team-edition/25425); [Gigazine – limite 10k mensagens](https://gigazine.net/gsc_news/en/20251226-mattermost-message-limit)
- **Synapse (Matrix):** tem login JWT nativo (`org.matrix.login.jwt`), configurado em `jwt_config` (secret e algorithm; o exemplo usa HS256). O `sub` vira o localpart do usuário, e `iss` e `aud` podem ser validados. Instalação com `pip install synapse[jwt]` (Authlib). — [Synapse JWT docs](https://element-hq.github.io/synapse/latest/jwt.html)
- O Synapse também aceita um provedor OIDC direto. O Matrix Authentication Service (MAS) é o novo provedor OAuth2/OIDC (MSC3861). Uma instalação com MAS precisa de um PostgreSQL para cada serviço. — [etke.cc – Synapse SSO](https://etke.cc/help/extras/synapse-sso); [MAS repo](https://redirect.github.com/element-hq/matrix-authentication-service); [Railway MAS+Synapse](https://railway.com/deploy/mas-and-synapse)
- O consumo de memória do Synapse acompanha o número e o tamanho das salas, não a quantidade de usuários. Muitas salas 1:1 pequenas pesam menos que poucas salas públicas grandes. — [Railway – Synapse](https://railway.com/deploy/synapse)
- **Infraestrutura:** um plano Lightsail de 2 GB / 2 vCPU custa US$ 12/mês (~R$ 66), mas o preço específico de São Paulo não foi confirmado. Banco, snapshots e transferência são cobrados à parte. — [vpsbenchmarks – Lightsail 2GB](https://www.vpsbenchmarks.com/hosters/amazon_lightsail/plans/2gb-2cores); [cloudburn – Lightsail 2026](https://cloudburn.io/blog/amazon-lightsail-pricing)

### Inferences
- Estimativa de infraestrutura em pequena escala (centenas a poucos milhares de usuários), sem verificação: **VM de 2–4 GB em São Paulo, ~US$ 12–40/mês, mais backup e storage de mídia, ~US$ 5–15/mês**. Ou seja, ~R$ 100–300/mês. As regiões de São Paulo (AWS sa-east-1, GCP southamerica-east1) costumam ser mais caras que as dos EUA. O custo dominante, porém, é o tempo de operação: patches, monitoramento, TLS, backups testados e resposta a incidentes. Algumas horas por mês, mais o risco de indisponibilidade sem SLA.
- **Integração com Firebase Auth:** o ID token do Firebase é um JWT RS256. O exemplo do Synapse usa HS256 com segredo compartilhado, então o caminho mais simples é uma Cloud Function que valida o ID token e emite um JWT HS256 próprio para o Synapse. Rocket.Chat e Mattermost normalmente integram via OAuth/SAML/SSO. Não verifiquei se o Firebase Auth funciona direto como provedor OIDC para eles; ele não expõe um fluxo OIDC completo.
- Push mobile em self-hosted precisa de um gateway próprio, como o Sygnal no Matrix ou o push proxy do Rocket.Chat ou do Mattermost. Isso aumenta a carga operacional.
- Os limites de 250 usuários (Mattermost Team) e de 50 usuários (Rocket.Chat Starter) inviabilizam o uso gratuito para **tutores como usuários**. Essas ferramentas só fazem sentido para chat interno da clínica.
- O Conduit/conduwuit (homeserver Matrix em Rust, mais leve) não foi pesquisado nesta sessão.

### Gaps
- Preço oficial atual de Rocket.Chat Pro/Enterprise (a página só mostra "Get pricing"), requisitos mínimos oficiais de hardware do Synapse/MAS, preço exato de VM em São Paulo (Lightsail, EC2, GCE) e Conduit/conduwuit.

---

## 5. Conformidade com a LGPD: DPA, suboperadores e localização dos dados

### Takeaway
**Nenhum dos SaaS pesquisados oferece região no Brasil ou na América do Sul** por padrão. Os dados vão para EUA, UE ou Ásia, o que configura transferência internacional pela LGPD (art. 33). Sendbird e TalkJS publicam DPA e lista de suboperadores. Um stack dedicado em AWS São Paulo talvez exista via Enterprise (Stream, Sendbird, CometChat), mas não está confirmado e envolve vendas. O self-hosted em São Paulo é o único caminho garantido de dados no Brasil.

### Cited Findings
- **Stream:** a página de preços não lista regiões; fala em Global Edge Network, "dedicated regional servers" no Enterprise e um add-on "Dedicated Region Stack". Artigos de suporte citam US East, EU West, Singapura, Sydney, Tóquio e Mumbai, **sem São Paulo**. O Stream diz montar stack dedicado em qualquer região AWS que tenha os serviços necessários. — [Stream Chat Pricing](https://getstream.io/chat/pricing/); [Stream support – regiões AWS](https://support.getstream.io/hc/en-us/articles/360041490794); [Stream multi-region docs](https://getstream.io/chat/docs/multi_region)
- **Sendbird:** 9 regiões AWS (Oregon, N. Virginia, Canadá central, Frankfurt, Mumbai, Seul, Singapura, Tóquio, Sydney), **sem América do Sul**. Servidores dedicados privados podem rodar em qualquer região AWS exceto China, o que inclui potencialmente sa-east-1. — [Sendbird Chat Pricing](https://sendbird.com/pricing/chat)
- **Sendbird DPA v3.0:** autorização geral para suboperadores, com aviso de **30 dias** pelo dashboard; o remédio do cliente em caso de objeção é limitado. A v2.0 diz que a Sendbird responde integralmente pelos suboperadores. A lista pública está em sendbird.com/sub-processors (atualizada em 08/07/2026). **Não encontrei adendo específico de LGPD.** — [Sendbird DPA v3.0](https://get.sendbird.com/rs/047-LOL-803/images/sendbird-data-processing-agreement-for-customers-v-3-0.pdf); [Sendbird Sub-processors](https://sendbird.com/sub-processors)
- **CometChat:** permite escolher a região mais próxima e oferece deploy dedicado em região AWS à escolha como add-on Enterprise. As regiões padrão não foram listadas. — [CometChat Pricing](https://www.cometchat.com/pricing); [CometChat help – região](https://help.cometchat.com/hc/en-us/articles/33671240417435-How-can-I-change-the-region-of-my-app)
- **TalkJS:** por padrão, armazena todos os dados de usuários, conversas e mensagens **na UE**, em servidores DigitalOcean. Tem DPA público, que permite suboperadores com notificação e direito de objeção ou rescisão. A empresa é certificada ISO 27001. Servidores dedicados e on-premise/private cloud existem no Enterprise. — [TalkJS Subprocessors](https://talkjs.com/resources/subprocessors/); [TalkJS DPA](https://talkjs.com/talkjs_dpa.pdf); [TalkJS Pricing](https://talkjs.com/pricing/)

### Inferences
- Para a LGPD, hospedar na UE (TalkJS, Stream EU West, Sendbird Frankfurt) facilita a justificativa de transferência internacional, porque o GDPR é um regime equivalente. Mesmo assim, é preciso cláusulas contratuais (a ANPD publicou cláusulas-padrão em 2024; **não verificado nesta sessão**), atualizar a política de privacidade e mapear os suboperadores.
- Conversas vet–tutor podem conter dados de saúde **animal**. Isso não é dado sensível pela LGPD (que trata de pessoas naturais), mas nome, telefone e endereço do tutor são dados pessoais. Mantenha a minimização: não sincronize CPF nem endereço no perfil de usuário do chat.
- O próprio Firebase/Firestore já pode ficar em southamerica-east1. Essa é uma vantagem de conformidade da solução própria frente a qualquer SaaS sem região no Brasil.

### Gaps
- DPA e lista de suboperadores de Stream, CometChat, Twilio, PubNub e Ably não foram consultados nesta sessão. Não confirmei se algum fornecedor aceita formalmente stack dedicado em AWS São Paulo nem o custo disso (sempre via vendas e Enterprise). Também não verifiquei as cláusulas-padrão da ANPD.
