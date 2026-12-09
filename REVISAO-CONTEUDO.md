# Revisão de conteúdo e dados — para as sócias

Nada aqui deve ser publicado sem validação (Plano técnico, itens 8, 10 e 14).
Todos os dados ficam em `src/site/dados.ts` e `src/site/areas.ts`.

## 1. Dados que BLOQUEIAM a publicação

| Dado | Onde aparece | Arquivo / campo |
|---|---|---|
| Registro da sociedade na OAB/MG | Rodapé de todas as páginas | `dados.ts` → `registroSociedadeOab` |
| Inscrição OAB de Lívia Louzada | `/equipe`, Schema `Person` | `dados.ts` → `equipe[0].oab` |
| Inscrição OAB de Rayane de Sousa | `/equipe`, Schema `Person` | `dados.ts` → `equipe[1].oab` |
| Inscrição OAB de Igor Oliveira | `/equipe`, Schema `Person` | `dados.ts` → `equipe[2].oab` |

## 2. Dados opcionais (omitidos enquanto não confirmados)

- Razão social (`razaoSocial`)
- CEP (`endereco.cep`)
- **Grafia do endereço:** o site publica "R. Dilermano Réis, 775 - A". Confirmar se o correto é "Dilermando Reis".
  O Plano técnico relata endereço anterior e "atendimento 24h" em fontes externas: conferir o Perfil da Empresa no Google.
- Horário de atendimento (`horario` e `horarioTexto`)
- Link do Perfil da Empresa no Google (`googleBusinessProfile`) e outros perfis oficiais (`outrosPerfis`)
- Ano de fundação e histórico do escritório (para ampliar `/sobre-o-escritorio`)

## 3. Áreas de atuação

| Área | Situação |
|---|---|
| Trabalhista, previdenciária, família | Página pública. Resumo = texto já publicado; demais parágrafos e lista de temas = **rascunho técnico a validar** |
| Tributário | Card mantido na home (já publicado). **Não consta no Plano técnico** — confirmar se continua |
| Bancário, civil e consumidor | Constam no Plano técnico. Páginas criadas como **rascunho** (`noindex`, fora do sitemap e dos menus). Para publicar: `confirmada: true` em `areas.ts` |

Temas listados nas páginas (rascunho) — conferir se correspondem à atuação real:
- Trabalhista: rescisão e verbas rescisórias, rescisão indireta, horas extras e turnos ininterruptos, insalubridade/periculosidade, comissões extrafolha, vínculo de emprego.
- Previdenciário: aposentadoria especial e rural, revisões, incapacidade, pensão por morte, BPC/LOAS.
- Família: divórcio, partilha (inclusive posterior), pensão alimentícia, guarda e convivência, inventário e sucessões.

## 4. Textos já publicados que merecem revisão (Provimento 205/2021)

Não foram alterados, pois são textos institucionais existentes. Sugestões:

| Texto atual | Ponto de atenção | Sugestão |
|---|---|---|
| "Uma equipe de advogados **altamente qualificados**, que trabalham sempre buscando **os melhores resultados**…" (home) | Autoexaltação e sugestão de resultado | "Advogadas e advogado com atuação nas áreas trabalhista, previdenciária e de família, comprometidos com a defesa dos direitos de cada cliente." |
| "é **especialista** em Direito do Trabalho e de Família" (Lívia) / "com **especialização** em Direito do Trabalho" (Rayane) | Só com título de especialização | Manter se houver pós-graduação concluída; caso contrário, "atua em…" |
| "Oferecemos suporte jurídico **especializado**…" (home) | Idem | "Oferecemos orientação e atuação jurídica em…" |
| "Comprometidos com a excelência jurídica e a defesa **intransigente**…" (rodapé) | Superlativo | "Comprometidos com a ética e a defesa dos direitos de nossos clientes." |
| "Ética inegociável… os mais rigorosos padrões morais… do **mercado jurídico**" | Advocacia não é mercantil (Código de Ética, art. 5º) | "…dentro dos padrões éticos da advocacia." |
| FAQ "honorários… **por hora trabalhada ou por êxito**" | Adequado; conferir se reflete a prática | — |
| Seção "O que dizem sobre nós" (avaliações do Google) | Avaliações não podem expor clientes nem resultados de processos | Avaliar com cautela; o Schema **não** usa `AggregateRating` (Plano técnico, item 11) |

## 5. Política de privacidade

Rascunho em `/politica-de-privacidade` (`src/site/paginas/Internas.tsx`). Validar o texto, indicar o encarregado
(se houver) e confirmar que não há outros tratamentos de dados (ex.: CRM, planilhas de leads).

## 6. Blog

7 rascunhos em `content/blog/` com título, descrição e roteiro de subtítulos. O texto deve ser produzido ou validado
pelas advogadas. Instruções em `content/blog/LEIA-ME.md`. Os artigos bancários estão sem autor definido.

## 7. Decisões pendentes do escritório

- **GPTBot** (treinamento da OpenAI): hoje segue a regra geral (permitido). Bloquear ou manter? (Plano técnico, item 2)
- **llms.txt**: opcional, não implementado (o Plano técnico informa que não é requisito oficial).
- **Google Analytics 4**: estrutura pronta com aviso de consentimento; ativa ao definir `VITE_GA4_ID` na Vercel.
- **Contraste (resolvido, confirmar se agrada visualmente):** para atender à WCAG 2.2 AA sem trocar a paleta, os botões dourados
  passaram a ter texto no vinho-escuro da marca `#29171E` (contraste 6,9:1; antes, texto branco = 2,5:1) e os textos dourados
  pequenos sobre fundo claro usam um tom escurecido do mesmo dourado, `#8a6930` (5,1:1). Fundos, linhas e ícones seguem no
  dourado original `#c5a059`.
- **Widget de avaliações (Elfsight):** carrega somente quando o visitante se aproxima da seção; não grava cookies no domínio do
  site. As requisições observadas são de funcionamento do widget (configuração, avaliações e imagens). Não é possível verificar o
  que a Elfsight registra em seus próprios servidores. Se o escritório preferir postura mais restritiva, o quadro pode exigir um
  clique ("Mostrar avaliações do Google") antes de carregar.

## 8. Aprovação página a página

Em `src/site/dados.ts`, o objeto `aprovacoes` lista todas as páginas com `false`. Depois da aprovação de cada página, o valor
passa a `true`. O build de **produção falha** enquanto houver página `false` ou inscrição na OAB pendente; a pré-visualização
não é afetada. Artigos do blog são aprovados individualmente com `status: publicado`.
