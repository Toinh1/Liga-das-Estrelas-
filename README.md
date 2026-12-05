# ⚽ Gestão de Pelada (FutebolB3 · Liga das Estrelas)

Plataforma de gerenciamento de baba e ligas de futebol amador: presença, sorteio equilibrado de
times, registro de jogos com gols e assistências, classificação, rankings, premiações, votação,
galeria de fotos e temporadas.

## Um código, várias peladas

O mesmo código atende peladas diferentes. Cada uma tem **nome, logo e projeto Firebase próprios**,
então os dados (jogadores, peladas, rankings, contas) **nunca se misturam**.

| Pelada | Id | Firebase | Ícones |
|---|---|---|---|
| Baba B3 (quarta) | `b3` | `liga-das-estrelas` (ver nota) | `public/brands/b3/` |
| Liga das Estrelas (sábado) | `estrelas` | *a criar* | `public/brands/estrelas/` |

> **Nota:** o projeto Firebase `liga-das-estrelas` foi criado antes da separação. Apesar do nome,
> ele é o banco do **Baba B3** (o id de um projeto Firebase não pode ser renomeado).

Tudo de cada pelada fica em **`src/brand/brands.ts`**. O comando escolhe a pelada, e o build de
uma não carrega nada da outra.

## Como executar

```bash
npm install
npm run dev:b3            # roda o Baba B3        → http://localhost:5173
npm run dev:estrelas      # roda a Liga das Estrelas
npm test                  # testes do sorteio, estatísticas e premiações (Node 22+)
npm run build:b3          # build de produção (PWA) em dist/
npm run build:estrelas
npm run deploy:b3         # build + publica no Firebase do Baba B3
npm run deploy:estrelas   # build + publica no Firebase da Liga das Estrelas
```

Uma correção ou novidade no código vale para todas as peladas. Basta rodar o deploy de cada uma.

### Configurar o Firebase de uma pelada nova (ex.: Liga das Estrelas)

