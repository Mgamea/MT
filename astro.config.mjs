import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const site = JSON.parse(readFileSync(new URL('./src/data/site.config.json', import.meta.url), 'utf8'));

// La construction s'arrête s'il reste un texte entre crochets, comme [Nom du client], sauf en mode_demo.
const sansPlaceholder = {
  name: 'sans-placeholder',
  hooks: {
    'astro:build:done': ({ dir }) => {
      if (site.mode_demo && process.env.CONTEXT !== 'production') return;
      const racine = fileURLToPath(dir);
      const oublis = readdirSync(racine, { recursive: true }).filter((f) => f.endsWith('.html')).flatMap((f) => {
        const texte = readFileSync(racine + f, 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
        return [...new Set(texte.match(/\[[^\]\n]{1,120}\]/g) ?? [])].map((t) => `  ${f} : ${t}`);
      });
      if (oublis.length) throw new Error(`Textes à remplir avant la mise en ligne :\n${oublis.join('\n')}`);
    },
  },
};

// En français, une espace insécable garde « ? », « ! », « : » et « » » sur la même ligne que le mot.
const typographie = {
  name: 'typographie-francaise',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const racine = fileURLToPath(dir);
      for (const f of readdirSync(racine, { recursive: true }).filter((x) => /^(fr[\\/].*|404)\.html$/.test(x))) {
        const morceaux = readFileSync(racine + f, 'utf8').split(/(<(?:script|style)[\s\S]*?<\/(?:script|style)>|<[^>]+>)/);
        writeFileSync(racine + f, morceaux.map((m) => (m.startsWith('<') ? m : m.replace(/ (?=[?!:;»])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/(\d) (?=[$h])/g, '$1\u00a0'))).join(''));
      }
    },
  },
};

export default defineConfig({
  site: site.domaine,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => /\/(fr|en)\//.test(p) && !/\/(merci|thank-you)\//.test(p) }), typographie, sansPlaceholder],
  // assetsInlineLimit 0 : aucun script dans la page, pour respecter la règle de sécurité de netlify.toml.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
