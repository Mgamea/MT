import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const site = JSON.parse(readFileSync(new URL('./src/data/site.config.json', import.meta.url), 'utf8'));

// La construction s'arrête s'il reste un texte entre crochets, comme [Nom du client], sauf en mode_demo.
const sansPlaceholder = {
  name: 'sans-placeholder',
  hooks: {
    'astro:build:done': ({ dir }) => {
      if (site.mode_demo) return;
      const racine = fileURLToPath(dir);
      const oublis = readdirSync(racine, { recursive: true }).filter((f) => f.endsWith('.html')).flatMap((f) => {
        const texte = readFileSync(racine + f, 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
        return [...new Set(texte.match(/\[[^\]\n]{1,120}\]/g) ?? [])].map((t) => `  ${f} : ${t}`);
      });
      if (oublis.length) throw new Error(`Textes à remplir avant la mise en ligne :\n${oublis.join('\n')}`);
    },
  },
};

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => /\/(fr|en)\//.test(p) && !/\/(merci|thank-you)\//.test(p) }), sansPlaceholder],
  // assetsInlineLimit 0 : aucun script dans la page, pour respecter la règle de sécurité de netlify.toml.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
