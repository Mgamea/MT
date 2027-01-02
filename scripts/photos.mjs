// Copie les photos sur notre site pendant la mise en ligne : le visiteur ne contacte pas Unsplash.
import { mkdir, writeFile, access } from 'node:fs/promises';
import { photos } from '../src/data/photos.js';
const dir = new URL('../public/photos/', import.meta.url);
await mkdir(dir, { recursive: true });
await Promise.all(Object.entries(photos).flatMap(([name, [id]]) => [240, 800, 1920].map(async (w) => {
  const file = new URL(`${name}-${w}.webp`, dir);
  if (await access(file).then(() => true, () => false)) return;
  const r = await fetch(`https://images.unsplash.com/photo-${id}?w=${w}&q=${name === 'winnipeg' ? 45 : w > 800 ? 68 : 62}&fm=webp&fit=max`);
  const b = Buffer.from(await r.arrayBuffer());
  if (!r.ok || !/webp/.test(r.headers.get('content-type')) || b.length < (w > 240 ? 4000 : 500)) throw new Error(`Photo ${name}-${w} : ${r.status}`);
  await writeFile(file, b); console.log(`${name}-${w}.webp ${Math.round(b.length / 1024)} Ko`);
})));
