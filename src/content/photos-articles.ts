/**
 * Photo de chaque article : en-tête de la page et vignette de la liste /articles.
 * Un article absent de ce fichier reçoit la photo de repli de sa catégorie.
 * Quand une photo sert deux fois, éloigner les deux articles dans la liste
 * (triée par date) et dans le filtre de leur catégorie.
 */
import type { ArticleCategory, ArticleMeta } from "./article-types";
import type { NomPhoto } from "./photos";

const repli: Record<ArticleCategory, NomPhoto> = {
  Fondamentaux: "arbre-prairie",
  "Labels & Greenwashing": "page-ombres",
  Enveloppes: "campagne-vallee",
  Performance: "montagnes-bleues",
  Fiscalité: "carnet-stylo",
  Transmission: "grange-verger",
  Conseil: "cretes-brume",
};

const parSlug: Record<string, NomPhoto> = {
  "financement-participatif-energies-renouvelables-risques-fiscalite": "eoliennes-tournesols",
  "groupement-forestier-investissement-gfi-foret-fiscalite-risques": "rondins-empiles",
  "vente-immobiliere-placer-prix-de-vente-facon-responsable": "volet-bleu",
  "plan-epargne-avenir-climat-peac-fonctionnement-limites": "enfant-plage",
  "changer-assurance-vie-bancaire-transfert-rachat-anteriorite-fiscale": "passerelle-foret",
  "non-cote-capital-investissement-impact-assurance-vie-per": "semis-godets",
  "placer-tresorerie-entreprise-facon-responsable": "riviere-montagne",
  "fiscalite-assurance-vie-rachat-abattement-succession": "carnets-empiles",
  "clause-beneficiaire-assurance-vie-redaction-erreurs": "carnet-stylo",
  "reserve-hereditaire-quotite-disponible-donner-selon-ses-valeurs": "pommes-dans-les-mains",
  "contrat-de-capitalisation-ou-assurance-vie-differences": "lac-brume-reflet",
  "assurance-vie-apres-70-ans-investir-responsable-transmettre": "banc-mur-lierre",
  "scpi-isr-nue-propriete-demembrement-pour-qui": "toits-tuiles",
  "investir-capital-en-une-fois-ou-progressivement": "torrent-rochers",
  "fonds-euros-responsables-existent-ils": "phare-falaise",
  "girardin-industriel-placement-ethique-ou-defiscalisation": "cote-rocheuse",
  "per-compartiments-transfert-anciens-contrats-deblocage-anticipe": "viaduc-train",
  "vente-entreprise-placer-produit-de-cession-facon-responsable": "chaises-plage",
  "legs-don-association-testament-donation-assurance-vie": "branches-olivier",
  "allocation-actifs-construire-portefeuille-responsable": "potager",
  "risque-unites-de-compte-indicateur-sri-perte-en-capital": "eoliennes-orage",
  "suivi-annuel-epargne-responsable-que-verifier-chaque-annee": "tasse-fumante",
  "produits-structures-verts-esg-que-financent-ils": "serre-botanique",
  "per-independants-tns-plafond-deduction-investir-responsable": "mains-argile",
  "ifi-impot-fortune-immobiliere-scpi-assurance-vie-placements": "immeubles-ville",
  "assurance-vie-isr-cas-chiffre-100000-euros-15-ans": "collines-toscane",
  "assurance-vie-luxembourgeoise-responsable-cout-reel-cas-300000-euros": "chalets-lac",
  "epargne-solidaire-combien-va-vraiment-aux-projets-cas-10000-euros": "cadre-ruche",
  "guide-achat-assurance-vie-isr": "boussole-main",
  "per-isr-simulation-20-ans-frais-contre-avantage-fiscal": "route-foret-automne",
  "guide-achat-epargne-solidaire-finansol": "fenaison",
  "scpi-isr-rendement-net-reel-apres-frais-et-impots": "facades-colorees",
  "guide-achat-fonds-etf-isr": "sapins-vus-du-ciel",
  "guide-achat-per-isr": "sentier-foret",
  "fonds-etf-isr-lire-un-dic-frais-courants-cas-20-ans": "page-ombres",
  "guide-achat-assurance-vie-luxembourgeoise-responsable": "montagnes-bleues",
  "guide-achat-scpi-isr": "paris-toits",
  "souscrire-assurance-vie-isr-etapes-documents-delais": "passage-dune",
  "ou-souscrire-assurance-vie-isr-banque-courtier-en-ligne-cgp": "velo-mur-ocre",
  "etf-isr-ou-fonds-isr-actif-lequel-choisir": "riviere-meandres",
  "passer-epargne-isr-fiscalite-par-enveloppe": "champ-laboure",
  "gestion-pilotee-ou-gestion-libre-assurance-vie-isr": "barque-lac-calme",
  "questionnaire-durabilite-assurance-vie-comment-repondre": "plantes-en-pot",
  "assurance-vie-isr-frais-reels-combien-ca-coute": "botte-de-foin",
  "epargne-salariale-solidaire-isr-pee-per-collectif": "troupeau-colline",
  "assurance-vie-ethique-ou-classique-differences": "lac-foret-ciel",
  "quel-per-choisir-investir-ethique-criteres": "marcheur-horizon",
  "sfdr-refonte-et-regles-esma-noms-de-fonds-ce-qui-change": "colonnade",
  "que-finance-votre-assurance-vie-comment-le-savoir": "eoliennes-horizon",
  "comment-choisir-conseiller-investissement-ethique-questions": "lecture-jardin",
  "placement-ethique-solidaire-fonds-90-10-livrets": "champ-ble",
  "heritage-donation-investir-valeurs": "album-photos-mains",
  "avis-patrimoine-vie-plus-uaf-life-version-absolue": "pile-de-livres",
  "ou-placer-argent-facon-ethique-montant": "champ-lavande",
  "cgp-independant-vs-conseiller-bancaire-ethique": "banc-bord-de-lac",
  "frais-conseiller-gestion-patrimoine-independant": "plante-bureau",
  "pieges-inconvenients-investissement-ethique": "graminees-mer",
  "empreinte-carbone-epargne-pourquoi-mesurer": "pinede-lumiere",
  "metaux-precieux-investissement-ethique": "amethyste",
  "bilan-patrimonial-investissement-ethique-rendez-vous": "livre-the",
  "transmettre-patrimoine-engage-fonds-partage": "foret-lumiere",
  "donation-transmission-coherence-valeurs": "famille-plage",
  "retraite-capital-ou-rente-per-ethique": "hameau-givre",
  "preparer-retraite-epargne-alignee-valeurs": "randonneuse",
  "dispositifs-fiscaux-demarche-ethique": "epis-ble",
  "investissement-immobilier-responsable-commencer": "fenetre-pierre",
  "scpi-isr-vs-scpi-classique": "toits-tuiles",
  "scpi-isr-environnementales-panorama": "immeubles-ville",
  "assurance-vie-enfants-transmettre-valeurs": "enfant-plage",
  "quelle-enveloppe-investissement-ethique": "moutons-pre",
  "per-ethique-optimiser-retraite": "chaises-plage",
  "per-protection-familiale": "famille-plage",
  "per-vs-assurance-vie-isr": "torrent-rochers",
  "assurance-vie-luxembourgeoise-investissement-responsable": "chalets-lac",
  "assurance-vie-isr-guide-2026": "sous-bois-chemin",
  "engagement-actionnarial-vs-exclusion": "boussole-main",
  "obligations-vertes-vs-obligations-classiques": "eoliennes-horizon",
  "investir-ethique-performance-chiffres": "globe-terrestre",
  "taxonomie-verte-europeenne-epargne": "eoliennes-tournesols",
  "label-finansol-finance-solidaire": "potager",
  "reperer-greenwashing-fonds-vert-methode": "livre-feuille-morte",
  "sfdr-article-8-ou-9-ce-que-ca-garantit": "grappe-raisin-vert",
  "label-greenfin-vs-label-isr": "sapins-vus-du-ciel",
  "label-isr-que-garantit-il-vraiment": "lac-brume-reflet",
  "livrets-epargne-solidaire-alternative-livret-a": "grange-verger",
  "investir-ethique-petit-budget": "semis-godets",
  "foncieres-cotees-scpi-immobilier-durable-bourse": "facades-colorees",
  "etf-isr-debutants": "carnets-empiles",
  "isr-esg-impact-investing-differences": "globe-terrestre",
  "investissement-ethique-guide-complet-2026": "sentier-foret",
};

export function photoArticle(slug: string, categorie: ArticleCategory): NomPhoto {
  return parSlug[slug] ?? repli[categorie];
}

/** URL absolue de la photo de l'article (données structurées ; og:image : voir lib/og.ts). */
export function imagePartageArticle(article: ArticleMeta): string {
  const chemin =
    article.image ?? `/images/photos/${photoArticle(article.slug, article.category)}.webp`;
  return `https://placement-ethique.fr${chemin}`;
}
