import type { BrandConfig } from './brands';

declare const __BRAND__: BrandConfig;

/**
 * Pelada deste build (definida por `--mode` no npm run dev:<id> / build:<id>).
 * O vite.config.ts injeta só a pelada escolhida: o build de uma não leva a
 * configuração da outra.
 */
export const BRAND: BrandConfig = __BRAND__;

/** Caminho de um arquivo da pasta de ícones desta pelada (public/brands/<id>/). */
export const brandAsset = (file: string) => `/brands/${BRAND.id}/${file}`;
