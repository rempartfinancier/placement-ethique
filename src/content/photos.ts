/**
 * Banque de photographies du site (fichiers dans `public/images/photos/`).
 * Chaque photo existe en deux largeurs : `<nom>.webp` (grande) et `<nom>-900.webp`.
 * Sources et auteurs : `docs/PHOTOS.md`. Pour afficher une photo : composant `<Photo nom="…" />`.
 *
 * Ce sont des photographies d'illustration. Aucune ne montre le cabinet, ses
 * locaux ou ses clients : ne jamais les légender comme tels.
 */
export const photos = {
  "eoliennes-horizon": {
    alt: "Rangée d'éoliennes à l'horizon d'une plaine, sous un grand ciel",
    largeur: 1800,
    hauteur: 1012,
  },
  "eoliennes-tournesols": {
    alt: "Champ de tournesols devant un parc éolien",
    largeur: 1600,
    hauteur: 1201,
  },
  "eoliennes-orage": {
    alt: "Deux éoliennes dans un champ sous un ciel d'orage",
    largeur: 1800,
    hauteur: 1059,
  },
  "campagne-vallee": {
    alt: "Vallée cultivée au pied des Pyrénées, à Enveitg",
    largeur: 1600,
    hauteur: 1067,
  },
  "montagnes-bleues": {
    alt: "Lignes de crêtes bleutées au-dessus d'Annecy",
    largeur: 1800,
    hauteur: 1200,
  },
  "cretes-brume": { alt: "Crêtes corses dans la brume du matin", largeur: 1800, hauteur: 1282 },
  "sentier-foret": {
    alt: "Sentier forestier couvert de feuilles, éclairé par le soleil d'automne",
    largeur: 1600,
    hauteur: 1067,
  },
  "cote-rocheuse": {
    alt: "Côte rocheuse et mer turquoise près de Saint-Malo",
    largeur: 1800,
    hauteur: 1200,
  },
  "paris-toits": {
    alt: "Les toits de Paris vus d'en haut, la tour Eiffel au loin",
    largeur: 1600,
    hauteur: 1067,
  },
  "champ-laboure": {
    alt: "Un champ labouré à côté d'un champ en herbe",
    largeur: 1600,
    hauteur: 1200,
  },
  fenaison: { alt: "Fenaison avec un attelage de chevaux", largeur: 1600, hauteur: 1067 },
  "champ-ble": {
    alt: "Champ de blé vert traversé par des traces de tracteur",
    largeur: 1600,
    hauteur: 1067,
  },
  "epis-ble": { alt: "Épis au bord d'un champ, en fin de journée", largeur: 1800, hauteur: 1200 },
  potager: {
    alt: "Salades et herbes aromatiques dans un potager surélevé",
    largeur: 1600,
    hauteur: 1067,
  },
  "arbre-prairie": {
    alt: "Un arbre seul au-dessus d'une prairie en fleurs",
    largeur: 1600,
    hauteur: 1068,
  },
  "grange-verger": { alt: "Grange et verger au lever du soleil", largeur: 1600, hauteur: 1000 },
  "botte-de-foin": { alt: "Bottes de foin dans un champ embrumé", largeur: 1800, hauteur: 1350 },
  "route-foret-automne": {
    alt: "Route qui traverse une forêt d'automne, vue du ciel",
    largeur: 1600,
    hauteur: 1199,
  },
  "foret-lumiere": {
    alt: "Rayons de soleil entre les troncs d'une forêt",
    largeur: 1600,
    hauteur: 1067,
  },
  "carnet-stylo": {
    alt: "Bloc-notes ligné et stylo posés sur une table",
    largeur: 1800,
    hauteur: 1350,
  },
  "livre-the": { alt: "Livre ouvert et tasse de thé fumante", largeur: 1800, hauteur: 1200 },
  "page-ombres": {
    alt: "Page imprimée posée sur une table, dans une lumière rasante",
    largeur: 1600,
    hauteur: 1067,
  },
  "lecture-jardin": {
    alt: "Deux personnes lisent le journal à une table de jardin, vues du dessus",
    largeur: 1600,
    hauteur: 1064,
  },
  "mains-argile": { alt: "Mains d'un potier qui travaille l'argile", largeur: 1800, hauteur: 1200 },
  "famille-plage": {
    alt: "Deux adultes et un enfant, de dos, face à la mer",
    largeur: 1800,
    hauteur: 1200,
  },
  randonneuse: { alt: "Randonneuse de dos dans une vallée fleurie", largeur: 1600, hauteur: 1063 },
  "marcheur-horizon": {
    alt: "Marcheur immobile devant un horizon de montagnes",
    largeur: 1800,
    hauteur: 1190,
  },
  "enfant-plage": {
    alt: "Enfant assis sur un ballon, face à la mer",
    largeur: 1800,
    hauteur: 1013,
  },
  "plante-bureau": { alt: "Plante verte posée sur un bureau blanc", largeur: 1800, hauteur: 1200 },
  "pile-de-livres": { alt: "Pile de livres sur une petite table", largeur: 1800, hauteur: 1200 },
  "graminees-mer": {
    alt: "Graminées au bord de la mer, sur la côte d'Opale",
    largeur: 1600,
    hauteur: 1067,
  },
  "immeubles-ville": {
    alt: "Immeubles d'habitation et toits d'une grande ville, par temps clair",
    largeur: 1800,
    hauteur: 1200,
  },
  "facades-colorees": {
    alt: "Façades d'immeubles à bandeaux jaunes, verts et orange",
    largeur: 1800,
    hauteur: 1200,
  },
  "fenetre-pierre": {
    alt: "Petite fenêtre fleurie dans un mur de pierre claire",
    largeur: 1800,
    hauteur: 1200,
  },
  amethyste: { alt: "Cristaux d'améthyste sur fond blanc", largeur: 1800, hauteur: 1200 },
} as const;

export type NomPhoto = keyof typeof photos;
