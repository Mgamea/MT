import { getCollection } from 'astro:content';
import { marked } from 'marked';
import config from '../data/site.config.json';

export type Lang = 'fr' | 'en';
/** La première langue est celle par défaut (langues_par_defaut dans site.config.json). */
export const langues = config.langues_par_defaut as Lang[];
export const autre = (l: Lang): Lang => (l === 'fr' ? 'en' : 'fr');
// Sur la vraie adresse (« production » dans Netlify), les [textes à compléter] sont toujours cachés.
const demo = config.mode_demo && process.env.CONTEXT !== 'production';
export const site = { ...config, mode_demo: demo, url: config.domaine.replace(/\/$/, '') };
export const contact = site.contact;
/** t('Bonjour', 'Hello') : le texte dans la langue de la page. */
export const dire = (l: Lang) => <T,>(fr: T, en: T) => (l === 'en' ? en : fr);
/** Lit une valeur de site.config.json, traduite ({ fr, en }) ou commune aux deux langues. */
export const dit = (v: any, l: Lang): string => (v && typeof v === 'object' ? v[l] : v) ?? '';

/* Adresses : le nom d'un fichier Markdown est le même dans fr/ et en/, son « slug » peut changer. */
const chemins = {
  services: ['services', 'services'], segments: ['segments', 'segments'], zones: ['zones', 'areas'], etudes: ['etudes-de-cas', 'case-studies'],
  ressources: ['ressources', 'resources'], apropos: ['qui-sommes-nous', 'about'], consultation: ['consultation-gratuite', 'free-consultation'], devis: ['demander-un-devis', 'get-a-quote'], merci: ['merci', 'thank-you'],
} as const;
export type Section = keyof typeof chemins;
export const chemin = (s: Section, l: Lang) => chemins[s][l === 'fr' ? 0 : 1];
export const lien = (l: Lang, s?: Section, slug?: string) => `/${l}/${s ? `${chemin(s, l)}/` : ''}${slug ? `${slug}/` : ''}`;
/** Pour les pages dont le dossier change de nom selon la langue. */
export const pages = (s: Section, cle: string) => langues.map((lang) => ({ params: { lang, [cle]: chemin(s, lang) }, props: { lang } }));

/** Vrai si la valeur est vide ou encore entre crochets. */
export const aRemplir = (v?: string) => !v || /\[.*\]/.test(v);
export const sur = (v?: string) => (aRemplir(v) ? undefined : v);
export const tel = (n: string) => `tel:+1${n.replace(/\D/g, '')}`;
/** Un texte à compléter se voit en mode_demo et disparaît sur le vrai site. */
export const visible = (v?: string) => !!v && (site.mode_demo || !aRemplir(v));
/** [libellé, numéro, lien] : aucun s'ils sont vides, un seul s'ils sont identiques. Un numéro à compléter n'a pas de lien. */
export const telephones = (l: Lang): [string, string, string][] => {
  const t = dire(l), { tel_support: s, tel_ventes: v } = contact, lienTel = (n: string) => (sur(n) ? tel(n) : '');
  if (visible(s) && s === v) return [[t('Téléphone', 'Phone'), s, lienTel(s)]];
  return ([[t('Soutien', 'Support'), s], [t('Ventes', 'Sales'), v]] as const).filter(([, n]) => visible(n)).map(([nom, n]) => [nom, n, lienTel(n)]);
};
export const cta = (l: Lang) => { const c = site.cta_principal; return l === 'fr' ? { devis: c.devis_fr, consultation: c.consultation_fr, court: c.consultation_court_fr } : { devis: c.devis_en, consultation: c.consultation_en, court: c.consultation_court_en }; };
export const zones = (l: Lang) => site.zones_desservies.map((z) => ({ ...z, nom: (l === 'en' && 'nom_en' in z ? z.nom_en : z.nom) as string }));
/** Les pôles : « nom » dans le menu, « titre » et « texte » sur la page des services. */
export const poles = (l: Lang) => { const t = dire(l); return [
  { id: 'reparation', nom: t('Réparation', 'Repair'), titre: t('Réparation et mise à niveau d’appareils', 'Device repair and upgrades'), texte: t('Téléphones, tablettes, ordinateurs portables et fixes.', 'Phones, tablets, laptops and desktop computers.') },
  { id: 'support', nom: 'Support', titre: t('Support à distance et sur site', 'Remote and on-site support'), texte: t('Quand ça bloque, ralentit ou disparaît.', 'When things get stuck, slow down or disappear.') },
  { id: 'reseau', nom: t('Réseau', 'Network'), titre: t('Serveurs, NAS, sauvegardes et réseau', 'Servers, NAS, backups and network'), texte: t('Des fichiers à l’abri et une connexion qui tient.', 'Files kept safe and a connection that holds.') },
  { id: 'logiciels', nom: t('Logiciels', 'Software'), titre: t('Logiciels, postes et formation', 'Software, computers and training'), texte: t('Des programmes bien réglés, et une équipe à l’aise, en français et en anglais.', 'Programs set up right, and a team at ease with them, in English and French.') },
  { id: 'conseil', nom: t('Conseil', 'Consulting'), titre: t('Conseil TI et sécurisation des accès', 'IT consulting and access security'), texte: t('Un avis clair avant de décider.', 'Clear advice before you decide.') },
]; };

