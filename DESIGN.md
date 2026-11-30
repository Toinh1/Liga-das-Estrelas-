---
name: FutebolB3 / Liga das Estrelas
description: App de gestão de baba no padrão dos apps de esporte; claro por padrão, escuro pelo celular ou pela escolha no app.
colors:
  app: "#f2f4f3"
  app-dark: "#0c0f0d"
  surface: "#ffffff"
  surface-dark: "#151916"
  surface-2: "#f2f5f3"
  surface-2-dark: "#1d221e"
  surface-3: "#e8ece9"
  surface-3-dark: "#101311"
  white: "#111a15"
  white-dark: "#f3f6f2"
  snow: "#ffffff"
  slate-200: "#26302a"
  slate-200-dark: "#dde2da"
  slate-300: "#3b463f"
  slate-300-dark: "#bfc6bb"
  slate-400: "#56615a"
  slate-400-dark: "#9aa296"
  slate-500: "#69736c"
  slate-500-dark: "#7f877b"
  slate-600: "#78827b"
  slate-600-dark: "#5b6258"
  slate-700: "#bcc4bf"
  slate-700-dark: "#3f453d"
  slate-800: "#dfe5e1"
  slate-800-dark: "#272b26"
  slate-950: "#ffffff"
  slate-950-dark: "#0b0d0a"
  lime-300: "#157236"
  lime-300-dark: "#78db5a"
  lime-400: "#147a38"
  lime-400-dark: "#52cc33"
  lime-500: "#0f6a30"
  lime-500-dark: "#3fae22"
  yellow-300: "#85630c"
  yellow-300-dark: "#e9c357"
  yellow-400: "#a9790f"
  yellow-400-dark: "#d9a92a"
  sky-300: "#17687c"
  sky-300-dark: "#8ec3cc"
  sky-400: "#1f7a8e"
  sky-400-dark: "#62a8b5"
  rose-400: "#b93a26"
  rose-400-dark: "#dc6f60"
  rose-500: "#c4482f"
  rose-500-dark: "#c8513f"
  rose-950: "#fdece8"
  rose-950-dark: "#2a110d"
  orange-300: "#87512a"
  orange-300-dark: "#d9a57e"
  orange-400: "#995c31"
  orange-400-dark: "#c78b5e"
  level-1: "#DCF08C"
  level-2: "#B8DC3E"
  level-3: "#7FDD62"
  level-4: "#4CBF2C"
  level-5: "#2E8A17"
  level-6: "#185409"
typography:
  hero:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
  display-lg:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  display:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  stat:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "tnum"
  title-lg:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
  body-lg:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  body-strong:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.43
  button:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.43
  body-sm:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.33
  caption:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.45
  meta:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: 1.4
  micro:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "9px"
    fontWeight: 800
    lineHeight: 1
  brand:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.02em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "10px"
  xl: "14px"
  2xl: "16px"
  3xl: "20px"
  full: "9999px"
spacing:
  page-gutter: "16px"
  page-gutter-sm: "24px"
  section-gap: "24px"
  section-stack: "10px"
  card-pad: "16px"
  card-pad-lg: "20px"
  row-y: "12px"
  row-x: "14px"
  gap: "12px"
  gap-sm: "8px"
  gap-xs: "6px"
  container: "1024px"
