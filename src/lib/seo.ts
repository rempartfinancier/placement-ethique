// Titre d'onglet : 60 signes au plus. Le nom du site n'est ajouté que s'il tient.
// Le h1 et l'og:title gardent le titre complet.
const SITE = "https://placement-ethique.fr";
const SUFFIXE = " | Placement-éthique.fr";

const TITRES_COURTS_ARTICLES: Record<string, string> = {
  "epargne-solidaire-combien-va-vraiment-aux-projets-cas-10000-euros":
    "Épargne solidaire : combien va aux projets sur 10 000 € ?",
  "fonds-etf-isr-lire-un-dic-frais-courants-cas-20-ans":
    "Fonds ou ETF ISR : lire un DIC et les frais sur 20 ans",
  "scpi-isr-rendement-net-reel-apres-frais-et-impots":
    "SCPI ISR : rendement affiché et rendement net réel",
  "assurance-vie-luxembourgeoise-responsable-cout-reel-cas-300000-euros":
    "Assurance vie luxembourgeoise responsable : quel coût réel ?",
  "per-isr-simulation-20-ans-frais-contre-avantage-fiscal":
    "PER ISR sur 20 ans : les frais contre l'avantage fiscal",
  "assurance-vie-isr-cas-chiffre-100000-euros-15-ans":
    "Assurance vie ISR : 100 000 € sur 15 ans, cas chiffré",
  "guide-achat-fonds-etf-isr": "Fonds ISR et ETF ISR en assurance vie : guide d'achat 2026",
  "guide-achat-assurance-vie-isr": "Assurance vie ISR : le guide d'achat pour bien choisir",
  "ou-souscrire-assurance-vie-isr-banque-courtier-en-ligne-cgp":
    "Assurance vie ISR : banque, courtier ou CGP ?",
};

export function titreOnglet(titre: string): string {
  return titre.length + SUFFIXE.length <= 60 ? `${titre}${SUFFIXE}` : titre;
}

export function titreArticle(slug: string, titre: string): string {
  return titreOnglet(TITRES_COURTS_ARTICLES[slug] ?? titre);
}

export const IMAGE_PARTAGE = `${SITE}/og-image.png`;

// Données structurées communes, avec les seules données publiées dans les mentions légales.
export const ORGANISATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Placement-éthique.fr",
      legalName: "EXP Capital",
      url: SITE,
      logo: `${SITE}/favicon.svg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "25 bis rue de la Côte",
        postalCode: "78220",
        addressLocality: "Viroflay",
        addressCountry: "FR",
      },
      identifier: { "@type": "PropertyValue", propertyID: "ORIAS", value: "25005915" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Placement-éthique.fr",
      inLanguage: "fr-FR",
      publisher: { "@id": `${SITE}/#organization` },
    },
  ],
};

// Fil d'Ariane des pages qui n'en déclaraient pas.
const FILS: Record<string, string> = {
  "/a-propos": "À propos",
  "/articles": "Articles",
  "/enveloppes": "Enveloppes",
  "/guide": "Diagnostic contrat ISR",
  "/objectifs": "Vos projets",
  "/outils": "Outils",
  "/outils/comparateur-eco-ptz": "Comparateur éco-PTZ",
  "/outils/comparateur-enveloppes": "Comparateur d'enveloppes",
  "/outils/decodeur-label": "Décodeur de labels",
  "/outils/diagnostic": "Diagnostic",
  "/outils/empreinte-carbone-epargne": "Empreinte carbone",
  "/outils/per-isr": "Simulateur PER ISR",
  "/outils/portefeuilles-types": "Portefeuilles types",
  "/outils/profil-investisseur": "Profil investisseur",
  "/outils/retraite": "Retraite",
  "/outils/simulateur": "Simulateur d'épargne",
  "/outils/type-investissement": "Type d'investissement",
};

export function filAriane(cheminBrut: string) {
  const chemin = cheminBrut.replace(/(.)\/+$/, "$1");
  const nom = FILS[chemin];
  if (!nom) return null;
  const etapes = [
    ["Accueil", "/"],
    ...(chemin.startsWith("/outils/") ? [["Outils", "/outils"]] : []),
    [nom, chemin],
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: etapes.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE}${path}`,
    })),
  };
}
