/**
 * Fonte única dos dados oficiais da Santos & Lemos Advocacia (DESIGN.md, Seção 1).
 * Não incluir endereços individuais antigos, telefones antigos ou perfis pessoais.
 */

export const escritorio = {
  nome: "Santos & Lemos Advocacia",
  nomeCurto: "Santos & Lemos",
  monograma: "SL",
  endereco: {
    logradouro: "Rua Rui Barbosa, 146",
    edificio: "Edifício Jesus Thomaz Tajra",
    edificioCurto: "Ed. Jesus Thomaz Tajra",
    bairro: "Centro (Sul)",
    cidade: "Teresina",
    uf: "PI",
    cep: "64000-090",
    completo:
      "Rua Rui Barbosa, 146, Edifício Jesus Thomaz Tajra — Centro (Sul), Teresina - PI, CEP 64000-090",
  },
  abrangencia: {
    presencial: "Atendimento presencial no Centro de Teresina – PI",
    online: "Atendimento online para todo o Brasil",
  },
  horario: {
    dias: "Segunda a Sexta",
    diasCurto: "Seg a Sex",
    horas: "09h00 às 17h00",
    completo: "Segunda a Sexta, das 09h00 às 17h00",
    curto: "Seg a Sex, 09h00 às 17h00",
  },
  whatsapp: {
    numero: "5586995064259",
    formatado: "(86) 99506-4259",
    url: "https://wa.me/5586995064259",
  },
  instagram: {
    usuario: "@santoslemosadv",
    url: "https://www.instagram.com/santoslemosadv/",
  },
  facebook: {
    usuario: "/santoselemosadvocacia",
    url: "https://www.facebook.com/santoselemosadvocacia/",
  },
  googleMaps:
    "https://www.google.com/maps/place/Santos+%26+Lemos+-+Advocacia/@-5.0914895,-42.815987,17z",
  notaEtica:
    "Conteúdo de caráter exclusivamente informativo, em conformidade com o Provimento nº 205/2021 da OAB.",
} as const;

export type Socia = {
  id: "jeane" | "yara";
  nome: string;
  nomeCompleto: string;
  oab: string;
  foto: string;
  fotoAlt: string;
  largura: number;
  altura: number;
  tribunais: string[];
  resumo: string;
  bio: string[];
  destaques: string[];
};

export const socias: Socia[] = [
  {
    id: "jeane",
    nome: "Dra. Jeane Santos",
    nomeCompleto: "Jeane Santos da Cruz",
    oab: "OAB/PI 19.674",
    foto: "/images/santos-lemos/jeane-santos.jpg",
    fotoAlt:
      "Retrato da Dra. Jeane Santos, sócia da Santos & Lemos Advocacia, em blazer azul-marinho",
    largura: 465,
    altura: 955,
    tribunais: ["TJPI", "TRF1"],
    resumo:
      "Advogada inscrita na OAB Piauí desde 2020, com atuação no TJPI e no TRF1 e pós-graduação em Direito Criminal, Mediação e Arbitragem de Conflitos.",
    bio: [
      "Inscrita na OAB Piauí desde 2020, a Dra. Jeane Santos atua no Tribunal de Justiça do Piauí (TJPI) e no Tribunal Regional Federal da 1ª Região (TRF1).",
      "É pós-graduada em Direito Criminal, Mediação e Arbitragem de Conflitos — formação que orienta uma advocacia voltada à escuta ativa, às soluções consensuais sempre que possível e à estratégia processual quando o caso exige.",
      "Integrou a Comissão Eleitoral da Subseção de Simões da OAB-PI e conduz, no escritório, demandas de Direito Previdenciário, Família, Cível e Consumidor.",
    ],
    destaques: [
      "Inscrição na OAB/PI desde 2020",
      "Atuação no TJPI e no TRF1",
      "Pós-graduação em Direito Criminal, Mediação e Arbitragem de Conflitos",
      "Comissão Eleitoral da Subseção de Simões (OAB-PI)",
    ],
  },
  {
    id: "yara",
    nome: "Dra. Yara Lemos",
    nomeCompleto: "Yara Lemos Gabriel Negreiros",
    oab: "OAB/PI 24.235",
    foto: "/images/santos-lemos/yara-lemos.jpg",
    fotoAlt:
      "Retrato da Dra. Yara Lemos, sócia da Santos & Lemos Advocacia, em camisa social preta",
    largura: 522,
    altura: 958,
    tribunais: ["TJPI", "TJMA", "TRF1"],
    resumo:
      "Advogada inscrita na OAB Piauí, com atuação no TJPI, no TJMA e no TRF1 em parceria direta com a Dra. Jeane Santos.",
    bio: [
      "A Dra. Yara Lemos atua no Tribunal de Justiça do Piauí (TJPI), no Tribunal de Justiça do Maranhão (TJMA) e no Tribunal Regional Federal da 1ª Região (TRF1), em parceria direta com a Dra. Jeane Santos.",
      "Seu trabalho se apoia em atendimento próximo e análise documental criteriosa: cada caso é estudado em detalhe antes da definição do caminho mais adequado.",
      "No escritório, conduz com segurança demandas previdenciárias, familiares, cíveis e consumeristas, acompanhando o cliente em cada etapa.",
    ],
    destaques: [
      "Inscrição regular na OAB/PI",
      "Atuação no TJPI, no TJMA e no TRF1",
      "Parceria direta com a Dra. Jeane Santos",
      "Análise documental minuciosa e acompanhamento dedicado",
    ],
  },
];

