/**
 * Copia os dados do teste de sábado do banco do Baba B3 para o banco da Liga das Estrelas.
 *
 *   npm run copiar:b3-para-liga
 *
 * - O banco do B3 é SÓ LIDO: nada lá é apagado ou alterado.
 * - Copia: jogadores, linhas (equipes), temporadas, peladas, jogos, gols, prêmios e fotos.
 * - NÃO copia: contas de login (cada um se cadastra de novo na Liga e é ligado ao próprio
 *   jogador pelo e-mail ou nome), avisos e votos individuais (as regras só deixam cada
 *   jogador gravar o próprio voto; os prêmios/vencedores já calculados vão junto).
 *
 * Antes de rodar:
 *   1. Firebase da Liga criado e preenchido em src/brand/brands.ts.
 *   2. Regras publicadas na Liga:  npx firebase-tools deploy --only firestore:rules -P estrelas
 *   3. Você já se cadastrou UMA vez no app da Liga (npm run dev:estrelas) → vira o admin.
 */
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, getFirestore, writeBatch } from 'firebase/firestore';
import readline from 'node:readline';
import { BRANDS } from '../src/brand/brands.ts';

const COLLECTIONS = ['players', 'lines', 'seasons', 'peladas', 'matches', 'goals', 'awards', 'photos'];

// ---------------------------------------------------------------- entrada
function ask(question, { hidden = false } = {}) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) {
      // Não mostra o que é digitado na senha
      rl._writeToOutput = (s) => {
        if (s.includes(question)) rl.output.write(s);
      };
    }
    rl.question(question, (answer) => {
      if (hidden) process.stdout.write('\n');
      rl.close();
      resolve(answer.trim());
    });
  });
}

const personKey = (s = '') =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

function fail(msg) {
  console.error(`\n❌ ${msg}\n`);
  process.exit(1);
}

// ---------------------------------------------------------------- conexão
async function connect(brand, label) {
  const app = initializeApp(brand.firebase, brand.id);
  const auth = getAuth(app);
  const db = getFirestore(app);
  console.log(`\n🔑 Login de ADMIN no ${label} (${brand.firebase.projectId})`);
  const email = await ask('   E-mail: ');
  const password = await ask('   Senha: ', { hidden: true });
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const user = (await getDoc(doc(db, 'users', cred.user.uid))).data();
    if (user?.role !== 'admin') fail(`Essa conta não é admin no ${label}.`);
    return { auth, db, uid: cred.user.uid, user };
  } catch (err) {
    if (err.code?.startsWith('auth/')) fail(`Não consegui entrar no ${label}: e-mail ou senha incorretos.`);
    throw err;
  }
}

// ---------------------------------------------------------------- execução
const from = BRANDS.b3;
const to = BRANDS.estrelas;
if (!from.firebase) fail('O Firebase do Baba B3 não está configurado em src/brand/brands.ts.');
if (!to.firebase) fail('Crie o Firebase da Liga e preencha "estrelas" em src/brand/brands.ts antes de copiar.');
if (from.firebase.projectId === to.firebase.projectId) fail('Origem e destino são o mesmo projeto Firebase.');

console.log(`\n📦 Cópia: ${from.name} (${from.firebase.projectId})  →  ${to.name} (${to.firebase.projectId})`);
console.log('   O banco do B3 só é lido. Nada nele é alterado.');

const src = await connect(from, from.name);
const data = {};
for (const name of COLLECTIONS) {
  const snap = await getDocs(collection(src.db, name));
  data[name] = snap.docs.map((d) => ({ id: d.id, data: d.data() }));
}
await signOut(src.auth);

const dst = await connect(to, to.name);

// Dados que já existem na Liga (além do que o primeiro cadastro cria sozinho)
const existing = {};
for (const name of ['players', 'peladas', 'matches']) {
  existing[name] = (await getDocs(collection(dst.db, name))).size;
}
const ligaHasData = existing.peladas > 0 || existing.matches > 0 || existing.players > 1;

// A sua conta na Liga já tem um jogador novo (criado no cadastro). Se você também
// existe nos dados copiados, a conta passa a usar o jogador antigo (com o histórico).
const myNewPlayerId = dst.user.playerId;
const myOldPlayer =
  data.players.find((p) => p.data.email && p.data.email.toLowerCase() === dst.user.email?.toLowerCase()) ||
  data.players.find((p) => personKey(p.data.name) === personKey(dst.user.name));

console.log('\n📋 Vai ser copiado:');
for (const name of COLLECTIONS) console.log(`   ${name.padEnd(9)} ${data[name].length}`);
console.log(
  myOldPlayer
    ? `\n   Sua conta na Liga vai ficar ligada ao jogador "${myOldPlayer.data.nickname || myOldPlayer.data.name}" (com o histórico).`
    : '\n   Não achei você nos jogadores copiados. Sua conta na Liga continua com o jogador atual.'
);
if (ligaHasData) {
  console.log(
    `\n⚠️  A Liga já tem dados (${existing.players} jogadores, ${existing.peladas} peladas, ${existing.matches} jogos).` +
      '\n   Documentos com o mesmo id serão sobrescritos; os outros ficam.'
  );
}

const ok = await ask('\nConfirmar a cópia? (s/n) ');
if (!['s', 'sim', 'y', 'yes'].includes(ok.toLowerCase())) fail('Cópia cancelada. Nada foi gravado.');

// Grava em lotes (limite do Firestore: 500 operações por lote)
const ops = [];
for (const name of COLLECTIONS) {
  for (const { id, data: d } of data[name]) {
    let value = d;
    if (name === 'players') {
      // As contas do B3 não existem na Liga: solta o vínculo e mantém o e-mail,
      // assim cada um é ligado ao próprio jogador quando se cadastrar na Liga.
      const { userId, ...rest } = d;
      value = myOldPlayer && id === myOldPlayer.id ? { ...rest, userId: dst.uid } : rest;
    }
    ops.push((b) => b.set(doc(dst.db, name, id), value));
  }
}
if (myOldPlayer && myOldPlayer.id !== myNewPlayerId) {
  ops.push((b) => b.update(doc(dst.db, 'users', dst.uid), { playerId: myOldPlayer.id }));
  ops.push((b) => b.delete(doc(dst.db, 'players', myNewPlayerId)));
}

let done = 0;
for (let i = 0; i < ops.length; i += 400) {
  const batch = writeBatch(dst.db);
  ops.slice(i, i + 400).forEach((op) => op(batch));
  await batch.commit();
  done += Math.min(400, ops.length - i);
  console.log(`   gravado ${done}/${ops.length}`);
}
await signOut(dst.auth);

console.log(`\n✅ Pronto! Dados copiados para ${to.name}.`);
console.log('   Os outros jogadores só precisam se cadastrar no app da Liga com o mesmo e-mail ou nome.\n');
process.exit(0);
