// Gera o HTML estático de todas as páginas, o sitemap.xml e um relatório de
// verificação. Roda depois de `vite build` e `vite build --ssr` (ver package.json).
//
// Ambiente:
//   VERCEL_ENV=production -> rascunhos e áreas não confirmadas não são gerados; o build FALHA se houver
//                            pendência bloqueante (data-pendente, ex.: OAB) ou página sem aprovação
//                            das sócias (aprovacoes em src/site/dados.ts).
//   VERCEL_ENV=preview    -> tudo é gerado com "noindex, nofollow" e faixa de ambiente de testes;
//                            pendências e falta de aprovação geram apenas aviso.
//   local                 -> como o preview, porém sem a faixa e sem forçar noindex.
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE = 'https://www.louzadaesousa.com.br';
const DIST = 'dist';
const producao = process.env.VERCEL_ENV === 'production';
const preview = process.env.VERCEL_ENV === 'preview';

const mod = await import(pathToFileURL(path.resolve('.ssr/render.js')).href);
const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');
const paginas = mod.listarPaginas({ rascunhos: !producao });

const arquivoDe = (caminho) => (caminho === '/' ? 'index.html' : `${caminho.slice(1)}.html`);
const erros = [];
const avisos = [];
const relatorio = [];
const titulos = new Map();
const descricoes = new Map();

for (const p of [...paginas, mod.pagina404]) {
  const html = mod.montarHtml(template, p, preview);
  const destino = path.join(DIST, p === mod.pagina404 ? '404.html' : arquivoDe(p.caminho));
  await fs.mkdir(path.dirname(destino), { recursive: true });
  await fs.writeFile(destino, html);

  // --- verificações -------------------------------------------------------
  const corpo = html.slice(html.indexOf('<body'));
  const h1 = (corpo.match(/<h1[\s>]/g) ?? []).length;
  const titulo = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? null;
  const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] ?? '';
  const texto = corpo.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const pendencias = [...html.matchAll(/data-pendente="([^"]+)"/g)].map((m) => m[1]);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      erros.push(`${p.caminho}: JSON-LD inválido`);
    }
  }

  if (h1 !== 1) erros.push(`${p.caminho}: ${h1} elementos <h1> (esperado 1)`);
  if (p.indexavel) {
    if (canonical !== (p.caminho === '/' ? `${SITE}/` : `${SITE}${p.caminho}`)) erros.push(`${p.caminho}: canonical incorreto (${canonical})`);
    if (titulos.has(titulo)) erros.push(`${p.caminho}: título repetido de ${titulos.get(titulo)}`);
    titulos.set(titulo, p.caminho);
    const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
    if (descricoes.has(desc)) erros.push(`${p.caminho}: description repetida de ${descricoes.get(desc)}`);
    descricoes.set(desc, p.caminho);
  }
  if (!p.aprovado) (producao ? erros : avisos).push(`${p.caminho}: aguardando aprovação das sócias`);
  for (const r of new Set(pendencias)) {
    (producao ? erros : avisos).push(`${p.caminho}: pendência "${r}"`);
  }
  relatorio.push({
    pagina: p.caminho,
    arquivo: path.relative(DIST, destino).replace(/\\/g, '/'),
    indexavel: p.indexavel ? 'sim' : 'não',
    aprovada: p.aprovado ? 'sim' : 'não',
    h1,
    palavras: texto.split(' ').length,
    titulo: titulo.length > 60 ? `${titulo.slice(0, 57)}...` : titulo,
  });
}

// --- sitemap.xml (apenas páginas públicas e indexáveis) ------------------------
const urls = paginas
  .filter((p) => p.indexavel)
  .map((p) => {
    const loc = p.caminho === '/' ? `${SITE}/` : `${SITE}${p.caminho}`;
    const lastmod = p.lastmod ? `\n    <lastmod>${p.lastmod}</lastmod>` : '';
    return `  <url>\n    <loc>${loc}</loc>${lastmod}\n  </url>`;
  });
await fs.writeFile(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);

console.log(`\nPáginas geradas (${producao ? 'PRODUÇÃO' : preview ? 'PREVIEW (noindex, nofollow)' : 'local'}):`);
console.table(relatorio);
console.log(`sitemap.xml: ${urls.length} URLs`);
if (avisos.length) console.warn(`\nAVISOS (${avisos.length}):\n- ${[...new Set(avisos)].join('\n- ')}`);
if (erros.length) {
  console.error(`\nERROS (${erros.length}):\n- ${[...new Set(erros)].join('\n- ')}`);
  process.exit(1);
}
console.log('\nVerificação concluída sem erros.');
