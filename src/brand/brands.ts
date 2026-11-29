/**
 * Cadastro das peladas (marcas) que usam este mesmo código.
 *
 * Cada pelada tem nome, logo e o PRÓPRIO projeto Firebase — assim os dados de uma
 * nunca se misturam com os da outra. A pelada é escolhida pelo "modo" do Vite:
 *
 *   npm run dev:b3         /  npm run build:b3
 *   npm run dev:estrelas   /  npm run build:estrelas
 *
 * Para adicionar outra pelada: crie uma entrada aqui, a pasta public/brands/<id>/
 * com os ícones, os scripts no package.json e o alias no .firebaserc.
 *
 * Este arquivo é lido tanto pelo vite.config.ts (Node) quanto pelo app (navegador):
 * mantenha-o sem imports.
 */

export interface FirebaseConfigInput {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId?: string;
  appId: string;
}

export interface BrandConfig {
  /** Identificador = modo do Vite (`--mode <id>`) e pasta em public/brands/<id>/. */
  id: string;
  /** Nome completo (título da aba, textos, resumo do WhatsApp). */
  name: string;
  /** Nome curto que aparece embaixo do ícone no celular. */
  shortName: string;
  /** Nome no estilo do logo: primeira parte prateada, segunda em verde-neon. */
  wordmark: [string, string];
  /** Frase da tela de login. */
  tagline: string;
  /** Dia e horário padrão (sugeridos ao criar a pelada). weekday: 0 = domingo ... 6 = sábado. */
  schedule: { weekday: number; weekdayLabel: string; time: string };
  /**
   * Configuração pública do Firebase desta pelada (a chave web não é segredo; a
   * proteção dos dados está em firestore.rules). `null` = ainda não criado.
   */
  firebase: FirebaseConfigInput | null;
}

export const BRANDS: Record<string, BrandConfig> = {
  b3: {
    id: 'b3',
    name: 'FutebolB3',
    shortName: 'FutebolB3',
    wordmark: ['Futebol', 'B3'],
    tagline: 'Gestão do baba: presença, times, jogos e rankings',
    schedule: { weekday: 3, weekdayLabel: 'Quarta', time: '20:00' },
    // Projeto criado antes da separação: o id "liga-das-estrelas" é só o nome
    // técnico (não dá pra renomear no Firebase), mas este banco é do Baba B3.
    firebase: {
      apiKey: 'AIzaSyBEZ2oEsz4xNje7nrNap9S6UKwPpX21aKU',
      authDomain: 'liga-das-estrelas.firebaseapp.com',
      projectId: 'liga-das-estrelas',
      storageBucket: 'liga-das-estrelas.firebasestorage.app',
      messagingSenderId: '588239521137',
      appId: '1:588239521137:web:924a5cff8d73bfa15ae2d0',
    },
  },
  estrelas: {
    id: 'estrelas',
    name: 'Liga das Estrelas',
    shortName: 'Liga Estrelas',
    wordmark: ['Liga das ', 'Estrelas'],
    tagline: 'Gestão da pelada: presença, times, jogos e rankings',
    schedule: { weekday: 6, weekdayLabel: 'Sábado', time: '16:00' },
    firebase: {
      apiKey: 'AIzaSyCZ6b23t-wNfgdg4UFdbUGXbPsIwPi5ZLk',
      authDomain: 'liga-das-estrelas-a0562.firebaseapp.com',
      projectId: 'liga-das-estrelas-a0562',
      storageBucket: 'liga-das-estrelas-a0562.firebasestorage.app',
      messagingSenderId: '480395187211',
      appId: '1:480395187211:web:ee050221fe0f551098e30e',
    },
  },
};

export function resolveBrand(mode: string): BrandConfig {
  const brand = BRANDS[mode];
  if (!brand) {
    const options = Object.keys(BRANDS)
      .map((id) => `npm run dev:${id}`)
      .join('  ou  ');
    throw new Error(`Pelada "${mode}" não cadastrada em src/brand/brands.ts. Use: ${options}`);
  }
  return brand;
}
