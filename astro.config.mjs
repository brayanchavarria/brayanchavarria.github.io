import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// Incluido con Astro: es su procesador de Markdown por defecto.
import { satteri } from '@astrojs/markdown-satteri';
import { photoGalleries } from './src/lib/markdown-images.mjs';

export default defineConfig({
  site: 'https://brayanchavarria.github.io',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap()],
  markdown: {
    processor: satteri({
      // Evita que dos guiones seguidos se conviertan en un guion largo.
      features: { smartPunctuation: false },
      hastPlugins: [photoGalleries],
    }),
  },
  // Las fuentes se descargan al construir y se sirven desde el propio sitio.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Playfair Display',
      cssVariable: '--font-playfair',
      weights: [500, 600],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Source Sans 3',
      cssVariable: '--font-source-sans',
      weights: [400, 600],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Arial', 'sans-serif'],
    },
  ],
  devToolbar: { enabled: false },
});
