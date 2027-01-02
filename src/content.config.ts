import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dossier: string) => glob({ pattern: '{fr,en}/*.md', base: `./src/content/${dossier}`, generateId: ({ entry }) => entry.replace(/\.md$/, '') });
// « exemple: true » : un modèle à copier, jamais affiché sur le site.
const exemple = z.boolean().default(false);

export const collections = {
  services: defineCollection({ loader: md('services'), schema: z.object({
    slug: z.string(), code: z.string(), titre: z.string(), resume: z.string(), ordre: z.number(),
    groupe: z.enum(['reparation', 'support', 'reseau', 'logiciels', 'conseil']), photo: z.string(),
    grand_titre: z.string(), intro: z.string(), description: z.string(), inclus: z.array(z.string()), lies: z.array(z.string()),
    faq: z.array(z.object({ question: z.string(), reponse: z.string() })).default([]),
  }) }),
  segments: defineCollection({ loader: md('segments'), schema: z.object({
    slug: z.string(),
    titre: z.string(), resume: z.string(), ordre: z.number(),
    type: z.enum(['public', 'secteur']),
    enjeux: z.array(z.object({ titre: z.string(), texte: z.string() })),
    services: z.array(z.string()),
    faq: z.array(z.object({ question: z.string(), reponse: z.string() })).default([]),
  }) }),
  // Le nom du fichier est le « slug » de zones_desservies (site.config.json).
  areas: defineCollection({ loader: md('areas'), schema: z.object({ resume: z.string(), description: z.string(), photo: z.string().optional(), faq: z.array(z.object({ question: z.string(), reponse: z.string() })).default([]) }) }),
  'etudes-de-cas': defineCollection({ loader: md('etudes-de-cas'), schema: z.object({
    slug: z.string(),
    titre: z.string(), client: z.string(), secteur: z.string(), ordre: z.number(),
    resume: z.string(), probleme: z.string(), solution: z.string(), resultat: z.string(),
    pdf: z.string().optional(), exemple,
  }) }),
  temoignages: defineCollection({ loader: md('temoignages'), schema: z.object({
    nom: z.string(), poste: z.string(), entreprise: z.string(), citation: z.string(), ordre: z.number(), exemple,
  }) }),
  legal: defineCollection({ loader: md('legal'), schema: z.object({ slug: z.string(), titre: z.string(), description: z.string(), date: z.string() }) }),
  faq: defineCollection({ loader: md('faq'), schema: z.object({ question: z.string(), ordre: z.number(), accueil: z.boolean().default(true) }) }),
};
