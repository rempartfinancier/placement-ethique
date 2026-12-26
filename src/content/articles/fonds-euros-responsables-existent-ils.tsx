import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "fonds-euros-responsables-existent-ils",
  title: "Existe-t-il des fonds en euros responsables ?",
  excerpt:
    "Des assureurs en revendiquent, sans label public dans le cas général. Ce que finance votre fonds en euros, les documents à lire et comment décider.",
  readingTime: "12 min",
  category: "Enveloppes",
  date: "2026-12-26",
  tags: [
    "fonds en euros responsable",
    "fonds en euros ISR",
    "actif général",
    "rapport article 29",
    "assurance vie",
  ],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Un fonds en euros peut-il avoir le label ISR ?",
      a: "Dans le cas général, non. Le label ISR est attribué à des fonds d'investissement, dont vous achetez des parts. Le fonds en euros est un engagement de votre assureur, adossé à son actif général. Si un document commercial évoque un label, demandez sur quoi il porte exactement : l'ensemble du fonds en euros, ou seulement certains placements détenus à l'intérieur.",
    },
    {
      q: "Puis-je exclure certaines entreprises de mon fonds en euros ?",
      a: "Non. L'actif général est géré pour l'ensemble des assurés et vous ne choisissez aucun titre. Vous pouvez lire les exclusions que l'assureur s'impose, changer d'assureur pour vos prochains versements, ou placer une partie de votre épargne sur des supports dont la politique d'exclusion vous convient, avec le risque qui les accompagne.",
    },
    {
      q: "Où trouver le rapport article 29 de mon assureur ?",
      a: "Sur son site internet, sur une page consacrée aux critères environnementaux, sociaux et de gouvernance. Il doit paraître dans les six mois qui suivent la clôture de l'exercice. Cherchez « rapport article 29 » ou « rapport loi énergie-climat » avec le nom de l'assureur, et vérifiez qu'il s'agit bien de la société qui porte votre contrat, dont le nom figure sur votre relevé.",
    },
    {
      q: "La garantie du fonds en euros protège-t-elle aussi des frais ?",
      a: "Pas toujours. La majorité des fonds en euros garantissent le capital net des frais de gestion : une année sans revalorisation, votre capital garanti diminue du montant de ces frais. Certains contrats garantissent le capital brut. La mention figure dans l'encadré au début de la note d'information ou de la proposition d'assurance.",
    },
    {
      q: "Que se passe-t-il si mon assureur fait faillite ?",
      a: "Le Fonds de garantie des assurances de personnes intervient, dans la limite de 70 000 euros pour les contrats d'assurance vie, et de 90 000 euros pour les rentes de décès, d'incapacité ou d'invalidité. Les administrateurs et dirigeants de la société défaillante, entre autres, sont exclus de l'indemnisation.",
    },
    {
      q: "Les unités de compte vertes sont-elles aussi sûres que le fonds en euros ?",
      a: "Non. Seul le nombre d'unités de compte est garanti, pas leur valeur. Un label ne réduit pas ce risque. Si vous ne pouvez pas supporter une baisse sur la somme concernée, ou si vous en aurez besoin à court terme, ne la déplacez pas vers une unité de compte pour des raisons de cohérence.",
    },
    {
      q: "Arbitrer vers un autre fonds en euros du même contrat est-il possible ?",
      a: "Seulement si le contrat en propose plusieurs. Vérifiez alors les frais d'arbitrage, les conditions d'accès (certains fonds imposent une part minimale en unités de compte) et le niveau de la garantie, qui peut différer d'un fonds à l'autre.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> des assureurs présentent certains de leurs fonds en euros
          comme responsables, mais vous ne pouvez pas vous fier à ce mot seul. Dans le cas général,
          aucun label public ne porte sur un fonds en euros, et vous n'en choisissez pas les titres.
          Vous pouvez en revanche lire ce que votre assureur publie sur ses placements, comparer, et
          décider quoi faire de vos prochains versements. Déplacer une partie de cette poche vers
          des unités de compte, même labellisées, ajoute un risque de perte.
        </p>
      </div>

      <p>
        Votre contrat d'assurance vie est surtout placé sur le fonds en euros, parce que vous ne
        voulez pas voir votre capital baisser. Puis une question arrive : à qui cet argent est-il
        prêté ? Votre relevé indique une valeur, un taux et des frais. Il ne contient pas la liste
        des emprunteurs.
      </p>

      <h2>Qu'y a-t-il dans un fonds en euros ?</h2>
      <p>
        Un fonds en euros est une créance sur votre assureur. Vos versements rejoignent son{" "}
        <strong>actif général</strong>, un portefeuille unique dans lequel sont placées les sommes
        de l'ensemble des assurés concernés. L'assureur s'engage sur un capital en euros, et vous ne
        détenez aucune part des titres achetés.
      </p>
      <p>
        L'
        <a
          href="https://www.vie-publique.fr/files/rapport/pdf/299892_0.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Observatoire des produits d'épargne financière
        </a>{" "}
        décrit sa composition comme des actifs diversifiés, avec une prépondérance d'obligations
        d'États ou d'entreprises. Une obligation est un prêt : une partie de votre épargne finance
        donc des budgets publics, une autre des banques et des sociétés. Le reste comprend
        habituellement de l'immobilier, des actions, des parts de fonds, du non coté et de la
        trésorerie, dans des proportions propres à chaque assureur.
      </p>
      <p>
        Cette structure a deux effets sur une démarche responsable. Les obligations déjà en
        portefeuille courent souvent sur de longues années : quand un assureur adopte une nouvelle
        exclusion, elle s'applique d'abord à ce qu'il achète, et le stock ancien s'écoule plus
        lentement si l'exclusion ne prévoit pas de vente. Par ailleurs, la part placée en dette
        publique ne se filtre pas comme un portefeuille d'actions, et les critères retenus pour
        évaluer un État diffèrent d'un assureur à l'autre.
      </p>

      <h2>Un fonds en euros peut-il être labellisé ?</h2>
      <p>
        Dans le cas général, il ne l'est pas. Les labels publics de finance durable, comme le{" "}
        <a
          href="https://www.economie.gouv.fr/particuliers/gerer-mon-argent/gerer-mon-budget-et-mon-epargne/label-investissement-socialement-responsable-isr-comment-ca-marche"
          target="_blank"
          rel="noreferrer"
        >
          label ISR
        </a>
        , sont attribués à des fonds d'investissement : un organisme certificateur contrôle un
        portefeuille identifié et sa méthode de gestion. L'actif général sert aussi à tenir les
        garanties de l'assureur, ce qui le range dans une autre catégorie.
      </p>
      <p>
        La loi oblige les contrats en unités de compte à proposer au moins un support de chaque
        label reconnu (ISR et Greenfin) et un support solidaire, comme le rappelle{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>{" "}
        et comme le prévoit l'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049720147"
          target="_blank"
          rel="noreferrer"
        >
          article L131-1-2 du Code des assurances
        </a>
        . Cette obligation ne dit rien du fonds en euros. Un contrat peut donc afficher une offre
        responsable fournie et garder un actif général géré sans ambition particulière.
      </p>
      <p>
        Sans label, aucun tiers n'a certifié de méthode à l'échelle du fonds, même quand l'assureur
        applique des critères exigeants. La vérification repose alors sur ses publications et sur
        votre lecture. Un assureur qui parle d'un fonds en euros « responsable », « durable » ou «
        climat » emploie une formule dont le contenu est à chercher dans ses documents. Les
        classifications du règlement européen SFDR, parfois citées à l'appui, organisent une
        obligation d'information et n'ont pas la valeur d'un label ; leur refonte est en discussion,
        comme nous l'expliquons dans{" "}
        <LienArticle slug="sfdr-refonte-et-regles-esma-noms-de-fonds-ce-qui-change">
          notre article sur ce qui change pour les noms de fonds
        </LienArticle>
        .
      </p>

      <h2>Que doit publier votre assureur sur la durabilité de ses placements ?</h2>
      <p>
        Trois sources existent, de la plus détaillée à la plus courte : le rapport dit « article 29
        », l'information annuelle sur votre contrat et les documents remis avant la souscription.
      </p>

      <h3>Le rapport article 29</h3>
      <p>
        Il tient son nom de l'
        <a
          href="https://circulaires.legifrance.gouv.fr/jorf/article_jo/JORFARTI000039355992"
          target="_blank"
          rel="noreferrer"
        >
          article 29 de la loi énergie-climat du 8 novembre 2019
        </a>
        , codifié à l'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039369676"
          target="_blank"
          rel="noreferrer"
        >
          article L533-22-1 du Code monétaire et financier
        </a>
        . L'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039360273/"
          target="_blank"
          rel="noreferrer"
        >
          article L310-1-1-3 du Code des assurances
        </a>{" "}
        l'étend aux assureurs concernés, dont les assureurs vie. Son contenu est fixé par le{" "}
        <a
          href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043541738"
          target="_blank"
          rel="noreferrer"
        >
          décret n° 2021-663 du 27 mai 2021
        </a>
        , à l'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043543865"
          target="_blank"
          rel="noreferrer"
        >
          article D533-16-1
        </a>
        .
      </p>
      <p>
        Le rapport paraît sur le site de l'assureur dans les six mois qui suivent la clôture de
        l'exercice. Au-delà de 500 millions d'euros de bilan ou d'encours, le niveau de détail exigé
        augmente nettement. On doit alors y trouver une stratégie d'alignement sur les objectifs de
        l'accord de Paris, avec le calendrier de sortie du charbon et des hydrocarbures non
        conventionnels et la part des encours couverte, ainsi qu'une stratégie relative à la
        biodiversité.
      </p>
      <p>
        Sa limite tient à son périmètre : il décrit les placements d'une société, parfois d'un
        groupe, et pas votre contrat. Selon sa rédaction, les chiffres portent sur l'actif général,
        sur l'ensemble des encours ou sur un mélange des deux.
      </p>

      <h3>L'information annuelle et les documents précontractuels</h3>
      <p>
        Chaque année, l'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048252743"
          target="_blank"
          rel="noreferrer"
        >
          article L132-22 du Code des assurances
        </a>{" "}
        impose à l'assureur de vous indiquer, entre autres, comment sa politique d'investissement
        prend en compte les critères environnementaux, sociaux et de gouvernance. Le même article
        lui fait publier sur son site le rendement garanti moyen, le rendement net moyen servi et le
        taux moyen de participation aux bénéfices de ses contrats.
      </p>
      <p>
        Avant la souscription, vous recevez le document d'informations clés et la note
        d'information. Si le contrat présente des caractéristiques durables au sens européen, une
        annexe les décrit. Lisez-y ce qui concerne le fonds en euros en propre : une annexe qui ne
        traite que des unités de compte ne vous apprend rien sur votre poche garantie. Le
        distributeur doit aussi vous interroger sur vos préférences de durabilité avant de vous
        conseiller un contrat (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048252377"
          target="_blank"
          rel="noreferrer"
        >
          article L522-5
        </a>
        ), et notre article sur{" "}
        <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
          le questionnaire de durabilité
        </LienArticle>{" "}
        aide à y répondre sans vous fermer d'options.
      </p>

      <h2>Comment lire ces documents en vingt minutes ?</h2>
      <p>
        Ouvrez le rapport article 29 et le dernier relevé. L'ordre ci-dessous, que nous appelons la
        lecture en quatre passages, évite de se perdre dans les pages de présentation.
      </p>
      <ol>
        <li>
          Trois minutes pour le périmètre. Repérez l'année, la société couverte et les encours
          concernés. Cherchez les mots « actif général » ou « fonds en euros ». S'ils manquent,
          notez-le : les chiffres qui suivent ne s'appliquent peut-être pas tels quels à votre
          poche.
        </li>
        <li>
          Sept minutes pour les exclusions. Relevez les secteurs visés, le seuil qui déclenche
          l'exclusion (un pourcentage du chiffre d'affaires, par exemple), la date d'effet et le
          sort des titres déjà détenus. Regardez si les fonds achetés à des gérants externes sont
          soumis aux mêmes règles.
        </li>
        <li>
          Sept minutes pour les mesures. Un objectif utile comporte un indicateur, une valeur de
          départ, une cible et une échéance. Relevez aussi le taux de couverture, c'est-à-dire la
          part du portefeuille sur laquelle l'indicateur a pu être calculé.
        </li>
        <li>
          Trois minutes pour la comparaison dans le temps. Ouvrez le rapport précédent et regardez
          si les mêmes indicateurs y figurent, et dans quel sens ils ont bougé.
        </li>
      </ol>
      <p>
        Une intention sans seuil ni date ne vaut pas un engagement. Un indicateur calculé sur une
        petite fraction des encours ne renseigne pas sur le reste. Pour la partie de votre contrat
        hors fonds en euros, la méthode est différente et figure dans{" "}
        <LienArticle slug="que-finance-votre-assurance-vie-comment-le-savoir">
          notre article sur ce que finance votre assurance vie
        </LienArticle>
        , qui passe en revue les inventaires de fonds.
      </p>

      <h2>Que peut-on vérifier, et que reste-t-il dans l'ombre ?</h2>
      <table>
        <thead>
          <tr>
            <th>Ce qu'on peut vérifier</th>
            <th>Où le trouver</th>
            <th>Ce que cela ne dit pas</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Exclusions sectorielles et seuils</td>
            <td>Rapport article 29, politique d'investissement</td>
            <td>Si les titres achetés avant la règle ont été vendus</td>
          </tr>
          <tr>
            <td>Stratégie climat et biodiversité</td>
            <td>Rapport article 29</td>
            <td>Si la cible sera tenue</td>
          </tr>
          <tr>
            <td>Prise en compte des critères ESG</td>
            <td>Information annuelle du contrat</td>
            <td>Quels émetteurs sont en portefeuille</td>
          </tr>
          <tr>
            <td>Niveau de la garantie en capital</td>
            <td>Encadré de la note d'information ou de la proposition d'assurance</td>
            <td>Le rendement des années à venir</td>
          </tr>
          <tr>
            <td>Rendement servi et frais</td>
            <td>Relevé annuel, site de l'assureur</td>
            <td>Ce que ce rendement a financé</td>
          </tr>
          <tr>
            <td>Label annoncé sur une partie des actifs</td>
            <td>Liste officielle des fonds labellisés, contrat</td>
            <td>Que l'ensemble du fonds en euros respecte le même cahier des charges</td>
          </tr>
        </tbody>
      </table>

      <h2>Quelles questions poser à votre assureur ou à votre conseiller ?</h2>
      <p>
        Posez-les par écrit et demandez une réponse écrite, avec le nom du document et la page. Une
        réponse orale du type « nous sommes très engagés » ne se compare à rien.
      </p>
      <ul>
        <li>Les exclusions du rapport s'appliquent-elles à l'actif général en entier ?</li>
        <li>Que deviennent les obligations achetées avant leur entrée en vigueur ?</li>
        <li>Quelle part de cet actif est couverte par la mesure d'émissions publiée ?</li>
        <li>Quels critères servent à évaluer les États emprunteurs ?</li>
        <li>Mon contrat donne-t-il accès à un autre fonds en euros, et à quelles conditions ?</li>
        <li>La garantie de mon contrat est-elle brute ou nette de frais de gestion ?</li>
      </ul>
      <p>
        La deuxième question est celle qui départage le mieux les réponses. Un assureur qui sait
        dire ce qu'il conserve jusqu'à l'échéance et ce qu'il vend a traité le sujet jusqu'au bout ;
        une réponse qui revient aux « convictions » du groupe ne renseigne pas. Si rien ne vient,
        adressez une réclamation écrite, puis saisissez le Médiateur de l'assurance.
      </p>

      <h2>La garantie en capital du fonds en euros est-elle totale ?</h2>
      <p>
        Non, dans la plupart des contrats elle est nette de frais. L'Observatoire cité plus haut
        indique que la majorité des fonds en euros garantissent le capital net des frais de gestion.
        Prenons un exemple pédagogique : 50 000 € placés, des frais de gestion de 0,64 % par an
        (moyenne observée en assurance vie sur les fonds en euros en 2023, selon le même rapport) et
        une revalorisation nulle, hypothèse volontairement défavorable. Le capital garanti
        descendrait à 49 680 € au bout d'un an et à environ 47 500 € au bout de huit ans. Ce calcul
        ignore les frais sur versement et les prélèvements, et ne prévoit aucun rendement.
      </p>
      <p>
        En pratique, les fonds en euros ont servi en moyenne 2,6 % en 2024, net de frais de gestion,
        et 1,9 % par an sur la période 2015-2024, toujours selon l'Observatoire, avant prélèvements
        sociaux et fiscaux. Les performances passées ne préjugent pas des performances futures. Une
        partie des résultats peut être mise en réserve dans la provision pour participation aux
        bénéfices, que l'assureur doit en principe reverser aux assurés dans les huit ans.
      </p>

      <h3>Et si l'assureur ne peut plus payer ?</h3>
      <p>
        Le Fonds de garantie des assurances de personnes couvre les assurés jusqu'à 70 000 €, et
        jusqu'à 90 000 € pour les rentes de décès, d'incapacité ou d'invalidité (
        <a
          href="https://www.vie-publique.fr/files/rapport/pdf/299892_0.pdf"
          target="_blank"
          rel="noreferrer"
        >
          annexe du même rapport
        </a>
        ). La limite s'apprécie par assuré, souscripteur ou bénéficiaire chez un même assureur, tous
        contrats confondus (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006821576/2026-10-24"
          target="_blank"
          rel="noreferrer"
        >
          article R423-7
        </a>
        ). Deux contrats chez le même assureur ne donnent donc pas deux plafonds.
      </p>
      <p>
        Il existe aussi une restriction rarement lue : en cas de menace grave sur la stabilité
        financière, le Haut Conseil de stabilité financière peut limiter temporairement les rachats,
        par périodes de trois mois et pendant six mois consécutifs au plus (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000034386882"
          target="_blank"
          rel="noreferrer"
        >
          article L631-2-1 du Code monétaire et financier
        </a>
        ).
      </p>

      <h2>Les fonds en euros « nouvelle génération » sont-ils plus responsables ?</h2>
      <p>
        L'appellation n'a pas de définition légale et n'implique aucun engagement environnemental.
        Elle désigne généralement des fonds qui modifient le compromis habituel : une poche plus
        large d'actions, d'immobilier ou de non coté, en échange d'une garantie réduite par les
        frais, parfois partielle ou liée à une durée de détention. Certains réservent l'accès ou un
        bonus de taux à ceux qui placent une part de leur versement en unités de compte.
      </p>
      <p>
        Un fonds de ce type peut aussi porter une orientation climatique ou durable. Jugez alors les
        deux sujets séparément. La promesse environnementale se vérifie avec la lecture en quatre
        passages. La garantie et les conditions d'accès se lisent dans le contrat, et une condition
        en unités de compte vous expose à une perte en capital sur la part concernée. Les deux
        contrats que distribue notre cabinet, avec leurs fonds en euros, sont présentés dans{" "}
        <LienArticle slug="avis-patrimoine-vie-plus-uaf-life-version-absolue">
          notre avis détaillé
        </LienArticle>
        , à lire en sachant que nous sommes rémunérés sur ces contrats.
      </p>

      <h2>Peut-on verdir son épargne sans prendre de risque ?</h2>
      <p>
        Pas à l'intérieur du fonds en euros, où vous ne choisissez aucun titre. Il vous reste quatre
        décisions, et elles n'ont pas le même coût.
      </p>
      <table>
        <thead>
          <tr>
            <th>Décision</th>
            <th>Effet sur le risque</th>
            <th>À qui elle convient</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rester, après lecture du rapport</td>
            <td>Aucun changement</td>
            <td>Les publications de l'assureur répondent à vos critères</td>
          </tr>
          <tr>
            <td>Diriger les prochains versements vers un autre assureur</td>
            <td>Garantie d'un fonds en euros, à vérifier sur le nouveau contrat</td>
            <td>Vous alimentez encore votre épargne et le rapport actuel vous déçoit</td>
          </tr>
          <tr>
            <td>Arbitrer une partie vers des unités de compte labellisées</td>
            <td>Perte en capital possible</td>
            <td>Une somme dont vous n'aurez pas besoin avant plusieurs années</td>
          </tr>
          <tr>
            <td>Garder la réserve disponible sur un livret, dont le LDDS</td>
            <td>Capital garanti, emploi des fonds différent</td>
            <td>Votre épargne de précaution</td>
          </tr>
        </tbody>
      </table>
      <p>
        Notre avis : ne clôturez pas un contrat ancien pour cette seule raison. Un rachat total fait
        perdre l'antériorité fiscale, et l'on ne transfère pas un contrat d'un assureur à un autre.
        La loi Pacte permet en revanche de{" "}
        <a
          href="https://www.vie-publique.fr/files/rapport/pdf/299892_0.pdf"
          target="_blank"
          rel="noreferrer"
        >
          passer à un autre contrat de même nature chez le même assureur
        </a>{" "}
        sans la perdre, ce qui mérite d'être demandé si cet assureur propose mieux. Si votre contrat
        a plus de huit ans, ouvrir un second contrat pour les nouveaux versements est souvent la
        voie la plus simple.
      </p>
      <p>
        Le livret de développement durable et solidaire est garanti par l'État. Pour les sommes dont
        vous pouvez avoir besoin à tout moment, c'est la première piste à examiner, dans la limite
        de son plafond. Pour les unités de compte, un label réduit l'incertitude sur la méthode,
        jamais sur le cours. Notre comparaison entre{" "}
        <LienArticle slug="assurance-vie-ethique-ou-classique-differences">
          assurance vie éthique et assurance vie classique
        </LienArticle>{" "}
        détaille ce qui change entre les deux, frais compris.
      </p>

      <h2>Vos questions sur les fonds en euros responsables</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Décider avec le rapport de votre assureur sous les yeux</h2>
      <p>
        Vous pouvez garder la sécurité du fonds en euros et savoir à peu près ce que vous acceptez.
        Demandez le rapport article 29, faites la lecture en quatre passages, envoyez les six
        questions, puis tranchez : rester, orienter les prochains versements ailleurs, ou déplacer
        une somme dont vous acceptez qu'elle varie. Sans cela, vos versements continuent d'alimenter
        un portefeuille que vous n'avez jamais examiné.
      </p>
      <p>
        Pour passer le contrat entier en revue, le <a href="/guide">diagnostic d'un contrat ISR</a>{" "}
        propose une grille à remplir soi-même. Si vous souhaitez en parler avec nous, vous pouvez{" "}
        <a href="/cgp-investissement-responsable">échanger avec un conseiller</a> de notre cabinet ;
        le premier échange est offert et sans engagement. Venez avec votre relevé et le rapport,
        nous lirons les mêmes pages.
      </p>
      <p>
        <em>
          Article informatif, à jour au 26 décembre 2026. Les règles et seuils cités peuvent évoluer
          ; vérifiez les textes liés avant toute décision.
        </em>
      </p>
    </>
  );
}
