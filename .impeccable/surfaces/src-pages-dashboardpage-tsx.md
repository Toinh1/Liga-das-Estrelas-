---
version: 1
slug: "src-pages-dashboardpage-tsx"
primary_target: "src/pages/DashboardPage.tsx"
related_targets: ["src/components/LayoutShell.tsx"]
---

# Surface: app inteiro (shell + Início primeiro)

Mode: operate. Escopo: todas as telas do app (FutebolB3 e Liga das Estrelas), começando pela tela Início (DashboardPage) e o shell (LayoutShell).

Audiência e tarefa: admin no celular na beira do campo conduz a pelada (próximo passo sempre à mão); jogadores abrem para ver times, tabela, ranking e votar.

Restrições: escudos e nomes de cada baba; cores das linhas (camisas) intocadas; segue o modo claro/escuro do celular.

## Direction contract

THESIS: O padrão dos apps de esporte, feito com o acabamento de SofaScore, OneFootball, Cartola, Nubank e iFood. Recusa o painel escuro com neon (o visual antigo) como padrão fixo.
OWN-WORLD: fundo cinza-esverdeado claríssimo (#f3f5f4) com cartões brancos de cantos arredondados (12–16px) e sombra suave; texto quase preto esverdeado; verde do escudo como única cor de ação; estados em âmbar, azul acinzentado e vermelho-tijolo; no escuro, o mesmo sistema com cartões grafite. Barlow em caixa normal, peso forte nos títulos; números tabulares.
STORY: quem abre entende em um segundo qual é a próxima pelada, em que passo ela está e qual é a ação; depois rola para peladas, números e líderes.
FIRST VIEWPORT: barra superior branca com escudo e nome; cartão da próxima pelada (título, data e hora, 18/20 confirmados à direita, barra de progresso dos 4 passos com rótulos, botão verde cheio da ação); seção "Peladas" em lista com data em quadrado e selo de status em pílula; barra inferior branca com o + verde.
FORM: canon — o card do padrão da categoria, escolhido pelo usuário na rodada; seed:395751684a63f210
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