components:
  button-primary:
    backgroundColor: "{colors.lime-400}"
    textColor: "{colors.slate-950}"
    typography: "{typography.button}"
    rounded: "{rounded.xl}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.lime-500}"
  button-primary-hero:
    backgroundColor: "{colors.lime-400}"
    textColor: "{colors.slate-950}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.xl}"
    padding: "14px 16px"
    width: "100%"
  button-trophy:
    backgroundColor: "{colors.yellow-400}"
    textColor: "{colors.slate-950}"
    typography: "{typography.button}"
    rounded: "{rounded.xl}"
    padding: "10px 16px"
  button-destructive:
    backgroundColor: "{colors.rose-500}"
    textColor: "{colors.snow}"
    typography: "{typography.button}"
    rounded: "{rounded.xl}"
    padding: "10px 16px"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.slate-200}"
    typography: "{typography.button}"
    rounded: "{rounded.xl}"
    padding: "8px 14px"
  button-ghost-hover:
    backgroundColor: "{colors.surface-2}"
  button-text-link:
    textColor: "{colors.lime-400}"
    typography: "{typography.button}"
  icon-button:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.slate-300}"
    rounded: "{rounded.full}"
    size: "40px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.2xl}"
    padding: "{spacing.card-pad}"
  list-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.white}"
    typography: "{typography.body-strong}"
    padding: "12px 14px"
  date-tile:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.white}"
    rounded: "{rounded.xl}"
    size: "44px"
  input:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
    padding: "12px 14px"
  status-pill:
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.slate-400}"
    typography: "{typography.label}"
    rounded: "{rounded.xl}"
    padding: "6px 12px"
  chip-selected:
    textColor: "{colors.lime-400}"
  segmented-tabs:
    backgroundColor: "{colors.surface-3}"
    rounded: "{rounded.xl}"
    padding: "4px"
  segmented-tab-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "8px 6px"
  nav-bottom:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.slate-500}"
    typography: "{typography.caption}"
  nav-bottom-active:
    textColor: "{colors.lime-400}"
  fab:
    backgroundColor: "{colors.lime-400}"
    textColor: "{colors.slate-950}"
    rounded: "{rounded.full}"
    size: "56px"
  modal:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.3xl}"
    padding: "16px 20px"
  brand-shield:
    size: "34px"
---

# Design System: FutebolB3 / Liga das Estrelas

## Overview

**Creative North Star: "A Súmula de Bolso"**

O app fala a língua dos apps de esporte que a turma já usa (SofaScore, OneFootball, Cartola) com o acabamento de Nubank e iFood: fundo cinza-esverdeado claríssimo, cartões brancos de cantos generosos com sombra quase imperceptível, texto quase preto com um fio de verde, e o verde do escudo como a única cor que pede toque. É uma súmula que cabe no bolso: placar, lista, tabela e próximo passo, lidos em um segundo na beira do campo, à noite, com uma mão ocupada.

A densidade é de app de resultados: listas agrupadas dentro de um só cartão com divisórias finas, números grandes em Barlow pesado e tabular, rótulos curtos em caixa normal. Cada tela abre pela ação do momento (a próxima pelada e o passo atual) e só depois desce para histórico, números e líderes. O modo claro é o padrão; o escuro é o mesmo sistema com cartões grafite, ativado pelo celular (`prefers-color-scheme`) ou pela escolha no app: o seletor de tema (Automático, Claro, Escuro) grava `data-theme` no `<html>` e salva em `localStorage` como `fb3_theme`; o `index.html` aplica a escolha antes de desenhar a página.

O mesmo código veste duas peladas (FutebolB3 e Liga das Estrelas, em `src/brand/brands.ts`): o que muda é só o escudo e o nome em duas partes; cores, tipografia e componentes são os mesmos. O visual antigo, painel escuro fixo com verde neon, foi recusado como padrão.

**Key Characteristics:**
- Claro por padrão, escuro equivalente; nenhuma tela tem tema próprio, exceto trechos sempre escuros (foto em tela cheia, cerimônia) via `.theme-dark`.
- Um verde de ação; ouro, azul acinzentado, vermelho-tijolo e bronze só como estado ou posição.
- Cartões brancos arredondados (16px) sobre fundo cinza-esverdeado, divisórias em vez de cartões repetidos.
- Barlow em caixa normal, títulos em peso 800, números sempre tabulares.
- Alvos de toque grandes, barra inferior com o + verde redondo no centro.

## Colors

Paleta de app de resultados: neutros levemente esverdeados, um verde de escudo para ação e quatro tons de estado dessaturados (âmbar, azul acinzentado, vermelho-tijolo, bronze). Cada cor tem par claro/escuro; a variante `-dark` do frontmatter é o valor do mesmo token no modo escuro em `src/index.css`: `:root:not([data-theme='light'])` dentro de `@media (prefers-color-scheme: dark)` (Automático no celular escuro) e `:root[data-theme='dark'], .theme-dark` (Escuro escolhido no app e trechos sempre escuros). `data-theme='light'` força o claro mesmo com o celular escuro.

