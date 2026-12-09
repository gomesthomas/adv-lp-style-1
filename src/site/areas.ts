// ============================================================================
// ÁREAS DE ATUAÇÃO
// `resumo` = texto já publicado no site (cards da home).
// `intro`, `temas` e `secoes` = RASCUNHO técnico pendente de aprovação das
// sócias (Plano técnico, item 8: "texto autoral aprovado pelas advogadas").
// `confirmada: false` => a página é gerada com noindex, fica fora do sitemap e
// fora dos menus até o escritório confirmar que atua na área.
// ============================================================================

export type IconeArea = 'trabalho' | 'previdencia' | 'familia' | 'tributario' | 'bancario' | 'civil';

export type Area = {
  slug: string | null; // null = sem página própria (apenas card na home)
  nome: string;
  icone: IconeArea;
  resumo: string;
  confirmada: boolean;
  revisado: boolean;
  tituloSeo?: string;
  descricaoMeta?: string;
  h1?: string;
  intro?: string[];
  temas?: string[];
  secoes?: { titulo: string; paragrafos: string[] }[];
  relacionadas?: string[];
};

const ATENDIMENTO = {
  titulo: 'Como funciona o atendimento',
  paragrafos: [
    'O primeiro contato pode ser feito pelo WhatsApp, por telefone ou presencialmente no escritório, em Ipatinga (MG). Na primeira consulta, realizamos uma análise preliminar do caso para entender a viabilidade jurídica e as possíveis estratégias.',
    'A documentação necessária varia conforme a natureza da demanda. Em geral, são solicitados documentos de identificação e comprovantes relacionados aos fatos. Com a digitalização dos processos judiciais, o escritório também atua em tribunais de outras localidades.',
  ],
};

