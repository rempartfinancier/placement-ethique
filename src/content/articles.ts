// ============================================================
// REGISTRE DES ARTICLES — un fichier par article dans ./articles/
// ------------------------------------------------------------
// Chaque module exporte `meta` (ArticleMeta) et `Corps` (JSX de
// l'article). Ce registre agrège le tout : liste triée par date
// décroissante pour le hub, map slug → contenu pour la route détail.
// Pour ajouter un article : créer le fichier, l'importer ici.
// ============================================================

import type { ArticleMeta } from "./article-types";
import type { ComponentType } from "react";

import * as investissementEthiqueGuide from "./articles/investissement-ethique-guide-complet-2026";
import * as isrEsgDifferences from "./articles/isr-esg-impact-investing-differences";
import * as venteEntrepriseProduitCession from "./articles/vente-entreprise-placer-produit-de-cession-facon-responsable";
import * as etfIsrDebutants from "./articles/etf-isr-debutants";
import * as foncieresImmobilierDurable from "./articles/foncieres-cotees-scpi-immobilier-durable-bourse";
import * as investirPetitBudget from "./articles/investir-ethique-petit-budget";
import * as tresorerieEntreprise from "./articles/placer-tresorerie-entreprise-facon-responsable";
import * as livretsEpargneSolidaire from "./articles/livrets-epargne-solidaire-alternative-livret-a";
import * as labelIsrGaranties from "./articles/label-isr-que-garantit-il-vraiment";
import * as greenfinVsIsr from "./articles/label-greenfin-vs-label-isr";
import * as perIndependantsTns from "./articles/per-independants-tns-plafond-deduction-investir-responsable";
import * as sfdrArticle8ou9 from "./articles/sfdr-article-8-ou-9-ce-que-ca-garantit";
import * as repererGreenwashing from "./articles/reperer-greenwashing-fonds-vert-methode";
import * as labelFinansol from "./articles/label-finansol-finance-solidaire";
import * as avApres70Ans from "./articles/assurance-vie-apres-70-ans-investir-responsable-transmettre";
import * as taxonomieVerte from "./articles/taxonomie-verte-europeenne-epargne";
import * as performanceEthique from "./articles/investir-ethique-performance-chiffres";
import * as obligationsVertes from "./articles/obligations-vertes-vs-obligations-classiques";
import * as scpiIsrNuePropriete from "./articles/scpi-isr-nue-propriete-demembrement-pour-qui";
import * as engagementVsExclusion from "./articles/engagement-actionnarial-vs-exclusion";
import * as assuranceVieIsrGuide from "./articles/assurance-vie-isr-guide-2026";
import * as assuranceVieLuxembourgeoise from "./articles/assurance-vie-luxembourgeoise-investissement-responsable";
import * as girardinIndustriel from "./articles/girardin-industriel-placement-ethique-ou-defiscalisation";
import * as perVsAssuranceVie from "./articles/per-vs-assurance-vie-isr";
import * as guideAchatPerIsr from "./articles/guide-achat-per-isr";
import * as perProtectionFamiliale from "./articles/per-protection-familiale";
import * as perEthiqueRetraite from "./articles/per-ethique-optimiser-retraite";
import * as fondsEurosResponsables from "./articles/fonds-euros-responsables-existent-ils";
import * as quelleEnveloppe from "./articles/quelle-enveloppe-investissement-ethique";
import * as assuranceVieEnfants from "./articles/assurance-vie-enfants-transmettre-valeurs";
import * as scpiIsrPanorama from "./articles/scpi-isr-environnementales-panorama";
import * as nonCoteImpact from "./articles/non-cote-capital-investissement-impact-assurance-vie-per";
import * as scpiIsrVsClassique from "./articles/scpi-isr-vs-scpi-classique";
import * as immobilierResponsable from "./articles/investissement-immobilier-responsable-commencer";
import * as dispositifsFiscaux from "./articles/dispositifs-fiscaux-demarche-ethique";
import * as produitsStructuresVertsEsg from "./articles/produits-structures-verts-esg-que-financent-ils";
import * as preparerRetraite from "./articles/preparer-retraite-epargne-alignee-valeurs";
import * as retraiteCapitalOuRente from "./articles/retraite-capital-ou-rente-per-ethique";
import * as donationTransmission from "./articles/donation-transmission-coherence-valeurs";
import * as legsDonAssociation from "./articles/legs-don-association-testament-donation-assurance-vie";
import * as patrimoineEngage from "./articles/transmettre-patrimoine-engage-fonds-partage";
import * as bilanPatrimonial from "./articles/bilan-patrimonial-investissement-ethique-rendez-vous";
import * as metauxPrecieux from "./articles/metaux-precieux-investissement-ethique";
import * as fiscaliteAssuranceVieRachat from "./articles/fiscalite-assurance-vie-rachat-abattement-succession";
import * as empreinteCarboneEpargne from "./articles/empreinte-carbone-epargne-pourquoi-mesurer";
import * as ouPlacerArgentMontant from "./articles/ou-placer-argent-facon-ethique-montant";
import * as fraisConseillerIndependant from "./articles/frais-conseiller-gestion-patrimoine-independant";
import * as clauseBeneficiaire from "./articles/clause-beneficiaire-assurance-vie-redaction-erreurs";
import * as cgpVsConseillerBancaire from "./articles/cgp-independant-vs-conseiller-bancaire-ethique";
import * as avisContratsCabinet from "./articles/avis-patrimoine-vie-plus-uaf-life-version-absolue";
import * as heritageDonationInvestir from "./articles/heritage-donation-investir-valeurs";
import * as perCompartimentsTransfert from "./articles/per-compartiments-transfert-anciens-contrats-deblocage-anticipe";
import * as piegesInvestissementEthique from "./articles/pieges-inconvenients-investissement-ethique";
import * as avEthiqueOuClassique from "./articles/assurance-vie-ethique-ou-classique-differences";
import * as quelPerChoisirEthique from "./articles/quel-per-choisir-investir-ethique-criteres";
import * as capitalUneFoisOuProgressif from "./articles/investir-capital-en-une-fois-ou-progressivement";
import * as placementEthiqueSolidaire from "./articles/placement-ethique-solidaire-fonds-90-10-livrets";
import * as choisirConseillerEthique from "./articles/comment-choisir-conseiller-investissement-ethique-questions";
import * as queFinanceAssuranceVie from "./articles/que-finance-votre-assurance-vie-comment-le-savoir";
import * as risqueUnitesDeCompte from "./articles/risque-unites-de-compte-indicateur-sri-perte-en-capital";
import * as avIsrFraisReels from "./articles/assurance-vie-isr-frais-reels-combien-ca-coute";
import * as epargneSalarialeSolidaire from "./articles/epargne-salariale-solidaire-isr-pee-per-collectif";
import * as sfdrRefonteEsma from "./articles/sfdr-refonte-et-regles-esma-noms-de-fonds-ce-qui-change";
import * as allocationActifs from "./articles/allocation-actifs-construire-portefeuille-responsable";
import * as passerEpargneIsrFiscalite from "./articles/passer-epargne-isr-fiscalite-par-enveloppe";
import * as questionnaireDurabilite from "./articles/questionnaire-durabilite-assurance-vie-comment-repondre";
import * as gestionPiloteeOuLibre from "./articles/gestion-pilotee-ou-gestion-libre-assurance-vie-isr";
import * as suiviAnnuel from "./articles/suivi-annuel-epargne-responsable-que-verifier-chaque-annee";
import * as etfIsrOuFondsActif from "./articles/etf-isr-ou-fonds-isr-actif-lequel-choisir";
import * as souscrireAvIsr from "./articles/souscrire-assurance-vie-isr-etapes-documents-delais";
import * as ouSouscrireAvIsr from "./articles/ou-souscrire-assurance-vie-isr-banque-courtier-en-ligne-cgp";
import * as reserveHereditaire from "./articles/reserve-hereditaire-quotite-disponible-donner-selon-ses-valeurs";
import * as guideAchatAvIsr from "./articles/guide-achat-assurance-vie-isr";
import * as guideAchatAvLuxembourgeoise from "./articles/guide-achat-assurance-vie-luxembourgeoise-responsable";
import * as financementParticipatifEnr from "./articles/financement-participatif-energies-renouvelables-risques-fiscalite";
import * as changerAvBancaire from "./articles/changer-assurance-vie-bancaire-transfert-rachat-anteriorite-fiscale";
import * as venteImmobiliere from "./articles/vente-immobiliere-placer-prix-de-vente-facon-responsable";
import * as peac from "./articles/plan-epargne-avenir-climat-peac-fonctionnement-limites";
import * as contratCapitalisationOuAssuranceVie from "./articles/contrat-de-capitalisation-ou-assurance-vie-differences";
import * as guideAchatScpiIsr from "./articles/guide-achat-scpi-isr";
import * as guideAchatFondsEtfIsr from "./articles/guide-achat-fonds-etf-isr";
import * as guideAchatEpargneSolidaire from "./articles/guide-achat-epargne-solidaire-finansol";
import * as ifiPlacements from "./articles/ifi-impot-fortune-immobiliere-scpi-assurance-vie-placements";
import * as avIsrCasChiffre from "./articles/assurance-vie-isr-cas-chiffre-100000-euros-15-ans";
import * as perIsrSimulation from "./articles/per-isr-simulation-20-ans-frais-contre-avantage-fiscal";
import * as avLuxCoutReel from "./articles/assurance-vie-luxembourgeoise-responsable-cout-reel-cas-300000-euros";
import * as scpiIsrRendementNet from "./articles/scpi-isr-rendement-net-reel-apres-frais-et-impots";
import * as fondsEtfLireDic from "./articles/fonds-etf-isr-lire-un-dic-frais-courants-cas-20-ans";
import * as epargneSolidaireCout from "./articles/epargne-solidaire-combien-va-vraiment-aux-projets-cas-10000-euros";