### Primary
- **Verde do Escudo** (`lime-400`; claro {colors.lime-400}, escuro {colors.lime-400-dark}): botão principal, + central da barra inferior, aba ativa da navegação, passo concluído, links de texto ("Ver ranking"), anel de foco, cursor de texto e seleção. É a única cor de ação do app.
- **Verde Fundo** (`lime-500`): hover/pressionado do botão verde.
- **Verde Claro** (`lime-300`): texto sobre tinta verde (pílula "Em jogo", "Você está na lista", iniciais do avatar sobre `lime-400/12`).

### Secondary
- **Ouro do Troféu** (`yellow-300`/`yellow-400`; `amber-*` aponta para os mesmos valores): 1º lugar, troféu da linha campeã, "Craque do mês", estado "Sorteando", avisos de atenção (faixa `amber-400/10` com borda `amber-400/25`).

### Tertiary
- **Azul Ardósia** (`sky-300`/`sky-400`): informação, assistência, suplente, estado "Times prontos", toast informativo.
- **Vermelho-Tijolo** (`rose-400`/`rose-500`, fundo `rose-950`): excluir, erro, derrota, contador de avisos não lidos (`rose-500` com texto `snow`), toast de erro.
- **Bronze** (`orange-300`/`orange-400`): 3º lugar e estado "Confirmando".

### Neutral
- **Fundo do App** (`app`): o fundo da página, atrás de todos os cartões.
- **Cartão** (`surface`): cartões, barra superior, barra inferior, menu lateral, modais, toasts.
- **Cartão Rebaixado** (`surface-2`): campos de texto, quadrado de data, botões de ícone redondos, hover de linhas e do botão fantasma, itens do menu "Mais".
- **Trilho** (`surface-3`): trilho do seletor segmentado e do seletor de tema.
- **Tinta** (`white`): texto principal. Ver a regra abaixo.
- **Texto Forte** (`slate-200`/`slate-300`): texto secundário com peso (botão fantasma, títulos de destaque).
- **Texto Secundário** (`slate-400`): legendas, subtítulos, abas inativas.
- **Texto Terciário** (`slate-500`): rótulos de navegação inativos, cabeçalho de grupo por mês, mês do quadrado de data.
- **Linha Neutra** (`slate-700`/`slate-800`): série neutra dos gráficos, trilho do anel de progresso, barra de rolagem.
- **Contraste do Acento** (`slate-950`): texto e ícone sobre o verde (branco no claro, quase preto no escuro).
- **Branco de Verdade** (`snow`): texto sobre foto e sobre o contador vermelho; não troca com o tema.

### Escala de Nível (conteúdo, não tema)
- **Nível 1 a 6** (`level-1` ... `level-6`, em `LEVEL_HEX` de `src/components/ui.tsx`): um só verde do mais claro (nível 1, o melhor) ao mais fundo (nível 6). Texto `#0B1A07` nos níveis 1 a 4 e `#FFFFFF` nos 5 e 6. Valores fixos, iguais nos dois temas.

### Named Rules
**The Ink Is White Rule.** Neste código a cor `white` do Tailwind é a tinta do texto principal e troca com o tema (quase preta no claro, quase branca no escuro); `snow` é o branco de verdade. Toda borda e tinta neutra usa a tinta com alfa (`border-white/[0.06]`, `bg-white/[0.06]`), por isso vira cinza-escuro translúcido no claro e cinza-claro translúcido no escuro sem nenhuma classe extra. A escala `slate` é invertida no modo claro: `slate-100` é o mais forte e `slate-950` é o contraste do fundo (branco no claro). Nunca use `text-white` querendo branco; use `text-snow`.

**The One Green Rule.** O verde do escudo é a única cor de ação. Cheio (`bg-lime-400 text-slate-950`) para a ação principal de um bloco; como texto para links; como tinta de 12–15% para estado ativo. Só duas exceções viram botão cheio: o ouro em ações de conquista (ver resumo/cerimônia, encerrar e revelar vencedores da votação, jogo de desempate) e o vermelho na confirmação de exclusão, ambos com o mesmo formato do botão verde.