export const areas: Area[] = [
  {
    slug: 'direito-trabalhista',
    nome: 'Direito trabalhista',
    icone: 'trabalho',
    resumo: 'Atuação dedicada na defesa e garantia dos direitos nas relações de trabalho.',
    confirmada: true,
    revisado: false,
    tituloSeo: 'Direito Trabalhista em Ipatinga | Louzada & Sousa',
    descricaoMeta:
      'Advocacia trabalhista em Ipatinga (MG): orientação e atuação em rescisão, verbas rescisórias, horas extras, adicionais e demais direitos nas relações de trabalho.',
    h1: 'Direito trabalhista',
    intro: [
      'Atuação dedicada na defesa e garantia dos direitos nas relações de trabalho.',
      'O escritório orienta trabalhadores e trabalhadoras sobre seus direitos durante o contrato e após o seu encerramento, com análise individual de cada situação e linguagem acessível em todas as etapas.',
    ],
    temas: [
      'Rescisão do contrato e verbas rescisórias',
      'Rescisão indireta',
      'Horas extras e jornada de trabalho, incluindo turnos ininterruptos de revezamento',
      'Adicionais de insalubridade e periculosidade',
      'Comissões e salário pago “por fora” (extrafolha)',
      'Reconhecimento de vínculo de emprego',
    ],
    secoes: [ATENDIMENTO],
    relacionadas: ['direito-previdenciario', 'direito-de-familia'],
  },
  {
    slug: 'direito-previdenciario',
    nome: 'Direito previdenciário',
    icone: 'previdencia',
    resumo:
      'Atuação em aposentadorias, revisões e benefícios do INSS, incluindo aposentadoria especial, rural, benefícios por incapacidade, pensão por morte e BPC/LOAS.',
    confirmada: true,
    revisado: false,
    tituloSeo: 'Direito Previdenciário em Ipatinga | Louzada & Sousa',
    descricaoMeta:
      'Advocacia previdenciária em Ipatinga (MG): aposentadorias, revisões e benefícios do INSS, como aposentadoria especial e rural, incapacidade, pensão por morte e BPC/LOAS.',
    h1: 'Direito previdenciário',
    intro: [
      'Atuação em aposentadorias, revisões e benefícios do INSS, incluindo aposentadoria especial, rural, benefícios por incapacidade, pensão por morte e BPC/LOAS.',
      'O atendimento envolve a análise do histórico contributivo e dos documentos de cada pessoa, tanto em pedidos administrativos quanto em ações judiciais.',
    ],
    temas: [
      'Aposentadoria especial',
      'Aposentadoria rural',
      'Revisão de aposentadorias e benefícios',
      'Benefícios por incapacidade, inclusive em caso de indeferimento',
      'Pensão por morte',
      'Benefício de Prestação Continuada (BPC/LOAS)',
    ],
    secoes: [ATENDIMENTO],
    relacionadas: ['direito-trabalhista', 'direito-de-familia'],
  },
  {
    slug: 'direito-de-familia',
    nome: 'Direito de família',
    icone: 'familia',
    resumo: 'Mediação e resolução de conflitos familiares com sensibilidade.',
    confirmada: true,
    revisado: false,
    tituloSeo: 'Direito de Família em Ipatinga | Louzada & Sousa',
    descricaoMeta:
      'Advocacia de família em Ipatinga (MG): divórcio, partilha de bens, pensão alimentícia, guarda e convivência, com mediação e resolução de conflitos familiares.',
    h1: 'Direito de família',
    intro: [
      'Mediação e resolução de conflitos familiares com sensibilidade.',
      'Questões familiares exigem cuidado com as pessoas envolvidas. Sempre que possível, o escritório busca soluções consensuais, sem deixar de adotar as medidas judiciais necessárias quando o acordo não é viável.',
    ],
    temas: [
      'Divórcio consensual e litigioso',
      'Partilha de bens, inclusive posterior ao divórcio',
      'Pensão alimentícia: fixação, revisão e execução',
      'Guarda e regime de convivência',
      'Inventário e sucessões',
    ],
    secoes: [ATENDIMENTO],
    relacionadas: ['direito-trabalhista', 'direito-previdenciario'],
  },
  {
    slug: null,
    nome: 'Direito tributário',
    icone: 'tributario',
    resumo: 'Planejamento e defesa em questões fiscais complexas.',
    confirmada: true, // card já publicado; não há página própria (não consta no Plano técnico)
    revisado: true,
  },
  {
    slug: 'direito-bancario',
    nome: 'Direito bancário',
    icone: 'bancario',
    resumo: 'Contratos bancários e empréstimos consignados.',
    confirmada: false, // consta no Plano técnico; aguarda confirmação do escritório
    revisado: false,
    tituloSeo: 'Direito Bancário em Ipatinga | Louzada & Sousa',
    descricaoMeta:
      'Advocacia em direito bancário em Ipatinga (MG): contratos bancários, empréstimos consignados não reconhecidos e cartões de crédito consignado (RMC/RCC).',
    h1: 'Direito bancário',
    intro: [
      'Orientação e atuação em questões envolvendo contratos bancários e empréstimos consignados.',
    ],
    temas: [
      'Empréstimo consignado não reconhecido',
      'Cartão de crédito consignado (RMC) e cartão consignado de benefício (RCC)',
      'Revisão de contratos bancários',
      'Descontos indevidos em conta ou benefício',
    ],
    secoes: [ATENDIMENTO],
    relacionadas: ['direito-civil-e-consumidor', 'direito-previdenciario'],
  },
  {
    slug: 'direito-civil-e-consumidor',
    nome: 'Direito civil e do consumidor',
    icone: 'civil',
    resumo: 'Responsabilidade civil e relações de consumo.',
    confirmada: false, // consta no Plano técnico; aguarda confirmação do escritório
    revisado: false,
    tituloSeo: 'Direito Civil e do Consumidor em Ipatinga | Louzada & Sousa',
    descricaoMeta:
      'Advocacia em direito civil e do consumidor em Ipatinga (MG): responsabilidade civil, cobranças e negativações indevidas e falhas na prestação de serviços.',
    h1: 'Direito civil e do consumidor',
    intro: ['Orientação e atuação em responsabilidade civil e nas relações de consumo.'],
    temas: [
      'Responsabilidade civil e indenizações',
      'Cobranças e negativações indevidas',
      'Falhas na prestação de serviços e vícios de produtos',
      'Contratos civis',
    ],
    secoes: [ATENDIMENTO],
    relacionadas: ['direito-bancario', 'direito-trabalhista'],
  },
];

export const areasComPagina = () => areas.filter((a) => a.slug) as (Area & { slug: string })[];
export const areasPublicas = () => areasComPagina().filter((a) => a.confirmada);
export const areaPorSlug = (slug: string) => areas.find((a) => a.slug === slug);