/** Remplace {{delais.reponse}} par la valeur de site.config.json. */
const remplir = (texte: string, l: Lang) =>
  texte.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, cle: string) => {
    const v = dit(cle.split('.').reduce<any>((o, k) => o?.[k], site), l);
    if (!v) throw new Error(`Clé inconnue dans un fichier Markdown : ${cle}`);
    return v;
  });
export const html = (md = '', l: Lang) => marked.parse(remplir(md, l), { async: false }) as string;
export const texte = (md = '', l: Lang) => html(md, l).replace(/<[^>]+>/g, '').replace(/&#39;/g, '’').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();

/* Contenus : une langue, dans l'ordre, sans les exemples. « nom » est le nom du fichier. */
type Fiche = { id: string; data: object; body?: string };
const tri = (x: Fiche) => x.data as { ordre?: number; exemple?: boolean };
const lire = <T extends Fiche>(liste: T[], l: Lang) =>
  liste.filter((x) => x.id.startsWith(`${l}/`) && !tri(x).exemple)
    .map((x) => ({ ...x, nom: x.id.slice(3) })).sort((a, b) => (tri(a).ordre ?? 0) - (tri(b).ordre ?? 0));
export const services = async (l: Lang) => lire(await getCollection('services'), l);
export const segments = async (l: Lang) => lire(await getCollection('segments'), l);
/** Les zones desservies, avec leur texte local (src/content/areas). */
export const areas = async (l: Lang) => {
  const fiches = lire(await getCollection('areas'), l);
  return zones(l).map((z) => {
    const f = fiches.find((x) => x.nom === z.slug);
    if (!f) throw new Error(`Texte manquant : areas/${l}/${z.slug}.md`);
    return { ...z, fiche: f.data, body: f.body };
  });
};
export const etudes = async (l: Lang) => lire(await getCollection('etudes-de-cas'), l);
export const temoignages = async (l: Lang) => lire(await getCollection('temoignages'), l);
export const legal = async (l: Lang) => lire(await getCollection('legal'), l);
export const questions = async (l: Lang) => lire(await getCollection('faq'), l).map((f) => ({ q: f.data.question, md: f.body ?? '', accueil: f.data.accueil }));

/* Schema.org */
// Organization, et LocalBusiness seulement quand une vraie adresse est écrite dans contact.adresse.
export const entreprise = (l: Lang) => {
  const rue = sur(contact.adresse), id = `${site.url}/#entreprise`, z = zones(l);
  const base = { '@id': id, name: site.marque, url: `${site.url}/${l}/`, email: contact.email, telephone: sur(contact.tel_support) ?? sur(contact.tel_ventes), logo: `${site.url}/images/logo.svg`, image: `${site.url}/images/partage.png`, description: dit(site.description, l), sameAs: Object.values(site.reseaux_sociaux).filter((u) => sur(u)) };
  const zone = z.map((v) => ({ '@type': 'City', name: v.nom }));
  if (!rue) return { '@type': 'Organization', ...base, areaServed: zone };
  const p = z.find((v) => v.principale) ?? z[0];
  return { '@type': ['Organization', 'LocalBusiness'], ...base, areaServed: zone, openingHours: contact.horaires_schema, geo: { '@type': 'GeoCoordinates', latitude: p.lat, longitude: p.lng }, address: { '@type': 'PostalAddress', streetAddress: rue, addressLocality: p.nom, addressRegion: 'MB', postalCode: sur(contact.code_postal), addressCountry: 'CA' } };
};
export const faqSchema = (liste: { q: string; r: string }[]) => ({
  '@type': 'FAQPage', mainEntity: liste.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.r } })),
});