export type AreaId = "previdenciario" | "familia" | "civel" | "consumidor";

export type Area = {
  id: AreaId;
  numero: string;
  titulo: string;
  tituloCurto: string;
  rotuloContato: string;
  resumo: string;
  tags: string[];
  problemas: string;
  checklist: string[];
};

export const areas: Area[] = [
  {
    id: "previdenciario",
    numero: "01",
    titulo: "Direito Previdenciário (INSS)",
    tituloCurto: "Previdenciário",
    rotuloContato: "Direito Previdenciário / INSS",
    resumo:
      "BPC/LOAS, auxílio-doença, aposentadorias, salário-maternidade e pensão por morte — do pedido ao recurso.",
    tags: ["BPC/LOAS", "AUXÍLIO-DOENÇA", "APOSENTADORIAS", "SALÁRIO-MATERNIDADE", "PENSÃO POR MORTE"],
    problemas:
      "O benefício foi negado, a perícia não reconheceu a sua incapacidade ou você não sabe se já tem direito a se aposentar? Analisamos o seu histórico, organizamos a documentação e indicamos o caminho no INSS ou na Justiça Federal.",
    checklist: [
      "BPC/LOAS para pessoa idosa e pessoa com deficiência",
      "Auxílio por incapacidade temporária (auxílio-doença)",
      "Salário-maternidade",
      "Aposentadoria por idade, por tempo de contribuição e por incapacidade permanente",
      "Pensão por morte",
      "Revisão e recurso de benefícios indeferidos",
    ],
  },
  {
    id: "familia",
    numero: "02",
    titulo: "Direito de Família",
    tituloCurto: "Família",
    rotuloContato: "Direito de Família",
    resumo:
      "Divórcio, guarda compartilhada, pensão alimentícia, tutela e curatela, união estável e inventário.",
    tags: ["DIVÓRCIO", "GUARDA", "PENSÃO ALIMENTÍCIA", "CURATELA", "INVENTÁRIO"],
    problemas:
      "Momentos de mudança na família pedem cuidado e clareza. Orientamos sobre divórcio, guarda dos filhos, pensão e partilha, buscando acordos sempre que possível e atuando com firmeza quando o diálogo não basta.",
    checklist: [
      "Divórcio consensual e litigioso",
      "Guarda compartilhada e regulamentação de convivência",
      "Pensão alimentícia: fixação, revisão e execução",
      "Tutela e curatela",
      "Reconhecimento e dissolução de união estável",
      "Inventário",
    ],
  },
  {
    id: "civel",
    numero: "03",
    titulo: "Direito Cível",
    tituloCurto: "Cível",
    rotuloContato: "Direito Cível",
    resumo:
      "Contratos, indenizações por danos morais e materiais, cobranças, responsabilidade civil e defesa patrimonial.",
    tags: ["CONTRATOS", "INDENIZAÇÕES", "COBRANÇAS", "RESPONSABILIDADE CIVIL"],
    problemas:
      "Um contrato mal redigido, um prejuízo causado por terceiros ou uma dívida que não é paga podem trazer anos de dor de cabeça. Revisamos documentos, prevenimos conflitos e atuamos para proteger o seu patrimônio.",
    checklist: [
      "Elaboração e revisão de contratos particulares",
      "Indenizações por danos morais e materiais",
      "Cobranças e execuções",
      "Ações possessórias",
      "Responsabilidade civil",
      "Regularização de situações patrimoniais",
    ],
  },
  {
    id: "consumidor",
    numero: "04",
    titulo: "Direito do Consumidor",
    tituloCurto: "Consumidor",
    rotuloContato: "Direito do Consumidor",
    resumo:
      "Cobranças indevidas, negativação abusiva, bancos e consignados, planos de saúde e falhas de serviços.",
    tags: ["NEGATIVAÇÃO", "BANCOS", "CONSIGNADOS", "PLANOS DE SAÚDE", "VOOS"],
    problemas:
      "Nome negativado sem motivo, descontos no benefício que você não reconhece, plano de saúde que negou cobertura ou voo cancelado? Avaliamos o caso e buscamos a reparação adequada.",
    checklist: [
      "Negativação indevida (SPC/Serasa)",
      "Fraudes e descontos bancários e em empréstimos consignados",
      "Planos de saúde: negativas de cobertura",
      "Problemas com energia elétrica e telefonia",
      "Transporte aéreo: cancelamentos e atrasos de voos",
      "Vícios em produtos ou serviços",
    ],
  },
];

