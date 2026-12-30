/** Photo et texte de droite (mention de risque, sinon rubrique) de chaque page. */

/** Mot entier d'un slug ou d'un chemin : mot("per") ignore « performance ». */
const mot = (...mots) => new RegExp(`(^|[/-])(${mots.join("|")})([/-]|$)`);

const PERTE = "Risque de perte en capital";
const NON_GARANTI = `Rendement non garanti. ${PERTE}`;

const NE_GARANTIT = "Ne garantit ni le capital ni la performance";

// L'ordre compte : la première règle qui reconnaît le chemin l'emporte. Un
// article qu'aucune règle ne reconnaît porte « Risque de perte en capital » ;
// une page, sa rubrique (PAGES).
const MENTIONS = [
  [
    mot("eco-ptz"),
    "Un crédit vous engage et doit être remboursé : vérifiez vos capacités de remboursement avant de vous engager",
  ],
  [
    /\/(outils\/per-isr|per-isr-simulation)/,
    "Épargne bloquée jusqu’à la retraite, sauf exceptions. Rendement et capital non garantis",
  ],
  [mot("girardin"), "Apport versé à fonds perdus. Avantage fiscal non garanti"],
  [mot("peac"), `Épargne bloquée jusqu’à 18 ans et au moins cinq ans, sauf exceptions. ${PERTE}`],
  [mot("fonds-euros"), "Capital souvent garanti net de frais seulement. Rendement non garanti"],
  [mot("livrets-epargne-solidaire"), "Fonds solidaires : risque de perte en capital"],
  [mot("sfdr-article", "label-finansol", "decodeur-label"), NE_GARANTIT],
  [mot("ifi"), PERTE],
  // Le PEE se débloque après cinq ans, pas à la retraite.
  [mot("salariale"), `Épargne bloquée (PEE, PER), sauf exceptions. ${PERTE}`],
  // Pages qui traitent aussi de l'assurance vie, non bloquée.
  [mot("per-vs-assurance-vie"), `PER bloqué jusqu’à la retraite, sauf exceptions. ${PERTE}`],
  [mot("non-cote"), `Placement peu liquide. ${PERTE}`],
  [mot("per"), `Épargne bloquée jusqu’à la retraite, sauf exceptions. ${PERTE}`],
  [mot("retraite"), NON_GARANTI],
  [mot("scpi"), `Revenus non garantis. ${PERTE}`],
  [mot("fiscaux"), `Avantage fiscal sous conditions. ${PERTE}`],
  [mot("performance", "rendement", "simulation", "simulateur", "cas", "chiffres"), NON_GARANTI],
  [
    mot(
      "assurance",
      "etf",
      "fonds",
      "actions",
      "unites",
      "forestier",
      "participatif",
      "structures",
      "metaux",
      "immobilier",
      "immobiliere",
      "foncieres",
      "obligations",
      "capital",
      "allocation",
      "portefeuille",
      "portefeuilles",
      "placer",
      "placements",
      "placement",
      "enveloppe",
      "enveloppes",
      "epargne",
      "investir",
      "investissement",
      "gestion",
      "isr",
      "profil-investisseur",
    ),
    PERTE,
  ],
];

/** Pages hors articles : photo et rubrique. */
export const PAGES = {
  "/": ["eoliennes-tournesols", PERTE],
  "/placement-ethique": ["campagne-vallee", ""],
  "/assurance-vie-ethique": ["lac-foret-ciel", ""],
  "/cgp-investissement-responsable": ["salle-claire", "Conseil en patrimoine"],
  "/placements": ["parcelles-ciel", ""],
  "/enveloppes": ["alpage-vache", ""],
  "/per-ethique": ["sentier-foret", ""],
  "/scpi-isr": ["immeubles-ville", ""],
  "/objectifs": ["randonneuse", "Vos objectifs"],
  "/outils": ["boussole-main", "Outils"],
  "/guide": ["carnet-stylo", "Guide"],
  "/outils/simulateur": ["semis-godets", ""],
  "/outils/portefeuilles-types": ["vallee-automne", ""],
  "/outils/decodeur-label": ["grappe-raisin-vert", "Labels"],
  "/outils/empreinte-carbone-epargne": ["eoliennes-horizon", "Outil d’estimation"],
  "/outils/comparateur-eco-ptz": ["fenetre-pierre", "Rénovation énergétique"],
  "/outils/per-isr": ["montagnes-bleues", ""],
  "/outils/retraite": ["banc-bord-de-lac", ""],
  "/outils/comparateur-enveloppes": ["champ-laboure", ""],
  "/outils/profil-investisseur": ["graminees-mer", "Questionnaire"],
  "/outils/type-investissement": ["potager", "Questionnaire"],
  "/outils/diagnostic": ["arbre-prairie", "Diagnostic"],
  "/tarifs": ["table-soleil", "Rémunération du cabinet"],
  "/articles": ["carnets-empiles", "Articles"],
  "/questions": ["tasse-fumante", "Questions fréquentes"],
  "/a-propos": ["mains-argile", "Le cabinet"],
  "/contact": ["cote-rocheuse", "Contact"],
  "/mentions-legales": ["colonnade", "Informations légales"],
  "/confidentialite": ["banc-mur-lierre", "Vos données"],
};

/** Photos de la banque à ne pas composer : texte ou marque lisible, personne ou
 * architecture identifiable, sujet coupé ou détail gênant. */
export const REMPLACEMENTS = {
  "facades-colorees": "toits-tuiles",
  "page-ombres": "plantes-en-pot",
  "livre-feuille-morte": "serre-botanique",
  "lecture-jardin": "table-soleil",
  "pile-de-livres": "barque-lac-calme",
  fenaison: "epis-ble",
  "album-photos-mains": "grange-verger",
  "carnets-empiles": "cretes-brume",
  "velo-mur-ocre": "hameau-alpage",
  "enfant-plage": "famille-plage",
  "salle-claire": "table-soleil",
  "globe-terrestre": "parcelles-ciel",
  "carnet-stylo": "livre-the",
  "tasse-fumante": "chaises-plage",
  "phare-falaise": "campagne-vallee",
  amethyste: "riviere-montagne",
};

/** Photo propre à une page, quand celle du site suggérerait autre chose. */
export const PAR_CHEMIN = {
  // Des éoliennes laisseraient croire que l'assurance vie les finance.
  "/articles/que-finance-votre-assurance-vie-comment-le-savoir": "lac-brume-reflet",
};

/** Cadrage (object-position) des photos dont le sujet sort du centre. */
export const POSITIONS = {
  "eoliennes-horizon": "50% 80%",
  "botte-de-foin": "50% 78%",
  "arbre-prairie": "50% 0%",
  randonneuse: "50% 8%",
};

export function mention(chemin) {
  const article = chemin.startsWith("/articles/");
  const slug = chemin.replace("/articles/", "/");
  return MENTIONS.find(([motif]) => motif.test(slug))?.[1] ?? (article ? PERTE : "");
}
