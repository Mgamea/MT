# Site de MougaTech Solutions

Astro + Tailwind CSS, en français et en anglais. Aucune base de données : tout se modifie dans des fichiers texte.

## Compléter les informations

Tout est dans `src/data/site.config.json`, au bloc `contact` :

```json
"tel_support": "204 000-0000",
"tel_ventes": "204 000-0000",
"adresse": "123, rue Exemple",
```

- Un texte entre `[crochets]` se voit dans l'aperçu (`"mode_demo": true`) et **reste toujours caché sur le vrai site**.
- Deux numéros identiques s'affichent une seule fois, sous « Téléphone ».
- Avec une vraie adresse, le site se déclare à Google comme `LocalBusiness`. Sans adresse, il reste une `Organization`.

## Langue par défaut

La première langue de `langues_par_defaut` dans `site.config.json` est celle de la racine du site et de `x-default`. Aujourd'hui : l'anglais. Pour en changer, modifiez aussi la dernière ligne de `public/_redirects`.

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Téléphones, courriel, heures, zones, étapes de la consultation, texte des boutons, certificats, réseaux sociaux | `src/data/site.config.json` |
| Un service | `src/content/services/fr/` et `/en/` |
| Le texte d'une zone | `src/content/areas/…` |
| Particuliers, PME, un secteur | `src/content/segments/…` |
| Une question, un témoignage, une étude de cas, une page légale | `src/content/faq/`, `temoignages/`, `etudes-de-cas/`, `legal/` |
| Les textes de l'accueil | le haut de `src/pages/[lang]/index.astro` |
| Les réponses de l'assistant | `src/data/assistant.json` |
| Une photo | `src/data/photos.js` |
| Les couleurs | le bloc `@theme` de `src/styles/global.css` |

- Un même contenu garde **le même nom de fichier** dans `fr/` et `en/`. Seul `slug`, la fin de l'adresse, peut changer.
- `groupe` place un service dans un pôle du menu : `reparation`, `support`, `reseau`, `logiciels` ou `conseil`.
- **Aucun prix sur le site :** la règle du devis et les trois types de demande sont dans `regle_devis` et `formules` de `site.config.json`.
- **Bandeau sous le héros :** les messages sont dans `photoTicker` de `site.config.json`, avec `en`, `fr`, `photo` (un nom de `src/data/photos.js`) et un lien (`service` ou `page`). S'il manque une langue, une photo ou un lien, la construction s'arrête.
- **Photos du héros :** `heroPhotos` donne les photos et leur ordre. Les textes sont dans `src/pages/[lang]/index.astro`.
- **Vitrine des services :** `serviceShowcase` donne la liste et l'ordre (noms de fichiers de `src/content/services`). Le texte et la photo viennent du fichier du service.
- **Les deux boutons d'action** sont seulement dans `VerticalRail.astro`, sur toutes les pages sauf celles qui ont déjà le formulaire. Leurs libellés sont dans `cta_principal`.
- **Une zone :** une entrée dans `zones_desservies`, puis un fichier du même nom que son `slug` dans `src/content/areas/en/` et `/fr/`.
- **Aide à la saisie :** `site.config.schema.json` décrit chaque clé. VS Code signale une clé manquante ou mal écrite.
- **Ton :** le site parle seulement de ce que MougaTech prend en charge. Les deux langues disent la même chose.
- **Témoignages et études de cas :** ces sections restent cachées tant qu'il n'y a rien de vrai à montrer. Pour le premier, remplacez un fichier `temoignages/…/exemple-*.md` par les vrais mots du client, avec son accord écrit, et enlevez `exemple: true`. Même chose pour les études de cas.

## Commandes

```bash
npm install
node scripts/photos.mjs   # copie les photos (une seule fois)
npm run dev
npm run build
```

## Brouillon sur GitHub Pages

La branche `gh-pages` contient le brouillon visible à https://mgamea.github.io/MT/. Elle est produite par `npm run build && node scripts/github-pages.mjs dossier` : ne la modifiez pas à la main. La branche `main` reste réservée à la version finale.

## Netlify

- Formulaires : activez « Form detection » et une alerte par courriel. Avant cela, le site ouvre l'application de courriel du visiteur.
- Assistant IA : ajoutez la variable `ANTHROPIC_API_KEY`. Sans clé, l'assistant utilise ses réponses préparées.
