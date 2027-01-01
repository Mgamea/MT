// Assistant automatique : il répond seulement avec les textes de src/data/assistant.json et les prix des fichiers de services.
const $ = (i) => document.getElementById(i), btn = $('chat-btn'), lang = btn.dataset.lang;
const box = $('chat'), log = $('chat-log'), input = $('chat-in');
const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ');
// Textes, prix et adresses, préparés à la construction du site (src/pages/assistant/[lang].json.ts).
let D, c;
const charger = async () => { D ??= await fetch(`/assistant/${lang}.json`).then((r) => r.json()); c = D.textes; };

const topics = [
  ['hacked', /pirat|hacke|hacked|ransom|rancon|arnaqu|scam|fraud|virus.*(argent|banque|money|bank)/],
  ['apple', /iphone|\b(i?mac|macbook)s?\b.*(repar|repair|\bfix|ecran|screen|batter|clavier|keyboard|charg|casse|broken|allume|demarre|start|turn on)|(repar|repair|\bfix|ecran|screen|batter|clavier|keyboard|charg|casse|broken).*\b(i?mac|macbook)s?\b/],
  ['repair', /(telephone|cellulaire|\bcell|\bphones?\b|android|samsung|tablet|ipad)|(ecran|screen|batterie|battery|clavier|keyboard|charg).*(casse|broken|crack|fissur|noir|black|port|plus|won t|dead|faible|weak|remplac|replac)|(casse|broken|crack|fissur|remplac|replac).*(ecran|screen|batterie|battery|clavier|keyboard)|repar(er|ez|ation)|\brepairs?\b/],
  ['free', /bilan|consultation|diagnostic gratuit|checkup|check up|gratuit|\bfree\b/],
  ['travel', /deplacement|travel|kilomet|frais de route/],
  ['tax', /\btaxe?s?\b|\btps\b|\btvd\b|\bgst\b|\brst\b|\bpst\b/],
  ['hours', /24 ?\/ ?7|24h|horaire|heures? d ouverture|ouvert|\bhours\b|\bopen\b|week ?end|fin de semaine|samedi|dimanche|saturday|sunday|\bdelai|response time|how fast|combien de temps/],
  ['hardware', /materiel|hardware|(vend|sell|achet|\bbuy).*(ordinateur|computer|laptop|portable|imprimante|printer|routeur|router|borne|point d acces)/],
  ['language', /anglais|francais|english|french|bilingu/],
  ['area', /brandon|steinbach|selkirk|\bville|region|\barea\b|manitoba|\bou (etes|vous)|where are|adresse|address|located/],
  ['who', /certifi|qualifi|diplom|qui (etes|fait)|who (are|does)|experience/],
  ['contact', /contact|numero|phone number|(par|by|votre|your) (tele)?phone\b|appel|\bcall\b|parler|\btalk\b|speak|humain|human|quelqu un|someone|rendez|appointment|courriel vous|email you/],
];
const kinds = [
  ['sv', /sauvegarde|backup|(photo|fichier|file).*(perdu|lost|recuper|recover)/],
  ['mn', /mise a niveau|upgrade|memoire|\bram\b|\bssd\b|windows 1[01]/],
  ['log', /logiciel|software|programme|\bapp(lication)?s?\b|office 365|microsoft 365/],
  ['wf', /wi ?-?fi|internet|\bborne|point d acces|access point|sans fil|wireless/],
  ['pj', /serveur|server|infonuag|\bcloud|azure|\baws\b|google cloud|migration|sauvegarde|backup|reseau|network/],
  ['tr', /formation|former|training|\btrain\b|moodle|\bcours\b|course/],
  ['ps', /nouvel ordinateur|nouveau (poste|portable|pc)|new (computer|laptop|pc)|(install|config|set ?up|ajout|add).*(poste|ordinateur|computer|laptop|workstation|\bpc\b)|workstation/],
  ['cs', /securit|conseil|advice|consult|phishing|hamecon|suspicious|suspect|mots? de passe|password/],
  ['os', /sur place|on ?-?site|a (mon|notre) bureau|visite|visit|ne demarre|won t start|not starting|n allume/],
  ['rm', /distance|remote|\blent|\bslow|virus|courriel|e-?mail|outlook|imprimante|printer|ordinateur|computer|laptop|\bpc\b|depann|repar|repair|\bfix|bug|marche (plus|pas)|broken|probleme|problem/],
];

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const add = (e) => { log.append(e); log.scrollTop = log.scrollHeight; };
const say = (text, who) => add(el('p', who ? 'bulle moi' : 'bulle', text));
function choices(list) {
  log.querySelectorAll('.opts').forEach((o) => o.remove());
  const d = el('div', 'opts');
  for (const [label, act] of list) {
    const b = el(typeof act === 'string' ? 'a' : 'button', '', label);
    if (typeof act === 'string') { b.href = act; } else { b.type = 'button'; b.addEventListener('click', () => { say(label, 'me'); act(); if (matchMedia('(min-width:641px)').matches) input.focus(); }); }
    d.append(b);
  }
  add(d);
}
const menu = () => choices(c.start.map(([k, l]) => [l, () => answer(k)]));
const write = (text) => { const m = document.querySelector('#demande textarea'); if (m) { if (!m.value.includes(text)) m.value = [m.value.trim(), text].filter(Boolean).join('\n'); } else try { sessionStorage.setItem('mt-message', text); } catch {} return !!m; };
const phones = () => D.telephones.filter((x) => x[2]).map(([n, v, href]) => [`${n} : ${v}`, href]);

