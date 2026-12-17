// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/config/site.ts';

export default defineConfig({
  site: site.url,
  output: 'static',
  // Carpetas con index.html + barra final: Amplify las sirve sin reglas extra.
  trailingSlash: 'always',
  build: { format: 'directory' },
  // "/" apunta al país por defecto. En Amplify se puede replicar como regla 302 (ver README).
  redirects: { '/': `/${site.paisPorDefecto}/` },
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
