import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';
import { BRAND } from '../brand';
import type { FirebaseConfigInput } from '../brand/brands';

export type { FirebaseConfigInput } from '../brand/brands';

/**
 * Configuração do Firebase da pelada deste build (src/brand/brands.ts).
 * Não há configuração "padrão" de propósito: cada pelada usa SÓ o próprio
 * projeto, para que os dados de uma nunca caiam no banco da outra.
 */
export function getResolvedFirebaseConfig(): FirebaseConfigInput {
  if (!BRAND.firebase) {
    throw new Error(
      `O Firebase da pelada "${BRAND.name}" ainda não foi configurado. ` +
        `Preencha o campo "firebase" de "${BRAND.id}" em src/brand/brands.ts.`
    );
  }
  return BRAND.firebase;
}

export interface FirebaseServices {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
  storage: FirebaseStorage;
}

let cachedServices: FirebaseServices | null = null;

export function getFirebaseServices(): FirebaseServices {
  if (cachedServices) return cachedServices;
  const app = getApps().length > 0 ? getApps()[0] : initializeApp(getResolvedFirebaseConfig());
  cachedServices = {
    app,
    auth: getAuth(app),
    db: getFirestore(app),
    storage: getStorage(app),
  };
  return cachedServices;
}
