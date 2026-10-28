/**
 * Termos de Uso e Política de Privacidade.
 *
 * RASCUNHO PARA REVISÃO JURÍDICA — não substitui parecer de advogado.
 * Campos entre [COLCHETES] precisam ser preenchidos antes de publicar (a página
 * os destaca). Mudou o texto de forma relevante? Suba LEGAL_VERSION: todos os
 * usuários aceitam de novo no próximo acesso.
 *
 * Base: LGPD (Lei 13.709/2018), Marco Civil da Internet (Lei 12.965/2014),
 * Resoluções CFMV 1.465/2022 (telemedicina) e 1.321/2020 (prontuário).
 */
export const LEGAL_VERSION = 1;

// Interruptor de publicação dos textos legais. Desligado (padrão) até os campos
// [A PREENCHER] e a revisão jurídica estarem prontos: páginas /termos e
// /privacidade ficam fora do ar e ninguém é obrigado a aceitar. Para ligar:
// REACT_APP_LEGAL_ENABLED=true no .env e publicar o site.
export const LEGAL_ENABLED = process.env.REACT_APP_LEGAL_ENABLED === 'true';
export const LEGAL_UPDATED_AT = '28/10/2026';

export const CONTROLLER = {
  name: '[RAZÃO SOCIAL OU NOME DO RESPONSÁVEL]',
  document: '[CNPJ OU CPF]',
  address: '[ENDEREÇO COMPLETO]',
  city: '[CIDADE/UF]',
  dpoEmail: 'petfireaccess@gmail.com',
};

