// Ponto de entrada de servidor: gera o HTML estático de cada página no build
// (scripts/prerender.mjs) e no servidor de desenvolvimento (vite.config.ts).
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Home from './site/paginas/Home';
import {
  PaginaArea,
  PaginaSobre,
  PaginaEquipe,
  PaginaContato,
  PaginaBlog,
  PaginaArtigo,
  PaginaPrivacidade,
  PaginaNaoEncontrada,
} from './site/paginas/Internas';
import { areasComPagina } from './site/areas';
import { listarArtigos } from './site/blog';
import { equipe, faq, escritorio, aprovacoes } from './site/dados';
import {
  montarHead,
  schemaPagina,
  schemaBreadcrumb,
  schemaPessoa,
  urlAbsoluta,
  idPessoa,
  ID_ESCRITORIO,
  OG_IMAGEM,
  type Meta,
} from './site/seo';

export type Pagina = Meta & { componente: () => React.ReactElement; aprovado: boolean };

/** rascunhos: false em produção — exclui artigos em rascunho e áreas não confirmadas. */
export type Opcoes = { rascunhos: boolean };

const comGa4 = Boolean(import.meta.env.VITE_GA4_ID);

const migalha = (...itens: [string, string][]) =>
  schemaBreadcrumb([['Início', '/'], ...itens].map(([nome, caminho]) => ({ nome, caminho })));

