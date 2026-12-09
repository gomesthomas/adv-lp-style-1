# Registro de mudanças — Otimização SEO/GEO (Plano técnico de 09/12/2026)

Branch: `seo-geo` · Backup: tag `backup-pre-seo-2026-12-09` (commit `852fbf2`, idêntico à produção em 09/12/2026)

## Reversão

- **Antes da publicação:** basta não mesclar a branch `seo-geo`.
- **Depois da publicação:** na Vercel, *Deployments* → implantação anterior → *Promote to Production*
  (reversão imediata), ou `git revert` do merge na `main`.
- O estado original completo está na tag `backup-pre-seo-2026-12-09`.

## Arquitetura

| Antes | Depois |
|---|---|
| SPA React: HTML com `<div id="root">` vazio; texto montado por JavaScript | Pré-renderização estática (SSG): cada página é um HTML completo, gerado no build com os mesmos componentes React |
| 338 KB de JavaScript (108 KB gzip) | ~4 KB de JavaScript (~2 KB gzip): só animações, menu, widget e medição |
| Uma única URL | 11 URLs públicas + artigos do blog |
| `motion` para animações | CSS + IntersectionObserver (mesmo efeito, respeita "reduzir movimento") |
| Material Symbols (fonte de 1,1 MB) para 5 ícones | Ícones SVG do `lucide-react` embutidos no HTML |

## Arquivos

**Criados**
- `src/render.tsx` — rotas, metadados por página e montagem do HTML
- `src/client.ts` — JavaScript do navegador (animação, menu móvel, Elfsight sob demanda, Vercel Analytics, eventos, GA4 opcional com consentimento)
- `src/site/dados.ts` — dados institucionais (fonte única); `src/site/areas.ts` — áreas; `src/site/blog.ts` — leitura dos artigos
- `src/site/seo.ts` — `<head>`, canonical, Open Graph e JSON-LD
- `src/site/componentes.tsx` — cabeçalho, rodapé, migalhas, foto responsiva
- `src/site/paginas/Home.tsx`, `src/site/paginas/Internas.tsx` — páginas
- `src/site/imagens.json`, `public/img/*` — fotos em AVIF/WebP (gerado por `npm run imagens`)
- `src/vite-env.d.ts`, `scripts/prerender.mjs`, `scripts/otimizar-imagens.mjs`
- `content/blog/*.md` — 7 rascunhos (temas do Plano técnico) + `LEIA-ME.md`
- `vercel.json` — URLs limpas, 308 do domínio sem www para www, cache e cabeçalhos de segurança
- `CHANGELOG-SEO.md`, `REVISAO-CONTEUDO.md`

**Modificados**
- `index.html` — template com marcadores; `lang="pt-BR"`; favicon; sem Material Symbols; Elfsight sai do `<head>`
- `src/index.css` — animação em CSS, foco visível, estilos do menu móvel, FAQ e artigos
- `public/robots.txt` — OAI-SearchBot explícito; sitemap no domínio www
- `vite.config.ts` — servidor de desenvolvimento com páginas pré-renderizadas; `appType: 'mpa'`; removida a injeção de `GEMINI_API_KEY` no bundle
- `package.json` — scripts de build/imagens; removidos `@google/genai` e `motion` (sem uso); adicionados `marked`, `sharp`, tipos React
- `tsconfig.json` — `resolveJsonModule`, `strict`
- `.gitignore` — `.ssr/`

**Removidos**
- `src/App.tsx`, `src/main.tsx` — conteúdo migrado integralmente para `src/site/` (nenhuma seção ou texto suprimido)

**Mantidos sem alteração:** fotos originais em `public/`, `logo.svg`, `logo.png`, `metadata.json`, `.env.example`.

## Mudanças visíveis (identidade visual preservada: cores, fontes, logo e layout)

1. Home: novo `<h1>` "Louzada & Sousa Advocacia · Ipatinga, MG" em pequenas maiúsculas douradas acima do slogan.
   O slogan "Justiça com clareza e dedicação." mantém o mesmo tamanho e fonte (passa de `h1` a parágrafo).
2. Cabeçalho: navegação com links reais para as páginas e submenu de áreas; menu recolhível em telas < 1280 px
   (antes não havia menu no celular). O botão do cabeçalho passou de "Contato" para "Fale conosco" (continua levando ao WhatsApp),
   porque "Contato" agora é a página `/contato`.
3. Cards de áreas na home viram links para as páginas próprias ("Saiba mais →"); o card de Direito tributário permanece sem página.
4. FAQ usa `<details>` nativo (funciona sem JavaScript; mesmo visual com "+" girando).
5. Rodapé: colunas de áreas e institucional; telefone e e-mail clicáveis; o texto fictício "OAB/SP 000.000" foi substituído por
   marcador de pendência.
6. Fotos: `<img>` responsivas no lugar de `background-image` (mesmo enquadramento).
7. Widget de avaliações carrega só quando a seção se aproxima da tela.

## Segurança contra publicação indevida

O build com `VERCEL_ENV=production` **falha** enquanto houver pendências bloqueantes (OAB) e nunca inclui rascunhos.
Na pré-visualização da Vercel, rascunhos aparecem com aviso e `noindex`.

## Rodada 2 — preparação do Preview (09/12/2026)

- **Trava de aprovação:** `aprovacoes` em `src/site/dados.ts`; o build de produção falha para página não aprovada pelas sócias,
  além das pendências de OAB. Áreas não confirmadas e rascunhos nem são gerados em produção.
- **Preview (`VERCEL_ENV=preview`):** todas as páginas com `<meta name="robots" content="noindex, nofollow">` e faixa
  "Ambiente de testes". A Vercel também envia `X-Robots-Tag: noindex` em URLs de Preview.
- **Contraste WCAG 2.2 AA:** botões `bg-primary` com texto `#29171E` (6,9:1); token `--color-primary-texto: #8a6930` (5,1:1) para
  textos dourados sobre fundo claro; `slate-400` → `slate-500` em textos pequenos e no ícone do Instagram.
- **`scripts/validar.mjs`** (`npm run validar -- <url> [--externos]`): rastreia links, âncoras, sitemap, canonical, robots, 404/308,
  JSON-LD × conteúdo visível e links de contato.
- **`scripts/gerar-revisao.mjs`:** gera o pacote de revisão das sócias a partir do HTML construído.
- `.gitignore`: `.vercel/`.
- Identidade git configurada apenas neste repositório (usuário GitHub `rayanepsadv-ship-it`, e-mail noreply).
- Backup adicional: `Backup/site-original-backup-pre-seo-2026-12-09-852fbf2.zip` (fora do repositório).