// Cada seção: { title, body: [parágrafo | { list: [...] }] }
export const PRIVACY = {
  title: 'Política de Privacidade',
  intro: `Esta política explica quais dados pessoais o Pets trata, por quê, com quem compartilha, por quanto tempo guarda e como você exerce seus direitos previstos na Lei Geral de Proteção de Dados (LGPD).`,
  sections: [
    {
      title: '1. Quem é o responsável pelos seus dados',
      body: [
        `O controlador dos dados é ${CONTROLLER.name}, inscrito(a) sob o nº ${CONTROLLER.document}, com endereço em ${CONTROLLER.address}.`,
        `Encarregado pelo tratamento de dados (art. 41 da LGPD): ${CONTROLLER.dpoEmail}. É por esse canal que você fala com a gente sobre privacidade.`,
        `Clínicas e veterinários que usam o Pets também tratam os dados dos seus pacientes e tutores no exercício da profissão; para esse tratamento clínico, eles respondem conforme as normas do CFMV.`,
      ],
    },
    {
      title: '2. Quais dados tratamos',
      body: [
        { list: [
          'Cadastro: nome, e-mail, CPF, telefone, endereço e contato de emergência (tutor).',
          'Veterinários: número do CRMV, especialidades, tempo de experiência e clínicas em que atua.',
          'Pets: nome, espécie, raça, sexo, data de nascimento, foto, peso, alergias e condições de saúde.',
          'Registros clínicos: vacinas, vermífugos, consultas, pesagens, fotos de rótulos e a clínica da aplicação.',
          'Chat: mensagens e anexos (fotos e PDFs) trocados entre veterinário e tutor.',
          'Localização: só quando você escolhe "Anexar localização atual" ao registrar uma aplicação.',
          'Dados técnicos: registros de acesso (IP, data e hora), aparelhos que recebem notificações e dados de uso do site (Google Analytics).',
        ] },
        `Dados do animal, por si só, não são dados pessoais; passam a ser quando ligados à sua conta.`,
      ],
    },
    {
      title: '3. Para que usamos e com qual base legal',
      body: [
        { list: [
          'Prestar o serviço que você contratou (cadastro, carteira do pet, vínculo com o veterinário, chat, lembretes de vacina): execução de contrato (art. 7º, V).',
          'Guardar os registros clínicos e mensagens com conteúdo clínico como prontuário, conforme o CFMV: cumprimento de obrigação legal ou regulatória (art. 7º, II).',
          'Guardar registros de acesso por 6 meses: obrigação legal do Marco Civil da Internet (art. 15).',
          'Verificar o CRMV dos veterinários, prevenir fraudes e manter a segurança da plataforma: legítimo interesse (art. 7º, IX).',
          'Métricas de uso do site (Google Analytics): [REVISAR COM ADVOGADO — legítimo interesse ou consentimento].',
        ] },
      ],
    },
    {
      title: '4. Com quem compartilhamos',
      body: [
        'Não vendemos seus dados. Eles são compartilhados apenas:',
        { list: [
          'Entre você e os veterinários que você vinculou aos seus pets (e vice-versa), para o atendimento.',
          'Com o Google (Firebase e Google Cloud), que hospeda o banco de dados, os arquivos, o login, o envio de e-mails e as notificações, como operador.',
          'Com o OpenStreetMap, ao carregar mapas (seu navegador pede as imagens do mapa e envia seu endereço IP).',
          'Com o ViaCEP, para preencher o endereço a partir do CEP.',
          'Com autoridades, quando houver ordem judicial ou obrigação legal.',
        ] },
      ],
    },
    {
      title: '5. Transferência internacional',
      body: [
        'O banco de dados e o processamento ficam em servidores do Google em São Paulo. Alguns serviços (login, armazenamento de arquivos, e-mail e notificações) podem tratar dados em outros países.',
        'Essas transferências seguem o capítulo V da LGPD e a Resolução CD/ANPD nº 19/2024. [REVISAR COM ADVOGADO — confirmar as cláusulas-padrão da ANPD no contrato com o Google.]',
      ],
    },
    {
      title: '6. Por quanto tempo guardamos',
      body: [
        { list: [
          'Dados de cadastro: enquanto sua conta estiver ativa.',
          'Prontuário (vacinas, vermífugos, consultas, pesagens e mensagens com conteúdo clínico): no mínimo 5 anos após o último atendimento, mesmo que o animal morra (Resolução CFMV nº 1.321/2020). Por isso esses registros não podem ser apagados antes do prazo.',
          'Registros de acesso: 6 meses (Marco Civil da Internet).',
          'Depois dos prazos, os dados são eliminados ou anonimizados.',
        ] },
      ],
    },
    {
      title: '7. Seus direitos',
      body: [
        'Você pode, a qualquer momento (art. 18 da LGPD):',
        { list: [
          'confirmar se tratamos seus dados e acessá-los;',
          'corrigir dados incompletos ou desatualizados (em Configurações);',
          'pedir anonimização, bloqueio ou eliminação de dados desnecessários;',
          'receber seus dados em formato aberto (portabilidade);',
          'saber com quem compartilhamos;',
          'revogar consentimentos e se opor a tratamentos.',
        ] },
        `Para isso, use Configurações → Privacidade ("Baixar meus dados" e "Excluir minha conta") ou escreva para ${CONTROLLER.dpoEmail}. Respondemos em até 15 dias. Pedidos de exclusão não alcançam o prontuário dentro do prazo legal de guarda.`,
        'Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).',
      ],
    },
    {
      title: '8. Segurança',
      body: [
        'Usamos conexão criptografada, regras de acesso que limitam cada dado a quem tem vínculo com ele, verificação do CRMV dos veterinários e registro de auditoria das ações administrativas. Fotos têm a localização removida no envio.',
        'Se houver um incidente de segurança que possa causar risco relevante, comunicaremos a ANPD e os titulares afetados nos prazos da Resolução CD/ANPD nº 15/2024.',
      ],
    },
    {
      title: '9. Crianças e adolescentes',
      body: ['O Pets é destinado a maiores de 18 anos. Não coletamos dados de menores de idade de forma intencional.'],
    },
    {
      title: '10. Alterações',
      body: ['Quando esta política mudar de forma relevante, você será avisado e precisará aceitar a nova versão no próximo acesso.'],
    },
  ],
};

