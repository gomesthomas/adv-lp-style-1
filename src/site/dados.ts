// ============================================================================
// DADOS INSTITUCIONAIS — fonte única para páginas, rodapé e dados estruturados.
//
// Regra: só entra aqui informação já publicada no site ou confirmada pelo
// escritório. Campos com `null` estão PENDENTES de confirmação:
//   - campos marcados como "bloqueante" aparecem no site como "a confirmar" e
//     impedem o build de PRODUÇÃO (VERCEL_ENV=production) até serem preenchidos;
//   - os demais são simplesmente omitidos enquanto forem null.
// Lista completa de pendências: REVISAO-CONTEUDO.md
// ============================================================================

export const SITE_URL = 'https://www.louzadaesousa.com.br';

export const WHATSAPP_URL = 'https://wa.me/message/ZTFJATTNKIECP1';

export const escritorio = {
  nome: 'Louzada & Sousa Advocacia',
  nomeCurto: 'Louzada & Sousa',
  /** Razão social registrada na OAB/MG — pendente (não exibida enquanto null) */
  razaoSocial: null as string | null,
  /** Registro da sociedade de advogados na OAB/MG — BLOQUEANTE */
  registroSociedadeOab: null as string | null,
  telefone: '(31) 99598-2410',
  telefoneE164: '+5531995982410',
  email: 'louzadaesousa@gmail.com',
  endereco: {
    // Grafia conforme publicada no site. Confirmar se o correto é "Dilermando Reis".
    logradouro: 'R. Dilermano Réis, 775 - A',
    bairro: 'Ideal',
    cidade: 'Ipatinga',
    uf: 'MG',
    /** CEP — pendente */
    cep: null as string | null,
  },
  /**
   * Horário de atendimento — pendente. Formato para quando confirmado:
   * [{ dias: ['Monday','Tuesday','Wednesday','Thursday','Friday'], abre: '08:00', fecha: '18:00' }]
   */
  horario: null as { dias: string[]; abre: string; fecha: string }[] | null,
  /** Texto exibido para o horário (ex.: "Segunda a sexta, das 8h às 18h") — pendente */
  horarioTexto: null as string | null,
  instagram: 'https://www.instagram.com/louzada.sousa_adv/',
  /** Link do Perfil da Empresa no Google — pendente */
  googleBusinessProfile: null as string | null,
  /** Outros perfis oficiais (LinkedIn, Facebook etc.) — pendente */
  outrosPerfis: [] as string[],
};

export type Advogado = {
  id: string;
  nome: string;
  cargo: string;
  descricao: string;
  foto: 'livia-louzada' | 'rayane-de-sousa' | 'igor-oliveira';
  /** Inscrição na OAB (ex.: "OAB/MG 000.000") — BLOQUEANTE */
  oab: string | null;
  areas: string[];
};

// Textos idênticos aos publicados no site em 09/12/2026.
export const equipe: Advogado[] = [
  {
    id: 'livia-louzada',
    nome: 'Lívia Louzada',
    cargo: 'Advogada Trabalhista',
    descricao:
      'Formada em Direito em 2017, é especialista em Direito do Trabalho e de Família. Atua com sensibilidade e firmeza na defesa dos direitos das pessoas, acreditando que ser advogada é lutar diariamente por justiça e dar voz a cada história.',
    foto: 'livia-louzada',
    oab: null,
    areas: ['direito-trabalhista', 'direito-de-familia'],
  },
  {
    id: 'rayane-de-sousa',
    nome: 'Rayane de Sousa',
    cargo: 'Advogada Trabalhista',
    descricao:
      'Formada em Direito em 2017, atua com dedicação e empatia na defesa dos direitos das pessoas em diversas áreas jurídicas, com especialização em Direito do Trabalho. Acredita que ser advogada é transformar justiça em realidade, um caso de cada vez.',
    foto: 'rayane-de-sousa',
    oab: null,
    areas: ['direito-trabalhista'],
  },
  {
    id: 'igor-oliveira',
    nome: 'Igor Oliveira',
    cargo: 'Advogado Previdenciário',
    descricao:
      'Formado em Direito em 2016, dedica sua carreira à área previdenciária, com foco na garantia de direitos e na valorização da dignidade humana. Acredita que cada processo é uma oportunidade de promover justiça e transformar vidas.',
    foto: 'igor-oliveira',
    oab: null,
    areas: ['direito-previdenciario'],
  },
];

export const valores = [
  {
    num: '01',
    titulo: 'Transparência absoluta',
    desc: 'Mantemos nossos clientes informados sobre cada etapa do processo com linguagem acessível.',
  },
  {
    num: '02',
    titulo: 'Estratégia personalizada',
    desc: 'Cada caso é único e exige uma abordagem desenhada especificamente para seus objetivos.',
  },
  {
    num: '03',
    titulo: 'Ética inegociável',
    desc: 'Atuamos dentro dos mais rigorosos padrões morais e profissionais do mercado jurídico.',
  },
];

export const faq = [
  {
    pergunta: 'Como funciona a primeira consulta?',
    resposta:
      'Realizamos uma análise preliminar do seu caso para entender a viabilidade jurídica e as possíveis estratégias a serem adotadas.',
  },
  {
    pergunta: 'Quais documentos são necessários para iniciar um processo?',
    resposta:
      'A documentação varia conforme a natureza da ação. Em geral, solicitamos documentos de identificação e comprovantes relacionados ao fato jurídico.',
  },
  {
    pergunta: 'O escritório atende em todo o território nacional?',
    resposta:
      'Sim, com a digitalização dos processos judiciais, conseguimos atuar em tribunais de todo o Brasil com a mesma eficiência.',
  },
  {
    pergunta: 'Quais são as formas de pagamento dos honorários?',
    resposta:
      'Trabalhamos com diversas modalidades, incluindo honorários fixos, por hora trabalhada ou por êxito, dependendo da especificidade do serviço.',
  },
];

export const enderecoCompleto = () => {
  const e = escritorio.endereco;
  return `${e.logradouro}, ${e.bairro}, ${e.cidade} - ${e.uf}${e.cep ? `, CEP ${e.cep}` : ''}`;
};

export const linkMapa = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoCompleto())}`;

// ============================================================================
// APROVAÇÃO DAS SÓCIAS (Plano técnico: "Não publicar mudanças de conteúdo
// jurídico sem aprovação das sócias").
// Enquanto uma página estiver `false`, o build de PRODUÇÃO falha.
// Pré-visualização e ambiente local não são afetados.
// Artigos do blog são aprovados pelo campo `status: publicado` de cada arquivo.
// ============================================================================
export const aprovacoes: Record<string, boolean> = {
  '/': false,
  '/sobre-o-escritorio': false,
  '/equipe': false,
  '/direito-trabalhista': false,
  '/direito-previdenciario': false,
  '/direito-de-familia': false,
  '/direito-bancario': false,
  '/direito-civil-e-consumidor': false,
  '/contato': false,
  '/blog': false,
  '/politica-de-privacidade': false,
};
