---
name: FutebolB3 / Liga das Estrelas
description: App de gestão de baba com acabamento de produto esportivo profissional (linha SofaScore/FotMob), identidade própria em verde-floresta.
colors:
  primary: "#237a45"
  primary-pressed: "#1c6739"
  forest: "#193b2a"
  forest-raised: "#214a35"
  app: "#f5f7f5"
  surface: "#ffffff"
  surface-sunken: "#f3f5f3"
  surface-track: "#eceeec"
  line: "#e7ebe7"
  ink: "#252b28"
  ink-secondary: "#6b726e"
  ink-meta: "#737a75"
  forest-accent: "#8fd3a8"
  trophy-gold: "#a27612"
  info-slate-blue: "#336f88"
  danger-brick: "#b43a27"
  bronze: "#995c31"
  dark-app: "#0d1511"
  dark-surface: "#142019"
  dark-forest: "#10251a"
  dark-primary: "#5aa77a"
  dark-ink: "#e9eeeb"
typography:
  hero:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  section:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum', 'cv11'"
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1
  meta:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
  caption:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.3
  score:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "'tnum'"
rounded:
  sm: "4px"
  md: "8px"
  lg: "10px"
  xl: "12px"
  2xl: "14px"
  3xl: "18px"
  full: "9999px"
spacing:
  page-gutter: "16px"
  page-gutter-sm: "24px"
  section-gap: "28px"
  card-pad: "16px"
  card-pad-lg: "20px"
  row-y: "12px"
  row-x: "16px"
  gap: "12px"
  gap-sm: "8px"
  container: "1024px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.primary-pressed}"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "16px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.full}"
    padding: "6px 14px"
  chip-selected:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.primary}"
  app-bar:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.surface}"
    height: "56px"
  bottom-nav:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-secondary}"
    height: "64px"
---

# Design System: FutebolB3 / Liga das Estrelas

## Overview

**Creative North Star: "A Súmula de Bolso"**

O app é a súmula do baba levada no bolso, com o acabamento de um app de placares profissional. A identidade não vem de brilho, neon ou cartões chamativos. Ela vem de uma faixa verde-floresta do clube no topo e de uma súmula limpa em cartões brancos logo abaixo. A informação é organizada como nos apps de placar: listas com divisórias, números tabulares, abas sublinhadas e um verde só para agir.

O uso real é no celular, na beira do campo, muitas vezes à noite e com uma mão ocupada. Por isso o modo claro é o padrão, com alto contraste, alvos de toque de 44px ou mais e a ação principal sempre ao alcance do polegar. O modo escuro existe como escolha da pessoa (Claro, Escuro ou Automático) e repete o mesmo sistema em verde-floresta profundo, sem neon.

A estética que este sistema rejeita, confirmada pelo usuário, é a de site de apostas esportivas: painel escuro fixo, verde neon, brilhos, cartões gritando e informação amontoada.

