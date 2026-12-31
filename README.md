# Site de MougaTech Solutions

Astro + Tailwind CSS, en français et en anglais. Aucune base de données : tout se modifie dans des fichiers texte.

## Ajouter le téléphone

Dans `src/data/site.config.json` :

```json
"tel_ventes": "204 000-0000",
"tel_support": "204 000-0000",
```

Le numéro apparaît alors dans l'en-tête, le pied de page, les villes, la page des prix, l'assistant et les données pour Google. Deux numéros identiques s'affichent une seule fois. Vides, ils disparaissent partout.

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Courriel, heures, villes, étapes du diagnostic, chiffres, certificats, réseaux sociaux | `src/data/site.config.json` |
| Un service et son prix | `src/content/services/fr/` et `/en/` |
| Un secteur, une question, un témoignage, une étude de cas, une page légale | `src/content/…/fr/` et `/en/` |
| Les réponses de l'assistant | `src/data/assistant.json` |
| Une photo | `src/data/photos.js` |
| Les couleurs | le bloc `@theme` de `src/styles/global.css` |

- Un même contenu garde **le même nom de fichier** dans `fr/` et `en/`. Seul `slug`, la fin de l'adresse, peut changer.
- **Changer un prix :** modifiez `prix` dans les deux langues, ainsi que `description` si le prix y est écrit.
- **Premier témoignage :** copiez `temoignages/fr/exemple.md`, mettez les vrais mots du client avec son accord écrit et enlevez `exemple: true`. La section apparaît seule. Même chose pour les études de cas.
- S'il reste un texte entre `[crochets]`, la construction s'arrête et le nomme.

## Commandes

```bash
npm install
node scripts/photos.mjs   # copie les photos (une seule fois)
npm run dev
npm run build
```

## Netlify

- Formulaires : activez « Form detection » et une alerte par courriel. Avant cela, le site ouvre l'application de courriel du visiteur.
- Assistant IA : ajoutez la variable `ANTHROPIC_API_KEY`. Sans clé, l'assistant utilise ses réponses préparées.