export function listarPaginas({ rascunhos }: Opcoes): Pagina[] {
  const artigos = listarArtigos(rascunhos);
  const paginas: Pagina[] = [];

  const add = (p: Omit<Pagina, 'schema' | 'aprovado'> & { schema?: object[]; tipoSchema?: string; aprovado?: boolean }) => {
    const { tipoSchema, ...resto } = p;
    paginas.push({
      ...resto,
      aprovado: p.aprovado ?? aprovacoes[p.caminho] === true,
      schema: [schemaPagina(p, tipoSchema), ...(p.schema ?? [])],
    });
  };

  add({
    caminho: '/',
    titulo: 'Louzada & Sousa Advocacia | Ipatinga, MG',
    descricao:
      'Escritório de advocacia em Ipatinga (MG), com atuação nas áreas trabalhista, previdenciária e de família. Atendimento presencial e online, conforme disponibilidade.',
    indexavel: true,
    componente: () => <Home />,
    schema: [
      {
        '@type': 'FAQPage',
        '@id': `${urlAbsoluta('/')}#faq`,
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.pergunta,
          acceptedAnswer: { '@type': 'Answer', text: f.resposta },
        })),
      },
    ],
  });

  add({
    caminho: '/sobre-o-escritorio',
    titulo: 'Sobre o escritório | Louzada & Sousa Advocacia',
    descricao:
      'Conheça o escritório Louzada & Sousa Advocacia, em Ipatinga (MG): áreas de atuação, valores, equipe e modalidades de atendimento presencial e à distância.',
    indexavel: true,
    tipoSchema: 'AboutPage',
    componente: () => <PaginaSobre />,
    schema: [migalha(['O escritório', '/sobre-o-escritorio'])],
  });

  add({
    caminho: '/equipe',
    titulo: 'Equipe | Louzada & Sousa Advocacia',
    descricao:
      'Conheça a equipe do escritório Louzada & Sousa Advocacia, em Ipatinga (MG): Lívia Louzada, Rayane de Sousa e Igor Oliveira.',
    indexavel: true,
    tipoSchema: 'ProfilePage',
    componente: () => <PaginaEquipe />,
    schema: [migalha(['Equipe', '/equipe']), ...equipe.map(schemaPessoa)],
  });

  for (const area of areasComPagina()) {
    if (!area.confirmada && !rascunhos) continue; // área não confirmada nunca vai para produção
    add({
      caminho: `/${area.slug}`,
      titulo: area.tituloSeo!,
      descricao: area.descricaoMeta!,
      indexavel: area.confirmada,
      componente: () => <PaginaArea area={area} artigos={artigos} />,
      schema: [
        migalha(['Áreas de atuação', '/#areas'], [area.nome, `/${area.slug}`]),
        {
          '@type': 'Service',
          '@id': `${urlAbsoluta(`/${area.slug}`)}#servico`,
          name: area.nome,
          serviceType: area.nome,
          description: area.resumo,
          provider: { '@id': ID_ESCRITORIO },
          areaServed: { '@type': 'City', name: 'Ipatinga' },
        },
      ],
    });
  }

  add({
    caminho: '/contato',
    titulo: 'Contato | Louzada & Sousa Advocacia em Ipatinga',
    descricao: `Endereço, telefone, WhatsApp e e-mail do escritório Louzada & Sousa Advocacia, em Ipatinga (MG). Telefone ${escritorio.telefone}.`,
    indexavel: true,
    tipoSchema: 'ContactPage',
    componente: () => <PaginaContato />,
    schema: [migalha(['Contato', '/contato'])],
  });

  add({
    caminho: '/blog',
    titulo: 'Blog | Louzada & Sousa Advocacia',
    descricao:
      'Artigos informativos sobre direito do trabalho, previdenciário e de família, escritos pela equipe do escritório Louzada & Sousa Advocacia.',
    indexavel: true,
    tipoSchema: 'CollectionPage',
    componente: () => <PaginaBlog artigos={artigos} />,
    schema: [migalha(['Blog', '/blog'])],
  });

  for (const artigo of artigos) {
    const caminho = `/blog/${artigo.slug}`;
    const publicado = artigo.status === 'publicado';
    add({
      caminho,
      titulo: `${artigo.titulo} | Louzada & Sousa`,
      descricao: artigo.descricao,
      indexavel: publicado,
      aprovado: publicado,
      tipoOg: 'article',
      lastmod: artigo.revisado ?? artigo.publicado,
      componente: () => <PaginaArtigo artigo={artigo} />,
      schema: [
        migalha(['Blog', '/blog'], [artigo.titulo, caminho]),
        {
          '@type': 'BlogPosting',
          '@id': `${urlAbsoluta(caminho)}#artigo`,
          headline: artigo.titulo,
          description: artigo.descricao,
          inLanguage: 'pt-BR',
          mainEntityOfPage: { '@id': `${urlAbsoluta(caminho)}#pagina` },
          image: OG_IMAGEM,
          ...(artigo.publicado ? { datePublished: artigo.publicado } : {}),
          ...(artigo.revisado ?? artigo.publicado ? { dateModified: artigo.revisado ?? artigo.publicado } : {}),
          ...(artigo.autor ? { author: { '@id': idPessoa(artigo.autor) } } : {}),
          publisher: { '@id': ID_ESCRITORIO },
        },
      ],
    });
  }

  add({
    caminho: '/politica-de-privacidade',
    titulo: 'Política de privacidade | Louzada & Sousa Advocacia',
    descricao:
      'Saiba como o escritório Louzada & Sousa Advocacia trata dados pessoais de visitantes do site e de quem entra em contato, conforme a LGPD.',
    indexavel: true,
    componente: () => <PaginaPrivacidade comGa4={comGa4} />,
    schema: [migalha(['Política de privacidade', '/politica-de-privacidade'])],
  });

  return paginas;
}

export const pagina404: Pagina = {
  caminho: '/404',
  titulo: 'Página não encontrada | Louzada & Sousa Advocacia',
  descricao: 'O endereço acessado não existe.',
  indexavel: false,
  aprovado: true,
  componente: () => <PaginaNaoEncontrada />,
};

export function encontrarPagina(caminho: string, opcoes: Opcoes): Pagina | undefined {
  const limpo = caminho.length > 1 ? caminho.replace(/\/+$/, '').replace(/\.html$/, '') : caminho;
  return listarPaginas(opcoes).find((p) => p.caminho === limpo);
}

/** Injeta o <head> e o corpo da página no template index.html. */
export function montarHtml(template: string, pagina: Pagina, ambienteTeste = false): string {
  const corpo = renderToStaticMarkup(pagina.componente());
  const faixa = ambienteTeste
    ? '<div role="note" style="background:#29171E;color:#fff;font:600 12px/1.4 Public Sans,sans-serif;text-align:center;padding:6px 16px">Ambiente de testes — conteúdo em revisão, não indexado e sem validade como publicação oficial.</div>'
    : '';
  return template
    .replace('<!--app-head-->', montarHead(pagina, ambienteTeste))
    .replace('<!--app-html-->', faixa + corpo);
}
