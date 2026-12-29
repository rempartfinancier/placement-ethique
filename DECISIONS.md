# Décisions — placement-ethique.fr

Journal des décisions non triviales prises en autonomie pendant la construction
(cf. brief, section 11 « Protocole d'autonomie totale »). Une ligne par décision :
quoi, pourquoi.

## Extension du contenu — articles bas de funnel + routine automatique (2026-08-01)

- **6 nouveaux articles ciblant les prospects prêts à placer un capital**, choisis
  pour combler les piliers Marcus Sheridan absents du backlog initial (Coût,
  Comparaison de canal, Avis, Problèmes/moment de vie) : `ou-placer-argent-facon-ethique-montant`,
  `frais-conseiller-gestion-patrimoine-independant`, `cgp-independant-vs-conseiller-bancaire-ethique`,
  `avis-patrimoine-vie-plus-uaf-life-version-absolue`, `heritage-donation-investir-valeurs`,
  `pieges-inconvenients-investissement-ethique`.
- **Avis nommé des deux contrats réellement distribués** (Patrimoine Vie Plus,
  UAF Life Patrimoine Version Absolue 2) — décision assumée de nommer nos propres
  contrats avec de vrais points de vigilance (frais au-dessus des meilleurs
  contrats en ligne, comparaison sourcée à Linxea) plutôt que d'éviter le sujet :
  cohérent avec le positionnement transparence radicale, et c'est une requête à
  fort intent que des prospects sur le point de signer tapent réellement.
- **Routine planifiée bi-hebdomadaire** (`placement-ethique-article-biweekly`,
  mardi + vendredi 8h locale, cron `0 8 * * 2,5`) : veille de tendances ISR/ESG
  puis rédaction d'un article, avec **PR GitHub systématique — jamais de push
  direct sur `main`** (choix explicite de l'utilisateur, contenu financier
  réglementé jugé trop sensible pour une publication 100 % autonome sans
  relecture). Le prompt de la tâche réembarque l'intégralité des règles de
  marque/anti-fabrication (le skill personnel `finance-ethique-article` décrit au
  brief §6.2 n'existe sur aucune machine de ce parc — probablement jamais créé —
  donc les règles sont dupliquées dans le prompt plutôt que référencées, pour que
  la tâche fonctionne même en environnement cloud sans skills personnels).

## État final (QA)

Site complet : 9 pages marketing, 33 articles, 12 outils interactifs, espace
client (code + migrations). Vérifié à la fin de la construction :
`tsc --noEmit` propre, `eslint` 0 erreur (8 avertissements résiduels, tous dans
du vendor shadcn/ui non modifié), 48/48 tests unitaires, build de production
réussi, et les 33 articles + 22 pages/outils confirmés servis en HTTP 200 par
un vrai serveur SSR (aucun résidu « halal », aucune page en état de repli).

Un bug réel a été trouvé et corrigé en QA : `src/integrations/supabase/types.ts`
(fichier généré, copié depuis placement-halal) référençait encore l'ancien enum
`produit_categorie` (etf_actions_halal, fonds_sukuk…) alors que la migration
SQL et le code de l'espace client utilisent déjà les valeurs ISR renommées —
resynchronisé avec la migration. `src/components/ui/chart.tsx` (vendor shadcn
inutilisé nulle part, seule source d'erreurs tsc) a été supprimé plutôt que
rafistolé. Cinq findings mineurs de la revue de conformité (sources
manquantes sur des chiffres réglementaires par ailleurs exacts, une formule de
CTA trop proche de « étude de votre situation », une couleur email verte
décorative) ont été corrigés avec vérification web des sources ajoutées.

## Fondations

- **Scaffold copié depuis placement-halal plutôt que généré from scratch** — l'agent
  exécutant a accès au repo de référence (contrairement à l'hypothèse du brief §1) ;
  copier les configs, les composants shadcn/ui et le moteur de simulation éprouvés
  élimine une classe entière de bugs de scaffold. Aucune dépendance runtime entre les
  deux repos : ce sont des copies.
- **Photos réelles copiées** (`sebastien.jpeg`, `alexandre.jpg`) — mêmes personnes
  réelles, fichiers disponibles ; résout l'item 8 de la GO-LIVE-CHECKLIST. Le repli
  `ui-avatars.com` reste en place par sécurité.
- **Images d'articles** : réutilisation des photos Pexels génériques (finance,
  bureaux, graphiques) déjà libres de droits dans le repo de référence ; les images
  spécifiquement halal (vaches, sukuk, familles en contexte religieux) ne sont pas
  reprises. Les articles sans image adaptée n'en ont pas (champ `image` optionnel).
- **Tri visuel effectué image par image** (inspection réelle des fichiers) : 6
  images conservées et renommées dans `public/images/articles/` (lettres ETF,
  immeuble végétalisé, maquette éolienne, blocs de progression, bocal d'épargne,
  duo devant graphiques) ; 8 supprimées — photos en contexte islamique (3),
  clichés bannis par le brief (pousse verte ×2, globe terrestre), Bitcoin à
  l'écran, dollars US sur pelouse. Cohérence marque > volume d'illustrations.

## Photographies et accueil hybride (2026-12-28)

Retour du propriétaire sur la refonte du 26/12 : l'accueil faisait encore plus
« intelligence artificielle » qu'avant, faute d'images. Décision : un accueil
hybride. De l'ancienne version reviennent l'en-tête sur fond encre avec la
question « Votre épargne finance quelque chose. Savez-vous quoi ? », le constat
en trois faits, la méthode en trois étapes, les six placements en cartes et le
guide PDF. De la refonte restent le formulaire de question, les deux portraits,
la grille de frais en grands chiffres, la typographie et les aplats. Chaque
section porte une photographie.

Source des photos : Unsplash (licence Unsplash), choisies dans l'index public
« Lite » d'Unsplash parce que unsplash.com refuse les robots. Détail dans
`docs/PHOTOS.md`. Aucune photo d'illustration n'est présentée comme le cabinet,
ses locaux ou ses clients ; les seules photos de l'équipe sont les deux portraits.

## Refonte visuelle (2026-12-26)

Piste « Face à face » retenue par le cabinet parmi quatre maquettes, avec la
grille de frais en grands chiffres d'une autre piste. Cette section remplace,
pour la typographie, la palette et le logo, les choix de « Marque & design »
ci-dessous, conservés pour l'historique.

- **Typographie : Instrument Serif + DM Sans** (au lieu de Fraunces + Inter).
  Instrument Serif n'a qu'une graisse : elle sert aux grands titres, les
  intertitres courts passent en DM Sans semi-gras.
- **Palette** : fond bleu pâle `oklch(0.948 0.014 245)`, panneaux et cartes en
  blanc, encre `oklch(0.256 0.05 259)`, grenat `oklch(0.433 0.143 17)`,
  `--grenat-clair` `oklch(0.784 0.082 11)` sur fond sombre. Les variables
  `--gradient-*` existent toujours pour les composants qui les appellent, mais
  ce sont des aplats.
- **Retirés de tout le site** : dégradés, halos flous décoratifs, animation
  d'apparition (`.fade-up` est neutralisée), soulèvement des cartes au survol,
  surtitres en capitales espacées avec filet, pastille « P. » du logo. Le logo
  est le nom du site composé en Instrument Serif.
- **Accueil** : le formulaire « une question, un email » ouvre la page
  (`QuestionForm`, source de lead « Accueil : question », même circuit que le
  formulaire de contact). Viennent ensuite les questions d'avant rendez-vous,
  la grille de frais résumée, les outils et les placements. Les chiffres de la
  grille résumée sont recopiés de `/tarifs` : toute modification se fait aux
  deux endroits.
- **Téléphone** affiché aussi dans l'en-tête (très grands écrans et menu mobile)
  et dans le bloc de prise de rendez-vous, en plus du pied de page et de la page
  contact où il figurait déjà.

## Pages produits (2026-12-28)

`/assurance-vie-ethique`, `/per-ethique` et `/scpi-isr`, issues des PR n° 25 et
n° 26, mises au style de la refonte.

- **Plus aucun « [À COMPLÉTER] » ni « À VALIDER » affiché** sur ces trois pages
  (décision du cabinet). Quand la donnée manque, la ligne ou la phrase est
  retirée, ou remplacée par l'endroit où le lecteur la trouve (notice,
  conditions générales, documentation remise avant signature). Aucun chiffre,
  nom de contrat ou liste de fonds n'a été ajouté pour combler un trou. Les
  données encore attendues sont listées dans la PR.
- **Briques communes dans `src/components/PageProduit.tsx`** : en-tête, résumé
  avec les frais en grands chiffres (recopiés de `/tarifs` et de `contrats.ts`),
  sommaire, blocs de texte sur fond bleu ou en panneau blanc, panneau encre
  « Ce que nous ne faisons pas », FAQ.
- **Photographies** : six par page, prises dans la banque `src/content/photos.ts`
  et choisies par le sens (famille et transmission, marche et horizon,
  immeubles et terres). Trois formats : pleine largeur (`PhotoLarge`), à côté
  d'un texte (`<Bloc photo="…">`), vignette de carte (`CartePhoto`). Aucune
  légende : le texte alternatif décrit ce qu'on voit, jamais le cabinet ni un
  immeuble de SCPI. `/placements` reçoit une photo par classe d'actifs. Quatre
  photos ajoutées à la banque (immeubles, façades, fenêtre, améthyste).

## Marque & design

- **Tagline retenue : « L'investissement éthique, sans le vernis. »** — double sens
  (superficialité + masquage) aligné sur le positionnement anti-greenwashing ; les
  deux autres pistes du brief étaient plus longues et moins mémorables.
- **Typo display : Fraunces** (vs Newsreader) — caractère plus fort et plus
  différenciant vs le Cormorant Garamond du site halal ; Newsreader restait trop
  proche visuellement d'une serif de lecture classique. Inter conservé en body
  (cohérence réseau, lisibilité éprouvée).
- **Palette** : ivoire neutre `oklch(0.973 0.006 95)` (moins jaune que le crème
  halal), encre bleu-nuit `oklch(0.24 0.035 255)` en primaire, grenat profond
  `oklch(0.44 0.14 20)` en accent signature. Deux variantes de grenat : `--grenat`
  (texte/boutons sur fond clair) et `--grenat-clair` `oklch(0.74 0.09 25)` (accents
  sur fond sombre — le grenat profond serait illisible sur le bleu-nuit). Vert
  réservé au token fonctionnel `--verifie` (badges de statut), jamais en marque.
- **Mapping des tokens portés** : `var(--gold)` → `var(--grenat-clair)` sur fonds
  sombres / `var(--grenat)` sur fonds clairs ; `var(--clay)` → `var(--grenat)` ;
  `.btn-gold` → `.btn-grenat` ; `--gradient-gold` → `--gradient-grenat`. Les
  composants copiés du moteur/simulateur sont réécrits avec ces tokens.
- **Monogramme du logo : « ≡pe »** rejeté, **« P. »** simple retenu dans une pastille
  gradient grenat — le ﷽ du site halal n'a pas d'équivalent séculier pertinent ;
  la sobriété sert le positionnement.

## Contenu

- **Articles : un fichier par article** (`src/content/articles/<slug>.tsx`) au lieu
  du fichier monolithique de 8 800 lignes du site de référence — permet la rédaction
  parallèle par agents et des diffs lisibles ; un index (`src/content/articles.ts`)
  agrège les métadonnées.
- **Vocabulaire verrouillé appliqué** : « recommandation » réservé au conseil humain,
  sorties d'outils = « pistes » ; CTA sans « conseil personnalisé »/« étude de votre
  situation » (brief §2.2).
- **Aucun fonds ISR nommé en dur** : `fonds.ts` et `profils.ts` livrés vides
  (statut « À VALIDER »), le cabinet n'ayant pas encore communiqué la liste des
  supports ISR disponibles dans les contrats — même discipline anti-fabrication que
  le site de référence.

## Technique

- **Clé cookies : `pe-consent-traceurs`** (préfixe site), GTM en placeholder
  `GTM-XXXXXXX` gaté par consentement — le conteneur réel est une dépendance humaine
  (GO-LIVE-CHECKLIST item 3).
- **Prise de rendez-vous : migrée vers Cal.com (rempartfinancier/30min, namespace 30min),
  composant `src/components/CalWidget.tsx`, attribution `metadata[site]=placement-ethique`.
  Historique iClosed : compte EpargnePlurielleAJ réutilisé, sur validation explicite du
  cabinet** — la consigne initiale (ne pas réutiliser ce compte, en créer un
  dédié) a été levée à la demande d'Alex Pollet : c'est le compte réseau
  existant, chaque site y a son propre événement (finance halal, SCPI,
  capital retraite…). L'événement « Appel découverte - Placement Éthique » a
  été créé par duplication de l'événement finance-halal (mêmes réglages :
  30 min, Google Meet, questions du formulaire), renommé sans mention
  « Épargne Plurielle » dans le titre affiché, et repassé en français (la
  langue de l'événement dupliqué était restée sur l'anglais — jours de
  calendrier affichés en anglais sinon). Le préfixe d'URL `/e/EpargnePlurielleAJ/`
  reste visible : c'est l'identifiant fixe du compte, commun à tout le
  réseau, pas un artefact corrigible par événement.
- **Téléphone : non affiché** tant que le cabinet n'a pas confirmé la ligne à
  utiliser (le 01 84 60 25 30 du site halal n'est pas repris d'office — appartenance
  à ce site précis non confirmée). Email `contact@placement-ethique.fr` affiché
  partout (boîte à provisionner, GO-LIVE-CHECKLIST item 6).

## Images d'article : compléments (2026-12-28)

La correspondance slug → photo reste dans `src/content/photos-articles.ts`.
`PhotoArticle` l'applique à la liste, à la tête d'article et aux cartes « À lire
ensuite ». Un article qui a son propre `meta.image` la garde : déposer à côté du
fichier les dérivés `-600.webp`, `-900.webp` et `-1600.webp`. La même image sert
d'`og:image`.
