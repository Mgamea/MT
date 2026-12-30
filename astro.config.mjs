import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mougatechsolutions.ca',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => /\/(fr|en)\//.test(p) })],
});