**Key Characteristics:**
- Faixa verde-floresta (#193b2a) no topo de todas as telas; no Início e na Pelada ela continua atrás do cabeçalho da tela.
- Cartões brancos com borda fina (#e7ebe7) e sombra quase nula; listas agrupadas num só cartão com divisórias.
- Um único verde de ação (#237a45); estados em pílulas suaves.
- Inter em caixa normal, pesos 600–700 nos títulos e números tabulares em placar, tabela e estatística.
- Abas sublinhadas; escudos das linhas redondos, na cor da camisa.

## Colors

Neutros levemente esverdeados, um verde de ação e um verde-floresta de identidade. A cor faz trabalho, não decoração.

### Primary
- **Verde Gramado** (primary): botão cheio, aba ativa, item ativo da navegação, confirmado, vitória, foco. Pressionado/hover usa **Verde Gramado Fechado** (primary-pressed).
- **Verde-Floresta** (forest): barra superior, faixa-herói do Início e da Pelada, cabeçalho do login, status bar do celular (theme-color). Texto sobre ela é branco; secundário em branco a 60–75%. Elevado: forest-raised.
- **Verde-Folha Claro** (forest-accent): só sobre a faixa verde-floresta, para a 2ª parte do nome da marca, o marcador da aba ativa e o check de etapa concluída.

### Secondary
- **Ouro de Troféu** (trophy-gold): 1º lugar, campeã, cerimônia de encerramento, avisos de atenção (âmbar).
- **Azul Ardósia** (info-slate-blue): informação, suplentes, assistência, status "Times prontos".
- **Vermelho-Tijolo** (danger-brick): excluir, erro, derrota, avisos não lidos.
- **Bronze** (bronze): 3º lugar.

### Neutral
- **Fundo Campo Claro** (app): fundo de todas as telas.
- **Branco Súmula** (surface): cartões, barra inferior, modais.
- **Cinza Rebaixado** (surface-sunken): caixas internas, placar em caixinha, hover de linha.
- **Trilho** (surface-track): trilho de segmentado e de progresso vazio.
- **Linha de Cal** (line): bordas de cartão, divisórias, bordas de campo.
- **Tinta** (ink): texto principal. **Tinta Secundária** (ink-secondary): subtítulos e rótulos. **Tinta de Rodapé** (ink-meta): metadados, placeholders e ícones inativos.

### Named Rules
**The Ink Is White Rule.** No código, a cor `white` do Tailwind é a tinta do texto principal e troca com o tema (quase preta no claro, quase branca no escuro); `snow` é o branco de verdade, usado sobre a faixa verde-floresta e sobre fotos.

**The One Green Rule.** O Verde Gramado é a única cor de botão cheio. Ouro e vermelho só aparecem cheios em conquista e exclusão; azul e bronze nunca são botão.

**The Shirt Colors Are Sacred Rule.** As cores das linhas (camisas) são dados, não tema: nunca entram em tokens nem mudam com o modo claro/escuro.

## Typography

**Display Font:** Inter (com system-ui, -apple-system, Segoe UI)
**Body Font:** Inter
**Label/Mono Font:** Inter com `tnum` (números tabulares)

**Character:** Uma sans neutra e precisa, servida pelo próprio app (funciona offline no PWA). A personalidade vem do peso e do aperto do tracking nos títulos, não de uma fonte condensada "esportiva".

### Hierarchy
- **Hero** (700, 28px, 1.15, -0.02em): título da tela e nome da pelada na faixa verde.
- **Headline** (700, 22px): título dentro do cartão-herói, nome do jogador no perfil, números de destaque.
- **Section** (600, 17px, -0.01em): título de seção ("Peladas", "Líderes", "Confirmados").
- **Title** (600, 15px): título de cartão, nome em lista, título de tabela.
- **Body** (400, 14px, 1.5): texto corrido e descrições.
- **Label** (600, 13px): abas, botões, rótulos de campo (500).
- **Meta / Caption** (400–500, 12px / 11px): subtítulos de linha, contagens, legendas da navegação.
- **Score** (700, 17px, tabular): placar em caixinha, pontos, valores de estatística. O cronômetro ao vivo e o placar do registro de jogo podem ir bem maiores: são lidos de longe, no campo.

### Named Rules
**The No Shouting Rule.** Nada em caixa alta com tracking largo, e nenhum rótulo pequeno acima do título. Pesos 800/900 estão contidos no tema (extrabold = 700, black = 760).

**The Tabular Rule.** Todo número de jogo (placar, tabela, ranking, estatística, data) usa algarismos tabulares.

## Layout

Coluna única no celular, com 16px de margem (24px a partir de 640px) e container de até 1024px no desktop. No desktop a navegação vira uma lateral de 240px, com a marca sobre um bloco verde-floresta. As seções ficam separadas por 28px; dentro delas, título e conteúdo ficam a 10px. Linhas de lista usam 12px na vertical e 16px na horizontal.

As ações do admin em cada etapa ficam numa barra fixa acima da navegação inferior, ao alcance do polegar. A navegação inferior tem 64px, mais a área segura do iPhone.

A faixa verde-floresta encosta na barra superior. No Início ela ocupa 6,5rem atrás do cartão da próxima pelada; na Pelada ela é o cabeçalho inteiro, com as 4 etapas como abas na base. No desktop a faixa do Início some e o cabeçalho da Pelada vira um bloco verde arredondado.

## Elevation & Depth

O sistema é quase plano: a profundidade vem da borda fina e do contraste entre o fundo campo claro e os cartões brancos. A sombra só aparece de verdade no que flutua.

### Shadow Vocabulary
- **Cartão** (`box-shadow: 0 1px 2px rgba(25, 59, 42, 0.04)`): todo cartão em repouso.
- **Flutuante** (`box-shadow: 0 2px 6px rgba(25, 59, 42, 0.06), 0 12px 32px rgba(25, 59, 42, 0.12)`): modais, menu Mais, avisos, toasts, barra de ações fixa e o cartão da próxima pelada sobre a faixa verde.
- **Barra inferior** (`box-shadow: 0 -1px 0 #e7ebe7`): só uma linha.

### Named Rules
**The No Glow Rule.** Nada de halo colorido, sombra verde, anel brilhante ou vidro desfocado. A sombra é neutra, com deslocamento e desfoque.

## Shapes

Cantos discretos, de app de placar. Cartões e listas usam 12px, modais 14px (folha no celular, com alça), botões e campos 8px, caixinhas de placar e selos de posição 6px. Chips, filtros de mês, status e seletor de tema são pílulas. Escudos das linhas, avatares e o escudo de ordem do time são círculos na cor da camisa, com um anel interno fino de 10% de preto (para a camisa branca não sumir no cartão branco).

## Components

### Buttons
- **Shape:** cantos suaves (8px), altura mínima de 44px.
- **Primary:** Verde Gramado cheio, texto branco, 600, 14–15px. As ações principais de etapa ocupam a largura toda (48px de altura).
- **Hover / Focus:** escurece para Verde Gramado Fechado; foco com contorno verde de 2px e afastamento de 2px.
- **Ghost:** branco com borda Linha de Cal e texto Tinta; hover em Cinza Rebaixado.
- **Destrutivo:** ícone ou texto em Vermelho-Tijolo sobre fundo neutro; vira tinta vermelha clara só no hover. Botão vermelho cheio só para confirmar uma exclusão em massa.
- **Sobre a faixa verde:** botões fantasma brancos a 75% (hover branco a 10%); a ação clara ("Votar") é branca com texto verde-floresta.

### Chips
- **Filtro:** pílula branca com borda Linha de Cal; o selecionado fica em Verde Gramado suave (fundo a 10%, borda a 40%, texto verde).
- **Status:** pílula suave na cor do estado a 10–15% (Confirmando, Sorteando, Times prontos, Em jogo, Encerrada). Sobre a faixa verde, fica branca a 10% com um ponto de cor.

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** Branco Súmula.
- **Shadow Strategy:** Cartão em repouso; Flutuante só no que sobrepõe.
- **Border:** 1px Linha de Cal.
- **Internal Padding:** 16px (20px em telas maiores). Listas ficam num só cartão com divisórias, nunca em cartões soltos repetidos.

### Inputs / Fields
- **Style:** fundo branco, borda Linha de Cal, 8px, 16px de fonte no celular (evita o zoom do iPhone).
- **Focus:** borda Verde Gramado e anel de 3px a 15%.
- **Select:** seta própria em chevron cinza.

### Navigation
- **Barra superior:** verde-floresta, 56px (64px no desktop), escudo e nome da marca à esquerda; tema, ajuda e avisos como ícones brancos a 75%. O selo de não lidos é vermelho-tijolo.
- **Barra inferior (celular):** branca com uma linha no topo. Os itens ficam em Tinta de Rodapé; o ativo fica em Verde Gramado, com traço superior de 3px e rótulo em 600. O centro é um botão verde quadrado-arredondado de 44px ("Nova pelada"), sem anel nem brilho.
- **Menu Mais:** folha em lista (ícone, nome, descrição, chevron) e seletor de tema na base.
- **Abas:** sublinhadas, com o traço verde de 2px e o rótulo em verde na ativa.

### Etapas da Pelada (assinatura)
As quatro etapas (Presença, Times, Jogos, Gols) são abas na base do cabeçalho verde-floresta. Cada uma tem um número em círculo de 18px; a concluída mostra um check em Verde-Folha Claro e a ativa tem um traço inferior de 3px em Verde-Folha Claro. No Início, o progresso aparece como 4 traços finos de 4px com rótulos.

### Classificação e Ranking
Tabela compacta, com cabeçalho em Cinza Rebaixado a 60% e rótulos de 12px. A posição fica num selo quadrado de 24px: o líder em Verde Gramado, o 1º do ranking em ouro, o 2º em prata e o 3º em bronze. Os pontos ficam na última coluna, em 700, e as demais colunas em cinza neutro, sem colorir vitória e derrota.

### Nível técnico
Selo de 1 (melhor) a 6, numa escala sóbria do verde do clube: do verde-floresta (1) ao verde quase branco (6).

## Do's and Don'ts

### Do:
- **Do** usar a faixa verde-floresta (#193b2a) como o único bloco de cor grande da tela.
- **Do** agrupar listas num único cartão com divisórias de 1px (#e7ebe7).
- **Do** manter um só botão verde cheio por área de ação.
- **Do** usar algarismos tabulares em todo número de jogo.
- **Do** manter alvos de toque de 44px ou mais e as ações do admin fixas acima da navegação inferior.
- **Do** usar o recorte transparente do escudo (`shield-*.png`) sem placa nem moldura.

### Don't:
- **Don't** voltar ao painel escuro fixo com verde neon, brilhos ou cartões chamativos (estética de site de apostas).
- **Don't** usar `text-white` esperando branco: no modo claro ele é quase preto; use `snow`.
- **Don't** criar tokens, classes ou variações de tema para as cores das camisas.
- **Don't** pôr títulos ou rótulos em caixa alta com tracking largo, nem rótulo pequeno acima do título.
- **Don't** fazer grade de cartões idênticos com número grande e rótulo pequeno; use faixa única dividida ou ficha em linhas.
- **Don't** usar sombra colorida, halo, vidro desfocado ou barra lateral colorida em cartões.
- **Don't** usar emoji como ícone; a única exceção é a luva 🧤 do goleiro.
- **Don't** usar o brilho dourado radial fora da cerimônia de encerramento.