function service(k) {
  const s = D.services.find((x) => x.code === k);
  say(s.ligne);
  if (!s.prix) return choices([[c.request, `${D.urls.prix}?service=${k}`], [c.see, s.url], [c.more, menu]]);
  choices([[c.add, () => {
    try { const q = JSON.parse(sessionStorage.getItem('mt-devis') || '{}'); if (!q[k]) q[k] = 1; sessionStorage.setItem('mt-devis', JSON.stringify(q)); } catch {}
    document.dispatchEvent(new CustomEvent('mt-ajout'));
    say(c.added); choices([[c.request, D.urls.prix], [c.more, menu]]);
  }], [c.see, s.url], [c.more, menu]]);
}
function answer(k) {
  if (k === 'prices') { say(c.pick); return choices([...D.services.filter((x) => x.groupe !== 'reparation').map((x) => [x.nom, () => service(x.code)]), [c.repairMenu, () => answer('repair')]]); }
  if (k === 'broken') { say(c.broken); return choices([...D.services.filter((x) => ['rm', 'os'].includes(x.code)).map((x) => [x.nom, () => service(x.code)]), [c.repairMenu, () => answer('repair')]]); }
  if (k === 'free') { say(c.free); return choices([[c.start[2][1], D.urls.rdv], [c.more, menu]]); }
  if (k === 'repair') { say(c.repair); return choices([...D.services.filter((x) => x.groupe === 'reparation').map((x) => [x.nom, () => service(x.code)]), [c.more, menu]]); }
  say(c[k]);
  if (k === 'contact' || k === 'hacked') return choices([...phones(), [c.writeUs, `${D.urls.prix}#demande`], [c.more, menu]]);
  return menu();
}
function reply(text) {
  const p = plain(text);
  const topic = /numero|phone number|votre telephone|your phone/.test(p) ? topics.find(([k]) => k === 'contact') : topics.find(([, r]) => r.test(p)), kind = kinds.find(([, r]) => r.test(p));
  if (topic) return answer(topic[0]);
  if (kind) return service(kind[0]);
  if (/prix|tarif|combien|cout|price|\bcost|how much|\brate|devis|quote|service/.test(p)) return answer('prices');
  if (/merci|thank/.test(p)) { say(c.thanks); return menu(); }
  if (/^\W*(bonjour|bonsoir|salut|allo|hello|hi|hey|good (morning|afternoon))\W*$/.test(p)) { say(c.hello); return menu(); }
  say(c.unknown);
  const pass = el('a', '', c.pass); pass.href = `${D.urls.prix}#demande`;
  choices([...phones(), [c.more, menu]]);
  pass.addEventListener('click', (e) => { if (write(text)) { e.preventDefault(); toggle(false); document.querySelector('#demande textarea').focus(); } });
  log.querySelector('.opts').prepend(pass);
}
// Avec la clé installée dans Netlify, l’IA répond. Sinon, ou en cas de panne, les réponses préparées prennent le relais.
let ai = null; const talk = [];
const check = () => { ai ??= fetch('/api/chat').then((r) => (r.ok && /json/.test(r.headers.get('content-type')) ? r.json() : {})).then((j) => { if (j.ai) document.querySelector('.chat-note').textContent = c.noteAi; return !!j.ai; }).catch(() => false); return ai; };
async function ask(text) {
  if (topics[0][1].test(plain(text)) || !(await check())) return reply(text);
  talk.push({ role: 'user', content: text });
  log.querySelectorAll('.opts').forEach((o) => o.remove());
  const wait = el('p', 'bulle', c.wait); add(wait); input.disabled = true;
  let out = '';
  try { const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, messages: talk.slice(-9) }) }); if (r.ok) out = (await r.json()).text || ''; } catch {}
  wait.remove(); input.disabled = false; input.focus();
  if (!out) { talk.pop(); return reply(text); }
  talk.push({ role: 'assistant', content: out }); say(out);
  choices([[c.start[0][1], () => answer('prices')], [c.start[2][1], D.urls.rdv], [c.writeUs, `${D.urls.prix}#demande`]]);
}
async function toggle(open) {
  if (open) { try { await charger(); } catch { return location.assign(btn.dataset.secours); } check(); }
  box.hidden = !open; btn.setAttribute('aria-expanded', open); btn.hidden = open;
  if (open) { if (!log.children.length) { say(c.hello); menu(); } if (matchMedia('(min-width:641px)').matches) input.focus(); else $('chat-x').focus(); }
}
if (btn) {
  btn.hidden = false;
  btn.addEventListener('click', () => toggle(box.hidden));
  $('chat-x').addEventListener('click', () => { toggle(false); btn.focus(); });
  box.addEventListener('keydown', (e) => { if (e.key === 'Escape') { toggle(false); btn.focus(); } });
  $('chat-form').addEventListener('submit', (e) => { e.preventDefault(); const t = input.value.trim(); if (!t) return; input.value = ''; say(t, 'me'); ask(t); });
}
