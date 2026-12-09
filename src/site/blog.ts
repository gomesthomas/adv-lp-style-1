// Artigos do blog: arquivos Markdown em content/blog/*.md (ver content/blog/LEIA-ME.md).
// Executado apenas no build/servidor: não entra no JavaScript enviado ao navegador.
import { marked } from 'marked';

export type Artigo = {
  slug: string;
  titulo: string;
  descricao: string;
  autor: string; // id do advogado em dados.ts
  tema: string;
  publicado: string | null; // AAAA-MM-DD
  revisado: string | null; // AAAA-MM-DD
  status: 'publicado' | 'rascunho';
  referencias: string[];
  html: string;
};

const arquivos = import.meta.glob('../../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function lerFrontmatter(bruto: string) {
  const m = bruto.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error('Artigo sem cabeçalho (---)');
  const dados: Record<string, string | string[]> = {};
  let listaAtual: string | null = null;
  for (const linha of m[1].split('\n')) {
    const item = linha.match(/^\s+-\s+(.*)$/);
    if (item && listaAtual) {
      (dados[listaAtual] as string[]).push(item[1].trim());
      continue;
    }
    const kv = linha.match(/^([a-zA-Z_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, chave, valor] = kv;
    if (valor === '') {
      dados[chave] = [];
      listaAtual = chave;
    } else {
      dados[chave] = valor.trim().replace(/^["']|["']$/g, '');
      listaAtual = null;
    }
  }
  return { dados, corpo: m[2] };
}

const texto = (v: unknown) => (typeof v === 'string' && v ? v : null);

export function listarArtigos(incluirRascunhos: boolean): Artigo[] {
  const lista: Artigo[] = [];
  for (const [caminho, bruto] of Object.entries(arquivos)) {
    const slug = caminho.split('/').pop()!.replace(/\.md$/, '');
    if (slug.toUpperCase() === 'LEIA-ME' || slug.startsWith('_')) continue;
    const { dados, corpo } = lerFrontmatter(bruto);
    const status = dados.status === 'publicado' ? 'publicado' : 'rascunho';
    if (status === 'rascunho' && !incluirRascunhos) continue;
    if (status === 'publicado' && !texto(dados.publicado)) {
      throw new Error(`Artigo publicado sem data de publicação: ${slug}`);
    }
    lista.push({
      slug,
      titulo: texto(dados.titulo) ?? slug,
      descricao: texto(dados.descricao) ?? '',
      autor: texto(dados.autor) ?? '',
      tema: texto(dados.tema) ?? '',
      publicado: texto(dados.publicado),
      revisado: texto(dados.revisado),
      status,
      referencias: Array.isArray(dados.referencias) ? dados.referencias : [],
      html: marked.parse(corpo, { async: false }) as string,
    });
  }
  return lista.sort((a, b) => (b.publicado ?? '').localeCompare(a.publicado ?? ''));
}