**The Shirt Colors Are Content Rule.** As cores das linhas (camisas: Azul, Branca, Laranja, Amarela, Verde, Vermelha, Roxa...) ficam gravadas em cada linha como `colorHex`/`textColorHex` e são conteúdo, não tema: aplicadas por `style`, nunca mapeadas para tokens, nunca clareadas ou escurecidas pelo modo. Sempre com um contorno de tinta (`border-white/20`) para a camisa branca aparecer no cartão branco e a preta no grafite.

**The Gold Is Earned Rule.** Ouro só aparece onde houve conquista ou posição: 1º lugar, troféu, craque, cerimônia de encerramento. O brilho dourado radial (`.gold-ceremony-bg`) é exclusivo da cerimônia.

## Typography

**Display Font:** Barlow (com system-ui, -apple-system, sans-serif)
**Body Font:** Barlow (mesma família)
**Label/Mono Font:** Barlow Condensed, só no nome da marca

**Character:** Uma família de placar esportivo, firme e legível de longe: títulos pesados em caixa normal com tracking levemente fechado, texto corrido em 400, números alinhados. A versão condensada fica reservada ao nome da pelada.

### Hierarchy
A escala abaixo é a que o build usa de fato: os passos do Tailwind (`text-xs` 12, `text-sm` 14, `text-base` 16, `text-lg` 18, `text-xl` 20, `text-2xl` 24, `text-3xl` 30, `text-4xl` 36) mais os tamanhos arbitrários 9, 10, 11, 13, 15, 26 e 28px. Fora desses passos, nenhum tamanho novo.
- **Hero** (800, 36px / `text-4xl`, 1): placar ao vivo no editor de jogo, título da pelada e da cerimônia a partir de 640px.
- **Display Large** (800, 30px / `text-3xl`, 1.1): título da página a partir de 640px; título da pelada no celular.
- **Display** (800, 28px / `text-[28px]`, 1.1): título da página no celular (`PageHeader`); contagem de confirmados.
- **Headline** (800, 26px / `text-[26px]`, 1.25): título do cartão principal (nome da próxima pelada).
- **Stat** (800, 24px / `text-2xl`, 1, tabular): números de destaque (faixa de números, título da cerimônia no celular).
- **Title Large** (800, 20px / `text-xl`): nome da linha, placar das linhas na lista de jogos, pontos na tabela, nome do jogador no perfil, título da tabela a partir de 640px.
- **Title** (800, 18px / `text-lg`, 1): cabeçalho de seção ("Próxima pelada", "Peladas", "Líderes"), título de modal, valor do líder.
- **Body Large** (400–800, 16px / `text-base`): títulos de cartão de gráfico e de seção interna; campos de texto no celular (ver The 16px Field Rule).
- **Body Strong** (600, 15px / `text-[15px]`, 1.4): título de linha de lista e de cartão de sessão; botão principal de largura total.
- **Body** (400, 14px / `text-sm`, 1.43): texto corrido, subtítulos, data e hora.
- **Button** (700, 14px / `text-sm`): rótulo de botão.
- **Body Small** (600, 13px / `text-[13px]`): abas segmentadas a partir de 640px, título do líder, texto de aviso.
- **Label** (600, 12px / `text-xs`): pílulas de status, rótulos dos passos, legendas de número, abas segmentadas no celular.
- **Caption** (600, 11px / `text-[11px]`): rótulos da barra inferior, legendas de estatística, descrições do menu "Mais".
- **Meta** (600–800, 10px / `text-[10px]`): metadado (mês do quadrado de data, hora do aviso, papel do usuário), contador de avisos, selo de nível.
- **Micro** (800, 9px / `text-[9px]`): só dentro de selos minúsculos (nível compacto, % do anel de progresso, dica do passo no celular).
- **Brand** (Barlow Condensed 800, caixa alta, 0.02em, 18–20px): nome em duas partes ao lado do escudo; primeira parte na tinta, segunda no verde.

