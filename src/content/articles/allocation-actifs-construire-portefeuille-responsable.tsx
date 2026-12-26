import { AVERTISSEMENT_PROFIL_TYPE } from "@/lib/simulateur-placements/profils";
import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "allocation-actifs-construire-portefeuille-responsable",
  title: "Allocation d'actifs : répartir un portefeuille responsable",
  excerpt:
    "Fonds en euros, obligations, actions, immobilier : l'ordre des décisions, le rôle de chaque classe, deux exemples chiffrés et la règle de rééquilibrage.",
  readingTime: "24 min",
  category: "Fondamentaux",
  date: "2026-12-26",
  tags: [
    "allocation d'actifs",
    "portefeuille",
    "diversification",
    "rééquilibrage",
    "ISR",
    "fonds en euros",
    "unités de compte",
  ],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Quelle part d'actions mettre dans un portefeuille responsable ?",
      a: "Partez de la somme que vous acceptez de voir baisser. Avec une hypothèse de recul de 30 % des actions, chaque tranche de 10 % d'actions dans votre épargne de long terme représente environ 3 % de baisse de l'ensemble. Si une perte de 10 % est votre maximum et que le reste du portefeuille recule peu, vous vous situez autour de 25 à 30 % d'actions. Le label ISR ne change pas ce calcul.",
    },
    {
      q: "Le fonds en euros est-il compatible avec une démarche responsable ?",
      a: "Il peut l'être, mais vous le vérifiez avec moins de précision qu'une unité de compte. L'assureur gère un actif commun, composé surtout d'obligations, et vous ne choisissez pas les titres. Les labels que la loi impose de proposer en assurance vie portent sur des unités de compte. Pour le fonds en euros, lisez la politique d'investissement et les exclusions publiées par l'assureur.",
    },
    {
      q: "Combien de fonds faut-il pour être diversifié ?",
      a: "Quatre à six supports bien choisis suffisent souvent : un ou deux fonds d'actions, un fonds obligataire, un support immobilier, un support solidaire et le fonds en euros. Au-delà, comparez les dix premières lignes de chaque fonds avant d'en ajouter un. Dix fonds d'actions mondiales peuvent détenir en grande partie les mêmes entreprises.",
    },
    {
      q: "À quelle fréquence rééquilibrer son portefeuille ?",
      a: "Une vérification par an suffit dans la plupart des cas. Nous conseillons de n'agir que si une classe d'actifs s'écarte de plus de 5 points de sa cible, et de corriger d'abord avec les nouveaux versements. En assurance vie, en PER et dans un PEA, un arbitrage ne déclenche pas d'impôt ; sur un compte-titres, la vente avec gain est imposée.",
    },
    {
      q: "La règle « 100 moins mon âge » en actions est-elle fiable ?",
      a: "Nous la déconseillons comme règle de décision. Elle ignore la date à laquelle vous aurez besoin de l'argent, la stabilité de vos revenus et le reste de votre patrimoine. Deux personnes de 45 ans, l'une fonctionnaire propriétaire et l'autre indépendante préparant un achat dans trois ans, n'ont aucune raison d'avoir la même répartition.",
    },
    {
      q: "Faut-il mettre de l'épargne solidaire dans son allocation ?",
      a: "Une poche de quelques pour cent a du sens si vous voulez financer des structures d'utilité sociale. Un fonds dit 90/10 ne place qu'une petite partie de son actif, entre 5 et 10 %, dans des entreprises solidaires ; le reste est investi sur les marchés et varie avec eux. Classez-le selon ce que contient sa poche majoritaire.",
    },
    {
      q: "Les portefeuilles types du site peuvent-ils servir de modèle ?",
      a: "Les trois profils de la page Portefeuilles types sont en cours de validation et n'affichent aujourd'hui aucune composition. Les deux exemples de cet article sont des illustrations pédagogiques par classe d'actifs, sans fonds nommé. Aucun des deux n'a été construit pour votre situation.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>Notre réponse :</strong> mettez d'abord de côté votre épargne de précaution sur
          livrets, puis les sommes destinées à un projet daté sur des supports sans risque de baisse
          ou très stables. Seul le reste se répartit entre fonds en euros, obligations, actions,
          immobilier et solidaire. La part d'actions se fixe d'après la perte que vos finances et
          vos nerfs supportent, en retenant la plus basse des deux limites. Les critères
          responsables interviennent ensuite, à l'intérieur de chaque classe d'actifs, et demandent
          de surveiller les concentrations qu'ils créent.
        </p>
      </div>

      <p>
        Vous avez une assurance vie, peut-être un PER ou un PEA, et une liste de supports labellisés
        sous les yeux. Reste la question à laquelle aucune fiche produit ne répond : sur 50 000 €,
        combien sur le fonds en euros, combien en actions, faut-il de la pierre, et le filtre ISR
        change-t-il les proportions ?
      </p>
      <p>
        L'allocation d'actifs est la répartition de votre argent entre grandes familles de
        placements. L'{" "}
        <a
          href="https://www.vie-publique.fr/files/rapport/pdf/299892.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Observatoire des produits d'épargne financière, dans son rapport 2025
        </a>
        , observe que le choix des classes d'actifs et des zones géographiques est le principal
        levier de la performance potentielle comme du niveau de risque. Elle se décide donc avant le
        choix des fonds. Si vous hésitez encore sur le contenant, commencez par notre comparaison{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          assurance vie, PER, PEA et compte-titres
        </LienArticle>
        , qui traite de la fiscalité et de la disponibilité de chacun.
      </p>

      <h2>Dans quel ordre décider de la répartition de son épargne ?</h2>
      <p>
        Trois montants se fixent l'un après l'autre : la précaution, les projets datés, le long
        terme. Un pourcentage d'actions n'a de sens que sur le troisième.
      </p>

      <h3>L'épargne de précaution</h3>
      <p>
        Nous retenons trois à six mois de dépenses courantes, et plutôt six à douze pour un
        indépendant, un dirigeant ou un ménage qui vit d'un seul revenu. Cette somme doit être
        disponible sans délai et sans perte possible, ce qui désigne les livrets réglementés. Depuis
        le 1er août 2026, le{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2365"
          target="_blank"
          rel="noreferrer"
        >
          Livret A rapporte 1,7 % avec un plafond de 22 950 €
        </a>
        , le{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2368"
          target="_blank"
          rel="noreferrer"
        >
          LDDS le même taux jusqu'à 12 000 €
        </a>
        , et le{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2367"
          target="_blank"
          rel="noreferrer"
        >
          LEP, réservé aux foyers sous condition de revenus, 2,50 % jusqu'à 10 000 €
        </a>
        . Vérifiez d'abord votre éligibilité au LEP, souvent ignorée.
      </p>

      <h3>Les projets datés</h3>
      <p>
        Un apport immobilier dans trois ans, des études dans cinq ans, des travaux l'an prochain, un
        impôt sur une cession : tout ce qui a une échéance et un montant connus sort de l'allocation
        de long terme. L'Observatoire classe les horizons en trois tranches, court terme sous 3 ans,
        moyen terme de 3 à 10 ans, long terme au-delà de 10 ans. Sous trois ans, nous n'exposons pas
        la somme aux actions ni à l'immobilier. Une baisse survenue la vingtième année se rattrape
        parfois, une baisse survenue six mois avant la signature chez le notaire se paie en apport
        manquant.
      </p>

      <h3>Capacité à prendre du risque et tolérance au risque</h3>
      <p>
        La capacité se mesure sur des faits : horizon, stabilité des revenus, charges et crédits,
        épargne de précaution, part du patrimoine que représente le placement. La tolérance décrit
        votre réaction à une baisse. Le professionnel qui vous propose un placement doit d'ailleurs
        recueillir les deux, avec votre situation financière et votre capacité à subir des pertes
        d'un côté, vos objectifs, votre tolérance au risque et vos préférences de durabilité de
        l'autre, comme le rappelle le même rapport.
      </p>
      <p>
        Les deux divergent souvent. Un cadre de 30 ans sans charges peut avoir une grande capacité
        et vendre pourtant à la première chute de 15 %. Une personne à un an de la retraite peut se
        dire très à l'aise avec les marchés alors que son niveau de vie dépend de ce capital. Dans
        les deux cas, nous retenons la limite la plus basse.
      </p>
      <p>
        Pour chiffrer votre tolérance, raisonnez en euros. Sur 100 000 €, demandez-vous si vous
        conserveriez vos positions en lisant 85 000 € sur votre relevé, puis 75 000 €. Le montant à
        partir duquel vous vendriez fixe le plafond de risque. Notre{" "}
        <a href="/outils/profil-investisseur">outil de profil investisseur</a> vous aide à poser ces
        questions et en tire des pistes, que vous confronterez ensuite à votre capacité réelle.
      </p>

      <h2>À quoi sert chaque classe d'actifs dans un portefeuille ?</h2>
      <p>
        Chacune remplit une fonction différente, et aucune ne les remplit toutes. Les versions
        responsables existent presque partout, avec des niveaux de preuve très inégaux.
      </p>
      <table>
        <thead>
          <tr>
            <th>Classe d'actifs</th>
            <th>Ce qu'on en attend</th>
            <th>Risque principal</th>
            <th>Repère responsable</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Monétaire</td>
            <td>Attendre quelques mois avec peu de variations</td>
            <td>Rendement qui suit les taux courts, sans garantie</td>
            <td>Label ISR possible sur certains fonds</td>
          </tr>
          <tr>
            <td>Fonds en euros</td>
            <td>Stabilité et capital garanti par l'assureur</td>
            <td>Rendement modeste, solidité de l'assureur</td>
            <td>Politique d'investissement de l'assureur</td>
          </tr>
          <tr>
            <td>Obligations</td>
            <td>Revenu et amortissement partiel des actions</td>
            <td>Hausse des taux, défaut de l'émetteur</td>
            <td>ISR, Greenfin, obligations vertes</td>
          </tr>
          <tr>
            <td>Actions</td>
            <td>Croissance du capital sur longue durée</td>
            <td>Baisses fortes, parfois sur plusieurs années</td>
            <td>ISR, Greenfin</td>
          </tr>
          <tr>
            <td>Immobilier (SCPI, SCI)</td>
            <td>Loyers et exposition à la pierre</td>
            <td>Baisse de la valeur des parts, revente lente</td>
            <td>ISR immobilier</td>
          </tr>
          <tr>
            <td>Solidaire</td>
            <td>Financer des structures d'utilité sociale</td>
            <td>Celui de la poche majoritaire du fonds</td>
            <td>Finansol</td>
          </tr>
        </tbody>
      </table>

      <h3>Le fonds en euros</h3>
      <p>
        Il n'existe que dans les produits d'assurance : assurance vie, contrat de capitalisation,
        PER assurantiel. Son actif est diversifié avec une majorité d'obligations d'État et
        d'entreprises, et la plupart des contrats garantissent le capital net des frais de gestion.
        En 2024, le taux moyen servi s'est établi à 2,6 % net de frais de gestion et avant
        prélèvements sociaux, et à 1,9 % par an en moyenne sur 2015-2024, selon les données de
        France Assureurs reprises par l'Observatoire. Les performances passées ne préjugent pas des
        performances futures.
      </p>
      <p>
        Sa limite pour un épargnant responsable tient à l'opacité relative. Vous détenez une créance
        sur l'assureur, adossée à un portefeuille commun à tous les assurés que vous ne pouvez pas
        filtrer. Demandez à l'assureur ses exclusions, la part d'obligations vertes qu'il déclare et
        la date de ces chiffres. Une réponse sans date ni périmètre ne permet rien de vérifier.
      </p>

      <h3>Le monétaire</h3>
      <p>
        Un fonds monétaire prête à très court terme. Il varie peu, sans garantie : la catégorie «
        monétaire euro » suivie par Quantalys, reproduite par l'Observatoire, a affiché des
        performances annuelles légèrement négatives de 2016 à 2022, puis supérieures à 3 % en 2023
        et 2024. Il sert de salle d'attente à l'intérieur d'un PEA, d'un compte-titres ou d'une
        assurance vie, par exemple pendant qu'un versement est investi par étapes. Le filtre ISR y a
        une portée réduite, puisque les prêts sont courts et les émetteurs souvent des banques.
      </p>

      <h3>Les obligations</h3>
      <p>
        Acheter une obligation revient à prêter à un État ou à une entreprise. Quand les taux
        montent, les obligations déjà émises perdent de la valeur, d'autant plus que leur échéance
        est lointaine. L'année 2022 l'a montré : la catégorie des obligations euro à long terme a
        perdu 21,70 % et celle des obligations euro diversifiées 13,90 %, contre 1,38 % pour le
        court terme (mêmes données Quantalys). Un « profil prudent » chargé en obligations longues
        peut donc baisser autant qu'un portefeuille d'actions lors d'une mauvaise année.
      </p>
      <p>
        Trois offres responsables coexistent : des fonds obligataires labellisés ISR, qui
        sélectionnent les émetteurs ; des fonds Greenfin ; des obligations vertes, dont les sommes
        levées sont affectées à des projets désignés. Une obligation verte porte le même risque de
        crédit que les autres dettes de son émetteur, comme le détaille notre comparaison{" "}
        <LienArticle slug="obligations-vertes-vs-obligations-classiques">
          obligations vertes et obligations classiques
        </LienArticle>
        . Pour les États, un fonds ISR écarte rarement les grands emprunteurs de la zone euro :
        regardez l'inventaire avant de supposer le contraire.
      </p>

      <h3>Les actions</h3>
      <p>
        Sur longue durée, les actions sont la classe d'actifs la plus performante et la plus
        volatile, constate l'Observatoire. Sur 2015-2024, la catégorie « actions monde » ressort à
        10,65 % par an en moyenne avec une volatilité de 16,08 %, mais elle a perdu 14,77 % sur la
        seule année 2022 (données Quantalys, les performances passées ne préjugent pas des
        performances futures, risque de perte en capital). La période retenue a été favorable et ne
        constitue pas une hypothèse de projection.
      </p>
      <p>
        C'est la classe où l'offre responsable est la plus large. Le{" "}
        <a
          href="https://www.senat.fr/rap/r23-692-1/r23-692-1_mono.html"
          target="_blank"
          rel="noreferrer"
        >
          référentiel du label ISR en vigueur depuis le 1er mars 2024
        </a>{" "}
        écarte les entreprises dont plus de 5 % de l'activité est liée au charbon ou aux
        hydrocarbures non conventionnels, ainsi que celles qui lancent de nouveaux projets
        d'exploration, d'exploitation ou de raffinage d'hydrocarbures. Un fonds labellisé peut donc
        encore détenir des entreprises que vous refusez pour d'autres raisons. Notre analyse de{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ce que le label ISR garantit
        </LienArticle>{" "}
        précise ce qu'il contrôle. Greenfin est plus restrictif : part verte majoritaire et
        exclusion des entreprises réalisant au moins 5 % de leur activité dans l'exploration, la
        production ou le raffinage de combustibles fossiles, selon le même rapport du Sénat. Il
        réintègre le nucléaire depuis janvier 2024. Le choix entre les deux est traité dans{" "}
        <LienArticle slug="label-greenfin-vs-label-isr">
          Greenfin ou ISR, lequel retenir
        </LienArticle>
        .
      </p>
      <p>
        La différence de résultat entre fonds responsables et fonds classiques fait l'objet d'études
        contradictoires, que nous passons en revue dans{" "}
        <LienArticle slug="investir-ethique-performance-chiffres">
          les chiffres de la performance éthique
        </LienArticle>
        . Pour l'allocation, retenez qu'un fonds d'actions ISR reste un fonds d'actions et occupe la
        case « actions », avec la même amplitude de baisse possible. Son indicateur de risque, noté
        de 1 à 7 sur le document d'informations clés (DIC), se lit avant le label.
      </p>

      <h3>L'immobilier</h3>
      <p>
        Les SCPI, les SCI en unités de compte et les OPCI apportent des loyers et une exposition
        différente de la bourse. Elles ne sont pas stables pour autant. Les unités de compte
        immobilières ont perdu 6,7 % en moyenne en 2024 selon France Assureurs, et l'Observatoire
        signale qu'il peut être difficile de vendre rapidement des parts de SCPI faute d'acheteur.
        Comptez aussi la pierre que vous possédez déjà. Un propriétaire qui rembourse sa résidence
        principale et détient un appartement locatif a souvent la plus grande part de son patrimoine
        dans l'immobilier, et en ajouter dans son contrat accentue la concentration.
      </p>
      <p>
        Le label ISR a un volet immobilier, que des SCPI ont obtenu. Il évalue notamment une
        démarche de progrès sur les immeubles détenus, qui ne sont pas tous performants à la date où
        vous achetez. La comparaison{" "}
        <LienArticle slug="scpi-isr-vs-scpi-classique">SCPI ISR et SCPI classique</LienArticle>{" "}
        détaille ce que le label change et ce qu'il laisse intact.
      </p>

      <h3>Le solidaire</h3>
      <p>
        L'épargne solidaire finance des structures agréées pour leur utilité sociale. Les fonds dits
        90/10 y consacrent{" "}
        <a href="https://www.senat.fr/rap/l13-084/l13-0848.html" target="_blank" rel="noreferrer">
          entre 5 et 10 % de leur actif
        </a>
        , le reste étant géré sur les marchés. Dans une allocation, classez-le donc d'après sa poche
        majoritaire : un 90/10 investi surtout en actions compte comme des actions. La part
        solidaire d'une ligne de 5 000 € se situe entre 250 et 500 €. Le mode d'emploi des{" "}
        <LienArticle slug="placement-ethique-solidaire-fonds-90-10-livrets">
          fonds solidaires et livrets de partage
        </LienArticle>{" "}
        indique où les trouver.
      </p>
      <p>
        En assurance vie, l'assureur doit{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          proposer au moins une unité de compte labellisée ISR, une labellisée Greenfin et une
          solidaire
        </a>
        . Trois supports ne font pas une allocation : un contrat limité à ce minimum vous laisse
        sans fonds obligataire ou sans choix géographique en version responsable.
      </p>

      <h2>Un portefeuille responsable est-il moins diversifié ?</h2>
      <p>
        Il peut l'être nettement, selon la sévérité des filtres. Un fonds qui ajuste les
        pondérations à la marge ressemble à son indice. Un fonds thématique consacré à l'eau ou aux
        énergies renouvelables détient un univers étroit, où quelques dizaines de sociétés
        réagissent aux mêmes taux, aux mêmes subventions et aux mêmes matières premières.
      </p>

      <h3>Les poids sectoriels</h3>
      <p>
        Écarter les producteurs d'énergies fossiles vide en grande partie le secteur de l'énergie,
        et ce poids se reporte ailleurs, fréquemment vers la technologie, la santé ou la finance. Le
        portefeuille suit alors moins bien le marché, en mieux ou en moins bien selon l'année. Il
        devient surtout sensible aux secteurs qu'il a renforcés. Comparez la répartition sectorielle
        publiée dans le reporting mensuel du fonds à celle de son indice de référence : un écart de
        10 points sur un secteur est un pari, à assumer en connaissance de cause.
      </p>

      <h3>La géographie</h3>
      <p>
        Deux biais opposés se rencontrent. Un fonds « monde » responsable reste souvent dominé par
        les grandes entreprises américaines, comme son indice. Un PEA, à l'inverse, se limite par la
        loi aux{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2385"
          target="_blank"
          rel="noreferrer"
        >
          actions européennes et aux fonds qui en détiennent les proportions requises
        </a>
        , et un épargnant qui y ajoute des fonds d'actions françaises en assurance vie finit très
        concentré sur une seule économie. Additionnez les répartitions par pays de tous vos fonds
        d'actions, pondérées par leur montant, avant de conclure.
      </p>

      <h3>La taille des entreprises et le style</h3>
      <p>
        Les fonds à impact et plusieurs thématiques environnementales privilégient des sociétés
        moyennes en croissance. Celles-ci baissent souvent davantage quand les taux montent. La
        catégorie des actions européennes de petite et moyenne capitalisation a perdu 23,49 % en
        2022, contre 11,17 % pour les actions européennes dans leur ensemble (Quantalys, rapport de
        l'Observatoire). Une ligne de ce type se traite comme un complément.
      </p>

      <h3>Corriger sans renoncer à vos critères</h3>
      <ol>
        <li>
          Fixez un socle large, un fonds d'actions internationales multisectoriel labellisé, qui
          représente au moins la moitié de la poche actions.
        </li>
        <li>
          Plafonnez chaque thématique. Nous nous tenons à 10 % de la poche actions par thème et à 25
          % pour l'ensemble.
        </li>
        <li>
          Complétez les zones absentes du socle avec un fonds régional, si la gamme du contrat en
          propose un.
        </li>
        <li>
          Compensez avec les classes d'actifs non cotées en bourse (fonds en euros, immobilier)
          plutôt qu'en réintroduisant des entreprises que vous refusez.
        </li>
      </ol>
      <p>
        Ces plafonds sont les nôtres et ne figurent dans aucun texte. Avant d'ajouter un fonds,
        vérifiez aussi que sa promesse se retrouve dans ses positions, avec notre{" "}
        <LienArticle slug="reperer-greenwashing-fonds-vert-methode">
          méthode pour repérer le greenwashing
        </LienArticle>
        .
      </p>

      <h2>À quoi ressemble un portefeuille type responsable ?</h2>
      <p>
        Les deux répartitions ci-dessous portent uniquement sur l'épargne de long terme, précaution
        et projets datés déjà mis de côté. Elles servent à montrer comment le risque se construit.
        Elles sont écrites par classe d'actifs, sans fonds, et ne reprennent pas une allocation
        arrêtée par le cabinet : les profils de la page{" "}
        <a href="/outils/portefeuilles-types">Portefeuilles types</a> sont encore en cours de
        validation.
      </p>

      <h3>Exemple A, horizon de dix ans et plus, risque intermédiaire</h3>
      <div className="callout">
        <p>{AVERTISSEMENT_PROFIL_TYPE}</p>
      </div>
      <table>
        <thead>
          <tr>
            <th>Classe d'actifs</th>
            <th>Poids</th>
            <th>Sur 100 000 €</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fonds en euros</td>
            <td>35 %</td>
            <td>35 000 €</td>
          </tr>
          <tr>
            <td>Obligations labellisées ou vertes</td>
            <td>15 %</td>
            <td>15 000 €</td>
          </tr>
          <tr>
            <td>Actions labellisées</td>
            <td>35 %</td>
            <td>35 000 €</td>
          </tr>
          <tr>
            <td>Immobilier</td>
            <td>10 %</td>
            <td>10 000 €</td>
          </tr>
          <tr>
            <td>Solidaire</td>
            <td>5 %</td>
            <td>5 000 €</td>
          </tr>
        </tbody>
      </table>

      <h3>Exemple B, horizon de quinze ans et plus, risque élevé</h3>
      <div className="callout">
        <p>{AVERTISSEMENT_PROFIL_TYPE}</p>
      </div>
      <table>
        <thead>
          <tr>
            <th>Classe d'actifs</th>
            <th>Poids</th>
            <th>Sur 100 000 €</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fonds en euros</td>
            <td>15 %</td>
            <td>15 000 €</td>
          </tr>
          <tr>
            <td>Obligations labellisées ou vertes</td>
            <td>10 %</td>
            <td>10 000 €</td>
          </tr>
          <tr>
            <td>Actions labellisées</td>
            <td>60 %</td>
            <td>60 000 €</td>
          </tr>
          <tr>
            <td>Immobilier</td>
            <td>10 %</td>
            <td>10 000 €</td>
          </tr>
          <tr>
            <td>Solidaire</td>
            <td>5 %</td>
            <td>5 000 €</td>
          </tr>
        </tbody>
      </table>

      <h3>Ce que donne une mauvaise année sur ces deux exemples</h3>
      <p>
        Prenons une hypothèse illustrative : les actions reculent de 30 %, l'immobilier de 10 %, les
        obligations et le support solidaire de 5 %, le fonds en euros ne varie pas. Ces chiffres
        sont choisis pour éprouver la répartition et ne prévoient rien. Des baisses plus fortes sont
        possibles.
      </p>
      <table>
        <thead>
          <tr>
            <th>Origine de la baisse</th>
            <th>Exemple A</th>
            <th>Exemple B</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Actions</td>
            <td>10 500 €</td>
            <td>18 000 €</td>
          </tr>
          <tr>
            <td>Immobilier</td>
            <td>1 000 €</td>
            <td>1 000 €</td>
          </tr>
          <tr>
            <td>Obligations et solidaire</td>
            <td>1 000 €</td>
            <td>750 €</td>
          </tr>
          <tr>
            <td>Perte totale sur 100 000 €</td>
            <td>12 500 €</td>
            <td>19 750 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les actions expliquent plus de 80 % de la baisse dans les deux cas. Si 12 500 € de perte
        affichée vous feraient vendre, l'exemple A est déjà trop risqué pour vous, quel que soit
        votre âge. Pour recalculer avec vos propres poids, multipliez chaque montant par la baisse
        supposée et additionnez.
      </p>
      <p>
        Un autre repère public existe. En gestion pilotée d'assurance vie, le profil équilibré doit
        contenir au moins 30 % de supports à faible risque, 20 % au-delà de dix ans d'horizon, et le
        profil dynamique au moins 20 %, 10 % au-delà de dix ans. Ces deux profils comportent aussi
        une part minimale de non coté, de 4 % et 8 %, d'après la{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          fiche service-public.gouv.fr sur l'assurance vie
        </a>
        . Si la présence d'entreprises non cotées vous gêne, ou si vous voulez en vérifier les
        critères responsables, lisez la composition du mandat avant de l'accepter. Le partage entre
        délégation et choix direct est traité dans{" "}
        <LienArticle slug="gestion-pilotee-ou-gestion-libre-assurance-vie-isr">
          gestion pilotée ou gestion libre
        </LienArticle>
        .
      </p>

      <h2>Comment diversifier entre assureurs et entre enveloppes ?</h2>
      <p>
        Deux fonds différents dans un même contrat diversifient les marchés et laissent entier le
        risque lié à l'assureur. En cas de défaillance d'une société d'assurance de personnes, le
        Fonds de garantie des assurances de personnes indemnise{" "}
        <a
          href="https://www.senat.fr/rap/l26-156-21/l26-156-212.html"
          target="_blank"
          rel="noreferrer"
        >
          jusqu'à 70 000 € par assuré, souscripteur ou bénéficiaire, et non par contrat
        </a>
        . Deux contrats chez le même assureur ne doublent donc pas cette limite. Au-delà, nous
        répartissons volontiers le fonds en euros entre deux assureurs, après avoir vérifié sur les
        conditions générales que deux marques commerciales ne renvoient pas à la même compagnie.
      </p>
      <p>
        Le fonds en euros connaît une autre limite, commune à tous les assureurs. En cas de menace
        grave sur le système financier, le Haut Conseil de stabilité financière peut restreindre
        temporairement les rachats d'assurance vie,{" "}
        <a
          href="https://www.senat.fr/questions/base/2017/qSEQ170700330.html"
          target="_blank"
          rel="noreferrer"
        >
          pour trois mois au plus, renouvelables une fois
        </a>
        . C'est une raison de ne pas loger l'épargne de précaution dans un contrat. Les dépôts
        bancaires relèvent d'un autre dispositif, le{" "}
        <a
          href="https://www.garantiedesdepots.fr/en/discover-my-guarantees/I-have-savings-and-other-bank-accounts-what-are-my-guarantees"
          target="_blank"
          rel="noreferrer"
        >
          Fonds de garantie des dépôts et de résolution
        </a>
        , avec 100 000 € par client et par banque, et une enveloppe distincte du même montant pour
        les Livret A, LDDS et LEP, garantis par l'État.
      </p>
      <p>
        Plusieurs enveloppes ne créent aucune diversification si elles contiennent les mêmes fonds.
        Elles permettent en revanche de loger chaque classe là où elle convient : les actions
        européennes dans le PEA, le fonds en euros et l'immobilier en assurance vie, l'épargne
        bloquée jusqu'à la retraite dans le PER. L'allocation se calcule sur le total. Tenez une
        feuille unique avec, pour chaque ligne, l'enveloppe, la classe d'actifs, le montant et la
        date du relevé. Les frais diffèrent aussi d'une enveloppe à l'autre : en 2023, les frais de
        gestion moyens des contrats d'assurance vie étaient de 0,64 % sur le fonds en euros et 0,85
        % sur les unités de compte, auxquels s'ajoutent ceux des fonds, selon l'ACPR citée par
        l'Observatoire. Notre propre grille figure sur la page <a href="/tarifs">tarifs</a>.
      </p>

      <h2>Quand et comment rééquilibrer son portefeuille ?</h2>
      <p>
        Une fois par an, à date fixe, et après un événement qui change votre situation. Nous ne
        touchons à la répartition que si une classe s'écarte de plus de 5 points de sa cible. Ce
        seuil évite d'arbitrer à chaque secousse.
      </p>
      <p>
        Repartons de l'exemple A, présenté plus haut avec son avertissement, à titre d'illustration.
        Supposons qu'en un an les actions gagnent 20 %, que le fonds en euros, les obligations et le
        solidaire gagnent 2 % et que l'immobilier ne bouge pas. Le total passe à 108 100 € et les
        actions à 38,9 % : sous le seuil, on ne fait rien. Avec 40 % de hausse, le total atteint 115
        100 € et les actions 42,6 %. Revenir à 35 % demande de vendre environ 8 700 € d'actions et
        de les répartir sur les autres lignes.
      </p>
      <p>
        Les nouveaux versements font le même travail sans rien vendre. Dans ce second cas, verser 7
        400 € sur les autres classes ramène les actions à 40 %, soit à la limite du seuil. Un
        épargnant qui verse chaque mois peut donc orienter ses prélèvements vers la classe en
        retard.
      </p>
      <table>
        <thead>
          <tr>
            <th>Enveloppe</th>
            <th>Impôt au moment du rééquilibrage</th>
            <th>Autre coût à vérifier</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Assurance vie</td>
            <td>Aucun tant qu'il n'y a pas de rachat</td>
            <td>Frais d'arbitrage du contrat</td>
          </tr>
          <tr>
            <td>PER assurantiel</td>
            <td>Aucun pendant la phase d'épargne</td>
            <td>Frais d'arbitrage, règles de la gestion à horizon</td>
          </tr>
          <tr>
            <td>PEA</td>
            <td>Aucun sans retrait</td>
            <td>Frais de courtage</td>
          </tr>
          <tr>
            <td>Compte-titres</td>
            <td>31,4 % sur la plus-value en 2026, au prélèvement forfaitaire unique</td>
            <td>Frais de courtage</td>
          </tr>
        </tbody>
      </table>
      <p>
        Sur un compte-titres, si la vente de 8 700 € comprend 30 % de plus-value, soit 2 610 €,
        l'impôt au{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F21618"
          target="_blank"
          rel="noreferrer"
        >
          taux de 31,4 %
        </a>{" "}
        approche 820 €. Commencez par arbitrer dans les enveloppes où cela ne coûte rien en impôt.
        En assurance vie,{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          l'imposition des gains intervient au rachat
        </a>
        , et les prélèvements sociaux du fonds en euros sont déjà prélevés chaque année. Les SCPI
        détenues en parts se rééquilibrent mal : délais de revente et frais de souscription rendent
        les allers-retours coûteux, on ajuste donc le reste autour d'elles.
      </p>
      <p>
        Le suivi annuel va au-delà des poids : labels toujours en place, frais, clause bénéficiaire,
        situation personnelle. Gardez la trace de la répartition décidée et de sa raison, pour
        comparer l'année suivante à quelque chose d'écrit.
      </p>

      <h3>Comment la répartition évolue avec l'âge et à l'approche d'un projet</h3>
      <p>
        La distance qui vous sépare du besoin pèse plus que l'âge. À 65 ans, un capital destiné à
        vos enfants peut avoir un horizon de vingt ans. À 30 ans, un apport prévu dans dix-huit mois
        n'en a aucun. Pour un projet daté, nous commençons à réduire le risque trois à cinq ans
        avant l'échéance, par tranches annuelles, sans attendre de connaître le niveau des marchés.
      </p>
      <p>
        Le PER fait ce travail par défaut :{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          sauf mention contraire de votre part, sa gestion est pilotée
        </a>{" "}
        et l'épargne glisse vers des supports moins risqués à l'approche de la retraite. Vérifiez la
        grille et les supports utilisés, qui ne sont pas forcément labellisés. Le départ à la
        retraite ne ramène pas l'horizon à zéro : la part consommée dans les cinq ans se sécurise,
        le solde peut rester investi.
      </p>
      <table>
        <thead>
          <tr>
            <th>Horizon</th>
            <th>Objectif courant</th>
            <th>Classes à privilégier</th>
            <th>Point de vigilance</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Immédiat</td>
            <td>Précaution</td>
            <td>Livret A, LDDS, LEP</td>
            <td>Éligibilité au LEP, plafonds</td>
          </tr>
          <tr>
            <td>Moins de 3 ans</td>
            <td>Apport, travaux, impôt à payer</td>
            <td>Livrets, fonds en euros, monétaire</td>
            <td>Aucune exposition aux actions ni à l'immobilier</td>
          </tr>
          <tr>
            <td>3 à 10 ans</td>
            <td>Études, achat différé</td>
            <td>Fonds en euros, obligations courtes et moyennes, actions en part limitée</td>
            <td>Réduire le risque par tranches à l'approche</td>
          </tr>
          <tr>
            <td>Plus de 10 ans</td>
            <td>Retraite, capital à long terme</td>
            <td>Actions, obligations, immobilier, poche solidaire</td>
            <td>Concentrations sectorielles et géographiques</td>
          </tr>
          <tr>
            <td>Au-delà de votre vie</td>
            <td>Transmission</td>
            <td>Selon l'horizon des bénéficiaires et vos besoins restants</td>
            <td>Clause bénéficiaire et disponibilité pour vous</td>
          </tr>
        </tbody>
      </table>
      <p>
        Une somme importante arrive parfois d'un coup, après une vente ou une succession. L'investir
        en une fois ou par étapes se décide après la répartition cible : l'étalement réduit le
        risque d'entrer juste avant une baisse, au prix d'un capital qui reste en attente quand les
        marchés montent. Fixez le calendrier et la cible avant le premier versement.
      </p>

      <h2>Quelles erreurs d'allocation reviennent le plus souvent ?</h2>

      <h3>Empiler des fonds qui détiennent les mêmes titres</h3>
      <p>
        Dix fonds d'actions internationales ISR partent d'univers proches et appliquent des filtres
        voisins : les mêmes grandes capitalisations se retrouvent en tête. Relevez les dix premières
        lignes de chacun dans son reporting. Si les mêmes noms reviennent, vous payez plusieurs fois
        pour la même exposition et votre suivi devient illisible.
      </p>

      <h3>Tout juger sur un an</h3>
      <p>
        La catégorie des fonds diversifiés prudents européens a perdu 9,08 % en 2022 et gagné 6,81 %
        en 2023 (Quantalys). Celui qui a vendu fin 2022 a gardé la perte. Comparez un fonds à sa
        catégorie et à son indice sur la durée de détention recommandée dans son DIC.
      </p>

      <h3>Confondre label et diversification</h3>
      <p>
        Un label contrôle une méthode de sélection. Il ne dit ni si le fonds est large, ni s'il
        complète les vôtres, ni combien il peut perdre. Trois fonds labellisés sur le même thème
        forment un seul pari.
      </p>

      <h3>Choisir la répartition par la liste des supports</h3>
      <p>
        Le contrat propose beaucoup de fonds d'actions et un seul fonds obligataire, le portefeuille
        finit en actions. Écrivez les pourcentages visés avant d'ouvrir la liste. Si une classe
        manque en version responsable, deux choix restent ouverts : accepter un support non
        labellisé et le savoir, ou ouvrir une enveloppe dont la gamme le propose.
      </p>

      <h3>Oublier ce qui est hors du contrat</h3>
      <p>
        L'épargne salariale, la résidence principale, les parts de votre entreprise et l'ancien
        contrat ouvert à la banque font partie de l'allocation. Un salarié qui détient surtout des
        actions de son employeur cumule déjà un risque sur son revenu et sur son épargne.
      </p>

      <h2>Vos questions sur l'allocation d'un portefeuille responsable</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Fixer trois montants avant de choisir un premier fonds</h2>
      <p>
        La répartition se construit avec quatre décisions, dans cet ordre, et aucune ne demande de
        prévoir les marchés.
      </p>
      <ol>
        <li>Chiffrez la précaution et placez-la sur livrets.</li>
        <li>
          Listez les projets datés avec leur montant et leur échéance, et mettez-les à l'abri.
        </li>
        <li>
          Sur le solde, fixez la perte maximale en euros que vous supportez, puis déduisez-en la
          part d'actions avant de répartir le reste.
        </li>
        <li>
          Appliquez vos critères classe par classe, vérifiez les concentrations, notez la date du
          prochain contrôle.
        </li>
      </ol>
      <p>
        Attendre d'avoir trouvé le fonds parfait laisse souvent l'argent pendant des années sur un
        compte courant ou dans un contrat jamais relu, avec une répartition que personne n'a
        choisie. Pour la suite, les <a href="/outils/portefeuilles-types">portefeuilles types</a>{" "}
        indiquent l'état d'avancement de nos exemples, et l'
        <a href="/outils/profil-investisseur">outil de profil</a> vous donne des pistes sur votre
        rapport au risque avant tout choix de support.
      </p>
      <p>
        Chez EXP Capital, nous sommes deux à suivre ces sujets. Vous pouvez{" "}
        <a href="/cgp-investissement-responsable">échanger avec un conseiller</a> en apportant vos
        relevés et la liste de vos projets ; le premier échange est offert et sans engagement.
      </p>
    </>
  );
}
