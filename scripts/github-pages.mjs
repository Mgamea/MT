// Brouillon pour GitHub Pages : adapte dist/ à l'adresse https://mgamea.github.io/MT/ et l'écrit dans le dossier donné.
// Usage : npm run build && node scripts/github-pages.mjs dossier
import { cp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { photos } from '../src/data/photos.js';

const base = '/MT', dossier = process.argv[2];
if (!dossier) throw new Error('Indiquez le dossier de sortie.');
await cp('dist', dossier, { recursive: true });
await rm(join(dossier, 'photos'), { recursive: true, force: true });
await rm(join(dossier, '_redirects'), { force: true });
await writeFile(join(dossier, '.nojekyll'), '');
// Netlify ne doit jamais construire cette branche.
await writeFile(join(dossier, 'netlify.toml'), '[build]\n  ignore = "exit 0"\n');

// Les photos ne sont pas dans le dépôt : ici, elles viennent directement d'Unsplash.
const photo = (_, nom, w) => `https://images.unsplash.com/photo-${photos[nom][0]}?w=${w}&amp;q=62&amp;fm=webp&amp;fit=max`;
const racines = 'fr|en|_astro|images|pdf|assistant|langue\\.js';
for (const f of await readdir(dossier, { recursive: true })) {
  if (!/\.(html|js|css|json)$/.test(f)) continue;
  let s = await readFile(join(dossier, f), 'utf8');
  s = s.replace(/\/photos\/(\w+)-(800|1920)\.webp/g, photo);
  s = s.replace(new RegExp(`(["'\`(])/(?=(?:${racines})(?:/|["'\`)]))`, 'g'), `$1${base}/`);
  if (f.endsWith('.html')) s = s.replace('<head>', '<head><meta name="robots" content="noindex,nofollow">');
  await writeFile(join(dossier, f), s);
}
