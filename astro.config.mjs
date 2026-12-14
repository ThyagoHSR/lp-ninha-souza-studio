// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * URL pública do site (usada no canonical, Open Graph, sitemap e JSON-LD).
 * Ordem de prioridade:
 *  1. SITE_URL: obrigatória em produção. Use o domínio que NÃO redireciona (ex.: https://www.ninhasouza.com.br)
 *     ou, antes de ter domínio, https://<projeto>.vercel.app. Depois de trocar, faça um novo deploy.
 *  2. VERCEL_PROJECT_PRODUCTION_URL: só para previews (a Vercel escolhe o domínio mais curto, que pode redirecionar)
 *  3. localhost para desenvolvimento
 */
if (process.env.VERCEL_ENV === 'production' && !process.env.SITE_URL) {
  throw new Error('Defina SITE_URL (ex.: https://www.ninhasouza.com.br) nas Environment Variables de Production da Vercel.');
}

const SITE_URL =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:4321');

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  // Astro 7 usa 'jsx' por padrão, que cola palavras entre tags inline ("RecifeLisos"). true preserva os espaços.
  compressHTML: true,
  // CSS embutido no HTML: some a requisição que bloqueia a renderização (o site tem só 2 páginas).
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap()],
  // Fontes baixadas no build e servidas pelo próprio site (sem requisição ao Google no navegador).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      weights: ['300 600'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Manrope',
      cssVariable: '--font-manrope',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Great Vibes',
      cssVariable: '--font-script-face',
      weights: ['400'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['cursive'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
