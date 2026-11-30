# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Admin (organizador do baba):** usa no celular, na beira do campo e nos dias antes da pelada. Monta a lista de confirmados (colando a lista do WhatsApp), sorteia os times, cronometra e registra os jogos, encerra a pelada e envia o resumo no grupo.
- **Jogadores:** abrem no celular para ver se estão confirmados, em qual linha caíram, a tabela do dia, o ranking, os prêmios e para votar no melhor da pelada.

## Product Purpose

App de gestão de baba (pelada de futebol amador semanal): presença, sorteio equilibrado de times por nível, jogos com cronômetro, gols/assistências/defesas, classificação do dia, ranking histórico, prêmios e votação. Sucesso = o admin conduz o baba inteiro pelo celular sem papel, e a turma volta ao app para acompanhar e provocar no ranking.

## Positioning

Feito para o ritual real do baba brasileiro: lista colada do WhatsApp, linhas por cor de camisa (3 ou 4 times de 6), sorteio por potes de nível, regra de "2 gols ou tempo", suplentes, goleiro que reveza entre a linha, resumo pronto para o grupo.

## Operating Context

- Uso quase sempre no celular (iPhone e Android), muitas vezes à noite, ao ar livre, com pressa e uma mão ocupada.
- Um mesmo código atende duas peladas separadas, cada uma com banco, link e identidade própria:
  - **FutebolB3** (quarta, 20h) — futebolb3.vercel.app
  - **Liga das Estrelas** (sábado, 16h) — liga-das-estrelas.vercel.app
- Instalável como app (PWA). Idioma: português do Brasil.

## Capabilities and Constraints

- Fluxo da pelada em 4 passos: Presença → Times → Jogos → Encerrar.
- Linhas (times) identificadas por cor de camisa; 3 a 4 linhas; ordem sorteada (1ª e 2ª começam).
- Papéis: admin gerencia tudo; jogador vê, vota, edita o próprio perfil e envia fotos.
- Stack: React 19 + Vite + TypeScript + Tailwind v4, Firebase (Auth + Firestore), deploy na Vercel.

## Brand Commitments

- Escudo/logo de cada baba é mantido (public/brands/b3/ e public/brands/estrelas/).
- Nomes "FutebolB3" e "Liga das Estrelas" e o jeito de escrever (primeira parte + segunda parte em destaque, ex.: Futebol**B3**).
- Cores das linhas (cores das camisas: Azul, Branca, Laranja, Amarela, Verde, Vermelha, Roxa...) não mudam: precisam ser reconhecíveis em campo.
- Clima: competitivo na tabela (campeonato de verdade) com espaço para a resenha entre amigos.

## Evidence on Hand

- Dados reais: jogadores, peladas, jogos e rankings nos bancos de cada baba.
- Não há depoimentos, fotos de campanha ou números de uso para exibir; não inventar.

## Product Principles

1. O admin precisa resolver tudo com o polegar, rápido, no campo.
2. Cada baba se sente dono do seu app (nome, escudo), com o mesmo funcionamento.
3. Números de jogo são o assunto do grupo: placar, ranking e prêmios merecem destaque.
4. Nada de inventar dado: tudo que aparece vem dos jogos registrados.
