// Validação técnica de um site já servido (local ou Preview/produção).
// Uso: node scripts/validar.mjs http://localhost:4173 [--externos] [--saida relatorio.json]
//
// Verifica: status HTTP, rastreamento de links internos (links quebrados e âncoras),
// HTML completo sem JavaScript, title/description/canonical/robots, H1 único,
// JSON-LD válido e coerente com o conteúdo visível, sitemap x páginas indexáveis,
// 404 real, redirecionamentos 308 (fora do localhost), links de contato e,
// com --externos, a resposta dos links externos (WhatsApp, Instagram, Google Maps).
import fs from 'node:fs/promises';

const args = process.argv.slice(2);
const BASE = (args.find((a) => /^https?:/.test(a)) ?? 'http://localhost:4173').replace(/\/$/, '');
const EXTERNOS = args.includes('--externos');
const saidaIdx = args.indexOf('--saida');
const SAIDA = saidaIdx >= 0 ? args[saidaIdx + 1] : null;
const SITE = 'https://www.louzadaesousa.com.br';
const HEADERS = { 'User-Agent': 'Mozilla/5.0 (compatible; OAI-SearchBot/1.0; validacao-local)' };
const local = /localhost|127\.0\.0\.1/.test(BASE);
const EXTRA_HEADERS = process.env.VERCEL_BYPASS ? { 'x-vercel-protection-bypass': process.env.VERCEL_BYPASS } : {};

const erros = [];
const avisos = [];
const ok = [];
const paginas = new Map();
const externos = new Set();
const contatos = new Set();

const paraLocal = (url) => url.replace(SITE, BASE);
const caminhoDe = (url) => new URL(url, BASE).pathname;
const texto = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

async function buscar(url, opcoes = {}) {
  const r = await fetch(url, { redirect: 'manual', headers: { ...HEADERS, ...EXTRA_HEADERS }, ...opcoes });
  const corpo = r.headers.get('content-type')?.includes('text') || r.headers.get('content-type')?.includes('xml') ? await r.text() : '';
  return { status: r.status, corpo, headers: r.headers };
}

