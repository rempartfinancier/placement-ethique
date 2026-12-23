import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "guide-achat-fonds-etf-isr",
  title: "Fonds ISR et ETF ISR en unités de compte : le guide d'achat 2026",
  excerpt:
    "Label ISR, Greenfin, SFDR 8 ou 9, gestion active ou indicielle, frais du fonds et du contrat : la méthode complète pour choisir vos unités de compte ISR avant de signer.",
  readingTime: "27 min",
  category: "Fondamentaux",
  date: "2026-12-22",
  tags: [
    "guide d'achat",
    "fonds ISR",
    "ETF ISR",
    "unités de compte",
    "Label ISR",
    "Greenfin",
    "SFDR",
    "frais",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "C'est quoi, un fonds ISR en unités de compte ?",
      a: "C'est un fonds d'investissement qui applique des critères environnementaux, sociaux et de gouvernance, et que vous détenez à l'intérieur d'une assurance vie, d'un contrat de capitalisation ou d'un plan d'épargne retraite. L'assureur s'engage sur le nombre de parts inscrites à votre contrat, pas sur leur valeur : celle-ci monte et baisse avec les marchés. Un support en unités de compte présente donc un risque de perte en capital, qu'il soit ISR ou non.",
    },
    {
      q: "Vaut-il mieux un ETF ISR ou un fonds ISR actif dans une assurance vie ?",
      a: "Aucun des deux n'est meilleur par nature. L'ETF ISR applique la règle publique d'un indice pour des frais faibles (0,29 % par an en moyenne pour les ETF actions logés en unités de compte en 2025, selon l'Observatoire des produits d'épargne financière). Le fonds actif applique le jugement d'une équipe pour des frais plus élevés (1,80 % en moyenne pour les fonds actions). Le choix dépend de ce que votre contrat référence, des exclusions que vous attendez et du surcoût que vous acceptez de payer pour une sélection ou un engagement que vous pouvez vérifier.",
    },
    {
      q: "Un fonds labellisé ISR est-il forcément un bon placement ?",
      a: "Non. Le Label ISR certifie qu'une méthode de sélection ESG existe, qu'elle est appliquée et auditée, et que certaines activités sont exclues depuis la réforme applicable à tous les fonds labellisés au 1er janvier 2025. Il ne dit rien de la performance future, du niveau de frais, ni de l'adéquation du fonds à votre horizon et à votre tolérance au risque. Un fonds labellisé peut perdre de la valeur comme n'importe quel fonds.",
    },
    {
      q: "Article 8 ou Article 9 : lequel choisir ?",
      a: "Ces mentions du règlement européen SFDR ne sont pas des notes de qualité. Elles indiquent ce que la société de gestion déclare : promouvoir des caractéristiques environnementales ou sociales (Article 8) ou poursuivre un objectif d'investissement durable (Article 9). La catégorie est choisie par la société de gestion elle-même, sans audit préalable. Ce qui compte se lit dans l'annexe SFDR du fonds : la part minimale d'investissements durables à laquelle il s'engage, ses exclusions et ses indicateurs.",
    },
    {
      q: "Combien coûte un fonds ISR dans une assurance vie ?",
      a: "Vous payez deux étages de frais chaque année : ceux du contrat (0,88 % en moyenne sur les unités de compte en 2025) et ceux du fonds (1,60 % en moyenne, 1,80 % pour les fonds actions, 0,29 % pour les ETF actions), d'après le rapport 2026 de l'Observatoire des produits d'épargne financière. S'y ajoutent, selon les contrats, des frais sur versement et des frais d'arbitrage. Ce sont des moyennes : seuls le document d'informations clés du fonds et les conditions de votre contrat font foi.",
    },
    {
      q: "Mon contrat propose-t-il forcément des fonds labellisés ?",
      a: "Oui s'il s'agit d'un contrat multisupport. Depuis le 1er janvier 2022, en application de la loi Pacte (article L. 131-1-2 du code des assurances), ces contrats doivent référencer au moins une unité de compte labellisée ISR, une labellisée Greenfin et une unité de compte solidaire. La loi impose une présence dans la gamme, pas une qualité ni une diversité : un contrat peut respecter l'obligation avec trois supports seulement.",
    },
    {
      q: "Peut-on passer d'un fonds classique à un fonds ISR sans payer d'impôt ?",
      a: "À l'intérieur d'une assurance vie, d'un contrat de capitalisation ou d'un PER, un arbitrage d'un support vers un autre ne déclenche pas d'imposition : la fiscalité ne s'applique qu'en cas de rachat. Des frais d'arbitrage peuvent en revanche être prélevés selon le contrat. Sur un compte-titres, vendre un fonds pour en acheter un autre rend la plus-value imposable. Ces règles générales ne remplacent pas l'examen de votre situation.",
    },
    {
      q: "Faut-il mettre toute son épargne en fonds ISR ?",
      a: "La question se pose en deux temps. D'abord la répartition entre supports garantis et supports risqués, qui dépend de votre horizon, de votre épargne de précaution et de votre tolérance aux baisses. Ensuite, à l'intérieur de la part risquée, le choix de fonds ISR plutôt que classiques. Un fonds actions ISR reste un fonds actions : le mot ISR ne réduit pas le risque de perte en capital.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En bref :</strong> un fonds ISR ou un ETF ISR en unités de compte se choisit en
          quatre temps, dans cet ordre : ce que vous refusez de financer, ce que votre contrat
          référence réellement, ce que le fonds s'engage par écrit à faire (label, annexe SFDR,
          règle de l'indice), puis ce que l'ensemble coûte chaque année, frais du contrat compris.
          Aucun repère ne suffit seul : le Label ISR certifie une méthode auditée, Greenfin une part
          d'activités vertes sans énergies fossiles, les mentions « Article 8 » et « Article 9 » une
          simple déclaration de la société de gestion. Côté prix, les ETF actions logés en unités de
          compte coûtaient 0,29 % par an en moyenne en 2025, contre 1,80 % pour les fonds actions,
          auxquels s'ajoutent 0,88 % de frais de contrat (Observatoire des produits d'épargne
          financière, rapport 2026). Dans tous les cas, une unité de compte expose à un risque de
          perte en capital. Sources consultées le 22 décembre 2026.
        </p>
      </div>

      <p>
        Vous ouvrez la liste des supports de votre assurance vie. Trois cents lignes, parfois six
        cents. Des logos, des sigles, des noms en anglais : « Sustainable », « SRI », « Climate », «
        Impact ». Vous voulez que votre épargne cesse de financer ce que vous désapprouvez, sans
        pour autant payer trois fois le prix pour un fonds qui ressemble à tous les autres. Et vous
        ne savez pas par quel bout prendre la liste.
      </p>
      <div className="callout">
        <p>
          <strong>Situation type, construite pour illustrer la question.</strong> Claire, 44 ans,
          détient 30 000 € sur une assurance vie ouverte il y a neuf ans, répartis entre le fonds en
          euros et un fonds actions « maison ». Elle veut réorienter la part investie en actions
          vers des supports responsables, pour quinze ans. Son contrat lui propose une vingtaine de
          fonds présentés comme durables, dont deux ETF. Sa banque lui suggère une gestion pilotée «
          responsable ». Elle ne sait pas comparer ces propositions, ni ce que chacune lui coûtera.
        </p>
      </div>
      <p>
        Une <strong>unité de compte</strong> (UC) est un support d'investissement logé dans un
        contrat d'assurance vie, un contrat de capitalisation ou un plan d'épargne retraite (PER) :
        le plus souvent une part de fonds. Un <strong>fonds ISR</strong> (investissement socialement
        responsable) sélectionne ses titres en tenant compte de critères environnementaux, sociaux
        et de gouvernance (ESG). Un <strong>ETF ISR</strong> fait la même chose en reproduisant un
        indice filtré selon ces critères, sans équipe qui choisit les titres un à un. Ce guide suit
        l'ordre d'une décision d'achat : comprendre ce que l'on achète, choisir, comparer, chiffrer,
        regarder les autres solutions, puis souscrire ou arbitrer. Il ne désigne aucun fonds gagnant
        : aucun classement honnête ne peut le faire à votre place.
      </p>

      <h2>Qu'achète-t-on exactement avec un fonds ISR ou un ETF ISR en unités de compte ?</h2>
      <p>
        Vous achetez trois choses superposées : une part de fonds dont la valeur varie, une promesse
        extra-financière écrite dans les documents du fonds, et le contrat d'assurance qui héberge
        le tout, avec ses propres frais et sa propre fiscalité.
      </p>
      <h3>La part de fonds : un nombre de parts garanti, pas une valeur</h3>
      <p>
        Sur une unité de compte, l'assureur s'engage sur le nombre de parts inscrites à votre
        contrat, pas sur leur valeur. Si le fonds baisse de 20 %, votre épargne investie sur ce
        support baisse d'autant, frais en plus. C'est la différence de nature avec le fonds en
        euros, dont le capital est garanti par l'assureur (net de frais de gestion selon les
        contrats). Le qualificatif « ISR » ne change rien à ce mécanisme : un fonds actions ISR
        reste un fonds actions.
      </p>
      <h3>La promesse extra-financière : trois niveaux de preuve</h3>
      <p>
        Ce que le fonds s'engage à faire en matière ESG se lit à trois endroits, qui n'ont pas la
        même force : un label public attribué après audit (Label ISR, Greenfin), une catégorie
        réglementaire déclarée par la société de gestion (SFDR, Article 8 ou 9), et le nom du fonds,
        encadré depuis 2024-2025 par des orientations du régulateur européen. La section suivante
        les compare.
      </p>
      <h3>Le contrat : ce qui change par rapport à un achat en direct</h3>
      <p>
        Le même fonds peut se détenir sur un compte-titres, parfois dans un plan d'épargne en
        actions (PEA), ou en unités de compte. Dans un contrat d'assurance, vous ne passez pas
        d'ordre de Bourse : vous versez ou vous arbitrez, et l'assureur exécute l'opération à une
        date de valorisation fixée par les conditions générales. Vous payez des frais de gestion du
        contrat en plus de ceux du fonds. En contrepartie, les arbitrages entre supports ne sont pas
        imposés, et le contrat ouvre droit au cadre fiscal et successoral de l'assurance vie ou du
        PER. Vous ne pouvez choisir que parmi les supports référencés par le contrat : c'est la
        contrainte la plus sous-estimée, et nous y revenons dans les critères de choix. Ce guide
        porte sur le choix des supports ; le choix du contrat lui-même est traité dans{" "}
        <LienArticle slug="guide-achat-assurance-vie-isr">
          notre guide d'achat de l'assurance vie ISR
        </LienArticle>{" "}
        et, pour l'épargne retraite, dans{" "}
        <LienArticle slug="guide-achat-per-isr">notre guide d'achat du PER ISR</LienArticle>.
      </p>

      <h2>Label ISR, Greenfin, SFDR 8 ou 9 : que vaut chaque repère au moment d'acheter ?</h2>
      <p>
        Le Label ISR et le label Greenfin sont des labels publics attribués fonds par fonds après un
        audit indépendant ; les mentions « Article 8 » et « Article 9 » sont des catégories de
        transparence que la société de gestion choisit elle-même. Les premiers apportent un contrôle
        externe, les secondes des engagements écrits qu'il faut aller lire.
      </p>
      <table>
        <thead>
          <tr>
            <th>Repère</th>
            <th>Qui l'attribue ?</th>
            <th>Ce qu'il établit</th>
            <th>Ce qu'il laisse à votre charge</th>
            <th>Où le vérifier</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Label ISR</td>
            <td>
              Organisme certificateur indépendant, sur un référentiel public porté par le ministère
              de l'Économie
            </td>
            <td>
              Une méthode ESG formalisée et auditée ; l'écartement d'au moins 30 % des émetteurs les
              moins bien notés de l'univers ; l'exclusion du charbon, des hydrocarbures non
              conventionnels, des nouveaux projets d'hydrocarbures, des armes controversées et du
              tabac au-delà des seuils du référentiel
            </td>
            <td>
              Les secteurs que le référentiel n'exclut pas (pétrole et gaz conventionnels existants,
              alcool, jeux d'argent…), la mesure d'un impact, la performance, les frais
            </td>
            <td>
              <a
                href="https://www.lelabelisr.fr/comment-investir/fonds-labellises/"
                target="_blank"
                rel="noreferrer"
              >
                Liste officielle sur lelabelisr.fr
              </a>
            </td>
          </tr>
          <tr>
            <td>Label Greenfin</td>
            <td>
              Organisme labellisateur référencé, sur un référentiel porté par le ministère de la
              Transition écologique
            </td>
            <td>
              Une part du portefeuille investie dans des éco-activités définies par le référentiel ;
              l'exclusion de la chaîne de valeur des énergies fossiles ; un suivi des controverses
              et de l'impact environnemental
            </td>
            <td>
              Les dimensions sociales et de gouvernance au-delà des controverses ; la présence
              possible du nucléaire depuis la révision de 2024 ; un choix restreint (98 fonds selon
              la page du ministère consultée le 23 décembre 2026)
            </td>
            <td>
              <a
                href="https://www.ecologie.gouv.fr/politiques-publiques/label-greenfin"
                target="_blank"
                rel="noreferrer"
              >
                Page officielle du ministère
              </a>
            </td>
          </tr>
          <tr>
            <td>SFDR Article 8</td>
            <td>La société de gestion elle-même, sans audit préalable</td>
            <td>
              Le fonds déclare promouvoir des caractéristiques environnementales ou sociales et
              publie une annexe standardisée
            </td>
            <td>
              Le degré d'exigence réel : la catégorie va de stratégies très sélectives à de simples
              exclusions minimales
            </td>
            <td>Annexe précontractuelle SFDR du fonds, rapport périodique</td>
          </tr>
          <tr>
            <td>SFDR Article 9</td>
            <td>La société de gestion elle-même, sans audit préalable</td>
            <td>
              Le fonds déclare poursuivre un objectif d'investissement durable et doit documenter sa
              contribution
            </td>
            <td>
              La définition de « durable » retenue par la société de gestion, que le règlement ne
              fixe pas par des seuils
            </td>
            <td>Annexe précontractuelle SFDR du fonds, rapport périodique</td>
          </tr>
          <tr>
            <td>Nom du fonds (« ESG », « durable », « transition »…)</td>
            <td>La société de gestion, sous le contrôle du régulateur</td>
            <td>
              Selon les orientations de l'ESMA : au moins 80 % des investissements conformes à la
              stratégie affichée, et des exclusions minimales
            </td>
            <td>Tout le reste : la méthode, les frais, la composition</td>
            <td>Prospectus et annexe SFDR</td>
          </tr>
        </tbody>
      </table>
      <p>Trois précisions évitent les contresens les plus fréquents.</p>
      <p>
        <strong>Un label certifie une méthode, pas un portefeuille conforme à vos valeurs.</strong>{" "}
        Deux fonds labellisés ISR peuvent détenir des entreprises très différentes. Le référentiel
        en vigueur, appliqué aux nouvelles candidatures depuis le 1er mars 2024 et à tous les fonds
        labellisés depuis le 1er janvier 2025 selon{" "}
        <a
          href="https://www.tresor.economie.gouv.fr/Articles/2023/12/11/label-isr-publication-du-nouveau-referentiel"
          target="_blank"
          rel="noreferrer"
        >
          la direction générale du Trésor
        </a>
        , a introduit des exclusions obligatoires, mais il reste un label généraliste. Les détails,
        et le débat sur sa rigueur, sont dans{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          notre analyse de ce que le Label ISR garantit vraiment
        </LienArticle>
        , à lire si ce logo est votre principal critère.
      </p>
      <p>
        <strong>Greenfin et Label ISR ne répondent pas à la même question.</strong> Le premier porte
        sur le contenu vert du portefeuille et l'absence d'énergies fossiles, le second sur une
        démarche ESG d'ensemble. Si votre priorité est le climat,{" "}
        <LienArticle slug="label-greenfin-vs-label-isr">
          notre comparatif entre Greenfin et le Label ISR
        </LienArticle>{" "}
        détaille les points où les deux référentiels divergent, nucléaire compris.
      </p>
      <p>
        <strong>La classification SFDR n'est ni un label ni une note.</strong> L'Autorité des
        marchés financiers (AMF) l'a écrit en toutes lettres dans{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2023-02/AMF%20SFDR%20minimum%20standards%20FR_0.pdf"
          target="_blank"
          rel="noreferrer"
        >
          sa position de février 2023
        </a>{" "}
        : à l'inverse d'un mécanisme de labellisation, le règlement ne prévoit pas d'exigences
        minimales. Un fonds Article 8 construit sur des exclusions strictes peut être plus exigeant
        qu'un fonds Article 9 à la définition large. La méthode de lecture de l'annexe est dans{" "}
        <LienArticle slug="sfdr-article-8-ou-9-ce-que-ca-garantit">
          notre article sur ce que garantit la classification Article 8 ou 9
        </LienArticle>
        . Une révision du règlement est en cours : le 19 novembre 2026, le Conseil et le Parlement
        européens ont trouvé un accord provisoire pour remplacer ces catégories par trois nouvelles
        ; le texte doit encore être adopté formellement et s'appliquera deux ans après sa
        publication. D'ici là, les catégories actuelles s'appliquent toujours. Nous suivons ce
        dossier dans{" "}
        <LienArticle slug="sfdr-refonte-et-regles-esma-noms-de-fonds-ce-qui-change">
          notre point sur la refonte du SFDR et les règles de l'ESMA sur les noms de fonds
        </LienArticle>
        .
      </p>
      <p>
        Pour traduire rapidement un sigle rencontré sur une fiche, le{" "}
        <a href="/outils/decodeur-label">décodeur de labels</a> indique ce que chaque mention
        recouvre et ce qu'elle ne couvre pas.
      </p>

      <h2>Comment choisir un fonds ISR ou un ETF ISR en unités de compte ?</h2>
      <p>
        En partant de vos exigences et de votre contrat, pas de la liste des fonds : huit critères,
        à examiner dans l'ordre, les quatre premiers étant éliminatoires.
      </p>
      <h3>1. Vos exclusions et vos priorités, écrites noir sur blanc</h3>
      <p>
        Avant d'ouvrir la moindre fiche, écrivez deux listes courtes : ce que vous refusez de
        financer (charbon, pétrole et gaz, tabac, armement, alcool, jeux d'argent…) et ce que vous
        voulez privilégier (climat, emploi, santé, gouvernance). Sans cette liste, vous comparerez
        des fonds sur leur seul nom. Avec elle, chaque document devient un contrôle : l'exclusion y
        figure, avec un seuil, ou elle n'y figure pas.
      </p>
      <h3>2. La classe d'actifs et le niveau de risque, avant l'étiquette ISR</h3>
      <p>
        Un fonds actions monde, un fonds obligataire et un fonds monétaire peuvent tous les trois
        être labellisés ISR. Leur comportement n'a rien de commun. Le document d'informations clés
        (DIC) de chaque fonds affiche un indicateur de risque gradué de 1 à 7 et une durée de
        détention recommandée : confrontez-les à votre horizon. Un fonds actions demande en général
        plusieurs années devant soi et la capacité de supporter une baisse marquée sans vendre. Pour
        situer votre propre tolérance, le{" "}
        <a href="/outils/profil-investisseur">questionnaire de profil investisseur</a> donne un
        premier repère, qui ne vaut pas recommandation.
      </p>
      <h3>3. Ce que votre contrat référence réellement</h3>
      <p>
        Le meilleur fonds du marché ne vous sert à rien s'il n'est pas dans la liste des supports de
        votre contrat. Depuis le 1er janvier 2022, la loi Pacte impose aux contrats multisupports de
        référencer au moins une unité de compte labellisée ISR, une labellisée Greenfin et une
        solidaire (
        <a
          href="https://www.lelabelisr.fr/loi-pacte-lassurance-vie-en-soutien-de-linvestissement-socialement-responsable/"
          target="_blank"
          rel="noreferrer"
        >
          article L. 131-1-2 du code des assurances, présenté sur le site du label
        </a>
        ). L'obligation porte sur une présence minimale, pas sur la variété. Demandez la liste
        complète des supports, filtrée sur les labels et sur la présence d'ETF : certains contrats
        en proposent des dizaines, d'autres aucun. Si la gamme ne contient rien qui corresponde à
        votre liste du critère 1, la question devient celle d'un autre contrat, que nous traitons
        dans la dernière partie.
      </p>
      <h3>4. La preuve écrite de la promesse</h3>
      <p>
        Pour chaque fonds retenu, vérifiez trois documents. La liste officielle du label, si le
        fonds s'en réclame. L'annexe SFDR, qui indique la part minimale d'investissements durables à
        laquelle le fonds s'engage, la part alignée sur la taxonomie verte européenne et les
        exclusions appliquées. Enfin, pour un ETF, la méthode de l'indice publiée par son
        fournisseur ; pour un fonds actif, le code de transparence ou la politique d'exclusion. Un
        engagement chiffré vaut plus qu'un adjectif. Un fonds qui s'engage sur « 0 % minimum
        d'investissements durables » dans son annexe, tout en affichant une communication très
        verte, mérite des questions.
      </p>
      <h3>5. Le portefeuille réel</h3>
      <p>
        Ouvrez le dernier rapport mensuel et regardez les dix premières lignes ainsi que la
        répartition sectorielle. Vous y reconnaîtrez ou non des entreprises que votre liste écarte.
        Comparez avec les dix premières lignes d'un fonds classique de la même zone : si les deux
        listes se recouvrent presque entièrement, le filtre est léger. Ce n'est pas une faute, c'est
        une information. La méthode complète, document par document, est dans{" "}
        <LienArticle slug="reperer-greenwashing-fonds-vert-methode">
          notre méthode pour repérer le greenwashing d'un fonds vert
        </LienArticle>
        .
      </p>
      <h3>6. Le coût total annuel, fonds et contrat additionnés</h3>
      <p>
        Relevez les frais courants du fonds dans son DIC, puis ajoutez les frais de gestion de votre
        contrat sur les unités de compte. Ce total, exprimé en pourcentage par an, est le seul
        chiffre comparable d'une proposition à l'autre. Nous le chiffrons plus bas sur quinze ans.
      </p>
      <h3>7. Le mode de gestion : indiciel ou actif</h3>
      <p>
        Un ETF applique une règle connue d'avance pour un coût faible ; un fonds actif applique un
        jugement, peut vendre une entreprise après une controverse et mener un dialogue
        actionnarial, pour un coût plus élevé. La question utile : le fonds actif prouve-t-il, par
        son rapport de vote et d'engagement et par un portefeuille distinct de l'indice, ce que son
        surcoût finance ? Le comparatif détaillé sur sept critères figure dans{" "}
        <LienArticle slug="etf-isr-ou-fonds-isr-actif-lequel-choisir">
          notre article « ETF ISR ou fonds ISR actif : lequel choisir ? »
        </LienArticle>
        .
      </p>
      <h3>8. Les critères techniques, pour départager deux finalistes</h3>
      <ul>
        <li>
          <strong>Taille et ancienneté du fonds.</strong> Un fonds très petit ou très récent court
          davantage le risque d'être fusionné ou fermé ; l'opération vous est notifiée par
          l'assureur, qui propose un support de remplacement.
        </li>
        <li>
          <strong>Devise et couverture de change.</strong> Un fonds actions monde expose au dollar ;
          certaines parts sont couvertes contre le risque de change, avec un coût.
        </li>
        <li>
          <strong>Capitalisation ou distribution.</strong> En unités de compte, la plupart des
          supports capitalisent leurs revenus ; vérifiez-le sur la fiche.
        </li>
        <li>
          <strong>Pour un ETF : mode de réplication et écart de suivi.</strong> Réplication physique
          (le fonds détient les titres) ou synthétique (par contrat d'échange), et écart constaté
          avec l'indice sur plusieurs années.
        </li>
        <li>
          <strong>Pour un fonds actif : commission de surperformance.</strong> Elle s'ajoute aux
          frais de gestion quand le fonds bat son indicateur de référence ; ses conditions figurent
          dans le prospectus.
        </li>
        <li>
          <strong>Stabilité du label.</strong> Un label s'obtient pour une durée limitée et peut
          être perdu ; un fonds peut aussi changer de nom ou de catégorie SFDR.
        </li>
      </ul>
      <h3>La liste de contrôle avant de valider un support</h3>
      <ol>
        <li>Mes exclusions figurent-elles, avec un seuil, dans un document du fonds ?</li>
        <li>
          L'indicateur de risque et la durée recommandée du DIC conviennent-ils à mon horizon ?
        </li>
        <li>Le fonds est-il bien sur la liste officielle du label qu'il affiche, à ce jour ?</li>
        <li>Quelle part minimale d'investissements durables l'annexe SFDR promet-elle ?</li>
        <li>Les dix premières lignes du portefeuille me conviennent-elles ?</li>
        <li>
          Quel est le total annuel : frais courants du fonds plus frais de gestion du contrat ?
        </li>
        <li>
          Y a-t-il des frais sur versement, d'arbitrage, ou propres aux ETF dans mon contrat ?
        </li>
        <li>
          Si c'est un fonds actif : ai-je lu son rapport de vote et d'engagement ? Si c'est un ETF :
          ai-je lu la règle de son indice ?
        </li>
        <li>Ce support fait-il double emploi avec un autre que je détiens déjà ?</li>
        <li>
          Ma répartition d'ensemble, fonds en euros compris, reste-t-elle cohérente avec mon profil
          de risque ?
        </li>
      </ol>
      <h3>Les pièges les plus courants au moment de choisir</h3>
      <ul>
        <li>
          <strong>Choisir sur la performance des trois dernières années.</strong> Elle reflète
          surtout la zone géographique et les secteurs en vogue sur la période. Les performances
          passées ne préjugent pas des performances futures.
        </li>
        <li>
          <strong>Prendre un mot du nom pour un label.</strong> « SRI », « ESG » ou « Sustainable »
          décrivent une méthode d'indice ou un positionnement, pas l'obtention du Label ISR.
        </li>
        <li>
          <strong>Empiler cinq fonds qui détiennent les mêmes entreprises.</strong> Cinq fonds
          actions monde responsables ne diversifient pas davantage qu'un seul ; ils multiplient les
          lignes à suivre.
        </li>
        <li>
          <strong>Confondre fonds thématique et fonds diversifié.</strong> Un fonds « eau » ou «
          énergies renouvelables » concentre le risque sur un secteur. Il peut compléter un socle,
          rarement le remplacer.
        </li>
        <li>
          <strong>
            Accepter une gestion pilotée « responsable » sans connaître les fonds qu'elle contient.
          </strong>{" "}
          Le mandat ajoute des frais de contrat ; demandez la composition et le coût total. Le sujet
          est traité dans{" "}
          <LienArticle slug="gestion-pilotee-ou-gestion-libre-assurance-vie-isr">
            notre comparatif entre gestion pilotée et gestion libre en assurance vie ISR
          </LienArticle>
          .
        </li>
        <li>
          <strong>Croire que le prix mesure le sérieux.</strong> Des frais élevés rémunèrent une
          gestion et une distribution ; ils ne prouvent pas un degré d'exigence éthique.
        </li>
      </ul>

      <h2>Quel est le meilleur fonds ISR ou le meilleur ETF ISR en 2026 ?</h2>
      <p>
        Il n'existe pas de meilleur fonds ISR dans l'absolu : le fonds adapté dépend de vos
        exclusions, de votre horizon, des supports de votre contrat et du coût que vous acceptez. Un
        classement qui prétend le contraire classe en réalité autre chose.
      </p>
      <h3>Pourquoi les palmarès ne répondent pas à la question</h3>
      <p>
        La plupart des palmarès trient les fonds sur leur performance passée, sur une période qui
        avantage mécaniquement certaines zones et certains secteurs. D'autres s'appuient sur une
        note ESG, alors que les notes divergent sensiblement d'une agence à l'autre pour une même
        entreprise. D'autres encore ne recensent que les fonds distribués par celui qui publie le
        classement. Aucune de ces approches ne sait ce que vous refusez de financer, ni ce que
        contient votre contrat.
      </p>
      <p>
        Les données officielles invitent à la même prudence. Le{" "}
        <a
          href="https://www.esma.europa.eu/sites/default/files/2026-03/ESMA50-1949966494-4065_Market_Report_-_Costs_and_Performance_of_EU_Retail_Investment_Products.pdf"
          target="_blank"
          rel="noreferrer"
        >
          rapport de l'ESMA du 3 mars 2026 sur les coûts et performances des produits
          d'investissement de détail
        </a>{" "}
        montre des fonds ESG tantôt devant, tantôt derrière leurs équivalents selon la classe
        d'actifs et la période observée. Ces moyennes portent sur des milliers de fonds et ne disent
        rien de celui que vous regardez. Nous passons en revue ces résultats contradictoires dans{" "}
        <LienArticle slug="investir-ethique-performance-chiffres">
          notre article sur la performance de l'investissement éthique
        </LienArticle>
        , utile si le rendement est votre principale hésitation.
      </p>
      <h3>Les critères qui permettent de classer des fonds pour vous-même</h3>
      <p>
        Un classement personnel tient sur une feuille. Pour chaque fonds candidat, notez : la
        conformité à vos exclusions (oui ou non, c'est éliminatoire), le niveau de preuve (label
        vérifié, engagement chiffré dans l'annexe SFDR, règle d'indice publique), le coût total
        annuel avec le contrat, l'écart du portefeuille avec un fonds classique de la même zone, et
        la qualité du compte rendu (rapport d'engagement, inventaire accessible). Le fonds qui
        arrive en tête de cette grille est le meilleur pour vous, à cette date, dans ce contrat.
      </p>
      <h3>Quel format regarder en premier selon votre priorité ?</h3>
      <table>
        <thead>
          <tr>
            <th>Votre priorité</th>
            <th>Format à examiner en premier</th>
            <th>Repère à vérifier</th>
            <th>Limite à accepter</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Payer le moins de frais possible sur un socle actions diversifié</td>
            <td>ETF ISR large (monde ou Europe), si votre contrat en référence</td>
            <td>Règle de l'indice, frais courants, frais propres aux ETF dans le contrat</td>
            <td>
              Filtre parfois léger ; aucune vente possible d'une entreprise qui reste dans l'indice
            </td>
          </tr>
          <tr>
            <td>Sortir des énergies fossiles</td>
            <td>Fonds labellisé Greenfin, ou ETF répliquant un indice « accord de Paris » (PAB)</td>
            <td>Liste officielle Greenfin ; mention de l'indice PAB dans le DIC</td>
            <td>Offre restreinte, portefeuille plus concentré, écarts au marché plus marqués</td>
          </tr>
          <tr>
            <td>Une démarche ESG d'ensemble, avec un contrôle externe</td>
            <td>Fonds ou ETF portant le Label ISR</td>
            <td>Liste officielle du label, à la date du jour</td>
            <td>Un label généraliste : des secteurs que vous excluriez peuvent rester présents</td>
          </tr>
          <tr>
            <td>Peser sur les entreprises par le vote et le dialogue</td>
            <td>Fonds actif doté d'une politique d'engagement documentée</td>
            <td>Rapport de vote et d'engagement, thèmes et résultats nommés</td>
            <td>Frais plus élevés ; résultat dépendant de la qualité de l'équipe</td>
          </tr>
          <tr>
            <td>Financer un thème précis (eau, santé, transition énergétique)</td>
            <td>Fonds thématique, en complément d'un socle diversifié</td>
            <td>Annexe SFDR, part réelle du chiffre d'affaires liée au thème</td>
            <td>Risque sectoriel concentré, volatilité plus forte</td>
          </tr>
          <tr>
            <td>Limiter les variations de votre épargne</td>
            <td>Fonds obligataire ou diversifié prudent ISR, à côté du fonds en euros</td>
            <td>Indicateur de risque du DIC, sensibilité aux taux</td>
            <td>Risque de perte en capital réduit mais présent ; espérance de gain plus modeste</td>
          </tr>
          <tr>
            <td>Ne pas choisir vous-même les supports</td>
            <td>Gestion pilotée à orientation responsable</td>
            <td>Composition du mandat, frais de contrat majorés, fonds utilisés</td>
            <td>Coût total plus élevé ; moindre maîtrise des exclusions</td>
          </tr>
        </tbody>
      </table>
      <p>
        Ce tableau oriente une première recherche ; il ne constitue pas une recommandation et ne
        remplace pas l'analyse de votre situation. Beaucoup d'épargnants combinent deux lignes : un
        socle large et peu coûteux, complété par un fonds plus exigeant sur le point qui leur tient
        à cœur.
      </p>

      <h2>
        Quelle est la différence entre un fonds ISR actif, un ETF ISR, un fonds Greenfin et un fonds
        thématique ?
      </h2>
      <p>
        Ces quatre familles se distinguent par la personne ou la règle qui choisit les titres,
        l'étendue du filtre et le prix. Aucune n'est supérieure aux autres sur tous les plans.
      </p>
      <table>
        <thead>
          <tr>
            <th>Critère</th>
            <th>Fonds ISR actif généraliste</th>
            <th>ETF ISR</th>
            <th>Fonds labellisé Greenfin</th>
            <th>Fonds thématique ou « à impact »</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Qui choisit les titres ?</td>
            <td>Une équipe de gestion</td>
            <td>La règle d'un indice, publiée à l'avance</td>
            <td>Une équipe, dans le cadre du référentiel Greenfin</td>
            <td>Une équipe, autour d'un thème ou d'un objectif</td>
          </tr>
          <tr>
            <td>Étendue du filtre</td>
            <td>Variable : de la sélection des mieux notés à des exclusions strictes</td>
            <td>
              Celle de l'indice : exclusions simples, sélection des mieux notés ou cadre climat
            </td>
            <td>Part verte minimale et exclusion de la chaîne des énergies fossiles</td>
            <td>Étroit par construction : un secteur ou un objectif</td>
          </tr>
          <tr>
            <td>Frais courants (ordre de grandeur des moyennes publiques)</td>
            <td>1,80 % par an pour les fonds actions en UC, toutes stratégies confondues</td>
            <td>0,29 % par an pour les ETF actions en UC</td>
            <td>Ceux d'un fonds actif ; à lire dans le DIC</td>
            <td>Ceux d'un fonds actif, parfois davantage ; à lire dans le DIC</td>
          </tr>
          <tr>
            <td>Diversification</td>
            <td>Large à moyenne</td>
            <td>Large pour un indice monde, plus resserrée pour un indice très sélectif</td>
            <td>Plus concentrée</td>
            <td>Faible : dépendance à un secteur</td>
          </tr>
          <tr>
            <td>Vote et dialogue avec les entreprises</td>
            <td>Possibles, avec la faculté de vendre</td>
            <td>Vote possible ; pas de vente tant que le titre est dans l'indice</td>
            <td>Possibles, avec la faculté de vendre</td>
            <td>Possibles ; souvent mis en avant, à vérifier dans le rapport</td>
          </tr>
          <tr>
            <td>Présence dans les contrats</td>
            <td>Très répandue</td>
            <td>Inégale : nombreux ETF dans certains contrats, aucun dans d'autres</td>
            <td>Au moins un support par contrat multisupport, rarement beaucoup plus</td>
            <td>Répandue</td>
          </tr>
          <tr>
            <td>Document décisif</td>
            <td>Annexe SFDR et rapport d'engagement</td>
            <td>Méthode de l'indice</td>
            <td>Liste officielle Greenfin et rapport d'impact</td>
            <td>Annexe SFDR et inventaire du portefeuille</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les frais cités sont des moyennes 2025 pour l'ensemble des fonds actions et des ETF actions
        logés en unités de compte, ISR ou non, publiées par{" "}
        <a
          href="https://www.banque-france.fr/fr/publications-et-statistiques/publications/rapport-annuel-2026-de-lobservatoire-des-produits-depargne-financiere-opef"
          target="_blank"
          rel="noreferrer"
        >
          l'Observatoire des produits d'épargne financière dans son rapport 2026
        </a>
        . Le même rapport ne fait pas apparaître de surcoût net lié à la durabilité : fin 2025, les
        fonds actions hors ETF classés Article 6 affichaient 1,93 % de frais, les Article 8 1,92 %
        et les Article 9 2,02 %. L'écart de prix se joue entre gestion active et gestion indicielle,
        bien plus qu'entre fonds responsables et fonds classiques.
      </p>
      <p>
        Le terme « impact » appelle une réserve : il n'est défini par aucun label public généraliste
        et recouvre des pratiques très inégales. La distinction entre intégration ESG, ISR et
        investissement à impact, avec la notion d'additionnalité, est posée dans{" "}
        <LienArticle slug="isr-esg-impact-investing-differences">
          notre article sur les différences entre ISR, ESG et impact investing
        </LienArticle>
        .
      </p>
      <h3>Le même fonds en unités de compte ou sur un compte-titres : qu'est-ce qui change ?</h3>
      <table>
        <thead>
          <tr>
            <th>Point de comparaison</th>
            <th>En unités de compte (assurance vie, capitalisation, PER)</th>
            <th>En direct (compte-titres, PEA si le fonds est éligible)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Choix des supports</td>
            <td>Limité à la gamme du contrat</td>
            <td>Très large sur un compte-titres ; restreint aux fonds éligibles dans un PEA</td>
          </tr>
          <tr>
            <td>Frais récurrents</td>
            <td>Frais du fonds plus frais de gestion du contrat</td>
            <td>Frais du fonds ; droits de garde éventuels</td>
          </tr>
          <tr>
            <td>Frais à l'opération</td>
            <td>Frais sur versement et d'arbitrage selon le contrat</td>
            <td>Frais de courtage, écart entre prix d'achat et de vente pour un ETF</td>
          </tr>
          <tr>
            <td>Changement de fonds</td>
            <td>Arbitrage sans imposition</td>
            <td>Vente imposable sur un compte-titres ; sans imposition à l'intérieur d'un PEA</td>
          </tr>
          <tr>
            <td>Exécution</td>
            <td>À la date de valorisation prévue par le contrat, sans choix du cours</td>
            <td>Ordre de Bourse pour un ETF, au cours du moment</td>
          </tr>
          <tr>
            <td>Cadre fiscal et successoral</td>
            <td>Celui de l'assurance vie, du contrat de capitalisation ou du PER</td>
            <td>Celui du compte-titres ou du PEA</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le choix de l'enveloppe précède donc celui du fonds. Le{" "}
        <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a> met ces cadres côte à
        côte, et{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          notre article sur le choix de l'enveloppe pour un investissement éthique
        </LienArticle>{" "}
        explique dans quel ordre les utiliser selon l'objectif poursuivi.
      </p>

      <h2>Combien coûte réellement un fonds ISR ou un ETF ISR logé dans un contrat ?</h2>
      <p>
        En moyenne, autour de 1,1 % par an pour un ETF actions en gestion libre et de 2,6 % par an
        pour un fonds actions géré activement, une fois les frais du contrat additionnés à ceux du
        fonds, d'après les moyennes 2025 de l'Observatoire des produits d'épargne financière.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poste de frais (moyennes 2025)</th>
            <th>Niveau moyen</th>
            <th>Où le lire</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frais sur versement vers des unités de compte</td>
            <td>0,57 % du versement</td>
            <td>Projet de contrat, conditions générales</td>
          </tr>
          <tr>
            <td>Frais de gestion du contrat sur les unités de compte</td>
            <td>
              0,88 % par an (0,79 % en gestion libre ; 1,08 % en gestion pilotée, profilée ou sous
              mandat)
            </td>
            <td>Note d'information, relevé annuel</td>
          </tr>
          <tr>
            <td>Frais courants des fonds en unités de compte</td>
            <td>
              1,60 % par an (1,80 % pour les fonds actions ; 1,16 % pour les fonds obligataires)
            </td>
            <td>DIC de chaque fonds</td>
          </tr>
          <tr>
            <td>Frais courants des ETF actions en unités de compte</td>
            <td>0,29 % par an</td>
            <td>DIC de chaque ETF</td>
          </tr>
          <tr>
            <td>Frais d'arbitrage en gestion libre</td>
            <td>0,13 % du montant arbitré</td>
            <td>Conditions générales</td>
          </tr>
        </tbody>
      </table>
      <p>
        Ces moyennes sont pondérées par les encours et couvrent tous les contrats, pas les seuls
        supports ISR. Deux postes n'y figurent pas et méritent une question à votre interlocuteur :
        les frais que certains contrats appliquent à chaque investissement ou désinvestissement sur
        un ETF, et la commission de surperformance de certains fonds actifs. Une partie des frais
        d'un fonds actif peut par ailleurs être reversée à l'assureur et au distributeur
        (rétrocessions) ; les ETF n'en versent généralement pas, ce qui peut expliquer en partie
        leur moindre présence dans certaines gammes. La décomposition complète, poste par poste, est
        dans{" "}
        <LienArticle slug="assurance-vie-isr-frais-reels-combien-ca-coute">
          notre article sur les frais réels d'une assurance vie ISR
        </LienArticle>
        .
      </p>
      <h3>Quel écart sur quinze ans entre trois montages ?</h3>
      <div className="callout">
        <p>
          <strong>
            Exemple construit pour illustrer l'effet des frais, à partir de moyennes publiées ; ce
            n'est ni une prévision ni une promesse.
          </strong>{" "}
          Hypothèses : 30 000 € investis en une fois sur un support actions, conservés quinze ans,
          durée cohérente avec un placement en actions ; performance avant frais identique dans les
          trois cas, fixée à 5 % par an par pure convention de calcul, afin d'isoler l'effet des
          frais ; frais annuels constants, retranchés de cette performance, égaux à la somme des
          moyennes 2025 du contrat et du fonds. Ne sont pas comptés : frais sur versement, frais
          d'arbitrage, frais propres aux ETF, prélèvements sociaux et fiscalité. La performance
          réelle sera différente et peut être négative : risque de perte en capital. Les
          performances passées ne préjugent pas des performances futures.
        </p>
      </div>
      <table>
        <thead>
          <tr>
            <th>Montage (hypothèse : 5 % par an avant frais)</th>
            <th>Frais annuels totaux</th>
            <th>Capital après 15 ans</th>
            <th>Manque à gagner dû aux frais</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Sans aucun frais (repère théorique)</td>
            <td>0 %</td>
            <td>62 368 €</td>
            <td>0 €</td>
          </tr>
          <tr>
            <td>ETF actions en gestion libre (0,79 % + 0,29 %)</td>
            <td>1,08 %</td>
            <td>53 408 €</td>
            <td>8 960 €</td>
          </tr>
          <tr>
            <td>Fonds actions actif en gestion libre (0,79 % + 1,80 %)</td>
            <td>2,59 %</td>
            <td>42 880 €</td>
            <td>19 488 €</td>
          </tr>
          <tr>
            <td>Fonds actions actif en gestion pilotée (1,08 % + 1,80 %)</td>
            <td>2,88 %</td>
            <td>41 094 €</td>
            <td>21 274 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Dans cet exemple, l'écart entre l'ETF et le fonds actif, tous deux en gestion libre, atteint
        10 528 € au bout de quinze ans, pour 30 000 € versés. Ce chiffre ne dit pas que l'ETF
        rapportera davantage : il dit que, pour arriver au même résultat, le fonds actif doit
        produire environ 1,5 point de performance avant frais de plus chaque année pendant quinze
        ans. Certains fonds y parviennent sur certaines périodes, d'autres non, et rien ne permet de
        le savoir d'avance. Le surcoût, lui, est connu le jour de la signature. Pour refaire le
        calcul avec vos montants, le <a href="/outils/simulateur">simulateur d'épargne</a> donne des
        ordres de grandeur à partir d'hypothèses que vous fixez ; ses résultats sont des pistes, pas
        des prévisions.
      </p>
      <p>
        Pour Claire, la situation type du début, ce tableau transforme une impression en question
        précise : la gestion pilotée « responsable » que lui suggère sa banque justifie-t-elle
        environ 1,8 point de frais annuels de plus que les deux ETF déjà présents dans son contrat ?
        La réponse dépend de ce que contient le mandat et de ce qu'elle attend d'une délégation.
        Elle seule peut trancher, mais elle le fera désormais avec le prix sous les yeux.
      </p>

      <h2>Quels sont les risques d'un fonds ISR ou d'un ETF ISR en unités de compte ?</h2>
      <p>
        Le premier risque est la perte en capital, exactement comme pour un fonds classique de la
        même classe d'actifs ; s'y ajoutent quelques risques propres à la démarche ISR et au cadre
        de l'assurance.
      </p>
      <ul>
        <li>
          <strong>Risque de marché.</strong> La valeur des parts peut baisser fortement et
          durablement. L'assureur ne garantit pas la valeur des unités de compte.
        </li>
        <li>
          <strong>Risque d'écart avec le marché.</strong> Un fonds qui exclut des secteurs entiers
          ne se comporte pas comme l'indice classique : il peut faire mieux ou moins bien, parfois
          plusieurs années de suite. Plus le filtre est strict, plus l'écart possible est grand.
        </li>
        <li>
          <strong>Risque de concentration.</strong> Un fonds thématique ou très sélectif détient
          moins d'entreprises et moins de secteurs.
        </li>
        <li>
          <strong>Risque lié à l'étiquette.</strong> Un fonds peut perdre son label, changer de
          catégorie SFDR ou de nom. Fin 2022, plusieurs centaines de fonds européens sont passés de
          l'Article 9 à l'Article 8 à l'initiative de leurs sociétés de gestion. Votre support peut
          donc ne plus correspondre à la promesse initiale sans que vous ayez rien fait.
        </li>
        <li>
          <strong>Risque de change.</strong> Un fonds investi hors zone euro subit les variations
          des devises, sauf part couverte.
        </li>
        <li>
          <strong>Risque de déception sur l'impact.</strong> Acheter des actions déjà émises ne
          finance pas directement l'entreprise ; l'effet d'un fonds coté passe surtout par le vote,
          le dialogue et le signal envoyé. Le débat sur l'efficacité respective de l'exclusion et de
          l'engagement n'est pas tranché ; nous en exposons les deux lectures dans{" "}
          <LienArticle slug="engagement-actionnarial-vs-exclusion">
            notre comparatif entre engagement actionnarial et exclusion
          </LienArticle>
          .
        </li>
        <li>
          <strong>Risques propres au contrat.</strong> Les délais d'exécution d'un arbitrage ou d'un
          rachat sont ceux des conditions générales. En cas de défaillance de l'assureur, le Fonds
          de garantie des assurances de personnes intervient dans la limite de 70 000 € par assuré
          et par assureur. Dans des circonstances exceptionnelles, les autorités peuvent limiter
          temporairement certaines opérations sur les contrats.
        </li>
      </ul>
      <p>
        Les limites plus générales de la démarche, y compris celles dont les brochures parlent peu,
        sont rassemblées dans{" "}
        <LienArticle slug="pieges-inconvenients-investissement-ethique">
          notre article sur les pièges et inconvénients de l'investissement éthique
        </LienArticle>
        .
      </p>

      <h2>Quelles sont les alternatives aux fonds et ETF ISR en unités de compte ?</h2>
      <p>
        Sept solutions répondent, selon les cas, mieux que des unités de compte ISR au même besoin :
        le fonds en euros, les ETF détenus en direct, l'immobilier collectif labellisé, les fonds
        obligataires et obligations vertes, la finance solidaire, la gestion pilotée et les titres
        détenus en direct.
      </p>
      <table>
        <thead>
          <tr>
            <th>Alternative</th>
            <th>Ce qu'elle apporte</th>
            <th>Ses limites</th>
            <th>Dans quel cas la regarder ?</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fonds en euros du contrat</td>
            <td>Capital garanti par l'assureur, rendement connu chaque année</td>
            <td>
              Peu de maîtrise sur ce que le fonds finance ; rendement modeste ; garantie parfois
              nette de frais de gestion
            </td>
            <td>Horizon court, refus de toute baisse, poche de sécurité du contrat</td>
          </tr>
          <tr>
            <td>ETF ISR en direct sur un PEA ou un compte-titres</td>
            <td>Un seul étage de frais, choix très large sur un compte-titres</td>
            <td>
              Ordres à passer soi-même ; plus-values imposables sur un compte-titres ; pas le cadre
              successoral de l'assurance vie
            </td>
            <td>Épargnant autonome, objectif de capitalisation à long terme, contrat sans ETF</td>
          </tr>
          <tr>
            <td>Immobilier collectif labellisé (SCPI, SCI ou OPCI en unités de compte)</td>
            <td>Diversification hors des marchés d'actions, revenus potentiels</td>
            <td>
              Frais d'entrée élevés, liquidité limitée, risque de baisse de la valeur des parts
            </td>
            <td>Horizon long, recherche de diversification</td>
          </tr>
          <tr>
            <td>Fonds obligataires ISR et obligations vertes</td>
            <td>
              Variations en général plus limitées que les actions ; fléchage des fonds levés pour
              les obligations vertes
            </td>
            <td>Risque de taux et de défaut ; qualité inégale des cadres d'émission</td>
            <td>Profil prudent ou équilibré, complément d'une poche actions</td>
          </tr>
          <tr>
            <td>
              Finance solidaire (fonds « 90-10 », livrets solidaires, unité de compte solidaire)
            </td>
            <td>Financement direct d'entreprises de l'économie sociale et solidaire</td>
            <td>
              Part solidaire limitée dans les fonds « 90-10 » ; rendement attendu plus faible sur
              cette part
            </td>
            <td>Priorité donnée à l'utilité sociale mesurable</td>
          </tr>
          <tr>
            <td>Gestion pilotée à orientation responsable</td>
            <td>Délégation des choix et des arbitrages</td>
            <td>Frais de contrat plus élevés ; exclusions décidées par le gérant du mandat</td>
            <td>Manque de temps ou d'envie de suivre ses supports</td>
          </tr>
          <tr>
            <td>Actions et obligations détenues en direct</td>
            <td>Maîtrise totale de chaque ligne, aucun frais de fonds</td>
            <td>
              Diversification difficile, temps et compétences nécessaires, risque élevé par ligne
            </td>
            <td>Investisseur expérimenté disposant d'un capital important</td>
          </tr>
        </tbody>
      </table>
      <p>
        Chacune de ces solutions fait l'objet d'un article dédié. Pour l'immobilier,{" "}
        <LienArticle slug="scpi-isr-vs-scpi-classique">
          notre comparatif entre SCPI ISR et SCPI classique
        </LienArticle>{" "}
        précise ce que le label change réellement dans ce secteur. Pour la dette,{" "}
        <LienArticle slug="obligations-vertes-vs-obligations-classiques">
          notre article sur les obligations vertes et les obligations classiques
        </LienArticle>{" "}
        explique le mécanisme de fléchage. Pour la finance solidaire,{" "}
        <LienArticle slug="placement-ethique-solidaire-fonds-90-10-livrets">
          notre guide des fonds « 90-10 » et des livrets solidaires
        </LienArticle>{" "}
        décrit ce que finance la part solidaire. Et si vous débutez avec les ETF en direct,{" "}
        <LienArticle slug="etf-isr-debutants">notre guide de l'ETF ISR pour débutants</LienArticle>{" "}
        détaille la lecture d'un ETF en quatre documents et le choix de l'enveloppe.
      </p>
      <h3>Dans quels cas vaut-il mieux ne pas souscrire d'unités de compte ISR ?</h3>
      <ul>
        <li>
          <strong>Vous aurez besoin de cette somme dans les deux ou trois ans.</strong> Un support
          en actions peut être en baisse au moment où vous devrez vendre.
        </li>
        <li>
          <strong>Vous n'avez pas d'épargne de précaution.</strong> Quelques mois de dépenses sur
          des livrets passent avant tout placement risqué.
        </li>
        <li>
          <strong>Vous remboursez un crédit à la consommation coûteux.</strong> Le rembourser
          rapporte, de façon certaine, le taux du crédit.
        </li>
        <li>
          <strong>Vous ne supporteriez pas de voir votre épargne baisser.</strong> L'étiquette ISR
          n'amortit pas les baisses de marché.
        </li>
        <li>
          <strong>Aucun support du contrat ne respecte vos exclusions.</strong> Mieux vaut changer
          d'enveloppe, ou attendre, que choisir par défaut le fonds le moins éloigné.
        </li>
        <li>
          <strong>Le total des frais dépasse ce que vous jugez raisonnable.</strong> Un contrat
          chargé peut absorber une part importante de la performance espérée d'un support prudent.
        </li>
      </ul>

      <h2>Quelles sont les offres du marché, et comment passer à l'acte ?</h2>
      <p>
        Cinq types d'acteurs distribuent des fonds et ETF ISR en unités de compte ; ils se
        distinguent par la largeur de la gamme, le niveau de frais et l'accompagnement. La
        souscription elle-même suit partout les mêmes étapes réglementaires.
      </p>
      <h3>Qui propose des fonds et ETF ISR en unités de compte ?</h3>
      <table>
        <thead>
          <tr>
            <th>Type d'acteur</th>
            <th>Gamme ISR habituelle</th>
            <th>Frais (tendance générale)</th>
            <th>Accompagnement</th>
            <th>Point de vigilance</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Banque de réseau</td>
            <td>Surtout les fonds de la société de gestion du groupe ; ETF rares</td>
            <td>Souvent dans le haut de la fourchette</td>
            <td>Conseiller en agence</td>
            <td>Demander les supports extérieurs au groupe et leur coût</td>
          </tr>
          <tr>
            <td>Assureur ou mutuelle en direct</td>
            <td>Variable ; certaines mutuelles affichent une orientation responsable marquée</td>
            <td>Variables</td>
            <td>Conseiller salarié ou agent général</td>
            <td>Vérifier fonds par fonds ce que recouvre l'orientation affichée</td>
          </tr>
          <tr>
            <td>Courtier ou contrat en ligne</td>
            <td>Large, avec de nombreux ETF dans certains contrats</td>
            <td>Souvent dans le bas de la fourchette</td>
            <td>Limité ; outils en ligne, parfois gestion pilotée</td>
            <td>Vous faites le tri vous-même ; lire les frais propres aux ETF</td>
          </tr>
          <tr>
            <td>Conseiller en gestion de patrimoine, courtier ou mandataire en assurance</td>
            <td>Large, sur les contrats des assureurs partenaires</td>
            <td>Variables selon le contrat ; rémunération par commissions ou honoraires</td>
            <td>Étude de la situation, suivi dans la durée</td>
            <td>Demander le mode de rémunération et le coût total en euros</td>
          </tr>
          <tr>
            <td>Banque privée</td>
            <td>Large, avec mandats et fonds dédiés ; seuils d'accès élevés</td>
            <td>Négociables selon les montants</td>
            <td>Banquier privé, gestion sous mandat</td>
            <td>Comparer le coût du mandat à celui d'une gestion libre équivalente</td>
          </tr>
        </tbody>
      </table>
      <p>
        Ce tableau décrit des tendances, avec des exceptions dans chaque catégorie : seule la
        documentation du contrat envisagé permet de conclure. Le comparatif détaillé des canaux est
        dans{" "}
        <LienArticle slug="ou-souscrire-assurance-vie-isr-banque-courtier-en-ligne-cgp">
          notre article « Où souscrire une assurance vie ISR : banque, courtier en ligne ou
          conseiller ? »
        </LienArticle>
        .
      </p>
      <h3>Vous avez déjà un contrat : faut-il arbitrer ou en ouvrir un autre ?</h3>
      <p>
        Commencez par le contrat existant. Un arbitrage du fonds actuel vers un support ISR de la
        gamme ne déclenche pas d'imposition et conserve l'antériorité fiscale du contrat. Un nouveau
        contrat ne se justifie que si la gamme actuelle ne contient rien qui vous convienne, ou si
        ses frais sont nettement supérieurs à ceux du marché. Dans ce cas, racheter l'ancien contrat
        pour alimenter le nouveau peut rendre les gains imposables : comparez l'économie de frais
        attendue avec ce coût fiscal avant de décider. Les règles, enveloppe par enveloppe, sont
        détaillées dans{" "}
        <LienArticle slug="passer-epargne-isr-fiscalite-par-enveloppe">
          notre article sur la fiscalité d'un passage à l'ISR
        </LienArticle>
        .
      </p>
      <h3>Les étapes d'une souscription ou d'un arbitrage, dans l'ordre</h3>
      <ol>
        <li>
          <strong>Vous répondez à un questionnaire.</strong> Le distributeur doit recueillir votre
          situation, vos objectifs, votre connaissance des marchés, votre tolérance au risque et vos
          préférences en matière de durabilité. Répondez précisément : ce document fonde le conseil
          qui vous sera donné.{" "}
          <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
            Notre article sur le questionnaire de durabilité
          </LienArticle>{" "}
          explique comment traduire vos exclusions dans les termes du formulaire.
        </li>
        <li>
          <strong>Vous recevez les documents précontractuels.</strong> Le document d'informations
          clés du contrat, la note d'information ou les conditions générales, et pour chaque support
          envisagé son DIC ou son document d'informations spécifiques, ainsi que l'annexe SFDR.
        </li>
        <li>
          <strong>Vous faites écrire le coût total.</strong> Frais sur versement, frais de gestion
          du contrat, frais courants de chaque support, frais d'arbitrage, frais propres aux ETF, en
          pourcentage et en euros.
        </li>
        <li>
          <strong>Vous choisissez la répartition.</strong> Part du fonds en euros, part de chaque
          unité de compte, mode de gestion libre ou pilotée, et éventuellement des versements
          programmés pour entrer progressivement sur les marchés.
        </li>
        <li>
          <strong>Vous rédigez la clause bénéficiaire</strong> s'il s'agit d'une assurance vie ou
          d'un PER assurantiel. Elle détermine qui recevra les capitaux en cas de décès.
        </li>
        <li>
          <strong>Vous signez et versez.</strong> Signature électronique ou papier, versement par
          virement ou prélèvement depuis un compte à votre nom.
        </li>
        <li>
          <strong>L'assureur investit.</strong> Les sommes sont placées sur les supports choisis à
          la date de valorisation prévue par le contrat ; certains contrats les laissent sur un
          support d'attente pendant le délai de renonciation.
        </li>
        <li>
          <strong>Vous contrôlez l'avis d'opération,</strong> puis vous relisez vos supports une
          fois par an : label toujours en vigueur, frais, composition.
        </li>
      </ol>
      <h3>Quels documents faut-il réunir ?</h3>
      <ul>
        <li>Une pièce d'identité en cours de validité.</li>
        <li>Un justificatif de domicile récent.</li>
        <li>Un relevé d'identité bancaire d'un compte à votre nom.</li>
        <li>
          Selon les montants, un justificatif de l'origine des fonds (acte de vente, relevé
          d'épargne, attestation de succession ou de donation), demandé au titre de la lutte contre
          le blanchiment.
        </li>
        <li>Votre numéro fiscal, pour les obligations déclaratives de l'assureur.</li>
        <li>
          Pour un arbitrage sur un contrat existant : votre dernier relevé de situation, afin de
          partir de la répartition réelle.
        </li>
      </ul>
      <h3>Quels délais prévoir, et peut-on changer d'avis ?</h3>
      <p>
        L'ouverture d'un contrat prend de quelques jours à quelques semaines selon le canal et la
        complétude du dossier ; un arbitrage sur un contrat existant s'exécute en général en
        quelques jours ouvrés, selon les conditions générales. Demandez un délai écrit. Après la
        souscription d'une assurance vie ou d'un contrat de capitalisation, vous disposez de 30
        jours calendaires pour renoncer à compter du moment où vous êtes informé de la conclusion du
        contrat, par lettre recommandée ou envoi recommandé électronique ; l'assureur restitue alors
        les sommes versées dans un délai maximal de 30 jours (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15268"
          target="_blank"
          rel="noreferrer"
        >
          fiche de service-public.gouv.fr
        </a>
        ). Un arbitrage, lui, ne bénéficie pas d'un tel délai : une fois exécuté, il ne s'annule que
        par un arbitrage inverse, à la valeur du jour. Le déroulé complet d'une ouverture est décrit
        dans{" "}
        <LienArticle slug="souscrire-assurance-vie-isr-etapes-documents-delais">
          notre article sur les étapes, documents et délais d'une souscription d'assurance vie ISR
        </LienArticle>
        .
      </p>
      <h3>Où demander un avis avant de décider ?</h3>
      <p>
        Trois voies existent. Les sources publiques d'abord : le site de l'AMF et le portail
        Assurance Banque Épargne Info Service expliquent les documents réglementaires sans rien
        vendre. Votre distributeur actuel ensuite, à qui vous pouvez demander par écrit la liste des
        supports labellisés du contrat et le coût total de chacun. Un conseiller enfin, si vous
        souhaitez que l'ensemble de votre situation soit examiné : demandez-lui son statut, son
        numéro d'immatriculation à l'ORIAS, son mode de rémunération et les contrats qu'il
        distribue. Les questions à poser sont listées dans{" "}
        <LienArticle slug="comment-choisir-conseiller-investissement-ethique-questions">
          notre article sur le choix d'un conseiller en investissement éthique
        </LienArticle>
        .
      </p>

      <h2>Vos questions sur les fonds ISR et les ETF ISR en unités de compte</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Fonds ISR ou ETF ISR en unités de compte : ce qu'il faut retenir avant d'acheter</h2>
      <p>
        <strong>L'essentiel.</strong> Un support ISR se choisit en partant de vos exclusions et de
        la gamme de votre contrat, puis en vérifiant la preuve écrite de la promesse et le coût
        total annuel. Le Label ISR et Greenfin apportent un contrôle externe sur des points précis ;
        les mentions Article 8 et Article 9 sont des déclarations à lire dans le détail. Entre un
        ETF et un fonds actif, la performance future est inconnue ; l'écart de frais, lui, est connu
        d'avance. Dans tous les cas, le capital investi en unités de compte n'est pas garanti.
      </p>
      <p>
        <strong>Ce qu'il en coûte de ne rien regarder.</strong> Vous pouvez payer pendant quinze ans
        un point et demi de frais annuels de plus sans savoir ce qu'il finance (environ 10 500 €
        pour 30 000 € dans notre exemple illustratif), ou détenir un fonds dont le nom vous rassure
        et dont le portefeuille contient ce que vous pensiez avoir écarté.
      </p>
      <p>
        <strong>La prochaine étape.</strong> Écrivez vos exclusions, demandez à votre assureur la
        liste des supports labellisés et des ETF de votre contrat, puis passez deux ou trois fonds
        au crible de la liste de contrôle ci-dessus. Si votre contrat ne propose rien de
        satisfaisant,{" "}
        <LienArticle slug="guide-achat-assurance-vie-isr">
          notre guide d'achat de l'assurance vie ISR
        </LienArticle>{" "}
        explique comment comparer les contrats eux-mêmes, et{" "}
        <LienArticle slug="guide-achat-per-isr">notre guide d'achat du PER ISR</LienArticle> fait de
        même pour l'épargne retraite.
      </p>
      <p>
        <strong>Notre rôle.</strong> Ce site est édité par EXP Capital, mandataire d'intermédiaire
        d'assurance (ORIAS n° 25005915). Le cabinet distribue des contrats d'assurance vie, de
        capitalisation et des PER : il est donc juge et partie, et sa rémunération est décrite sur
        la page <a href="/tarifs">tarifs</a>. Si vous souhaitez passer en revue les supports de
        votre contrat ou comparer une proposition, vous pouvez{" "}
        <a href="/contact">prendre rendez-vous</a> ; le premier échange est sans engagement et ne
        constitue pas un conseil personnalisé tant que votre situation n'a pas été étudiée.
      </p>
    </>
  );
}
