import { ui, api, rates as base, services, order, money, email } from '../data/site.js';

const lang = document.documentElement.lang.slice(0, 2) === 'en' ? 'en' : 'fr';
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const rates = { ...base };
let q = {};
try { q = JSON.parse(sessionStorage.getItem('mt-devis')) || {}; } catch {}
const page = $('[data-page]')?.dataset.page;
const stepOf = (k) => (k === 'rm' ? 0.5 : 1);
const amount = (k, n) => (n ? n * rates[k] + (k === 'wf' ? rates.wb : 0) : 0);
const trip = () => (['os', 'ps', 'wf'].some((k) => q[k]) ? rates.tv : 0);
const total = () => order.reduce((s, k) => s + amount(k, q[k] || 0), 0) + trip();
const num = (n) => String(n).replace('.', lang === 'fr' ? ',' : '.');
const form = $('#demande'), T = form ? JSON.parse(form.dataset.t) : {};
const lines = () => {
  const l = order.filter((k) => q[k]).map((k) => [`${services[k][lang].name} × ${num(q[k])}`, amount(k, q[k])]);
  if (trip()) l.push([ui[lang].travel, trip()]);
  return l;
};
let kept = !page || !!q[page]; // une simple visite n’ajoute pas le service au devis
function draw() {
  const save = { ...q }; if (!kept) delete save[page];
  try { sessionStorage.setItem('mt-devis', JSON.stringify(save)); } catch {}
  const l = lines(), sum = money(total(), lang);
  $$('[data-q]').forEach((o) => { o.textContent = num(q[o.dataset.q] || 0); });
  $$('[data-total]').forEach((o) => { o.textContent = sum; });
  $$('[data-add]').forEach((o) => { o.hidden = !!q[o.dataset.add]; });
  $$('[data-step]').forEach((o) => { o.hidden = !q[o.dataset.step]; });
  const list = $('#lignes');
  if (list) {
    list.replaceChildren(...l.map(([a, b]) => { const li = document.createElement('li'); for (const x of [a, money(b, lang)]) { const s = document.createElement('span'); s.textContent = x; li.append(s); } return li; }));
    if ($('#vide')) { $('#vide').hidden = !!l.length; $('#devis').hidden = !l.length; }
  }
  if (page) $('.calc .t').textContent = money(amount(page, 1), lang);
  if ($('#jointe')) { $('#jointe').hidden = !l.length; $('[data-choix]').hidden = !!l.length; }
  if ($('[data-bar]')) $('[data-bar]').textContent = l.length ? (lang === 'fr' ? ' : ' : ': ') + sum : '';
}
if (page && !q[page]) q[page] = 1;
document.addEventListener('click', (e) => {
  if (e.target.closest('.calc .btn')) { kept = true; draw(); }
  const b = e.target.closest('[data-d]');
  if (b) { const k = b.dataset.k; kept = true; q[k] = Math.min(200, b.dataset.add ? 1 : Math.max(0, (q[k] || 0) + b.dataset.d * stepOf(k))); draw(); if (b.hidden || !b.offsetParent) $(q[k] ? `[data-step=${k}] [data-d="1"]` : `[data-add=${k}]`)?.focus(); }
});
// L’assistant ajoute un service par cet évènement et reçoit le nouveau total.
document.addEventListener('mt-ajout', (e) => { const k = e.detail.k; if (k === page) kept = true; if (!q[k]) q[k] = 1; draw(); e.detail.total = money(total(), lang); });
draw();
// Message préparé ailleurs (assistant ou diagnostic gratuit), à relire avant l’envoi.
if (form) {
  const m = form.elements.message; let t = '';
  try { t = sessionStorage.getItem('mt-message') || ''; sessionStorage.removeItem('mt-message'); } catch {}
  const sujet = new URLSearchParams(location.search).get('sujet');
  if (!t && sujet === 'bilan') t = T.free;
  if (sujet === 'reparation') { if (!t) t = T.repair; form.elements.service.value = T.repairName; }
  if (t && !m.value) m.value = t;
}

// Les tarifs changés dans la gestion privée remplacent ceux du site, quand elle est installée.
if (api) fetch(`${api}?a=public`).then((r) => (r.ok && /json/.test(r.headers.get('content-type')) ? r.json() : null)).then((j) => { if (j?.rates) { Object.assign(rates, j.rates); draw(); } }).catch(() => {});

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const raw = new FormData(form), v = Object.fromEntries(raw), box = form.querySelector('.msg'), b = form.querySelector('.btn');
  const say = (m) => { box.textContent = m; box.hidden = false; };
  if (!v.name.trim() || !/^\S+@\S+\.\S+$/.test(v.email)) { say(T.fields); (v.name.trim() ? form.elements.email : form.elements.name).focus(); return; }
  if (lines().length) v.service = '';
  if (!lines().length && !v.message.trim() && !v.service) { say(T.empty); form.elements.message.focus(); return; }
  if (v.client) v.message = [`(${T.client})`, v.message].join('\n').trim();
  const info = ['service', 'where', 'size'].filter((k) => v[k]).map((k) => `${T[k]}${/\?$/.test(T[k]) ? '' : lang === 'fr' ? ' :' : ':'} ${v[k]}`);
  v.message = [info.join('\n'), v.message.trim()].filter(Boolean).join('\n\n');
  for (const k of ['client', 'service', 'where', 'size', 'form-name', 'estimation', 'lang']) delete v[k];
  const label = b.textContent; b.disabled = true; b.textContent = T.sending;
  let done = '';
  try {
    if (api) {
      const r = await fetch(`${api}?a=request`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...v, qty: q, lang }) });
      const j = await r.json();
      done = r.ok && j.ok ? T.ok : T[j.error] || '';
    } else if (!form.hasAttribute('data-netlify')) {
      // Netlify retire l’attribut data-netlify quand il prend le formulaire en charge. S’il est encore là, le courriel prend le relais.
      raw.set('estimation', lines().length ? [...lines().map(([a, c]) => `${a} : ${money(c, lang)}`), `${T.total} : ${money(total(), lang)}`].join('\n') : '');
      const r = await fetch(form.getAttribute('action') || location.pathname, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(raw).toString() });
      if (r.ok) done = T.ok;
    }
    if (done === T.ok) { form.reset(); q = {}; draw(); }
  } catch {}
  b.disabled = false; b.textContent = label;
  if (done) return say(done);
  const body = [[v.name, v.email, v.phone].filter(Boolean).join('\n'), lines().map(([a, c]) => `- ${a} : ${money(c, lang)}`).join('\n'), lines().length ? `${T.total} : ${money(total(), lang)}` : '', v.message].filter(Boolean).join('\n\n');
  const a = document.createElement('a'); a.textContent = T.open; a.href = `mailto:${email}?subject=${encodeURIComponent(`${T.subject} : ${v.name}`)}&body=${encodeURIComponent(body)}`;
  box.replaceChildren(T.mail, document.createElement('br'), a, document.createElement('br'), `${T.or} ${email}`); box.hidden = false;
});
