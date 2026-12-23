export const solutions = [
  {
    id: 'direcao',
    area: 'Conteúdo e atração',
    pain: 'Você investe em conteúdo, mas não sabe o que acontece depois do clique.',
    title: 'Conteúdo que leva ao atendimento. Atendimento que continua a conversa.',
    description: 'A publicação precisa explicar o que sua empresa oferece e dar um próximo passo ao interessado. A campanha precisa encontrar uma equipe preparada para atender.',
    approach: 'Criamos conteúdo e peças para campanhas com chamada para o WhatsApp, alinhados à oferta e ao público da sua empresa. No processo comercial, definimos como receber e registrar esses contatos no CRM Poliniza. Verba de mídia, canais e gestão das campanhas são combinados na proposta.',
    possibilities: ['Mensagem e conteúdo alinhados à oferta', 'Peças para campanhas com chamada para o WhatsApp', 'Definição da entrada e do registro dos contatos'],
    conversation: 'Quero conectar a atração ao meu atendimento.',
  },
  {
    id: 'vendas',
    area: 'Processo comercial',
    pain: 'Seu CRM existe, mas as propostas continuam sem acompanhamento.',
    title: 'Um CRM com processo, responsável e próxima ação.',
    description: 'Cadastrar um contato não basta. A equipe precisa saber o que já aconteceu, em qual etapa a oportunidade está e quando deve retomar a conversa.',
    approach: 'Implementamos o processo comercial e configuramos o CRM Poliniza com funil, critérios de avanço, tarefas e responsáveis. Se sua empresa já usa outro CRM, avaliamos o processo atual e a necessidade de migração antes de definir a implantação.',
    possibilities: ['Funil comercial com etapas e critérios definidos', 'Histórico, responsável e próxima ação por oportunidade', 'Rotina de acompanhamento de reuniões e propostas'],
    conversation: 'Quero organizar o processo e o CRM da minha empresa.',
  },
  {
    id: 'operacao',
    area: 'WhatsApp e automação',
    pain: 'O cliente chama no WhatsApp e a conversa se perde entre as mensagens.',
    title: 'WhatsApp organizado para receber, encaminhar e acompanhar.',
    description: 'Quando o atendimento depende de uma única pessoa lembrar de tudo, o histórico fica espalhado e o cliente pode ficar sem retorno.',
    approach: 'Configuramos os fluxos de entrada, as mensagens e os encaminhamentos previstos no projeto, conectados ao processo comercial e ao CRM. A automação reúne o contexto inicial; a equipe assume as conversas que exigem negociação ou atenção humana.',
    possibilities: ['Mensagens iniciais e horários de atendimento definidos', 'Encaminhamento com contexto para o responsável', 'Fluxos e integrações testados conforme o escopo'],
    conversation: 'Quero estruturar o atendimento no WhatsApp.',
  },
  {
    id: 'equipe',
    area: 'Treinamento e gestão',
    pain: 'Cada vendedor trabalha de um jeito e a gestão não enxerga o funil.',
    title: 'Uma equipe que sabe atender, registrar e dar o próximo passo.',
    description: 'A ferramenta pode estar instalada e, ainda assim, ficar fora da rotina. Sem orientação, cada pessoa registra e acompanha as oportunidades de uma forma.',
    approach: 'Treinamos sua equipe no processo comercial e no uso do CRM e do WhatsApp. Definimos responsabilidades e acompanhamos a aplicação com os indicadores acordados, para corrigir dificuldades de uso e orientar os próximos ajustes.',
    possibilities: ['Treinamento com situações da operação', 'Rotina de atendimento e acompanhamento combinada', 'Revisão de uso, registros e indicadores comerciais'],
    conversation: 'Quero preparar minha equipe para usar o processo.',
  },
] as const;

export const workingSteps = [
  { title: 'Entender o cenário.', text: 'Mapeamos a chegada dos contatos, o atendimento, o CRM atual e os pontos em que a negociação para. Entrega: mapa do processo e prioridades.' },
  { title: 'Definir a direção.', text: 'Definimos etapas do funil, responsáveis, critérios de avanço e indicadores. Entrega: processo comercial desenhado e escopo de implantação.' },
  { title: 'Estruturar a aplicação.', text: 'Configuramos o CRM Poliniza, os fluxos de WhatsApp e as rotinas, e treinamos a equipe. Entrega: jornada testada e orientação de uso.' },
  { title: 'Acompanhar e ajustar.', text: 'Revisamos o uso real, as próximas ações e os indicadores combinados. Entrega: dificuldades identificadas e ajustes orientados.' },
] as const;

export const methodFronts = [
  { title: 'Processo comercial', pain: 'A venda depende de cada pessoa lembrar o que fazer.', text: 'Desenhamos as etapas da negociação, os responsáveis, os critérios de avanço e a rotina de acompanhamento de reuniões e propostas.', focus: 'Entrega: fluxo comercial com responsabilidades e próximos passos.' },
  { title: 'Implantação do CRM Poliniza', pain: 'As informações ficam em planilhas ou em um CRM que a equipe não usa.', text: 'Configuramos o funil, os campos, as tarefas e os registros para apoiar o processo definido. A necessidade de migrar dados de outro sistema é avaliada no diagnóstico.', focus: 'Entrega: CRM configurado para o processo acordado.' },
  { title: 'WhatsApp e automação', pain: 'As conversas chegam sem uma rotina de encaminhamento.', text: 'Estruturamos a entrada das mensagens, as perguntas iniciais e a passagem para o atendimento humano, conforme as integrações e os limites combinados.', focus: 'Entrega: fluxos de atendimento testados.' },
  { title: 'Conteúdo para campanhas', pain: 'A comunicação atrai, mas não orienta o interessado a iniciar uma conversa.', text: 'Criamos conteúdo e peças que explicam a oferta e direcionam para o WhatsApp. Canais, verba de mídia e gestão das campanhas são definidos na proposta.', focus: 'Entrega: conteúdo alinhado à oferta e ao atendimento.' },
  { title: 'Treinamento e acompanhamento', pain: 'O sistema está pronto, mas a rotina de vendas não mudou.', text: 'Orientamos a equipe com situações reais da operação e revisamos registros, uso das ferramentas e indicadores para direcionar os ajustes.', focus: 'Entrega: equipe orientada e rotina de revisão combinada.' },
] as const;
