import { getCollection } from 'astro:content';
import { marked } from 'marked';
import config from '../data/site.config.json';

export type Lang = 'fr' | 'en';
export const langues: Lang[] = ['fr', 'en'];
export const autre = (l: Lang): Lang => (l === 'fr' ? 'en' : 'fr');
export const site = config;
/** t('Bonjour', 'Hello') : le texte dans la langue de la page. */
export const dire = (l: Lang) => <T,>(fr: T, en: T) => (l === 'en' ? en : fr);
/** Lit une valeur de site.config.json, traduite ({ fr, en }) ou commune aux deux langues. */
export const dit = (v: any, l: Lang): string => (v && typeof v === 'object' ? v[l] : v) ?? '';

/* Adresses : le nom d'un fichier Markdown est le même dans fr/ et en/, son « slug » peut changer. */
const chemins = {
  services: ['services', 'services'], secteurs: ['secteurs', 'industries'], villes: ['villes', 'cities'], etudes: ['etudes-de-cas', 'case-studies'],
  ressources: ['ressources', 'resources'], apropos: ['qui-sommes-nous', 'about'], rdv: ['diagnostic-gratuit', 'free-checkup'], prix: ['obtenir-un-prix', 'get-pricing'], merci: ['merci', 'thank-you'],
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
/** Les numéros à afficher : aucun si les deux sont vides, un seul s'ils sont identiques. */
export const telephones = (l: Lang) => {
  const t = dire(l), s = sur(site.tel_support), v = sur(site.tel_ventes);
  if (s && v && s !== v) return [[t('Soutien', 'Support'), s], [t('Ventes', 'Sales'), v]];
  return s || v ? [[t('Téléphone', 'Phone'), (s || v)!]] : [];
};
export const argent = (n: number, l: Lang) => (l === 'en' ? `$${n}` : `${n}\u00a0$`);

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
type Fiche = { id: string; data: { ordre?: number; exemple?: boolean }; body?: string };
const lire = <T extends Fiche>(liste: T[], l: Lang) =>
  liste.filter((x) => x.id.startsWith(`${l}/`) && (site.mode_demo || !x.data.exemple))
    .map((x) => ({ ...x, nom: x.id.slice(3) })).sort((a, b) => (a.data.ordre ?? 0) - (b.data.ordre ?? 0));
export const services = async (l: Lang) => lire(await getCollection('services'), l);
export const secteurs = async (l: Lang) => lire(await getCollection('secteurs'), l);
export const etudes = async (l: Lang) => lire(await getCollection('etudes-de-cas'), l);
export const temoignages = async (l: Lang) => lire(await getCollection('temoignages'), l);
export const legal = async (l: Lang) => lire(await getCollection('legal'), l);
export const questions = async (l: Lang) => lire(await getCollection('faq'), l).map((f) => ({ q: f.data.question, md: f.body ?? '', accueil: f.data.accueil }));
export const prixDe = (d: { prix?: number; prix_premier?: number }, l: Lang) => (d.prix === undefined ? '' : argent(d.prix_premier ?? d.prix, l));

/* Schema.org */
export const entreprise = (l: Lang) => {
  const a = site.adresse_siege;
  return {
    '@type': 'ProfessionalService', '@id': `${site.url}/#entreprise`, name: site.nom_marque, url: `${site.url}/${l}/`, email: site.email, logo: `${site.url}/images/logo.svg`, image: `${site.url}/images/partage.png`,
    telephone: sur(site.tel_ventes) ?? sur(site.tel_support), description: dit(site.description, l), openingHours: site.heures.schema, availableLanguage: ['fr', 'en'],
    address: { '@type': 'PostalAddress', streetAddress: sur(a.rue), addressLocality: a.ville, addressRegion: a.province, postalCode: sur(a.code_postal), addressCountry: a.pays },
    areaServed: site.villes_desservies.map((v) => ({ '@type': 'City', name: dit(v.nom, l) })),
    sameAs: Object.values(site.reseaux_sociaux).filter((u) => sur(u)),
  };
};
export const faqSchema = (liste: { q: string; r: string }[]) => ({
  '@type': 'FAQPage', mainEntity: liste.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.r } })),
});
