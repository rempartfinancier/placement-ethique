# placement-ethique.fr

Site vitrine + conseil patrimonial **investissement éthique/ISR**, édité par EXP
Capital. Sibling de placement-halal.fr (même cabinet, mêmes conseillers, même
modèle apporteur d'affaires) mais **marque, design et storytelling indépendants** :
positionnement anti-greenwashing / transparence radicale. Source de vérité du
projet : `docs/brief-placement-ethique.md`. Décisions prises en construction :
`DECISIONS.md`. Actions humaines restantes : `GO-LIVE-CHECKLIST.md`.

## Stack & commandes

TanStack Start (React 19, routing fichiers dans `src/routes/`), Tailwind CSS 4,
shadcn/ui, Supabase (espace client — **non provisionné**, voir GO-LIVE-CHECKLIST),
Vercel. Tout passe par **bun** (`/Users/alexmacmini/.bun/bin/bun`) :

- `bun install` / `bun run build` / `bun run dev`
- Tests moteur : `bun test src/lib/simulateur-placements`
- Typecheck : `bun ./node_modules/typescript/bin/tsc --noEmit` (doit rester PROPRE
  — contrairement au repo halal, pas de dette tolérée ici)
- Lint : `bun ./node_modules/.bin/eslint --fix <fichiers>`

`routeTree.gen.ts` est auto-généré (build/dev) — ne jamais l'éditer, ne pas le
commiter s'il référence des routes WIP.

## Règles non négociables (résumé du brief §2)

- **EXP Capital est la SEULE entité** (SASU, RCS Versailles 987 986 247, ORIAS
  25005915, PAS CIF). Jamais Épargne Plurielle, jamais Uptimi, jamais de statut
  CIF/mandat. Footer canonique identique au réseau.
- **« recommandation » = conseil écrit humain uniquement** ; sorties d'outils =
  « pistes ». CTA sans « conseil personnalisé »/« étude de votre situation ».
- **Anti-fabrication** : aucune donnée non vérifiable (ISIN, perf, adresse, date)
  — placeholder explicite `[À COMPLÉTER]` ou statut `"À VALIDER"`.
- **Jamais nommer un fonds/société comme exemple de greenwashing sans source
  publique vérifiable** (risque diffamation) — voir skill `finance-ethique-article`.
- **Deux couches jamais confondues** : simulateur générique sans fonds nommé ;
  fiche allocation toujours « exemple de portefeuille type » (`AVERTISSEMENT_PROFIL_TYPE`
  repris tel quel), jamais reliée aux réponses d'un quiz.

## Conventions design & rédaction

- Vouvoiement, « email » (jamais « e-mail »).
- Tout texte visible suit `docs/GUIDE-STYLE.md` : pas de tiret cadratin en incise,
  pas de fausse opposition « pas X, mais Y », pas de triade rythmique, pas de
  prudence en cascade. Lire ce guide avant d'écrire ou de relire une page.
- Tokens oklch uniquement, via variables : `--grenat` (accent, fonds clairs),
  `--grenat-clair` (accents sur fond sombre), `--verifie` (vert fonctionnel,
  badges seulement — jamais couleur de marque). `color-mix()` pour les alphas,
  jamais d'oklch en dur dans un composant.
- Classes maison : `.btn-primary` / `.btn-grenat` / `.btn-ghost` / `.card-paper` /
  `.eyebrow` / `.display-1/2/3` / `.section` / `.prose-article` / `.panneau` /
  `.panneau-encre` / `.champ`.
- Typo : Instrument Serif (grands titres) + DM Sans (texte et intertitres),
  chargées via Google Fonts dans `__root.tsx`. Instrument Serif n'existe qu'en
  graisse normale : jamais de `font-semibold`/`font-bold` avec `font-display`, et
  pas de serif sous `text-2xl` (un petit titre s'écrit `font-sans font-semibold`).
- Fond bleu pâle, panneaux blancs, aplats uniquement : pas de dégradé, pas de
  halo flou (`blur-3xl`), pas d'animation d'entrée, pas de surtitre en capitales
  espacées. Voir DECISIONS.md, « Refonte visuelle (2026-12-26) ».
- Photographies : beaucoup, sur toutes les pages (demande du propriétaire, 28/12/2026).
  Banque dans `public/images/photos/`, déclarée dans `src/content/photos.ts`, affichée
  par `<Photo nom="…" />`, sources dans `docs/PHOTOS.md`. Trois tailles par photo (grande <= 1400 px, `-900`, `-600`).
  Vraies photos uniquement,
  jamais présentées comme le cabinet, ses locaux ou ses clients. Les sections peuvent
  alterner fond clair et fond `var(--ink)` avec texte blanc.
- Articles : un fichier par article dans `src/content/articles/<slug>.tsx`, lu
  automatiquement par `src/content/articles.ts` (rien à y ajouter). Le texte est
  chargé à la demande : ne jamais importer un fichier d'article ailleurs.


## Pièges connus (hérités du réseau)

- `validateSearch` : ne JAMAIS convertir les nombres en chaînes (`String(v)`) —
  307 sur les URL partagées. Passthrough `string | number`, conversion dans le
  composant avant `deserialiserEtat`.
- Session Supabase en localStorage → le SSR ne voit jamais la session : garde
  côté composant, pas en `beforeLoad`.
- SSR TanStack Start émet des NUL bytes dans le HTML streamé → `grep -a` pour
  inspecter le HTML curlé.
- Mise à jour de chiffres (frais, fiscalité, fonds) : toucher UNIQUEMENT
  `hypotheses.ts`/`contrats.ts`/`fonds.ts`/`profils.ts`, jamais le moteur
  (`engine.ts`, `fiscalite.ts`).