### Named Rules
**The Closed Ramp Rule.** Todo texto usa um dos passos da hierarquia acima. Um tamanho novo só entra se for registrado aqui primeiro.

**The Tabular Numbers Rule.** O `body` inteiro usa `font-variant-numeric: tabular-nums`: placares, tabelas, contagens e rankings alinham em coluna. Não desligue em lugar nenhum.

**The Normal Case Rule.** Títulos, rótulos e botões em caixa normal. A caixa alta é só do nome da marca, das abreviações de data (QUA, DEZ) e de siglas de coluna de tabela (PTS), sem tracking largo.

**The 16px Field Rule.** Campos de texto usam 16px no celular (evita o zoom do iPhone) e 14px a partir de 640px.

## Layout

Coluna única no celular, centrada em até 1024px (`max-w-5xl`) com margem lateral de 16px (24px a partir de 640px). Seções empilhadas com 24px entre si; o título da seção fica a 10px do seu conteúdo. Cartões com 16px de padding (20px a partir de 640px); linhas de lista com 12px na vertical e 14px na horizontal, separadas por divisórias de tinta a 6%.

A barra superior é fixa no topo (`surface` a 95% com desfoque), com escudo + nome à esquerda e botões redondos de 40px à direita (tema, ajuda, avisos). No celular, a barra inferior fixa tem cinco posições: Início, Pelada, o + verde central (56px, sobe 20px acima da barra, com anel da cor do cartão), Ranking e Mais; respeita `safe-area-inset` em cima e embaixo, e o conteúdo reserva 4.5rem de folga. "Mais" abre uma folha flutuante de cantos 20px com os demais destinos em grade de duas colunas e o seletor de tema. A partir de 1024px a barra inferior some e aparece o menu lateral fixo de 240px.

Composição canônica de tela (Início): cartão da ação do momento primeiro (título, data e hora, contagem à direita, barra de passos, botão verde de largura total), depois lista agrupada em um cartão, depois a faixa de números (um cartão dividido em quatro colunas, não quatro cartões), depois líderes em lista e gráficos em grade de 1 coluna (2 a partir de 1024px).

Modais sobem de baixo no celular (cantos de cima 20px, até 92% da altura) e centralizam a partir de 640px (448px de largura, 672px no largo).

### Named Rules
**The One Strip Rule.** Grupos de números vão numa faixa só, um cartão com divisórias verticais; nunca uma grade de cartões iguais com número grande e rótulo.

**The Next Step First Rule.** Toda tela que conduz a pelada abre pela próxima ação, com o botão verde ao alcance do polegar.

## Elevation & Depth

Híbrido, quase plano. No claro, a profundidade vem do contraste entre o fundo cinza-esverdeado e o cartão branco, reforçado por uma sombra ambiente dupla e muito leve; no escuro, a sombra dá lugar a um fio de luz de 3% no topo e a profundidade fica por conta dos tons de grafite (`surface-3` < `app` < `surface` < `surface-2`). Bordas de tinta a 6–8% contornam todo cartão nos dois temas.

### Shadow Vocabulary
- **Cartão** (`shadow-card`; claro `0 1px 2px rgba(17, 26, 21, 0.05), 0 4px 14px rgba(17, 26, 21, 0.05)`; escuro `0 1px 0 rgba(255, 255, 255, 0.03)`): todo cartão, chip solto, aba segmentada ativa, botão fantasma.
- **Barra Flutuante** (`shadow-float`; claro `0 -1px 0 rgba(17, 26, 21, 0.06), 0 -6px 20px rgba(17, 26, 21, 0.06)`; escuro `0 -1px 0 rgba(255, 255, 255, 0.06)`): barra inferior, projetada para cima.
- **Botão Central** (`shadow-lg` tingido de `lime-500` a 30% + anel de 4px da cor do cartão): só o + verde da barra inferior.
- **Sobreposição** (`shadow-2xl`/`shadow-xl`): modais, folha "Mais", painel de avisos, toasts. Véu atrás: preto a 55% (modal) ou 40% (folha "Mais").

