// Gera o pacote de revisão para as sócias a partir das páginas já construídas (dist/).
// Uso: npm run build && node scripts/gerar-revisao.mjs <pasta-de-saída>
// O texto de cada página é extraído do HTML gerado: é exatamente o que o site exibe.
import fs from 'node:fs/promises';
import path from 'node:path';
import { marked } from 'marked';

const SAIDA = process.argv[2] ?? '../Revisao_Escritorio';
const SITE = 'https://www.louzadaesousa.com.br';
const hoje = new Date().toLocaleDateString('pt-BR');
await fs.mkdir(SAIDA, { recursive: true });

const ORDEM = [
  ['/', 'Página inicial'],
  ['/sobre-o-escritorio', 'Sobre o escritório'],
  ['/equipe', 'Equipe'],
  ['/direito-trabalhista', 'Área: Direito trabalhista'],
  ['/direito-previdenciario', 'Área: Direito previdenciário'],
  ['/direito-de-familia', 'Área: Direito de família'],
  ['/direito-bancario', 'Área: Direito bancário (aguarda confirmação de atuação)'],
  ['/direito-civil-e-consumidor', 'Área: Direito civil e do consumidor (aguarda confirmação de atuação)'],
  ['/contato', 'Contato'],
  ['/blog', 'Blog (página de listagem)'],
  ['/politica-de-privacidade', 'Política de privacidade (minuta)'],
];
const artigos = (await fs.readdir('dist/blog')).filter((f) => f.endsWith('.html')).sort();
for (const a of artigos) ORDEM.push([`/blog/${a.replace('.html', '')}`, 'Artigo (rascunho)']);

const arquivo = (c) => path.join('dist', c === '/' ? 'index.html' : `${c.slice(1)}.html`);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function limpar(htmlMain) {
  return htmlMain
    .replace(/<svg[\s\S]*?<\/svg>/g, '')
    .replace(/<picture[\s\S]*?<\/picture>/g, '')
    .replace(/<img[^>]*>/g, '')
    .replace(/<div class="elfsight[^"]*"[^>]*><\/div>/g, '<p><em>[Quadro de avaliações do Google (Elfsight), carregado de serviço externo]</em></p>')
    .replace(/<span data-pendente="[^"]*"[^>]*>([^<]*)<\/span>/g, '<mark>$1</mark>')
    .replace(/<a [^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, t) => `<u>${t}</u>${/^(https?:|tel:|mailto:)/.test(href) ? ` <small>(${esc(href.replace(/&amp;/g, '&')).slice(0, 70)})</small>` : ` <small>(${href})</small>`}`)
    .replace(/<(\/?)(h1|h2|h3|p|ul|ol|li|strong|em|br|address|blockquote|mark|u|small|time)(\s[^>]*)?>/g, '<$1$2>')
    .replace(/<(?!\/?(h1|h2|h3|p|ul|ol|li|strong|em|br|address|blockquote|mark|u|small|time)\b)[^>]+>/g, ' ')
    .replace(/\s+\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ');
}

const paginas = [];
for (const [caminho, rotulo] of ORDEM) {
  const html = await fs.readFile(arquivo(caminho), 'utf8');
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1] ?? '';
  paginas.push({
    caminho,
    rotulo,
    titulo: html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '',
    descricao: html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '',
    robots: html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '',
    corpo: limpar(main),
  });
}

const md = async (f) => marked.parse(await fs.readFile(f, 'utf8'));
const revisao = await md('REVISAO-CONTEUDO.md');
const secaoRevisao = (n) => {
  const partes = revisao.split(/(?=<h2)/);
  return partes.find((p) => p.startsWith(`<h2>${n}.`)) ?? '';
};

const css = `
  @page { size: A4; margin: 18mm 16mm; }
  body { font-family: "Segoe UI", Arial, sans-serif; color: #1f2937; font-size: 10.5pt; line-height: 1.55; max-width: 900px; margin: 0 auto; padding: 24px; }
  h1, h2, h3 { font-family: Georgia, "Playfair Display", serif; color: #29171E; }
  h1 { font-size: 22pt; margin: 0 0 6px; } h2 { font-size: 15pt; margin-top: 28px; border-bottom: 2px solid #c5a059; padding-bottom: 4px; }
  table { border-collapse: collapse; width: 100%; margin: 10px 0; font-size: 9.5pt; } th, td { border: 1px solid #d1d5db; padding: 5px 7px; vertical-align: top; text-align: left; } th { background: #f3f4f6; }
  .pagina { page-break-before: always; } .meta { background: #f8fafc; border-left: 3px solid #c5a059; padding: 8px 12px; font-size: 9.5pt; margin: 8px 0 16px; }
  .conteudo { border: 1px solid #e5e7eb; padding: 4px 16px; } .conteudo h1 { font-size: 16pt; } .conteudo h2 { font-size: 13pt; border: 0; } .conteudo h3 { font-size: 11pt; }
  .aprovacao { margin-top: 14px; border: 1px dashed #8a6930; padding: 10px 14px; font-size: 10pt; } mark { background: #fde68a; } small { color: #6b7280; }
  .capa p { margin: 4px 0; } code { background: #f3f4f6; padding: 0 3px; }`;

