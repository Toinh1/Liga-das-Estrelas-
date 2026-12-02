import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { resolveBrand } from './src/brand/brands';

// A pelada vem do modo: `vite --mode b3` ou `vite --mode estrelas` (ver package.json).
export default defineConfig(({ mode }) => {
  const brand = resolveBrand(mode);
  const dir = `brands/${brand.id}`;

  return {
    // Só a pelada escolhida entra no app (lida em src/brand/index.ts)
    define: { __BRAND__: JSON.stringify(brand) },
    plugins: [
      react(),
      tailwindcss(),
      // Troca %BRAND_NAME% e %BRAND_DIR% no index.html
      {
        name: 'brand-html',
        transformIndexHtml: (html: string) =>
          html.replaceAll('%BRAND_NAME%', brand.name).replaceAll('%BRAND_DIR%', dir),
      },
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [`${dir}/apple-touch-icon.png`, `${dir}/favicon-64.png`, `${dir}/logo-256.png`, `${dir}/shield-256.png`, `${dir}/shield-512.png`, `fonts/inter-latin.woff2`, `fonts/inter-latin-ext.woff2`],
        manifest: {
          name: `${brand.name} — Gestão de Pelada`,
          short_name: brand.shortName,
          description: `${brand.name}: presença, times, jogos e rankings`,
          theme_color: '#193b2a',
          background_color: '#f5f7f5',
          display: 'standalone',
          orientation: 'portrait',
          start_url: '/',
          icons: [
            { src: `/${dir}/icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: `/${dir}/icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
          ],
        },
      }),
    ],
    server: {
      port: 5173,
      host: true,
      // Pastas escritas por ferramentas externas não devem recarregar a página
      watch: { ignored: ['**/.omc/**', '**/.playwright-mcp/**'] },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore', 'firebase/storage'],
            icons: ['lucide-react'],
          },
        },
      },
    },
  };
});
