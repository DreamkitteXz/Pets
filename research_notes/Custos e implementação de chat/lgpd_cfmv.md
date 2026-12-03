# Requisitos legais e regulatórios (Brasil) para chat veterinário–tutor em SaaS veterinário: LGPD, CFMV (telemedicina e prontuário) e Marco Civil

> Aviso: estas notas são informativas, não são parecer jurídico. Foram compiladas em 28/10/2026 a partir de fontes públicas. Antes de publicar os textos finais (termos, política, telas de consentimento), um advogado especializado em proteção de dados ou direito veterinário deve validá-los. Os artigos da LGPD e do Marco Civil citados abaixo vêm do texto da lei no Planalto e do conhecimento prévio do pesquisador. Nesta sessão, as páginas do Planalto não foram reabertas, então vale conferir a redação exata.

## 1. LGPD (Lei 13.709/2018): bases legais, papéis, direitos, incidentes, transferência internacional e retenção

### Takeaway
As mensagens do chat são dados pessoais do tutor: nome, telefone, conteúdo, metadados e, indiretamente, endereço e hábitos. Os dados do animal sozinhos não são dados pessoais, mas passam a ser quando vinculados ao tutor. A base legal natural é a execução de contrato (art. 7º, V), complementada pelo cumprimento de obrigação regulatória (art. 7º, II), porque o CFMV obriga a guardar o prontuário. O consentimento só deve ser usado para finalidades acessórias, como marketing ou uso de conteúdo para treinar ou analisar.

A plataforma precisa definir com clareza:
- se é **operadora** da clínica ou do veterinário (modelo "ferramenta da clínica"), ou
- se é **controladora** própria dos dados de conta do tutor (modelo "app do tutor").

A plataforma também precisa:
- firmar contrato de tratamento (DPA) com as clínicas e com subprocessadores;
- notificar incidentes à ANPD em 3 dias úteis (Res. CD/ANPD 15/2024);
- cobrir a transferência internacional para o Google/Firebase com as cláusulas-padrão da ANPD (Res. CD/ANPD 19/2024), cujo prazo de adequação terminou em 23/08/2025.

### Cited Findings

