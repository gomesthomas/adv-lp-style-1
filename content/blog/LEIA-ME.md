# Como publicar um artigo no blog

Cada artigo é um arquivo `.md` nesta pasta. O nome do arquivo vira o endereço:
`rescisao-indireta.md` → `https://www.louzadaesousa.com.br/blog/rescisao-indireta`.
Use letras minúsculas, sem acentos, com hífens.

## Cabeçalho obrigatório

```
---
titulo: Título do artigo (até ~60 caracteres é o ideal)
descricao: Resumo de 1 ou 2 frases (aparece no Google e na lista do blog)
autor: livia-louzada | rayane-de-sousa | igor-oliveira
tema: direito-trabalhista | direito-previdenciario | direito-de-familia | direito-bancario | direito-civil-e-consumidor
status: rascunho | publicado
publicado: 2027-01-15
revisado: 2027-01-15
referencias:
  - CLT, art. 483
  - TST, Súmula 000
---
```

Depois do cabeçalho vem o texto, em Markdown: `## Subtítulo`, `**negrito**`,
listas com `-` e links com `[texto](https://...)`.

## Regras

- **Rascunho** (`status: rascunho`): aparece só nos links de pré-visualização da Vercel,
  com aviso de rascunho e `noindex`. Nunca vai para o site oficial nem para o sitemap.
- **Publicado** (`status: publicado`): exige a data em `publicado`. Entra no sitemap
  automaticamente. Ao atualizar o texto, altere `revisado`.
- Conteúdo produzido ou validado pelas advogadas (Plano técnico, item 13).
- Provimento 205/2021 do CFOAB: sem promessa de resultado, sem exposição de clientes
  ou processos, sem comparações, superlativos ou chamadas que induzam litígio.