export const opcoesArea = [
  ...areas.map((a) => ({ id: a.id as string, rotulo: a.rotuloContato })),
  { id: "outro", rotulo: "Outro assunto" },
];

export const modalidades = [
  { id: "presencial", rotulo: "Atendimento Presencial — Centro de Teresina" },
  { id: "online", rotulo: "Atendimento Online" },
] as const;

export const triagem: { area: AreaId; texto: string }[] = [
  { area: "previdenciario", texto: "Quero avaliar BPC/LOAS ou benefício negado no INSS" },
  {
    area: "previdenciario",
    texto: "Preciso pedir Auxílio-Doença, Aposentadoria ou Salário-Maternidade",
  },
  { area: "familia", texto: "Preciso de orientação sobre Divórcio, Guarda ou Pensão Alimentícia" },
  { area: "familia", texto: "Preciso de ajuda com Tutela, Curatela ou Inventário" },
  { area: "consumidor", texto: "Tive problema com banco, cobrança indevida ou plano de saúde" },
  { area: "civel", texto: "Preciso de orientação em Contrato ou Ação Cível" },
];

export const pilares = [
  {
    titulo: "Acolhimento sem Juridiquês",
    texto:
      "Explicamos cada passo em linguagem simples. Você entende o que está acontecendo e participa das decisões sobre o seu caso.",
  },
  {
    titulo: "Estratégia Personalizada",
    texto:
      "Nenhum caso é igual a outro. Estudamos documentos, prazos e alternativas para definir a via mais adequada: administrativa, consensual ou judicial.",
  },
  {
    titulo: "Transparência em Cada Etapa",
    texto:
      "Você acompanha as movimentações com atualizações claras, sabendo o que já foi feito e quais são os próximos passos.",
  },
];

