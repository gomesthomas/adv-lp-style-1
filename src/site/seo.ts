// Metadados (<head>) e dados estruturados Schema.org (JSON-LD) de cada página.
import { SITE_URL, escritorio, equipe, type Advogado } from './dados';
import { areasPublicas, areas } from './areas';
import imagens from './imagens.json';

export const ID_ESCRITORIO = `${SITE_URL}/#escritorio`;
export const ID_SITE = `${SITE_URL}/#website`;
export const idPessoa = (id: string) => `${SITE_URL}/equipe#${id}`;
export const OG_IMAGEM = `${SITE_URL}/img/og-louzada-sousa.jpg`;

export type Meta = {
  caminho: string; // ex.: "/" ou "/direito-trabalhista"
  titulo: string;
  descricao: string;
  indexavel: boolean;
  tipoOg?: 'website' | 'article' | 'profile';
  schema?: object[];
  lastmod?: string | null;
};

export const urlAbsoluta = (caminho: string) => (caminho === '/' ? `${SITE_URL}/` : `${SITE_URL}${caminho}`);

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** forcarNoindex: usado no ambiente de pré-visualização (Preview da Vercel). */
export function montarHead(meta: Meta, forcarNoindex = false): string {
  const url = urlAbsoluta(meta.caminho);
  const grafo = {
    '@context': 'https://schema.org',
    '@graph': [schemaEscritorio(), schemaSite(), ...(meta.schema ?? [])],
  };
  const jsonLd = JSON.stringify(grafo).replace(/</g, '\\u003c');
  return [
    `<title>${esc(meta.titulo)}</title>`,
    `<meta name="description" content="${esc(meta.descricao)}" />`,
    ...(meta.indexavel ? [`<link rel="canonical" href="${url}" />`] : []),
    `<meta name="robots" content="${forcarNoindex ? 'noindex, nofollow' : meta.indexavel ? 'index, follow, max-image-preview:large' : 'noindex, follow'}" />`,
    `<meta property="og:type" content="${meta.tipoOg ?? 'website'}" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${esc(escritorio.nome)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.titulo)}" />`,
    `<meta property="og:description" content="${esc(meta.descricao)}" />`,
    `<meta property="og:image" content="${OG_IMAGEM}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="As advogadas Lívia Louzada e Rayane de Sousa, do escritório Louzada &amp; Sousa Advocacia" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}

// ---------------------------------------------------------------------------
// Entidades
// ---------------------------------------------------------------------------

const DIAS: Record<string, string> = {
  Monday: 'https://schema.org/Monday',
  Tuesday: 'https://schema.org/Tuesday',
  Wednesday: 'https://schema.org/Wednesday',
  Thursday: 'https://schema.org/Thursday',
  Friday: 'https://schema.org/Friday',
  Saturday: 'https://schema.org/Saturday',
  Sunday: 'https://schema.org/Sunday',
};

export function schemaEscritorio() {
  const e = escritorio;
  const sameAs = [e.instagram, e.googleBusinessProfile, ...e.outrosPerfis].filter(Boolean);
  return {
    '@type': 'LegalService',
    '@id': ID_ESCRITORIO,
    name: e.nome,
    ...(e.razaoSocial ? { legalName: e.razaoSocial } : {}),
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    image: OG_IMAGEM,
    telephone: e.telefoneE164,
    email: e.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${e.endereco.logradouro}, ${e.endereco.bairro}`,
      addressLocality: e.endereco.cidade,
      addressRegion: e.endereco.uf,
      ...(e.endereco.cep ? { postalCode: e.endereco.cep } : {}),
      addressCountry: 'BR',
    },
    areaServed: { '@type': 'City', name: 'Ipatinga' },
    knowsAbout: areas.filter((a) => a.confirmada).map((a) => a.nome),
    ...(e.horario
      ? {
          openingHoursSpecification: e.horario.map((h) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: h.dias.map((d) => DIAS[d]),
            opens: h.abre,
            closes: h.fecha,
          })),
        }
      : {}),
    sameAs,
    employee: equipe.map((p) => ({ '@id': idPessoa(p.id) })),
  };
}

export function schemaSite() {
  return {
    '@type': 'WebSite',
    '@id': ID_SITE,
    url: `${SITE_URL}/`,
    name: escritorio.nome,
    inLanguage: 'pt-BR',
    publisher: { '@id': ID_ESCRITORIO },
  };
}

export function schemaPessoa(p: Advogado) {
  const img = (imagens as Record<string, { larguras: number[] }>)[p.foto];
  return {
    '@type': 'Person',
    '@id': idPessoa(p.id),
    name: p.nome,
    jobTitle: p.cargo,
    description: p.descricao,
    image: `${SITE_URL}/img/${p.foto}-${img.larguras[img.larguras.length - 1]}.webp`,
    url: `${SITE_URL}/equipe#${p.id}`,
    worksFor: { '@id': ID_ESCRITORIO },
    ...(p.oab ? { identifier: { '@type': 'PropertyValue', propertyID: 'OAB', value: p.oab } } : {}),
    knowsAbout: p.areas
      .map((s) => areasPublicas().find((a) => a.slug === s)?.nome)
      .filter(Boolean),
  };
}

export function schemaPagina(meta: { caminho: string; titulo: string; descricao: string }, tipo = 'WebPage') {
  const url = urlAbsoluta(meta.caminho);
  return {
    '@type': tipo,
    '@id': `${url}#pagina`,
    url,
    name: meta.titulo,
    description: meta.descricao,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': ID_SITE },
    about: { '@id': ID_ESCRITORIO },
  };
}

export type Migalha = { nome: string; caminho: string };

export function schemaBreadcrumb(itens: Migalha[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: m.nome,
      item: urlAbsoluta(m.caminho),
    })),
  };
}