1. No [Firebase Console](https://console.firebase.google.com), crie um projeto (ex.: `liga-estrelas-sabado`) e ative
   **Authentication → E-mail/senha**, **Firestore** e **Hosting** (Storage é opcional).
2. Em *Configurações do projeto → Seus apps → Web*, registre um app e copie o `firebaseConfig`.
3. Cole os valores no campo `firebase` da pelada em `src/brand/brands.ts`.
4. Adicione o alias no `.firebaserc`: `"estrelas": "liga-estrelas-sabado"`.
5. Publique as regras e o site: `npx firebase-tools deploy -P estrelas`. O primeiro usuário que se
   cadastrar vira o admin, assim como aconteceu no Baba B3.

### Copiar os dados do teste de sábado (B3 → Liga)

Depois de configurar o Firebase da Liga, publicar as regras e se cadastrar uma vez no app da Liga
(o primeiro cadastro vira admin):

```bash
npm run copiar:b3-para-liga
```

Pede o login de admin dos dois bancos, mostra o que vai copiar e só grava depois de você confirmar.
O banco do B3 **só é lido**. Vão jogadores, linhas, temporadas, peladas, jogos, gols, prêmios e
fotos. **Não vão** as contas de login (cada um se cadastra de novo na Liga e é ligado ao próprio
jogador pelo e-mail ou nome), os avisos e os votos individuais (os prêmios já calculados vão).

### Adicionar mais uma pelada

Crie uma entrada em `src/brand/brands.ts`, a pasta `public/brands/<id>/` com os 5 ícones
(`icon-512.png`, `icon-192.png`, `logo-256.png`, `apple-touch-icon.png`, `favicon-64.png`),
os scripts `dev:<id>` / `build:<id>` / `deploy:<id>` no `package.json` e o alias no `.firebaserc`.

## Arquitetura

| Camada | Arquivos | Papel |
|---|---|---|
| Tipos | `src/types/domain.ts` | Modelo de dados (jogador, pelada, temporada, partida...) |
| Dados | `src/services/babaService.ts` | Escritas no Firestore com validação, cascata e proteção contra duplicidade |
| Tempo real | `src/services/realtimeStore.ts` | Assina cada coleção uma vez (`onSnapshot`) e monta o snapshot local |
| Compatibilidade | `src/services/normalize.ts` | Valores padrão para documentos antigos (nível 3, ativo, sem assistências) |
| Regras de negócio | `src/utils/statsEngine.ts`, `awardsEngine.ts`, `teamBalancer.ts` | Funções puras e testadas |
| Estado | `src/context/BabaContext.tsx` | Sessão, seção ativa, toasts, `runAction` |
| Telas | `src/pages/*`, `src/components/*` | Início, Pelada, Jogadores, Ranking, Premiações, Votação, Fotos, Perfil |

Backend: **Firebase Auth + Cloud Firestore** (Storage opcional com `VITE_FIREBASE_USE_STORAGE=true`).
A configuração pública do Firebase de cada pelada fica em `src/brand/brands.ts`.

### Coleções do Firestore

`users` · `players` · `lines` (equipes/cores) · `seasons` · `peladas` (presenças e escalações) ·
`matches` (placar, autores dos gols, assistências e escalação de cada lado) · `goals` (ajustes
históricos anteriores ao registro por partida) · `votes` · `awards` · `photos` · `notifications` · `meta`.

## Regras de negócio

- **Estatísticas derivadas dos jogos:** gols, assistências, vitórias, empates e derrotas são
  recalculados a partir das partidas. Editar ou excluir um jogo nunca duplica nem perde números.
- **Registro duplicado:** cada formulário de jogo gera um ID fixo (reenvio/duplo clique grava o mesmo
  documento) e o app avisa se o placar for igual ao último jogo registrado há poucos minutos.
- **Presença:** confirmados, pendentes (ativos sem resposta) e ausentes. Só confirmados entram no sorteio.
- **Nível técnico:** 1 = melhor ... 6 = mais fraco. Pode vir na lista colada do WhatsApp junto do nome
  ("Saladinha 1", "Pepeu - 2", "Molao (3)", "Rato N6") e é gravado no jogador ao importar.
- **Sorteio por potes:** goleiros um por time; os demais são ordenados por nível e divididos em potes do
  tamanho do número de times — cada pote entrega um jogador a cada time (o melhor do pote vai para o time
  mais fraco). Com 18 jogadores (3 de cada nível) e 3 times, cada time tem exatamente um jogador de cada
  nível, do 1 ao 6. Trocas de ajuste só acontecem dentro do mesmo pote. Prévia, “Refazer”, movimentação
  manual e 3 ou 4 times.
- **Classificação:** vitória 3, empate 1, derrota 0; desempate por vitórias, saldo e gols marcados.
  Sem jogos, não há campeão.
- **Pontuação (Craque do mês/temporada e Ranking geral):** gol 3, assistência 2, desarme 1,
  corte 0,5, defesa 0,5, pênalti defendido 3, vitória 1, voto de Melhor da Pelada 5. Desarme = tirou a bola do adversário e ficou com
  a posse; corte = tirou a bola sem ficar com a posse.
- **Melhor goleiro do período:** mais votos de Melhor Goleiro. **Revelação:** escolha do admin.
- **Elegibilidade:** prêmios do período e ranking de aproveitamento exigem presença em ≥ 50% das
  peladas com jogos no período. Empates premiam todos.
- **Temporadas:** abertas e encerradas pelo admin; uma ativa por vez. Peladas novas entram na
  temporada ativa; peladas antigas entram pela data. Encerrar não apaga nada.
- **Exclusões seguras:** jogador com histórico só pode ser inativado; linha já usada não pode ser
  excluída; excluir uma pelada remove em cascata jogos, gols, votos, prêmios, fotos e avisos.
- **Zerar baba (Perfil → admin):** apaga peladas, jogos, gols, votos, prêmios, fotos, temporadas,
  avisos e jogadores sem conta, para começar um novo grupo. Mantém contas, perfis vinculados a
  contas e as cores das linhas. Exige digitar ZERAR.

## Permissões

| Ação | Admin | Jogador |
|---|---|---|
| Criar/encerrar peladas, sortear times, registrar e corrigir jogos | ✅ | — |
| Cadastrar jogadores, definir nível técnico e status | ✅ | — |
| Montar a lista de presença (confirmar/tirar jogadores) | ✅ | — |
| Corrigir gols e assistências no Ranking | ✅ | — |
| Visualizar peladas, times, jogos, ranking e premiações | ✅ | ✅ |
| Editar dados pessoais e foto do próprio perfil | ✅ | ✅ |
| Votar (apenas escalados, sem autovoto, 1 voto por categoria) | ✅ | ✅ |
| Enviar fotos (se liberado na pelada) e marcar jogadores | ✅ | ✅ |
| Gerenciar permissões de outros usuários | ✅ | — |

As permissões são garantidas no servidor por `firestore.rules`. **Após alterar as regras, publique:**

```bash
npx firebase-tools deploy --only firestore:rules -P b3   # e/ou -P estrelas
```

(ou cole o conteúdo de `firestore.rules` em Firebase Console → Firestore → Regras → Publicar).