export const jornada = [
  {
    numero: "01",
    titulo: "Primeiro Contato",
    texto:
      "Você relata a sua situação pelo WhatsApp ou agenda um horário no escritório, no Centro de Teresina.",
  },
  {
    numero: "02",
    titulo: "Análise Técnica",
    texto:
      "As sócias avaliam documentos, prazos e a melhor via para o caso: administrativa, consensual ou judicial.",
  },
  {
    numero: "03",
    titulo: "Estratégia & Protocolo",
    texto:
      "Atuação fundamentada no INSS, em cartório ou no Judiciário, com foco no reconhecimento do seu direito.",
  },
  {
    numero: "04",
    titulo: "Acompanhamento Próximo",
    texto:
      "Atualizações em linguagem acessível sobre cada movimentação, do protocolo até a conclusão do caso.",
  },
];

export const faq = [
  {
    pergunta: "Moro fora de Teresina ou em outro estado. Posso ser atendido online?",
    resposta:
      "Sim. O atendimento online alcança todo o Brasil: a conversa inicial acontece pelo WhatsApp, os documentos podem ser enviados em fotos ou PDF e, quando necessário, fazemos reuniões por videochamada. O acompanhamento segue o mesmo padrão do atendimento presencial.",
  },
  {
    pergunta: "Meu benefício do INSS foi negado. Ainda posso recorrer ou entrar na Justiça?",
    resposta:
      "Em muitos casos, sim. Após o indeferimento, é possível apresentar recurso administrativo ao próprio INSS ou ajuizar ação na Justiça Federal, conforme a situação. Os prazos e o melhor caminho dependem do motivo da negativa, por isso é importante analisar a carta de indeferimento e os documentos o quanto antes.",
  },
  {
    pergunta:
      "Quais documentos preciso levar para a primeira análise de BPC/LOAS ou auxílio-doença?",
    resposta:
      "Em geral: documento de identidade com foto, CPF, comprovante de residência, número do NIS/CadÚnico (no caso do BPC/LOAS), laudos, exames e receituários médicos atualizados, além de eventuais cartas ou decisões do INSS. Se não tiver tudo em mãos, entre em contato mesmo assim: orientamos o que reunir.",
  },
  {
    pergunta: "É possível resolver divórcio ou guarda de forma consensual e mais rápida?",
    resposta:
      "Quando há diálogo entre as partes, sim. O divórcio consensual pode, em determinadas situações, ser feito em cartório, e acordos de guarda, convivência e pensão podem ser formalizados e homologados judicialmente. A experiência das sócias em mediação de conflitos contribui para soluções construídas com equilíbrio.",
  },
  {
    pergunta: "Como agendar um atendimento presencial no Centro de Teresina?",
    resposta:
      "Envie uma mensagem pelo WhatsApp (86) 99506-4259 informando o assunto e a sua disponibilidade. O escritório fica na Rua Rui Barbosa, 146, Edifício Jesus Thomaz Tajra, Centro (Sul), e atende de segunda a sexta, das 09h00 às 17h00.",
  },
];

export const navegacao = [
  { href: "/", rotulo: "INÍCIO" },
  { href: "/as-socias", rotulo: "AS SÓCIAS" },
  { href: "/areas-de-atuacao", rotulo: "ÁREAS DE ATUAÇÃO" },
  { href: "/como-funciona", rotulo: "COMO FUNCIONA" },
  { href: "/contato", rotulo: "CONTATO" },
] as const;

/** Link para a página de contato com área e assunto pré-selecionados. */
export function linkContato(area?: string, assunto?: string) {
  const params = new URLSearchParams();
  if (area) params.set("area", area);
  if (assunto) params.set("assunto", assunto);
  const qs = params.toString();
  return qs ? `/contato?${qs}` : "/contato";
}

export function linkWhatsApp(mensagem?: string) {
  return mensagem
    ? `${escritorio.whatsapp.url}?text=${encodeURIComponent(mensagem)}`
    : escritorio.whatsapp.url;
}

export const mensagemPadraoWhatsApp =
  "Olá! Gostaria de iniciar um atendimento com a Santos & Lemos Advocacia.";
