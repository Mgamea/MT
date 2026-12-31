import type { APIRoute } from 'astro';
import textes from '../../data/assistant.json';
import { site, services, questions, telephones, tel, texte, dire, dit, lien, prixDe, langues, type Lang } from '../../lib/site';

export const getStaticPaths = () => langues.map((lang) => ({ params: { lang } }));
export const GET: APIRoute = async ({ params }) => {
  const l = params.lang as Lang, t = dire(l), liste = await services(l);
  const visite = t(`Ajoutez ${site.deplacement} $ de déplacement par visite.`, `Add $${site.deplacement} travel per visit.`);
  return new Response(JSON.stringify({
    textes: textes[l], telephones: telephones(l).map(([n, v]) => [n, v, tel(v)]), urls: { prix: lien(l, 'prix'), rdv: lien(l, 'rdv') },
    services: liste.map(({ data: d }) => ({ code: d.code, nom: d.titre, prix: d.prix, url: lien(l, 'services', d.slug), ligne: `${d.titre}${t(' :', ':')} ${prixDe(d, l) ? `${prixDe(d, l)} (${d.unite})` : d.unite}. ${d.note}${d.deplacement ? ` ${visite}` : ''}` })),
    // Lu seulement par l'assistant IA (netlify/functions/chat.mjs).
    faits: [...liste.map(({ data: d }) => `${d.titre}: ${d.resume} ${d.inclus.join('; ')}`), ...(await questions(l)).map((q) => `${q.q} ${texte(q.md, l)}`), dit(site.heures.texte, l), site.email],
  }), { headers: { 'Content-Type': 'application/json' } });
};
