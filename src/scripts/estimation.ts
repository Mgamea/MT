// Le choix du visiteur reste dans son onglet (sessionStorage) et suit d'une page à l'autre.
const zone = document.querySelector<HTMLElement>('[data-estimation]')!, d = zone.dataset;
const lignes = [...zone.querySelectorAll<HTMLElement>('li[data-prix]')];
const argent = (n: number) => { const s = n % 1 ? n.toFixed(2) : String(n); return d.lang === 'en' ? `$${s}` : `${s.replace('.', ',')}\u00a0$`; };
const nombre = (n: number) => (d.lang === 'en' ? String(n) : String(n).replace('.', ','));
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const lire = (): Record<string, number> => { try { return JSON.parse(sessionStorage.getItem('mt-devis') || '{}') || {}; } catch { return {}; } };
let q = lire();

function dessiner() {
  const choix = lignes.filter((l) => q[l.dataset.code!] > 0).map((l) => {
    const n = q[l.dataset.code!], p = Number(l.dataset.prix), premier = Number(l.dataset.premier ?? p);
    return { nom: `${l.dataset.nom} × ${nombre(n)}`, prix: l.dataset.premier ? premier + (n - 1) * p : n * p, trajet: !!l.dataset.deplacement };
  });
  if (choix.some((c) => c.trajet)) choix.push({ nom: d.trajetNom!, prix: Number(d.trajet), trajet: false });
  const total = choix.reduce((s, c) => s + c.prix, 0);
  lignes.forEach((l) => { l.querySelector('[data-n]')!.textContent = nombre(q[l.dataset.code!] || 0); });
  $('[data-lignes]').replaceChildren(...choix.map((c) => {
    const li = document.createElement('li'); li.className = 'flex justify-between gap-4 py-1.5';
    for (const t of [c.nom, argent(c.prix)]) { const s = document.createElement('span'); s.textContent = t; li.append(s); }
    return li;
  }));
  $('[data-total]').textContent = argent(total);
  $('[data-vide]').hidden = !!choix.length; $('[data-somme]').hidden = !choix.length;
  const texte = choix.length ? [...choix.map((c) => `${c.nom} : ${argent(c.prix)}`), `${d.totalNom} : ${argent(total)}`].join('\n') : '';
  $<HTMLInputElement>('[name=estimation]').value = texte; $('[data-jointe-texte]').textContent = texte; $('[data-jointe]').hidden = !texte;
}
zone.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-d]');
  if (b) {
    const l = b.closest<HTMLElement>('li')!, k = l.dataset.code!, pas = Number(l.dataset.pas), avant = q[k] || 0;
    q[k] = Math.min(200, Math.max(0, avant + Number(b.dataset.d) * (pas < 1 && !avant ? 1 : pas)));
    try { sessionStorage.setItem('mt-devis', JSON.stringify(q)); } catch {}
    dessiner();
  }
  const c = (e.target as HTMLElement).closest<HTMLElement>('[data-choisir]');
  if (c) choisir(c.dataset.choisir!);
});
function choisir(code: string) {
  const o = document.querySelector<HTMLOptionElement>(`#demande option[data-code="${code}"]`);
  if (o) o.selected = true;
  $('#demande').scrollIntoView(); $('#demande textarea').focus({ preventScroll: true });
}
document.addEventListener('mt-ajout', () => { q = lire(); dessiner(); });
dessiner();
const demande = new URLSearchParams(location.search).get('service'), message = (() => { try { const m = sessionStorage.getItem('mt-message'); sessionStorage.removeItem('mt-message'); return m; } catch { return null; } })();
if (message) $<HTMLTextAreaElement>('#demande textarea').value = message;
if (demande) choisir(demande);