async function analisarPagina(caminho) {
  if (paginas.has(caminho)) return;
  paginas.set(caminho, null);
  const { status, corpo, headers } = await buscar(BASE + caminho);
  const info = { caminho, status };
  paginas.set(caminho, info);
  if (status !== 200) {
    erros.push(`${caminho}: HTTP ${status} (link interno quebrado)`);
    return;
  }
  const corpoHtml = corpo.slice(corpo.indexOf('<body'));
  const main = corpoHtml.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
  info.titulo = corpo.match(/<title>([^<]*)<\/title>/)?.[1] ?? null;
  info.descricao = corpo.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? null;
  info.canonical = corpo.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? null;
  info.robots = corpo.match(/<meta name="robots" content="([^"]+)"/)?.[1] ?? null;
  info.xRobotsTag = headers.get('x-robots-tag');
  info.h1 = (corpoHtml.match(/<h1[\s>]/g) ?? []).length;
  info.palavrasConteudoPrincipal = texto(main).split(' ').filter(Boolean).length;
  info.ids = new Set([...corpo.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const visivel = texto(corpoHtml);

  if (!info.titulo) erros.push(`${caminho}: sem <title>`);
  if (!info.descricao) erros.push(`${caminho}: sem meta description`);
  if (info.h1 !== 1) erros.push(`${caminho}: ${info.h1} <h1>`);
  if (info.palavrasConteudoPrincipal < 50) erros.push(`${caminho}: conteúdo principal com só ${info.palavrasConteudoPrincipal} palavras no HTML`);

  // JSON-LD: válido e coerente com o que está visível
  const blocos = [...corpo.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  info.schemaTipos = [];
  for (const b of blocos) {
    let json;
    try {
      json = JSON.parse(b[1]);
    } catch {
      erros.push(`${caminho}: JSON-LD inválido`);
      continue;
    }
    for (const n of json['@graph'] ?? [json]) {
      info.schemaTipos.push(n['@type']);
      const exigirVisivel = (valor, rotulo) => {
        if (valor && !visivel.includes(valor)) erros.push(`${caminho}: schema ${n['@type']}.${rotulo} = "${valor}" não aparece no conteúdo visível`);
      };
      if (n['@type'] === 'LegalService') {
        exigirVisivel(n.email, 'email');
        exigirVisivel(n.address?.addressLocality, 'addressLocality');
        exigirVisivel(n.address?.streetAddress?.split(',')[0], 'streetAddress');
        if (!visivel.includes('(31) 99598-2410')) erros.push(`${caminho}: telefone do schema não visível`);
        if (n.aggregateRating) erros.push(`${caminho}: AggregateRating presente (vedado pelo Plano técnico)`);
      }
      if (n['@type'] === 'Person') {
        exigirVisivel(n.name, 'name');
        exigirVisivel(n.jobTitle, 'jobTitle');
        exigirVisivel(n.description, 'description');
      }
      if (n['@type'] === 'FAQPage') {
        for (const q of n.mainEntity) {
          exigirVisivel(q.name, 'Question.name');
          exigirVisivel(q.acceptedAnswer.text, 'Answer.text');
        }
      }
      if (n['@type'] === 'BreadcrumbList') {
        for (const it of n.itemListElement) exigirVisivel(it.name, 'BreadcrumbList.name');
      }
      if (n['@type'] === 'Service') exigirVisivel(n.description, 'Service.description');
      if (n['@type'] === 'BlogPosting') exigirVisivel(n.headline, 'BlogPosting.headline');
    }
  }

  // Links
  for (const m of corpoHtml.matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
    const href = m[1].replace(/&amp;/g, '&');
    if (href.startsWith('tel:') || href.startsWith('mailto:')) contatos.add(href);
    else if (/^https?:/.test(href) && !href.startsWith(BASE) && !href.startsWith(SITE)) externos.add(href);
    else {
      const u = new URL(paraLocal(href), BASE + caminho);
      info.links = info.links ?? new Set();
      info.links.add(u.pathname + (u.hash || ''));
    }
  }
}

// 1) Rastreamento a partir da home
const fila = ['/'];
while (fila.length) {
  const c = fila.shift();
  await analisarPagina(c);
  for (const l of paginas.get(c)?.links ?? []) {
    const p = l.split('#')[0] || c;
    if (!paginas.has(p)) fila.push(p);
  }
}
// Âncoras
for (const info of paginas.values()) {
  for (const l of info?.links ?? []) {
    const [p, h] = l.split('#');
    if (!h) continue;
    const alvo = paginas.get(p || info.caminho);
    if (alvo?.ids && !alvo.ids.has(h)) erros.push(`${info.caminho}: âncora #${h} inexistente em ${p || info.caminho}`);
  }
}
ok.push(`${paginas.size} páginas alcançadas por links a partir da home`);

// 2) Sitemap x páginas
const sm = await buscar(`${BASE}/sitemap.xml`);
const locs = [...sm.corpo.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (sm.status !== 200) erros.push(`sitemap.xml: HTTP ${sm.status}`);
for (const loc of locs) {
  const c = caminhoDe(paraLocal(loc));
  await analisarPagina(c);
  const info = paginas.get(c);
  if (info.status !== 200) erros.push(`sitemap: ${loc} responde ${info.status}`);
  if (info.canonical !== loc) erros.push(`sitemap: ${loc} tem canonical ${info.canonical}`);
  if (info.robots && /noindex/.test(info.robots) && !/nofollow/.test(info.robots)) erros.push(`sitemap: ${loc} está noindex`);
}
for (const info of paginas.values()) {
  if (info?.status === 200 && info.robots?.startsWith('index') && !locs.includes(info.canonical)) {
    erros.push(`${info.caminho}: indexável mas ausente do sitemap`);
  }
}
ok.push(`sitemap.xml com ${locs.length} URLs, todas 200 e com canonical autorreferente`);

// 3) robots.txt
const rb = await buscar(`${BASE}/robots.txt`);
if (rb.status !== 200 || !/User-agent: OAI-SearchBot\s+Allow: \//.test(rb.corpo)) erros.push('robots.txt ausente ou sem regra do OAI-SearchBot');
if (/Disallow:\s*\/\s*$/m.test(rb.corpo)) erros.push('robots.txt bloqueia o site inteiro');
if (!rb.corpo.includes(`Sitemap: ${SITE}/sitemap.xml`)) erros.push('robots.txt sem referência ao sitemap www');

// 4) 404 e 308
const n = await buscar(`${BASE}/pagina-que-nao-existe-${Date.now()}`);
(n.status === 404 ? ok : erros).push(`URL inexistente responde ${n.status}`);
if (!local) {
  for (const [de, para] of [
    ['/equipe/', '/equipe'],
    ['/equipe.html', '/equipe'],
  ]) {
    const r = await buscar(BASE + de);
    const loc = r.headers.get('location');
    (r.status === 308 && loc && caminhoDe(new URL(loc, BASE).href) === para ? ok : erros).push(`${de} -> ${r.status} ${loc ?? ''}`);
  }
}

// 5) Links de contato
const esperados = ['tel:+5531995982410', 'mailto:louzadaesousa@gmail.com'];
for (const e of esperados) (contatos.has(e) ? ok : erros).push(`link de contato ${e} ${contatos.has(e) ? 'presente' : 'AUSENTE'}`);
for (const c of contatos) if (!esperados.includes(c)) erros.push(`link de contato inesperado: ${c}`);

// 6) Externos
const resultadoExternos = [];
if (EXTERNOS) {
  for (const url of externos) {
    try {
      const r = await fetch(url, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0' } });
      resultadoExternos.push({ url, status: r.status, final: r.url });
      if (r.status >= 400 && r.status !== 429) erros.push(`link externo ${url} responde ${r.status}`);
    } catch (e) {
      erros.push(`link externo ${url}: ${e.message}`);
    }
  }
}

// Relatório
const tabela = [...paginas.values()]
  .filter(Boolean)
  .map((p) => ({
    pagina: p.caminho,
    http: p.status,
    robots: p.robots ?? p.xRobotsTag ?? '',
    'x-robots-tag': p.xRobotsTag ?? '',
    h1: p.h1,
    palavras: p.palavrasConteudoPrincipal,
    schema: [...new Set(p.schemaTipos ?? [])].join(','),
  }));
console.log(`\nValidação de ${BASE}\n`);
console.table(tabela);
if (resultadoExternos.length) console.table(resultadoExternos);
console.log(`\nOK:\n- ${ok.join('\n- ')}`);
if (avisos.length) console.log(`\nAVISOS:\n- ${avisos.join('\n- ')}`);
console.log(erros.length ? `\nERROS (${erros.length}):\n- ${[...new Set(erros)].join('\n- ')}` : '\nNenhum erro encontrado.');
if (SAIDA) {
  const titulos = [...paginas.values()].filter(Boolean).map((p) => ({ pagina: p.caminho, titulo: p.titulo, descricao: p.descricao, canonical: p.canonical, robots: p.robots }));
  await fs.writeFile(SAIDA, JSON.stringify({ base: BASE, data: new Date().toISOString(), tabela, titulos, externos: resultadoExternos, ok, erros }, null, 2));
}
process.exit(erros.length ? 1 : 0);