### Named Rules
**The Soft Lift Rule.** Cartões ficam no lugar; a sombra é ambiente, nunca estrutural, e não cresce no hover. O hover de linha e de cartão clicável troca o fundo (`surface-2` ou tinta a 3%) e, no cartão de sessão, a borda vai a verde a 30%.

## Shapes

Cantos arredondados de app de esporte, em degraus pequenos e consistentes: 16px (`2xl`) para cartões e listas, 14px (`xl`) para botões, campos, chips, quadrado de data e trilho segmentado, 10px (`lg`) para abas internas e caixinhas de placar, 20px (`3xl`) para modais e a folha "Mais", e círculo completo para pílulas de status, avatares, botões de ícone e o + central. O escudo é um recorte com fundo transparente, sem placa nem moldura. Marcas pequenas de cor de camisa usam 2–4px (`rounded-sm`) com contorno de tinta. Barras de progresso são fios de 6px com pontas redondas.

## Components

### Buttons
Firmes e diretos, prontos para o polegar.
- **Shape:** cantos suaves de 14px ({rounded.xl}).
- **Primary:** fundo verde do escudo, texto `slate-950`, 14px em 700, padding 10px 16px; na ação principal do cartão ocupa a largura toda, com 14px de padding vertical, 15px de texto e seta à direita.
- **Hover / Focus:** hover vai para `lime-500`; pressionado encolhe para 98% (99% no de largura total); foco visível com contorno verde de 2px a 2px de distância (global); desabilitado a 50% de opacidade.
- **Ghost:** fundo do cartão com sombra de cartão e borda de tinta a 10%, texto `slate-200` em 600, padding 8px 14px; hover para `surface-2`.
- **Conquista:** mesmo formato do primário em `yellow-400` (hover `yellow-300`) com texto `slate-950` e ícone de troféu; só para resumo/cerimônia, revelar vencedores e desempate.
- **Destrutivo:** mesmo formato em `rose-500` (hover `rose-400`) com texto `snow`; só na confirmação de exclusão.
- **Link de texto:** verde, 14px em 600, com chevron (">") à direita ("Ver ranking", "Ver pelada").
- **Botão de ícone:** círculo de 40px em `surface-2`, ícone de 20px em `slate-300`, hover para a tinta.

### Chips
- **Status em pílula:** círculo completo, 12px em 600, padding 4px 10px, fundo com tinta de 12–15% da cor do estado e texto no tom 300: Confirmando (bronze), Sorteando (ouro), Times prontos (azul), Em jogo (verde), Encerrada (tinta a 6% com `slate-400`). Linha campeã: tinta de ouro com troféu e quadradinho da cor da camisa.
- **Chips de filtro:** 14px de canto, 12px em 700; selecionado com tinta verde a 15%, borda verde a 40% e texto verde; não selecionado no cartão com sombra e texto `slate-400`.
- **Filtro de mês:** pílula do cartão com sombra, 12px, chevron para baixo e `<select>` nativo invisível por cima.

### Cards / Containers
- **Corner Style:** 16px ({rounded.2xl}).
- **Background:** `surface`.
- **Shadow Strategy:** sombra de cartão (ver Elevation & Depth).
- **Border:** tinta a 6% (`border-white/[0.06]`).
- **Internal Padding:** 16px, 20px a partir de 640px; listas dentro do cartão com divisórias de tinta a 6% e sem padding externo.
- **Vazio:** borda tracejada de tinta a 15%, texto centralizado `slate-400`.

### Inputs / Fields
- **Style:** fundo `surface-2`, borda de tinta a 8%, cantos de 14px, padding 12px 14px, texto na tinta; placeholder `slate-500`; cursor verde.
- **Focus:** borda verde e halo de 4px de verde a 15%.

### Navigation
- **Barra superior:** cartão a 95% com desfoque, borda de baixo de tinta a 7%, escudo de 34px + nome no celular.
- **Barra inferior:** rótulos de 11px em 600 sob ícones de 22px; inativo `slate-500`, ativo verde com traço do ícone mais grosso (2.4); ponto verde de 8px para pendências. Toque encolhe para 95%.
- **Menu lateral (a partir de 1024px):** 240px, itens de 14px em 600 com cantos de 14px; ativo com tinta verde a 12% e texto verde.
- **Seletor segmentado:** trilho `surface-3` com 4px de folga; aba ativa em `surface` com sombra de cartão e texto na tinta; inativas `slate-400`.
- **Tema:** seletor de três posições (Automático, Claro, Escuro) no menu lateral e na folha "Mais"; botão redondo na barra superior alterna entre os três.

