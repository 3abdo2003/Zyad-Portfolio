import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

function resolveSiteUrl(): string {
  const custom = process.env.VITE_SITE_URL?.trim();
  if (custom) return custom.replace(/\/+$/, '');
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/\/+$/, '')}`;
  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/\/+$/, '')}`;
  return '';
}

export default defineConfig(() => {
  const siteUrl = resolveSiteUrl();
  const ogImageUrl = siteUrl ? `${siteUrl}/og-image.jpg` : '/og-image.jpg';

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-og-image-url',
        transformIndexHtml(html) {
          return html.replaceAll('%OG_IMAGE_URL%', ogImageUrl);
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
