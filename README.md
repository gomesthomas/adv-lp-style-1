# Louzada & Sousa Advocacia — site institucional

Site estático pré-renderizado (React + Vite + Tailwind), hospedado na Vercel.
Cada página é gerada como HTML completo no build, legível por buscadores e robôs de IA sem JavaScript.

## Rodar localmente

Pré-requisito: Node.js 20+.

```
npm install
npm run dev        # http://localhost:3000 (páginas geradas a cada acesso)
npm run build      # gera dist/ e o relatório de verificação
npm run preview    # serve dist/ em http://localhost:4173
npm run lint       # checagem de tipos
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Endereço, telefone, e-mail, OAB, horário, redes | `src/site/dados.ts` |
| Equipe, valores, FAQ | `src/site/dados.ts` |
| Áreas de atuação (texto, temas, publicação) | `src/site/areas.ts` |
| Títulos e descrições das páginas | `src/render.tsx` |
| Artigos do blog | `content/blog/*.md` (ver `content/blog/LEIA-ME.md`) |
| Fotos | substituir o original em `public/` e rodar `npm run imagens` |

## Publicação

- Push em qualquer branch ≠ `main` gera um link de **pré-visualização** na Vercel (com rascunhos visíveis e `noindex`).
- Push/merge na `main` publica em **produção** (`www.louzadaesousa.com.br`).
- O build de produção **falha de propósito** se houver dado pendente marcado como bloqueante (inscrições na OAB).
  Pendências: `REVISAO-CONTEUDO.md`. Histórico técnico e reversão: `CHANGELOG-SEO.md`.

## Variáveis de ambiente (Vercel → Settings → Environment Variables)

| Variável | Uso |
|---|---|
| `VITE_GA4_ID` (opcional) | Ativa Google Analytics 4 com aviso de consentimento. Sem ela, só o Vercel Web Analytics (sem cookies). |