### Cartão da Próxima Pelada (assinatura)
Título em 26px, linha de data e hora com ícone de calendário, contagem "18/20" grande à direita (denominador menor e apagado), barra de quatro passos (Presença, Times, Jogos, Encerrar) como fios de 6px em grade de quatro colunas: concluído verde cheio com check, atual verde a 35% com rótulo na tinta, futuro tinta a 8% com rótulo `slate-500`. Embaixo, para o admin, o botão verde de largura total com a ação do passo; para o jogador, a pílula da própria presença e o link "Ver pelada".

### Linha de Pelada com Quadrado de Data (assinatura)
Linha de lista no estilo tabela de jogos: quadrado de 44px em `surface-2` com o dia em Barlow pesado e o mês abreviado em 10px, título em 15px/600, metadado em 12px `slate-400`, pílula de status à direita e chevron `slate-600`.

### Escudo e Nome
O escudo é a arte recortada com fundo transparente (`public/brands/{id}/shield-256.png`, e `shield-512.png` acima de 128px), colocada direto sobre a barra ou o cartão, sem placa, sem moldura e sem `mix-blend`; o nome usa Barlow Condensed 800 em caixa alta, primeira parte na tinta e segunda no verde (Futebol**B3**, Liga das **Estrelas**).

### Avatar
Foto redonda; sem foto, iniciais em verde claro sobre tinta verde a 12%, com fonte de 36% do diâmetro.

## Do's and Don'ts

### Do:
- **Do** escrever texto principal com `text-white` e branco de verdade com `text-snow`; bordas e tintas neutras como tinta com alfa (`border-white/[0.06]`, `bg-white/[0.06]`).
- **Do** usar o verde do escudo cheio para uma ação principal por bloco, com texto `slate-950`.
- **Do** aplicar a cor das linhas sempre por `style={{ backgroundColor: line.colorHex }}` com contorno `border-white/20`.
- **Do** usar pílulas de status com tinta de 12–15% da cor do estado e texto no tom 300.
- **Do** agrupar listas em um só cartão de 16px com divisórias, e números em uma faixa dividida.
- **Do** manter alvos de toque de pelo menos 40px e o + central de 56px.
- **Do** alterar os dois blocos escuros de `src/index.css` juntos (`:root:not([data-theme='light'])` dentro do `@media` e `:root[data-theme='dark'], .theme-dark`): eles precisam ter os mesmos valores.
- **Do** usar ícones `lucide-react` em 16–22px.
- **Do** respeitar `prefers-reduced-motion`: a entrada `fadeInUp` (0.22s) e o troféu flutuante param.

### Don't:
- **Don't** usar `text-white` esperando branco: no modo claro ele é quase preto.
- **Don't** criar tokens, classes ou variações de tema para as cores das camisas; elas não mudam com o modo.
- **Don't** voltar ao painel escuro fixo com verde neon como visual padrão.
- **Don't** usar azul ou bronze como botão cheio, nem ouro ou vermelho fora das exceções da One Green Rule (conquista e exclusão); fora disso são estados e posições.
- **Don't** usar o brilho dourado radial fora da cerimônia de encerramento.
- **Don't** pôr o escudo dentro de placa, moldura ou círculo, nem usar a arte antiga com fundo preto (`logo-256.png`) na interface; use o recorte transparente `shield-*.png`.
- **Don't** pôr títulos ou rótulos em caixa alta com tracking largo, nem rótulo pequeno acima do título; só o nome da marca, abreviações de data e siglas de tabela vão em caixa alta.
- **Don't** usar emoji como ícone; a única exceção é a luva 🧤 do goleiro (`GkTag`), pedida pelo usuário.
- **Don't** fazer grade de cartões idênticos com número grande e rótulo pequeno.
