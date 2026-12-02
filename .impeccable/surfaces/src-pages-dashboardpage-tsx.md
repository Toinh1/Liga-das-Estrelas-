---
version: 1
slug: "src-pages-dashboardpage-tsx"
primary_target: "src/pages/DashboardPage.tsx"
related_targets: ["src/components/LayoutShell.tsx","src/components/ui.tsx","src/index.css"]
---

# Surface: app inteiro (shell + todas as telas)

Mode: operate. Escopo: todas as telas do app (FutebolB3 e Liga das Estrelas): shell (barra superior, barra inferior, menu Mais, lateral desktop), Início, Pelada (presença, times, jogos, gols), Ranking, Premiações, Votação, Fotos, Jogadores, Perfil, login e modais.

Audiência e tarefa: admin no celular na beira do campo conduz a pelada (próximo passo sempre à mão); jogadores abrem para ver times, tabela, ranking e votar.

Restrições: só camada visual (nenhuma lógica, dado, rota, regra, cronômetro, placar ou cálculo muda); escudos e nomes de cada baba; cores das linhas (camisas) intocadas; tema claro é o padrão, o botão de tema continua (Automático/Claro/Escuro) e o escuro é verde-floresta sóbrio, sem neon.

## Direction contract

THESIS: Produto esportivo profissional no nível de SofaScore/FotMob, com identidade própria: a faixa verde-floresta do clube no topo e uma súmula limpa em cartões brancos. Recusa o painel escuro com verde neon, brilhos e cartões chamativos de site de apostas.
OWN-WORLD: fundo #F5F7F5, cartões #FFFFFF com borda #E7EBE7 de 1px, raio 12px e sombra quase nula; verde #237A45 como única cor de ação; verde-escuro #193B2A na barra superior e no cartão-herói; texto #252B28, secundário #858C87; status em pílulas suaves (âmbar, azul acinzentado, vermelho-tijolo). Inter em caixa normal, 600–700 nos títulos, números tabulares. Abas sublinhadas, não em cápsula.
STORY: quem abre vê em um segundo a próxima pelada, em que passo ela está e a ação; depois rola para peladas, números e líderes. Cada tela repete a mesma gramática: título, abas sublinhadas, listas em cartão com divisórias.
FIRST VIEWPORT: barra verde-floresta com escudo, nome da marca em branco e ícones discretos; no Início, cartão da próxima pelada em branco logo abaixo (título, data e hora, confirmados à direita, 4 passos em linha fina, botão verde cheio); barra inferior branca com divisória fina, ativo em verde com marcador, botão central verde quadrado-arredondado sem brilho.
FORM: canon esportivo (lista e cartão de app de placares); seed: none (pinned) — "Utilize como referência visual aplicativos como Sofascore e FotMob, mas desenvolva uma identidade própria" + paleta fixada pelo usuário.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