**Fundamentos e bases legais**
- A LGPD define dado pessoal como "informação relacionada a pessoa natural identificada ou identificável" (art. 5º, I). Dado pessoal sensível inclui dado "referente à saúde" da pessoa natural (art. 5º, II). Controlador é quem toma as decisões sobre o tratamento (art. 5º, VI), e operador é quem trata em nome do controlador (art. 5º, VII) — [LGPD, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- O art. 7º lista as bases legais para dados não sensíveis, entre elas:
  - consentimento (I);
  - cumprimento de obrigação legal ou regulatória (II);
  - execução de contrato a pedido do titular (V);
  - exercício regular de direitos em processo (VI);
  - legítimo interesse (IX), que exige teste de balanceamento e transparência conforme o art. 10.
  - Fonte: [LGPD, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- O consentimento deve ser livre, informado, inequívoco e para finalidade determinada (art. 5º, XII; art. 8º), e pode ser revogado a qualquer tempo (art. 8º, §5º) — [LGPD, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)

**Princípios e direitos do titular**
- O art. 6º estabelece os princípios de finalidade, adequação, necessidade (minimização), transparência, segurança, prevenção e responsabilização — [LGPD, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- O art. 18 dá ao titular os direitos de:
  - confirmação e acesso (I e II);
  - correção (III);
  - anonimização, bloqueio ou eliminação de dados desnecessários (IV);
  - portabilidade (V);
  - eliminação dos dados tratados com consentimento (VI);
  - informação sobre compartilhamento (VII);
  - revogação do consentimento (IX).
  - Fonte: [LGPD, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- O art. 16 autoriza conservar dados após o fim do tratamento para cumprir obrigação legal ou regulatória (I), entre outras hipóteses. É o que permite negar a eliminação de mensagens que integram o prontuário durante o prazo de guarda do CFMV — [LGPD, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)

**Obrigações dos agentes de tratamento**
- O controlador e o operador devem manter registro das operações de tratamento (art. 37) — [LGPD, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- O operador trata segundo as instruções do controlador (art. 39) e responde solidariamente se descumprir a lei ou essas instruções (art. 42, §1º, I) — [LGPD, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- O controlador deve indicar um encarregado (DPO) (art. 41). A Res. CD/ANPD 2/2022 flexibiliza essa e outras obrigações para agentes de pequeno porte e dobra seus prazos — [LGPD, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm); [Mattos Filho, Res. 15/2024](https://www.mattosfilho.com.br/unico/regulamento-incidente-seguranca/)
- Os agentes devem adotar medidas de segurança técnicas e administrativas (art. 46) e comunicar à ANPD e ao titular os incidentes que possam acarretar risco ou dano relevante (art. 48) — [LGPD, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)

**Incidentes de segurança (Res. CD/ANPD 15/2024)**
- A resolução regulamenta o art. 48 e foi publicada em 26/04/2024.
- A comunicação à ANPD deve ser feita em 3 dias úteis, contados de quando o controlador toma conhecimento de que o incidente afetou dados pessoais (art. 6º).
- A comunicação pode ser complementada em até 20 dias úteis.
- Os prazos são em dobro para agentes de pequeno porte.
- Fontes: [Mattos Filho](https://www.mattosfilho.com.br/unico/regulamento-incidente-seguranca/); [DOU, texto oficial](https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-15-de-24-de-abril-de-2024-556243024)
- Há divergência entre as fontes sobre a comunicação aos titulares:
  - uma tabela secundária indica 3 dias úteis (art. 9º), com mais 3 dias úteis para declarar à ANPD que a comunicação foi feita (art. 9º, §4º);
  - outra análise fala em "sem demora injustificada", sem prazo fixo.
  - Conferir no DOU. Fontes: [Confidata](https://confidata.com.br/blog/comunicacao-incidente-seguranca-anpd); [Legisweb, Res. 15/2024](https://www.legisweb.com.br/legislacao/?id=458235)

**Transferência internacional**
- A LGPD só permite transferir dados para fora do Brasil nas hipóteses do art. 33, entre elas país adequado (I) e cláusulas-padrão contratuais (II, "b") — [LGPD, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- A Res. CD/ANPD 19/2024 aprovou o Regulamento de Transferência Internacional e o texto das cláusulas-padrão (CCPs), que estão no Anexo II e devem ser adotadas sem alteração.
  - O prazo para incorporar as CCPs aos contratos venceu em 23/08/2025.
  - Depois dessa data, cláusulas contratuais só valem como mecanismo se forem as CCPs ou cláusulas específicas aprovadas pela ANPD.
  - Fontes: [Lefosse](https://lefosse.com/noticias/transferencia-internacional-de-dados-prazo-para-adocao-das-clausulas-padrao-da-anpd-se-encerra-em-23-de-agosto/); [Mattos Filho (EN)](https://www.mattosfilho.com.br/en/unico/dpas-contractual-clauses/); [Baker McKenzie](https://insightplus.bakermckenzie.com/bm/data-technology/brazil-data-protection-authority-publishes-regulation-on-international-transfer-of-personal-data-and-standard-contratual-clauses)
- A Res. CD/ANPD 32, de 26/01/2026, reconheceu a União Europeia como destino adequado (art. 33, I). Os EUA não foram reconhecidos, então para eles continua sendo necessário usar as CCPs ou outro mecanismo. Em fevereiro de 2026, a UE era o único destino reconhecido — [Legismap, Res. 32/2026](https://legismap.com.br/leis-e-normas/resolucao-anpd-n-032-de-26-01-2026); [Pinheiro Guimarães](https://pinheiroguimaraes.com.br/publicacoes/decisao-de-adequacao-mutua-entre-brasil-e-europa-beneficia-empresas-e-individuos-ao-reconhecer-a-equivalencia-entre-lgpd-e-gdpr/); [Confidata, atualização 2026](https://confidata.com.br/blog/transferencia-internacional-dados-atualizacao-anpd-2026)
- Uma fonte menciona uma retificação de 18/08/2025 ao texto da Res. 19 — [Confidata](https://confidata.com.br/blog/transferencia-internacional-dados-atualizacao-anpd-2026)
- A ANPD colocou o envio de dados ao exterior no radar fiscalizatório — [Migalhas](https://www.migalhas.com.br/quentes/449475/envio-de-dados-ao-exterior-esta-no-radar-fiscalizatorio-da-anpd)

**Firebase / Google**
- Os Firebase Data Processing and Security Terms dizem que os dados do cliente "may be processed in any country in which Google or its Subprocessors maintain facilities" (§10.1). Outros pontos:
  - a Google notifica incidentes "promptly" (§7.2.1);
  - a lista de subprocessadores fica em firebase.google.com/terms/subprocessors (§11.2);
  - a Google avisa com 30 dias de antecedência quando entra um novo subprocessador (§11.4);
  - os dados são excluídos ao fim do contrato em até 180 dias (§6.2).
  - O documento não menciona Brasil, LGPD, ANPD nem as CCPs brasileiras; o único adendo não europeu é o dos EUA.
  - Fonte: [Firebase DPST](https://firebase.google.com/terms/data-processing-terms)
- A Google tem um "LGPD Processor Addendum" em business.safety.google, de 2020, que trata a Google como operadora. Esse adendo não cita a Res. 19/2024 e não deixa claro se cobre o Firebase; o domínio indica que é voltado a produtos de anúncios — [Google LGPD Processor Addendum](https://business.safety.google/processorterms/lgpd/)

### Inferences
**Pets e dados pessoais**
- O conteúdo clínico sobre o animal não é dado sensível na LGPD, porque o art. 5º, II fala de saúde da pessoa natural.
- Mesmo assim, ele é dado pessoal do tutor quando vinculado à conta dele. Uma mensagem do tutor também pode revelar dados sensíveis dele próprio, como saúde ou religião, e o chat deve ser tratado com cuidado equivalente.

**Papéis**
- **Modelo B2B (a clínica contrata a plataforma e convida seus tutores):** a clínica ou o veterinário é controlador do conteúdo clínico, e a plataforma é operadora. Isso exige um DPA entre plataforma e clínica, nos termos dos arts. 37 a 39.
- **Modelo B2C/marketplace (o tutor cria conta direto no app):** a plataforma é controladora dos dados de conta, dos logs e do funcionamento do chat. A clínica é controladora do prontuário. O cenário provável é de controladores independentes, com papéis definidos em contrato e na política de privacidade.
- O app atual (Firebase, contas de tutor e de veterinário com CRMV) parece se aproximar do modelo B2C ou híbrido. Isso é uma inferência, sem análise jurídica.

**Bases legais por finalidade**
- **Prestar o chat:** execução de contrato (art. 7º, V).
- **Guardar mensagens clínicas como parte do prontuário:** obrigação regulatória (art. 7º, II), com base na Res. CFMV 1321/2020, art. 9º, §3º, e na Res. 1465/2022, art. 13, §3º.
- **Segurança, antifraude e moderação:** legítimo interesse (art. 7º, IX), com o balanceamento do art. 10 documentado.
- **Marketing ou uso secundário do conteúdo** (ex.: treinar IA, estatísticas não anonimizadas): consentimento específico.
- Não convém basear o chat inteiro em consentimento. Se o tutor revogar o consentimento, o registro do prontuário teria de ser apagado, o que conflita com a obrigação de guarda.

**Direitos do titular aplicados ao chat**
- **Acesso e portabilidade:** exportar a conversa em PDF ou JSON.
- **Eliminação:** apagar a conta e as mensagens sem valor clínico. As mensagens clínicas ficam bloqueadas, sem eliminação, até o fim do prazo de guarda (art. 16, I).
- **Retificação:** não editar retroativamente a mensagem original. Fazer uma anotação de correção, para preservar a integridade exigida pelo CFMV (art. 13, §2º da Res. 1465).

**Transferência internacional (Firebase)**
- Como o Firestore pode rodar em `southamerica-east1` (São Paulo) e mesmo assim haver processamento ou suporte fora do país (§10.1 do DPST), é prudente:
  - escolher região no Brasil;
  - documentar o mecanismo do art. 33 usado (CCPs);
  - verificar no console do Google Cloud ou do Firebase se há um aditivo com as CCPs da ANPD disponível para aceitação.
- Se não houver aditivo com as CCPs, esse é um risco aberto a levar ao jurídico.

### Gaps
- Não foi confirmado se a Google oferece, para o Firebase e o Google Cloud, aditivo com as CCPs da ANPD (Res. 19/2024). A pesquisa não encontrou esse documento; é preciso verificar no Cloud Console / Firebase Console (Data Processing Terms) ou com o suporte da Google.
- Não foi verificado o guia da ANPD sobre agentes de tratamento (controlador × operador) para o caso específico de SaaS. Ver em gov.br/anpd, "Guia Orientativo para Definições dos Agentes de Tratamento".
- Os detalhes da comunicação de incidente aos titulares (prazo exato do art. 9º da Res. 15/2024) divergem entre as fontes secundárias.
- Não foi verificado se a Res. CD/ANPD 2/2022 (pequeno porte) se aplica a esta startup. Depende de faturamento e porte, e a resolução exclui quem faz tratamento de alto risco.

## 2. CFMV: telemedicina veterinária (Res. 1465/2022) e prontuário (Res. 1321/2020, alterada pela Res. 1653/2025)

### Takeaway
A norma vigente sobre telemedicina continua sendo a Resolução CFMV nº 1.465/2022; a pesquisa não encontrou alteração até 2026. Ela define seis modalidades:
- **Teleorientação:** sem diagnóstico nem conduta terapêutica.
- **Teleconsulta:** exige relação prévia presencial (RPVAR) registrada no prontuário e é vedada em urgência e emergência.

Pontos centrais:
- a prescrição remota exige assinatura eletrônica avançada ou qualificada (qualificada para controlados);
- informações, sinais e imagens do atendimento remoto integram o prontuário e devem ser preservados;
- o prontuário deve ser guardado por no mínimo 5 anos após o último atendimento, mesmo após o óbito do animal (Res. 1321/2020, art. 9º, §3º);
- cópias devem ser entregues ao responsável em até 5 dias úteis;
- pessoas jurídicas que prestam telemedicina precisam de registro no CRMV e de responsável técnico.

### Cited Findings

**Telemedicina (Res. CFMV 1.465/2022)**
- Publicada no DOU em 29/06/2022 e em vigor desde 01/07/2022 (art. 17). O preâmbulo cita a LGPD — [Legisweb, Res. 1465/2022](https://www.legisweb.com.br/legislacao/?id=433219); [PDF da resolução](https://static.poder360.com.br/2024/10/Resolucao-CFMV-1465-2022.pdf)
- O atendimento presencial é o "padrão ouro" (art. 2º) — [Legisweb](https://www.legisweb.com.br/legislacao/?id=433219)
- Definições do art. 4º — [Legisweb](https://www.legisweb.com.br/legislacao/?id=433219):
  - telemedicina veterinária: exercício da medicina veterinária por meio de tecnologias de informação e comunicação (TICs), nas modalidades teleconsulta, telemonitoramento, teletriagem, teleorientação, teleinterconsulta e telediagnóstico (I);
  - teleconsulta: consulta remota (II);
  - RPVAR (Relação Prévia Veterinária-Animal-Responsável): relação formal, por escrito, apoiada em atendimento presencial prévio registrado no prontuário (III);
  - emergência (IV) e urgência (V);
  - teleorientação: orientação geral e inicial, "sendo vedado qualquer tipo de definição diagnóstica ou conduta terapêutica" (VII);
  - teletriagem: identifica se o caso pede teleconsulta ou atendimento presencial (VIII);
  - telemonitoramento: acompanhamento remoto de parâmetros (XI);
  - assinaturas eletrônicas avançada e qualificada (XII e XIII).
- Só pode praticar telemedicina o médico-veterinário com "inscrição ativa no Sistema CFMV/CRMVs" (art. 5º) — [Legisweb](https://www.legisweb.com.br/legislacao/?id=433219)
- Consentimento: o responsável assina eletronicamente o Termo de Consentimento para Telemedicina Veterinária (Anexo I, art. 6º). Pelo resumo obtido, o art. 6º vincula o termo ao compartilhamento de informações em teleinterconsulta e telediagnóstico. O Anexo I está no site do CFMV (art. 16). Notícias de 2022 descrevem o termo como exigência geral da telemedicina — [Legisweb](https://www.legisweb.com.br/legislacao/?id=433219); [Mobile Time](https://www.mobiletime.com.br/noticias/29/06/2022/conselho-federal-de-medicina-veterinaria-regulamenta-telemedicina/)
- Teleconsulta (art. 7º) — [Legisweb](https://www.legisweb.com.br/legislacao/?id=433219):
  - só é permitida com RPVAR estabelecida presencialmente e registrada;
  - é vedada em urgência e emergência;
  - o veterinário deve verificar os dados cadastrais do paciente e do responsável (§1º);
  - a RPVAR é dispensada em desastres enquanto o atendimento presencial for impossível, e a situação deve ser registrada (§2º).
- Prescrição remota (art. 12) — [Legisweb](https://www.legisweb.com.br/legislacao/?id=433219). Deve conter:
  - identificação do veterinário: nome, CRMV, telefone e endereço físico ou eletrônico (I);
  - dados do paciente e do responsável (II);
  - data e hora (III);
  - assinatura eletrônica avançada ou qualificada (IV).
  - Receitas de controlados só valem com assinatura qualificada e seguem as normas dos órgãos específicos (V).
- TICs e prontuário (art. 13) — [Legisweb](https://www.legisweb.com.br/legislacao/?id=433219):
  - as TICs devem garantir "a integridade, segurança, sigilo e fidelidade das informações" (caput);
  - o veterinário avalia se os protocolos de segurança são suficientes (§1º);
  - documentos assinados remotamente devem permitir detectar alterações posteriores (§2º);
  - informações, sinais e imagens do atendimento integram o prontuário e devem ser preservados (§3º);
  - a guarda segue a legislação vigente e é responsabilidade do veterinário ou do estabelecimento (§4º);
  - o prontuário registra as TICs utilizadas (§5º).
- O veterinário deve informar ao responsável as limitações da telemedicina (art. 14). O responsável pode pedir cópia digital ou impressa dos registros do atendimento (art. 14, parágrafo único) — [Legisweb](https://www.legisweb.com.br/legislacao/?id=433219)
- Pessoas jurídicas que prestam telemedicina devem se registrar no CRMV e ter ART de médico-veterinário (art. 15) — [Legisweb](https://www.legisweb.com.br/legislacao/?id=433219)
- Uma ata do CRMV-ES de 2024 registra dúvida interpretativa: a resolução não proíbe expressamente certa situação de telemedicina, mas também não a autoriza, e a questão seria levada ao CFMV — [Ata CRMV-ES](https://www.crmves.org.br/wp-content/uploads/2024/11/Ata-de-setembro.pdf)
- A busca não encontrou resolução de 2025–2026 que altere a 1465. As Res. 1649/2025 (publicidade) e 1664/2025 (altera a 1260/2019) tratam de outros temas. Existe um projeto de lei no Senado sobre telemedicina veterinária — [Senado](https://legis.senado.leg.br/sdleg-getter/documento?dm=8114194); [ABMES, Res. 1664](https://abmes.org.br/legislacoes/resolucao-cfmv-no-1-664-5263)

**Prontuário (Res. CFMV 1.321/2020, alterada pela Res. 1.653/2025)**
- A Res. 1321/2020 regula os documentos usados em atendimentos veterinários (art. 1º). Documentos eletrônicos exigem sistemas "capazes de garantir a segurança, autenticidade, confidencialidade e integridade de informações" (art. 3º, §2º). Os documentos devem identificar o veterinário, o animal e o responsável — [Legisweb, Res. 1321/2020](https://www.legisweb.com.br/legislacao/?id=480427)
- O prontuário registra data, horário e local do atendimento, veterinário, diagnósticos, procedimentos etc. (art. 9º). A Res. 1653/2025 alterou os incisos III e VIII, que agora exigem "responsável pelo animal" e evolução com data, hora, nome completo e CRMV dos profissionais. Também incluiu o inciso X (laudos) — [Legisweb](https://www.legisweb.com.br/legislacao/?id=480427); [Migalhas, Res. 1653/25](https://www.migalhas.com.br/depeso/435877/resolucao-1-653-25-do-cfmv-na-visao-do-prontuario-medico-veterinario)
- **Prazo de guarda:** mínimo de 5 anos após o último atendimento, mesmo se o animal morrer (art. 9º, §3º). A Res. 1321/2020 revogou as Res. 844/2006 e 1071/2014; a 1071 já previa 5 anos — [Legisweb, Res. 1321/2020](https://www.legisweb.com.br/legislacao/?id=480427); [NormasBrasil, Res. 1071](https://www.normasbrasil.com.br/norma/resolucao-1071-2015_280723.html)
- Cópias ao responsável (art. 9º, §1º, com a redação da Res. 1653/2025) — [Migalhas](https://www.migalhas.com.br/depeso/435877/resolucao-1-653-25-do-cfmv-na-visao-do-prontuario-medico-veterinario); [CRMV-RJ, Res. 1653](https://www.crmvrj.org.br/wp-content/uploads/2025/07/RESOLUCAO-No-1.653-DE-26-DE-JUNHO-DE-2025-RESOLUCAO-No-1.653-DE-26-DE-JUNHO-.pdf):
  - prazo de até 5 dias úteis a partir do protocolo, prorrogável por justificativa escrita do Responsável Técnico para até 30 dias úteis;
  - o pedido pode ser presencial, físico ou eletrônico, com verificação de identidade e comprovante de entrega;
  - só o responsável cadastrado ou pessoa expressamente autorizada por ele pode pedir.
- Em caso de extravio do prontuário, o Responsável Técnico comunica o responsável pelo animal, refaz o prontuário, registra B.O. se houver suspeita de crime e/ou comunica o CRMV (§2º, alterado) — [Migalhas](https://www.migalhas.com.br/depeso/435877/resolucao-1-653-25-do-cfmv-na-visao-do-prontuario-medico-veterinario)
- Não confundir com a medicina humana: o CFM exige 20 anos de guarda, regra que não se aplica à veterinária — [Legisweb, Res. CFM 1639/2002](https://www.legisweb.com.br/legislacao/?id=98098)

### Inferences
**Mensagens clínicas fazem parte do prontuário**
- Mensagens trocadas em atendimento remoto, como relatos do tutor, fotos e orientações do veterinário, cabem em "informações, sinais e imagens" (art. 13, §3º da 1465). Na prática, devem ser guardadas como parte do prontuário por no mínimo 5 anos após o último atendimento.
- A plataforma deve:
  - permitir vincular ou exportar a conversa ao prontuário do pet, com data, hora e CRMV do veterinário;
  - impedir a exclusão unilateral dessas mensagens (tanto pelo tutor quanto pelo veterinário);
  - garantir integridade por meio de log imutável, hash ou carimbo de tempo.
- Mensagens puramente administrativas (agendamento, pagamento) não precisam desse tratamento.

**Classificar o tipo de atendimento no chat**
- Sem RPVAR (tutor sem consulta presencial prévia com aquele veterinário ou clínica), o chat só pode ser teleorientação ou teletriagem, sem diagnóstico nem prescrição.
- O produto deve:
  - registrar se existe RPVAR;
  - exibir o aviso adequado;
  - bloquear o envio de receita quando não houver RPVAR.

**Identificação do veterinário**
- O chat deve mostrar o nome e o CRMV/UF do profissional, verificado como inscrição ativa. Isso é coerente com a verificação de CRMV via /admin que o projeto já tem.

**Prescrição pelo chat**
- Imagem ou texto de receita no chat não substitui uma receita com assinatura avançada ou qualificada. A receita deve ser um documento assinado (por exemplo, ICP-Brasil para controlados) e anexado ao registro.

**Registro no CRMV (art. 15)**
- Se a plataforma se apresentar como prestadora de telemedicina (vende "consulta online com veterinário"), pode precisar de registro no CRMV e de responsável técnico.
- Se for apenas uma ferramenta usada por veterinários e clínicas, esse ônus recai sobre eles.
- O posicionamento comercial importa e deve ser decidido com o jurídico.

**Termo de consentimento**
- A leitura literal do art. 6º restringe o termo a teleinterconsulta e telediagnóstico, mas a imprensa e a prática o tratam como geral.
- Recomendação conservadora: colher o aceite eletrônico do Termo (modelo do Anexo I) antes da primeira teleconsulta. A plataforma pode registrar esse aceite com data, hora, IP e versão.

### Gaps
- Não foi possível ler o Anexo I (modelo do Termo de Consentimento) nem confirmar a redação literal do art. 6º. Consultar no site do CFMV (cfmv.gov.br / manual.cfmv.gov.br, Res. 1465).
- Não foi lida a íntegra da Res. 1653/2025; o PDF do manual.cfmv.gov.br não foi extraído. A informação de que ela não altera o prazo de 5 anos vem do resumo da Migalhas e da nota do Legisweb.
- Não foi verificado o Código de Ética do Médico-Veterinário (Res. 1138/2016) sobre sigilo e publicidade no chat, nem a Res. 1649/2025 (publicidade).
- Não foi pesquisado se algum CRMV regional emitiu orientação específica sobre WhatsApp ou chat em apps.

## 3. Marco Civil da Internet (Lei 12.965/2014): guarda de registros

### Takeaway
Uma plataforma constituída como pessoa jurídica com fins econômicos é provedora de aplicação. Ela deve guardar os registros de acesso a aplicações (data, hora e IP de uso) por 6 meses, em sigilo e em ambiente seguro (art. 15). O Marco Civil não obriga a guardar o conteúdo das mensagens, que só pode ser entregue mediante ordem judicial (art. 10, §2º). Ao término da relação, o usuário pode pedir a exclusão dos seus dados, ressalvadas as guardas obrigatórias (art. 7º, X).

### Cited Findings
- Registros de acesso a aplicações são o "conjunto de informações referentes à data e hora de uso de uma determinada aplicação de internet a partir de um determinado endereço IP" (art. 5º, VIII) — [Marco Civil, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm)
- O provedor de aplicações constituído como pessoa jurídica que exerça a atividade de forma organizada, profissional e com fins econômicos deve manter esses registros "sob sigilo, em ambiente controlado e de segurança, pelo prazo de 6 (seis) meses" (art. 15, caput). Autoridades podem requerer guarda por prazo maior (art. 15, §2º). O fornecimento depende de ordem judicial (art. 15, §3º) — [Marco Civil, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm)
- O conteúdo das comunicações privadas só pode ser disponibilizado mediante ordem judicial (art. 10, §2º). O art. 7º garante inviolabilidade e sigilo das comunicações privadas armazenadas (III), informações claras sobre coleta e uso (VIII) e exclusão definitiva dos dados ao término da relação, ressalvadas as guardas obrigatórias (X) — [Marco Civil, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm)
- O Decreto 8.771/2016 (arts. 13 a 16) traz padrões de segurança para a guarda de registros: controle de acesso, autenticação dupla de responsáveis, inventário de acessos e preferência por criptografia — [Decreto 8.771/2016, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/decreto/d8771.htm)

### Inferences
**Logs de acesso**
- A plataforma deve guardar logs de acesso (login, envio de mensagem com timestamp e IP, porta lógica de origem quando houver CGNAT) por 6 meses e pode descartá-los depois, salvo requisição de autoridade.
- Os logs do Firebase Auth e do Cloud Logging têm retenções padrão próprias. Pode ser necessário um sink (por exemplo, para BigQuery ou Cloud Storage) com retenção de 6 meses mais margem. Esse ponto é técnico e precisa ser confirmado.

**Conteúdo das mensagens**
- A guarda do conteúdo não decorre do Marco Civil. Ela decorre do CFMV (prontuário, 5 anos) para o conteúdo clínico e da finalidade contratual para o restante.

### Gaps
- Os textos de lei do Planalto não foram reabertos nesta sessão; os artigos foram citados do conhecimento prévio e devem ser conferidos.
- Não foi verificada a retenção padrão atual dos logs no Firebase / Google Cloud Logging.

## 4. Recomendações práticas: termos, consentimento, avisos, retenção e exportação

### Takeaway
Implementar:
- termos e aviso de privacidade específicos do chat;
- aceite eletrônico versionado do Termo de Telemedicina CFMV;
- aviso fixo de "não substitui atendimento presencial / emergências";
- identificação do veterinário com CRMV;
- política de retenção em camadas (logs 6 meses, mensagens clínicas no mínimo 5 anos após o último atendimento, demais conforme necessidade);
- exportação da conversa para o prontuário e para o tutor (portabilidade, cópia em 5 dias úteis);
- DPA e CCPs com clínicas e subprocessadores.

### Cited Findings
- **Fundamentos normativos das recomendações:**
  - integridade, sigilo e preservação: Res. 1465, art. 13;
  - limitações informadas ao tutor e cópia dos registros: Res. 1465, art. 14;
  - vedação em urgência e emergência e RPVAR: Res. 1465, art. 7º;
  - guarda por 5 anos e cópias em 5 dias úteis: Res. 1321, art. 9º, §§1º e 3º;
  - direitos e transparência: LGPD, arts. 9º e 18;
  - logs por 6 meses: Marco Civil, art. 15.
  - Fontes: [Res. 1465](https://www.legisweb.com.br/legislacao/?id=433219); [Res. 1321](https://www.legisweb.com.br/legislacao/?id=480427); [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm); [Marco Civil](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm)
- Contratos com subprocessadores: o Firebase DPST prevê aviso de 30 dias para novos subprocessadores, lista pública de subprocessadores e exclusão em até 180 dias ao término — [Firebase DPST](https://firebase.google.com/terms/data-processing-terms)

### Inferences
Estas são recomendações do pesquisador, derivadas das normas acima.

**a) Cláusulas para os Termos de Uso / Política de Privacidade (seção "Chat")**
1. **Finalidade:** comunicação entre tutor e o médico-veterinário ou clínica escolhidos. Não haverá uso para publicidade sem consentimento separado.
2. **Papéis:** a plataforma atua como operadora da clínica para o conteúdo clínico, ou como controladora dos dados de conta. Informar o contato do encarregado.
3. **Bases legais:** execução de contrato; obrigação regulatória (prontuário CFMV); legítimo interesse (segurança e antifraude).
4. **Natureza do serviço:** teleorientação, teletriagem ou teleconsulta conforme a Res. CFMV 1465/2022. Diagnóstico e prescrição só ocorrem em teleconsulta com relação presencial prévia. Em urgência e emergência, procurar atendimento presencial.
5. **Integração ao prontuário:** mensagens, fotos e arquivos de conteúdo clínico podem integrar o prontuário do animal e serão guardados por no mínimo 5 anos após o último atendimento. Por isso, não poderão ser excluídos antes desse prazo (LGPD art. 16, I), embora o acesso fique restrito.
6. **Retenção:**
   - logs de acesso por 6 meses (Marco Civil art. 15);
   - mensagens não clínicas mantidas enquanto a conta existir, ou por X meses após o encerramento;
   - exclusão ou anonimização ao final.
7. **Transferência internacional:** os dados são hospedados no Google Cloud/Firebase. Pode haver tratamento fora do Brasil, coberto pelas cláusulas-padrão da ANPD (Res. CD/ANPD 19/2024).
8. **Direitos:** acesso, cópia e exportação da conversa, correção (por anotação, sem apagar o original), eliminação do que não for de guarda obrigatória, portabilidade, revogação de consentimentos acessórios. Informar o canal de solicitação e o prazo.
9. **Sigilo:** o veterinário está sujeito a sigilo profissional. A plataforma não lê as conversas, salvo para suporte autorizado, ordem judicial ou segurança, com acesso registrado.
10. **Incidentes:** compromisso de comunicar a ANPD e os titulares conforme a Res. CD/ANPD 15/2024.

**b) Tela de consentimento / aceite (antes da primeira conversa ou teleconsulta). Sugestão de redação:**
> "Ao iniciar este chat, você conversa com [Nome], médico(a)-veterinário(a), CRMV-[UF] nº [número]. Este canal serve para orientações e acompanhamento a distância, conforme a Resolução CFMV nº 1.465/2022. Ele **não substitui o atendimento presencial** e **não deve ser usado em emergências**: em caso de sangramento, convulsão, dificuldade para respirar, envenenamento, trauma ou outra urgência, procure imediatamente uma clínica ou hospital veterinário. Diagnósticos e receitas só podem ser feitos se você já tiver passado por atendimento presencial com este profissional ou clínica. As mensagens e imagens com conteúdo clínico farão parte do prontuário do seu animal e serão guardadas por, no mínimo, 5 anos, como exige o CFMV. Saiba mais na nossa [Política de Privacidade]."
> [ ] Li e concordo com o Termo de Consentimento para Telemedicina Veterinária (versão X).
- Registrar: ID do tutor, ID do veterinário, versão do termo, data e hora, IP e o hash do texto aceito.
- Se houver opções de consentimento acessório (por exemplo, usar fotos em pesquisa ou marketing), colocá-las em caixas separadas, desmarcadas por padrão.

**c) Avisos permanentes no chat**
- Banner fixo: "Não use em emergências" com um botão para "clínicas 24h próximas".
- Selo com nome e CRMV do veterinário.
- Indicação do tipo de atendimento: "Orientação" (sem RPVAR) ou "Teleconsulta" (com RPVAR).
- Resposta automática fora do horário, com orientação para emergência.

**d) Política de retenção sugerida**

| Categoria | Prazo | Base |
|---|---|---|
| Logs de acesso (IP, data/hora) | 6 meses, depois exclusão | Marco Civil art. 15 |
| Mensagens e anexos clínicos vinculados a atendimento | Mínimo de 5 anos após o último atendimento do animal; depois exclusão ou anonimização | Res. CFMV 1321/2020 art. 9º §3º; Res. 1465 art. 13 §3º; LGPD art. 16, I |
| Mensagens administrativas e não clínicas | Enquanto a conta existir, mais um prazo curto (ex.: 6–12 meses) para defesa em reclamações | LGPD art. 6º, III; art. 7º, VI |
| Registros de aceite do Termo | Mesmo prazo do prontuário | Prova do consentimento (LGPD art. 8º, §2º) |
| Backups | Ciclo de rotação definido (ex.: 30–90 dias) | LGPD art. 46 |

**e) Recursos de produto**
- Botão "Anexar conversa ao prontuário": o veterinário seleciona mensagens e a plataforma gera um registro imutável, com data, hora, CRMV, TIC usada e hash.
- Exportação da conversa em PDF ou JSON para o tutor, cumprindo a portabilidade (LGPD) e a cópia em até 5 dias úteis (Res. 1321/1653).
- Bloqueio de exclusão de mensagens clínicas, com "ocultar" no lugar de apagar.
- Edição de mensagens apenas com histórico visível.
- Restrição de acesso por clínica (regras do Firestore).
- Criptografia em trânsito e em repouso (padrão do Firebase).
- Trilha de auditoria de acessos administrativos.
- Firestore na região `southamerica-east1`.
- Revisar, nos arquivos de mensagens, a exposição de metadados nas URLs de download do Storage.

**f) Contratos**
- DPA com as clínicas (se o modelo for B2B).
- Aceite dos termos de tratamento de dados do Firebase/Google Cloud.
- CCPs da ANPD para os subprocessadores fora do Brasil.
- Lista de subprocessadores publicada na política: Google/Firebase, provedor de push, de e-mail etc.
- Registro das operações de tratamento (art. 37).
- Relatório de impacto (RIPD) recomendado, por haver grande volume de comunicações privadas.

### Gaps
- Não há modelo oficial do CFMV para avisos de chat além do Anexo I da Res. 1465.
- O prazo de "defesa em reclamações" para mensagens não clínicas é uma escolha de negócio. A referência poderia ser o CDC (5 anos para reparação por fato do serviço, art. 27) ou o Código Civil (art. 206), mas isso não foi pesquisado aqui.
- A necessidade de registro da plataforma no CRMV (art. 15 da Res. 1465) depende do modelo de negócio e não foi confirmada com o CFMV ou o CRMV.