const indice = paginas.map((p, i) => `<tr><td>${i + 1}</td><td>${p.rotulo}</td><td>${SITE}${p.caminho === '/' ? '/' : p.caminho}</td></tr>`).join('');
const tabelaMeta = paginas
  .map((p) => `<tr><td>${p.caminho}</td><td>${p.titulo}</td><td>${p.descricao}</td><td>${p.descricao.length}</td></tr>`)
  .join('');

const blocos = paginas
  .map(
    (p, i) => `
  <section class="pagina">
    <h2>${i + 1}. ${p.rotulo}</h2>
    <div class="meta">
      <strong>Endereço:</strong> ${SITE}${p.caminho === '/' ? '/' : p.caminho}<br>
      <strong>Título (aba e Google):</strong> ${p.titulo}<br>
      <strong>Meta description:</strong> ${p.descricao}<br>
      <strong>Indexação prevista:</strong> ${p.robots.startsWith('index') ? 'indexável após aprovação' : 'não indexada (rascunho/aguardando confirmação)'}
    </div>
    <div class="conteudo">${p.corpo}</div>
    <div class="aprovacao">
      <strong>Aprovação:</strong> ☐ Aprovado sem alterações &nbsp; ☐ Aprovado com as alterações abaixo &nbsp; ☐ Não publicar<br>
      Responsável: ____________________ &nbsp; Data: ___/___/______<br>
      Observações:<br><br><br>
    </div>
  </section>`,
  )
  .join('\n');

const consolidado = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Louzada & Sousa — Conteúdo do site para aprovação</title><style>${css}</style></head><body>
<div class="capa">
  <p style="color:#8a6930;font-weight:600;letter-spacing:.1em">LOUZADA & SOUSA ADVOCACIA</p>
  <h1>Conteúdo do site para aprovação das sócias</h1>
  <p>Gerado em ${hoje} a partir da versão de pré-visualização (branch <code>seo-geo</code>). O texto de cada página foi extraído do próprio site gerado.</p>
  <p>Trechos destacados em <mark>amarelo</mark> são dados pendentes. Endereços entre parênteses indicam para onde cada link leva.</p>
</div>
<h2>Como revisar</h2>
<ol>
  <li>Preencher os dados pendentes (seção A).</li>
  <li>Decidir sobre as frases institucionais apontadas (seção B).</li>
  <li>Revisar título, descrição e texto de cada página (seções C e D) e marcar a aprovação.</li>
  <li>Devolver as marcações ao responsável técnico. Nada é publicado no domínio oficial antes disso: o sistema bloqueia a publicação enquanto houver página sem aprovação ou inscrição na OAB pendente.</li>
</ol>
<h2>Índice das páginas</h2>
<table><tr><th>#</th><th>Página</th><th>Endereço</th></tr>${indice}</table>
<h2>A. Dados institucionais pendentes</h2>
${secaoRevisao(1).replace(/<h2>[^<]*<\/h2>/, '<h3>Bloqueiam a publicação</h3>')}
${secaoRevisao(2).replace(/<h2>[^<]*<\/h2>/, '<h3>Opcionais (omitidos até a confirmação)</h3>')}
${secaoRevisao(3).replace(/<h2>[^<]*<\/h2>/, '<h3>Áreas de atuação</h3>')}
<h2>B. Frases institucionais para revisão ética (Provimento 205/2021)</h2>
${secaoRevisao(4).replace(/<h2>[^<]*<\/h2>/, '')}
<h2>C. Títulos e meta descriptions de todas as páginas</h2>
<table><tr><th>Página</th><th>Título</th><th>Meta description</th><th>Caract.</th></tr>${tabelaMeta}</table>
<h2>D. Texto integral de cada página</h2>
<p>Cada página começa em nova folha, com campo de aprovação ao final. Inclui as áreas de atuação, a minuta da política de privacidade e os sete artigos em rascunho.</p>
${blocos}
<section class="pagina"><h2>E. Decisões pendentes do escritório</h2>${secaoRevisao(7).replace(/<h2>[^<]*<\/h2>/, '')}</section>
</body></html>`;

await fs.writeFile(path.join(SAIDA, '01_Conteudo_do_site_para_aprovacao.html'), consolidado);

const docSimples = async (origem, titulo, destino) =>
  fs.writeFile(
    path.join(SAIDA, destino),
    `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${titulo}</title><style>${css}</style></head><body>${await md(origem)}</body></html>`,
  );
await docSimples('REVISAO-CONTEUDO.md', 'Revisão de conteúdo', '02_REVISAO-CONTEUDO.html');
await docSimples('CHANGELOG-SEO.md', 'Registro de mudanças', '03_CHANGELOG-SEO.html');
await fs.copyFile('REVISAO-CONTEUDO.md', path.join(SAIDA, '02_REVISAO-CONTEUDO.md'));
await fs.copyFile('CHANGELOG-SEO.md', path.join(SAIDA, '03_CHANGELOG-SEO.md'));

// Planilha de títulos e descrições (abre no Excel)
const csv = ['Endereço;Título;Meta description;Caracteres da description']
  .concat(paginas.map((p) => [SITE + (p.caminho === '/' ? '/' : p.caminho), p.titulo.replace(/&amp;/g, '&'), p.descricao.replace(/&amp;/g, '&'), p.descricao.length].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')))
  .join('\r\n');
await fs.writeFile(path.join(SAIDA, '04_Titulos_e_meta_descriptions.csv'), '﻿' + csv);

console.log(`Pacote de revisão gerado em ${path.resolve(SAIDA)} (${paginas.length} páginas)`);