type ArticleModule = {
  meta: ArticleMeta;
  Corps: ComponentType;
};

const modules: ArticleModule[] = [
  investissementEthiqueGuide,
  isrEsgDifferences,
  venteEntrepriseProduitCession,
  etfIsrDebutants,
  foncieresImmobilierDurable,
  investirPetitBudget,
  tresorerieEntreprise,
  livretsEpargneSolidaire,
  labelIsrGaranties,
  greenfinVsIsr,
  perIndependantsTns,
  sfdrArticle8ou9,
  repererGreenwashing,
  labelFinansol,
  avApres70Ans,
  taxonomieVerte,
  performanceEthique,
  obligationsVertes,
  scpiIsrNuePropriete,
  engagementVsExclusion,
  assuranceVieIsrGuide,
  assuranceVieLuxembourgeoise,
  girardinIndustriel,
  perVsAssuranceVie,
  perProtectionFamiliale,
  perEthiqueRetraite,
  fondsEurosResponsables,
  quelleEnveloppe,
  assuranceVieEnfants,
  scpiIsrPanorama,
  nonCoteImpact,
  scpiIsrVsClassique,
  immobilierResponsable,
  dispositifsFiscaux,
  produitsStructuresVertsEsg,
  preparerRetraite,
  retraiteCapitalOuRente,
  donationTransmission,
  legsDonAssociation,
  patrimoineEngage,
  bilanPatrimonial,
  metauxPrecieux,
  fiscaliteAssuranceVieRachat,
  empreinteCarboneEpargne,
  ouPlacerArgentMontant,
  fraisConseillerIndependant,
  clauseBeneficiaire,
  cgpVsConseillerBancaire,
  avisContratsCabinet,
  heritageDonationInvestir,
  perCompartimentsTransfert,
  piegesInvestissementEthique,
  avEthiqueOuClassique,
  quelPerChoisirEthique,
  capitalUneFoisOuProgressif,
  placementEthiqueSolidaire,
  choisirConseillerEthique,
  queFinanceAssuranceVie,
  risqueUnitesDeCompte,
  avIsrFraisReels,
  epargneSalarialeSolidaire,
  sfdrRefonteEsma,
  allocationActifs,
  passerEpargneIsrFiscalite,
  questionnaireDurabilite,
  gestionPiloteeOuLibre,
  suiviAnnuel,
  etfIsrOuFondsActif,
  souscrireAvIsr,
  ouSouscrireAvIsr,
  reserveHereditaire,
  guideAchatAvIsr,
  guideAchatPerIsr,
  guideAchatAvLuxembourgeoise,
  financementParticipatifEnr,
  changerAvBancaire,
  venteImmobiliere,
  peac,
  contratCapitalisationOuAssuranceVie,
  guideAchatScpiIsr,
  guideAchatFondsEtfIsr,
  guideAchatEpargneSolidaire,
  ifiPlacements,
  avIsrCasChiffre,
  perIsrSimulation,
  avLuxCoutReel,
  scpiIsrRendementNet,
  fondsEtfLireDic,
  epargneSolidaireCout,
];

/** Tous les articles, triés par date de publication décroissante. */
export const articles: ArticleMeta[] = modules
  .map((m) => m.meta)
  .sort((a, b) => (a.date < b.date ? 1 : -1));

/** Map slug → composant de contenu, consommée par la route détail. */
export const articleContent: Record<string, ComponentType> = Object.fromEntries(
  modules.map((m) => [m.meta.slug, m.Corps]),
);

export function getArticle(slug: string): ArticleMeta | undefined {
  return articles.find((a) => a.slug === slug);
}

export type { ArticleMeta } from "./article-types";