export const TERMS = {
  title: 'Termos de Uso',
  intro: `Estes termos regem o uso do Pets, plataforma que reúne a carteira de saúde do pet e conecta tutores a veterinários. Ao criar uma conta, você concorda com eles e com a Política de Privacidade.`,
  sections: [
    {
      title: '1. O serviço',
      body: [
        'O Pets permite ao tutor cadastrar seus pets, guardar vacinas, vermífugos, consultas e pesagens, vincular veterinários e conversar com eles. Permite ao veterinário consultar o prontuário dos pacientes vinculados, registrar e validar aplicações e atender pelo chat.',
        `O serviço é oferecido por ${CONTROLLER.name} (${CONTROLLER.document}).`,
      ],
    },
    {
      title: '2. Cadastro',
      body: [
        { list: [
          'Você deve ter pelo menos 18 anos e informar dados verdadeiros.',
          'A conta é pessoal; guarde sua senha e avise se suspeitar de uso indevido.',
          'O tipo de conta (tutor ou veterinário) é definido no cadastro e não pode ser trocado.',
        ] },
      ],
    },
    {
      title: '3. Veterinários',
      body: [
        { list: [
          'O veterinário declara ter inscrição ativa no CRMV. O CRMV informado é conferido pela administração; até a aprovação, a conta não valida registros nem aparece para tutores.',
          'O veterinário é o responsável técnico pelos registros que valida e pelas orientações que dá, conforme o Código de Ética e as resoluções do CFMV.',
          'No chat, sem atendimento presencial prévio registrado em prontuário, o veterinário se limita a orientações gerais, sem diagnóstico nem prescrição (Resolução CFMV nº 1.465/2022).',
        ] },
      ],
    },
    {
      title: '4. O chat não é atendimento de emergência',
      body: [
        'O chat não substitui a consulta presencial. Em urgência ou emergência, procure imediatamente uma clínica ou hospital veterinário.',
        'Mensagens com conteúdo clínico fazem parte do prontuário do animal e não podem ser apagadas antes do prazo legal de guarda.',
      ],
    },
    {
      title: '5. Registros e carteira do pet',
      body: [
        'Registros enviados pelo tutor ficam "pendentes" até a validação do veterinário. A plataforma mostra o status de cada registro, mas não garante a veracidade de informações inseridas pelos usuários.',
      ],
    },
    {
      title: '6. O que não é permitido',
      body: [
        { list: [
          'Usar dados falsos ou o CRMV de outra pessoa.',
          'Acessar ou tentar acessar dados de pets e pessoas com quem você não tem vínculo.',
          'Enviar conteúdo ilegal, ofensivo ou que viole direitos de terceiros.',
          'Tentar burlar a segurança ou sobrecarregar a plataforma.',
        ] },
        'Violações podem levar à suspensão ou exclusão da conta, sem prejuízo da guarda legal do prontuário.',
      ],
    },
    {
      title: '7. Responsabilidade',
      body: [
        'O Pets é uma ferramenta de registro e comunicação. Decisões clínicas são do veterinário responsável. [REVISAR COM ADVOGADO — limitação de responsabilidade e Código de Defesa do Consumidor.]',
      ],
    },
    {
      title: '8. Encerramento da conta',
      body: [
        'Você pode pedir a exclusão da conta em Configurações → Privacidade. Os dados de cadastro são eliminados ou anonimizados; o prontuário é mantido pelo prazo legal.',
      ],
    },
    {
      title: '9. Alterações e lei aplicável',
      body: [
        'Estes termos podem mudar; mudanças relevantes exigirão novo aceite no próximo acesso.',
        `Aplica-se a lei brasileira. Fica eleito o foro de ${CONTROLLER.city}, ressalvado o foro do domicílio do consumidor.`,
      ],
    },
  ],
};
