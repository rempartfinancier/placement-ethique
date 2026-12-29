import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "groupement-forestier-investissement-gfi-foret-fiscalite-risques",
  title: "Groupement forestier d'investissement : placement responsable ou produit fiscal ?",
  excerpt:
    "Un GFI finance des forêts, rapporte peu et se revend mal. Crédit d'impôt de 25 %, succession, IFI, risques climatiques : pour quel patrimoine il a un sens.",
  readingTime: "19 min",
  category: "Fiscalité",
  date: "2026-12-28",
  tags: [
    "forêt",
    "groupement forestier",
    "GFI",
    "crédit d'impôt",
    "transmission",
    "IFI",
    "risques",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Le capital investi dans un groupement forestier est-il garanti ?",
      a: "Non. La valeur des parts suit celle des forêts détenues, qui peut baisser après une tempête, un incendie, un dépérissement ou une chute du prix du bois. La revente n'est pas assurée non plus : elle suppose un acheteur et, pour un tiers extérieur, l'accord prévu par les statuts. Vous pouvez perdre une partie ou la totalité de la somme placée.",
    },
    {
      q: "Quel est le montant maximal du crédit d'impôt forestier ?",
      a: "Le taux est de 25 % sur une base plafonnée à 6 250 € pour une personne seule et 12 500 € pour un couple soumis à imposition commune, soit au plus 1 562,50 € ou 3 125 € de crédit d'impôt. Ce plafond est commun aux achats de forêts et aux souscriptions de parts, et le crédit entre dans le plafonnement global des niches fiscales de 10 000 €.",
    },
    {
      q: "Combien de temps faut-il conserver ses parts ?",
      a: "Jusqu'au 31 décembre de la huitième année qui suit la souscription pour garder le crédit d'impôt. Une souscription de 2026 vous engage donc jusqu'à fin 2034. Le groupement doit de son côté appliquer un plan de gestion pendant quinze ans. Ces durées fiscales ne garantissent pas que vous trouverez un acheteur à leur terme.",
    },
    {
      q: "Que se passe-t-il si je vends avant la fin de l'engagement ?",
      a: "Le crédit d'impôt est repris : son montant s'ajoute à votre impôt de l'année où l'engagement est rompu. La loi prévoit des exceptions, notamment le licenciement, le décès, certaines invalidités, et la donation des parts si le donataire reprend l'engagement pour la durée restante.",
    },
    {
      q: "Les parts de GFI sont-elles exonérées d'IFI ?",
      a: "Non pour l'exonération des trois quarts réservée aux bois et forêts. La doctrine fiscale publiée au BOFiP l'écarte expressément pour les parts de groupements forestiers dits d'investissement. Demandez à la société de gestion la valeur à déclarer chaque année et la fraction qu'elle considère comme imposable.",
    },
    {
      q: "Faut-il payer beaucoup d'impôt pour profiter du crédit d'impôt ?",
      a: "Non. Il s'agit d'un crédit d'impôt : la part qui dépasse votre impôt vous est remboursée. Le taux est le même pour tous les foyers. En revanche, si vos autres avantages fiscaux atteignent déjà le plafond global de 10 000 €, le crédit forestier ne vous apportera rien de plus.",
    },
    {
      q: "Investir dans un GFI compense-t-il mes émissions de carbone ?",
      a: "Non, pas au sens d'une compensation que vous pourriez revendiquer. Acheter des parts d'un groupement qui détient des forêts déjà plantées ne crée pas de stockage supplémentaire du seul fait de votre argent. Une démarche additionnelle se documente projet par projet, par exemple avec le Label bas-carbone pour des boisements ou des reconstitutions.",
    },
  ],
};

const BOFIP = "https://bofip.impots.gouv.fr/bofip";
const BOFIP_CHAMP = `${BOFIP}/5531-PGP.html`;
const BOFIP_ENGAGEMENTS = `${BOFIP}/9454-PGP.html`;
const BOFIP_CALCUL = `${BOFIP}/5537-PGP.html`;
const BOFIP_SUCCESSION = `${BOFIP}/2237-PGP.html`;
const BOFIP_IFI = `${BOFIP}/11383-PGP.html`;
const BOFIP_REVENUS = `${BOFIP}/3587-PGP.html`;
const BOFIP_CHASSE = `${BOFIP}/1236-PGP.html`;
const BOFIP_PV_FORET = `${BOFIP}/3591-PGP.html`;
const BOFIP_PV_TITRES = `${BOFIP}/6312-PGP.html`;
const BOFIP_CARBONE = `${BOFIP}/1848-PGP.html`;
const RAPPORT_AN = "https://www.assemblee-nationale.fr/dyn/opendata/RINFANR5L16B1178.html";
const RAPPORT_SENAT = "https://www.senat.fr/rap/r21-856/r21-856_mono.html";

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>
            Un placement forestier de long terme, à réserver à une petite part du patrimoine.
          </strong>{" "}
          Un groupement forestier d'investissement (GFI) achète et gère des forêts avec l'argent de
          ses associés. Le revenu est faible et irrégulier, la revente n'est pas garantie et le
          capital peut baisser. La souscription peut ouvrir droit à un crédit d'impôt sur le revenu
          de 25 %, plafonné à 1 562,50 € pour une personne seule et 3 125 € pour un couple, contre
          une conservation des parts d'environ huit ans. Les parts ne bénéficient pas de
          l'exonération d'IFI des forêts. À notre avis, ce placement se défend pour un patrimoine
          déjà pourvu en épargne disponible, qui veut détenir de la forêt pendant dix ans ou plus et
          accepte que l'avantage fiscal soit la partie la plus certaine du gain.
        </p>
      </div>

      <p>
        On vous a présenté des parts de groupement forestier : un actif qu'on peut visiter, des
        arbres qui poussent tout seuls, un impôt allégé et une transmission facilitée. Vous payez
        beaucoup d'impôt, ou vous pensez à vos enfants, et l'idée de financer la forêt vous plaît.
        La difficulté est de séparer ce qui relève de la forêt de ce qui relève de l'argument de
        vente, car la brochure mêle souvent les deux.
      </p>
      <p>
        La réponse tient dans quatre documents : la note d'information du groupement, ses statuts,
        son plan de gestion forestière et le dernier rapport annuel. Les règles fiscales citées ici
        sont celles en vigueur au 28 décembre 2026.
      </p>

      <h2>Qu'est-ce qu'un groupement forestier d'investissement ?</h2>
      <p>
        Un groupement forestier est une société civile dont l'objet est de constituer, d'améliorer
        et de gérer des massifs forestiers. Sa durée ne dépasse pas 99 ans et son capital est divisé
        en parts d'intérêt, qui ne sont pas des titres négociables : le{" "}
        <a href={BOFIP_CHAMP} target="_blank" rel="noreferrer">
          BOFiP
        </a>{" "}
        précise qu'elles ne peuvent être cédées à un tiers étranger au groupement qu'avec
        l'autorisation prévue par les statuts. Beaucoup de groupements sont familiaux et ne
        cherchent aucun investisseur extérieur.
      </p>
      <p>
        Le groupement forestier devient « d'investissement » quand il lève des capitaux auprès
        d'investisseurs pour les placer selon une politique définie par lui ou par sa société de
        gestion (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039261863"
          target="_blank"
          rel="noreferrer"
        >
          article L. 331-4-1 du code forestier
        </a>
        ). Il est alors un fonds d'investissement alternatif, avec un actif composé de bois, de
        forêts et de liquidités, et les plans de gestion de ses forêts sont approuvés par
        l'assemblée des associés. Avant d'offrir ses parts au public, il doit établir une note
        d'information visée par l'Autorité des marchés financiers, et la première offre suppose que
        la société de gestion soit agréée et que les experts forestiers soient acceptés (
        <a
          href="https://www.amf-france.org/en/eli/fr/aai/amf/rg/article/422-192/20191122/notes"
          target="_blank"
          rel="noreferrer"
        >
          article 422-192 du règlement général de l'AMF
        </a>
        ). Le visa porte sur l'information donnée. Il ne dit rien de la qualité des forêts ni du
        rendement à venir. Certaines offres réservées à un cercle restreint échappent à cette
        obligation, ce que la documentation doit indiquer.
      </p>

      <h3>GFI, groupement forestier familial ou forêt en direct</h3>
      <p>
        Acheter une forêt en direct vous donne la maîtrise des coupes, des essences et de la vente,
        avec la charge qui va avec : trouver la parcelle, la faire estimer, rédiger ou suivre un
        plan de gestion, payer les travaux, assurer. Votre argent est alors concentré sur un seul
        massif, donc sur un seul risque de tempête ou de feu.
      </p>
      <table>
        <thead>
          <tr>
            <th>Point à décider</th>
            <th>Forêt en direct</th>
            <th>Groupement forestier d'investissement</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Qui décide des coupes</td>
            <td>Vous, dans le cadre du plan de gestion</td>
            <td>La gérance ; les associés approuvent les plans de gestion</td>
          </tr>
          <tr>
            <td>Répartition du risque</td>
            <td>Un massif, parfois quelques parcelles</td>
            <td>Plusieurs forêts, à vérifier dans le rapport annuel</td>
          </tr>
          <tr>
            <td>Frais</td>
            <td>Notaire, expert, gestionnaire forestier, travaux</td>
            <td>Frais de souscription et de gestion prélevés par la société</td>
          </tr>
          <tr>
            <td>Revente</td>
            <td>Vente du terrain, délai variable</td>
            <td>Cession de parts, sans acheteur garanti</td>
          </tr>
          <tr>
            <td>IFI</td>
            <td>Exonération possible des trois quarts, sous conditions</td>
            <td>Pas d'exonération des trois quarts</td>
          </tr>
        </tbody>
      </table>

      <h2>D'où vient le rendement d'une forêt, et pourquoi est-il faible ?</h2>
      <p>Il vient de trois sources, qui ne tombent pas au même rythme.</p>
      <p>
        Les coupes de bois sont la première source de recettes. Un arbre met des décennies à
        atteindre sa dimension d'exploitation : selon l'âge des peuplements, une forêt peut vendre
        beaucoup une année et presque rien les trois suivantes. Un groupement jeune, planté
        récemment, dépense en travaux avant de récolter. La chasse apporte un loyer, souvent plus
        régulier mais modeste, lorsque le droit est loué. La valeur du foncier et du bois sur pied,
        enfin, peut monter ou descendre ; vous n'en profitez qu'en revendant vos parts, au prix
        qu'un acheteur accepte.
      </p>
      <p>
        La faiblesse du revenu est connue des pouvoirs publics. Un{" "}
        <a href={RAPPORT_SENAT} target="_blank" rel="noreferrer">
          rapport du Sénat sur les feux de forêt
        </a>{" "}
        la cite parmi les raisons pour lesquelles les forêts sont peu assurées. Elle s'explique par
        la lenteur de la pousse, par le coût des travaux de renouvellement et par un prix du bois
        que ni le groupement ni vous ne fixez.
      </p>
      <p>
        Vous ne trouverez ici aucun taux de rendement attendu. Quand une documentation en affiche
        un, lisez sur quelle période il est calculé, s'il est net de tous les frais, et s'il repose
        sur des revenus distribués ou sur la revalorisation de la part par expertise. Une
        revalorisation d'expert reste un chiffre sur le papier tant que personne n'a acheté. Les
        performances passées ne préjugent pas des performances futures.
      </p>

      <h2>Quels frais, et que pèsent-ils sur un placement peu rentable ?</h2>
      <p>
        Comptez des frais à l'entrée et des frais chaque année. Les montants varient d'un groupement
        à l'autre et figurent dans la note d'information et les statuts. À l'entrée, la commission
        de souscription rémunère la recherche des forêts et la distribution ; elle est parfois
        incluse dans le prix de la part, ce qui la rend moins visible. Chaque année, la société de
        gestion prélève ses honoraires sur les actifs ou sur les recettes, auxquels s'ajoutent
        l'expertise, les travaux, les assurances et les impôts fonciers. À la sortie, une commission
        de cession peut s'appliquer.
      </p>
      <p>
        Le poids de ces frais se mesure en les rapportant au revenu. Sur une forêt qui dégage
        quelques euros de recettes pour cent euros investis, un point de frais annuels emporte une
        part considérable de ce que vous auriez touché. Une commission d'entrée de 10 %, chiffre que
        nous prenons plus bas comme hypothèse, signifie que 90 € seulement travaillent quand vous en
        versez 100 : il faut une hausse d'environ 11 % de la valeur des forêts pour retrouver votre
        mise.
      </p>
      <p>
        La question à poser est simple : sur les trois derniers exercices, quel montant total la
        société de gestion a-t-elle perçu, et quel montant a été distribué aux associés ?
      </p>

      <h2>Peut-on revendre ses parts de GFI quand on le souhaite ?</h2>
      <p>
        Non. Il n'existe pas de cotation quotidienne. Vendre suppose qu'un acheteur se présente,
        parmi les associés ou à l'occasion d'une nouvelle souscription, ou que le groupement dispose
        d'un mécanisme de retrait décrit dans ses statuts, qui peut être suspendu faute de
        trésorerie. Le délai peut se compter en mois ou en années, et le prix proposé peut être
        inférieur à la valeur d'expertise.
      </p>
      <p>
        La valeur affichée suit un calendrier lent. Le{" "}
        <a
          href="https://www.amf-france.org/en/eli/fr/aai/amf/rg/article/422-249-4/20251227/notes"
          target="_blank"
          rel="noreferrer"
        >
          règlement général de l'AMF
        </a>{" "}
        impose à la société de gestion de l'établir à la clôture de chaque exercice, à partir d'une
        estimation des forêts par des experts forestiers indépendants. Cette expertise est
        actualisée tous les trois ans, sauf événement exceptionnel, et chaque propriété est
        expertisée de nouveau au moins tous les quinze ans. Entre deux actualisations, la valeur
        inscrite peut s'écarter du prix qu'obtiendrait une vente.
      </p>
      <p>
        N'y placez que de l'argent dont vous n'aurez pas besoin pendant au moins dix ans. Les
        projets à date fixe, comme des études ou un achat immobilier, relèvent d'autres supports.
      </p>

      <h2>Quels risques pèsent sur une forêt ?</h2>
      <p>
        La tempête couche en une nuit des arbres qui devaient être vendus dans vingt ans ; le bois
        tombé arrive en masse sur le marché et se vend moins cher. L'incendie détruit le peuplement
        et impose de replanter, avec des années sans recette. La sécheresse affaiblit les arbres,
        puis les insectes et les champignons achèvent le travail : les scolytes sur les épicéas en
        sont l'exemple le plus connu.
      </p>
      <p>
        Ces phénomènes se sont aggravés. Un{" "}
        <a href={RAPPORT_AN} target="_blank" rel="noreferrer">
          rapport d'information de l'Assemblée nationale
        </a>{" "}
        de 2023 relève une mortalité annuelle moyenne de 11,4 millions de mètres cubes de bois sur
        la période 2012-2020, en hausse de 54 % par rapport à 2005-2013. Une essence adaptée au
        climat d'aujourd'hui ne le sera pas forcément à celui qui régnera quand elle arrivera à
        maturité. Le prix du bois ajoute son propre aléa, car une crise sanitaire régionale fait
        affluer les grumes et casse les cours.
      </p>

      <h3>L'assurance couvre-t-elle ces risques ?</h3>
      <p>
        En partie. Des contrats couvrent la tempête et l'incendie, mais la diffusion reste limitée :
        le rapport du Sénat cité plus haut évaluait en 2022 à environ 800 000 hectares la surface
        assurée, tous types de garanties confondus, et notait qu'aucun assureur ne proposait alors
        de couvrir les risques sanitaires. Demandez quelle surface du groupement est assurée, contre
        quoi, avec quelle franchise et quel plafond. Les propriétaires forestiers peuvent aussi
        constituer une réserve sur un compte d'investissement forestier et d'assurance (CIFA),
        alimenté par les produits des coupes et destiné à la reconstitution après sinistre ; la note
        annuelle doit dire si le groupement en détient un.
      </p>

      <h2>Quels avantages fiscaux, à quelles conditions ?</h2>

      <h3>Le crédit d'impôt sur le revenu de 25 %</h3>
      <p>
        Le dispositif en vigueur est le crédit d'impôt de l'article 200 quindecies du code général
        des impôts, parfois appelé DEFI Forêt. Il couvre les souscriptions et les achats en
        numéraire de parts de groupements forestiers réalisés jusqu'au 31 décembre 2027 par des
        contribuables domiciliés en France. Son taux est de 25 %, et la base est retenue dans la
        limite de 6 250 € pour une personne seule et 12 500 € pour un couple soumis à imposition
        commune, achats de forêts et souscriptions confondus (
        <a href={BOFIP_CALCUL} target="_blank" rel="noreferrer">
          BOFiP, calcul et remise en cause
        </a>
        ). Il s'impute sur l'impôt de l'année de la souscription, pour les sommes versées au 31
        décembre, et l'excédent éventuel est remboursé. Il est soumis à la réglementation européenne
        sur les aides dites de minimis.
      </p>
      <p>
        La loi de finances pour 2027, adoptée le 18 décembre 2026 et pas encore promulguée au 28
        décembre, ne change dans son{" "}
        <a
          href="https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire"
          target="_blank"
          rel="noreferrer"
        >
          texte provisoire
        </a>{" "}
        ni ce taux, ni ces plafonds, ni l'échéance de fin 2027.
      </p>
      <p>
        Le crédit entre dans le{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F31179"
          target="_blank"
          rel="noreferrer"
        >
          plafonnement global des avantages fiscaux
        </a>
        , fixé à 10 000 € par foyer. Si l'emploi à domicile et un investissement locatif consomment
        déjà cette enveloppe, la souscription forestière ne réduira plus rien.
      </p>
      <p>
        Les textes parlent de groupements forestiers sans traiter à part les groupements
        d'investissement. Avant de verser, faites écrire dans la note d'information ou par la
        société de gestion que la souscription proposée ouvre droit à ce crédit d'impôt, et demandez
        l'engagement que le groupement remettra à l'administration. Méfiez-vous aussi des documents
        qui citent encore l'ancienne réduction d'impôt de l'article 199 decies H, ou une réduction
        de 18 % au titre de l'investissement dans les PME : ce second régime a ses propres
        conditions, et le texte qui le justifierait doit vous être indiqué.
      </p>

      <h3>Les engagements de conservation et la sortie anticipée</h3>
      <p>
        Vous vous engagez à garder la totalité de vos parts jusqu'au 31 décembre de la huitième
        année qui suit la souscription. Le groupement s'engage à appliquer pendant quinze ans un
        plan simple de gestion agréé, ou un règlement type de gestion, sur l'ensemble de ses
        terrains. Si aucun document n'est agréé au moment où vous souscrivez, il a trois ans pour en
        obtenir un (
        <a href={BOFIP_ENGAGEMENTS} target="_blank" rel="noreferrer">
          BOFiP, engagements
        </a>
        ).
      </p>
      <p>
        Si vous ou le groupement rompez l'engagement, le crédit d'impôt est repris : il s'ajoute à
        votre impôt de l'année de la rupture. Une vente à la cinquième année, même subie, coûte donc
        le remboursement de l'avantage. La loi épargne le licenciement, le décès et certaines
        invalidités du contribuable ou de son conjoint. Une donation des parts conserve le crédit si
        le donataire reprend l'engagement pour la durée restante. La défaillance du groupement,
        elle, vous atteint aussi : c'est une raison de vérifier son plan de gestion et son
        ancienneté.
      </p>

      <h3>Donation et succession : une exonération partielle à faire confirmer</h3>
      <p>
        Les parts de groupements forestiers peuvent être exonérées de droits de donation et de
        succession à hauteur des trois quarts de leur valeur, pour la seule fraction qui correspond
        aux bois, aux forêts et aux sommes placées sur un CIFA. La trésorerie et les placements
        financiers du groupement restent taxés normalement (
        <a href={BOFIP_SUCCESSION} target="_blank" rel="noreferrer">
          BOFiP, mutations à titre gratuit
        </a>
        , articles 793 et suivants du CGI).
      </p>
      <p>
        Il faut un certificat de la direction départementale des territoires, un engagement du
        groupement d'appliquer pendant trente ans une gestion durable et, pour des parts achetées,
        une détention de plus de deux ans par le donateur ou le défunt. Chaque nouvelle transmission
        exonérée fait courir un nouveau délai de trente ans. En cas de manquement, les droits
        économisés sont rappelés avec un droit supplémentaire de 30 %, 20 % ou 10 % de la réduction
        selon que le manquement est constaté avant la dixième, la vingtième ou la trentième année,
        plus les intérêts de retard.
      </p>
      <p>
        Exemple pédagogique : des parts valant 100 000 €, adossées à 90 % à des forêts. La fraction
        forestière de 90 000 € n'est retenue que pour 22 500 €, les 10 000 € restants le sont en
        entier. La base taxable passe de 100 000 € à 32 500 €, avant les abattements personnels
        entre donateur et bénéficiaire.
      </p>
      <p>
        Un point mérite une vérification. Le BOFiP relatif aux droits de succession vise les
        groupements forestiers sans mentionner les groupements d'investissement, alors que celui
        relatif à l'IFI les écarte expressément. Demandez à votre notaire une confirmation écrite
        pour le groupement précis avant de construire une transmission sur cet avantage. Pour les
        autres outils, lisez{" "}
        <LienArticle slug="donation-transmission-coherence-valeurs">
          transmettre en cohérence avec ses valeurs
        </LienArticle>
        , qui traite les abattements et les clauses.
      </p>

      <h3>IFI : pas d'exonération des trois quarts pour un GFI</h3>
      <p>
        Les bois, les forêts et les parts de groupements forestiers classiques peuvent n'entrer dans
        l'impôt sur la fortune immobilière que pour le quart de leur valeur. Le{" "}
        <a href={BOFIP_IFI} target="_blank" rel="noreferrer">
          BOFiP
        </a>{" "}
        exclut de cette faveur les parts des groupements forestiers dits d'investissement, dont la
        valeur entre dans le patrimoine imposable dans les conditions de droit commun. Si l'argument
        de l'IFI vous a été présenté pour un GFI, demandez sur quel texte il repose. Le détail des
        lignes à déclarer figure dans notre article sur{" "}
        <LienArticle slug="ifi-impot-fortune-immobiliere-scpi-assurance-vie-placements">
          les placements qui entrent dans l'IFI
        </LienArticle>
        .
      </p>

      <h3>Comment sont imposés les revenus et la revente ?</h3>
      <p>
        Un groupement qui n'a pas opté pour l'impôt sur les sociétés est transparent : vous déclarez
        votre quote-part. Pour les coupes de bois, le bénéfice agricole imposable est un forfait
        égal au revenu cadastral des bois, sans rapport avec le prix des ventes de l'année (
        <a href={BOFIP_REVENUS} target="_blank" rel="noreferrer">
          BOFiP, exploitations forestières
        </a>
        ). Il se reporte sur la déclaration n° 2042 C PRO. La location du droit de chasse relève en
        principe des{" "}
        <a href={BOFIP_CHASSE} target="_blank" rel="noreferrer">
          revenus fonciers
        </a>
        , et les placements de trésorerie suivent leur propre régime. Demandez chaque année au
        groupement le relevé des montants à reporter.
      </p>
      <p>
        À la revente, un associé qui n'exploite pas lui-même relève du régime des plus-values des
        particuliers. La plus-value bénéficie des{" "}
        <a href={BOFIP_PV_TITRES} target="_blank" rel="noreferrer">
          abattements pour durée de détention
        </a>{" "}
        applicables aux titres de sociétés à prépondérance immobilière, avec pour l'immobilier une
        exonération d'impôt sur le revenu après 22 ans et de prélèvements sociaux après 30 ans (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10864"
          target="_blank"
          rel="noreferrer"
        >
          service-public
        </a>
        , prélèvements sociaux de 17,2 %). L'administration admet en plus un abattement de 10 € par
        hectare et par année de détention, à proportion de vos droits, qui réduit l'impôt sur le
        revenu seulement (
        <a href={BOFIP_PV_FORET} target="_blank" rel="noreferrer">
          BOFiP, cessions forestières
        </a>
        ).
      </p>

      <h2>Une forêt est-elle forcément un placement responsable ?</h2>
      <p>
        Non. La forêt peut être conduite de façons très différentes, et le mot « durable » recouvre
        d'abord des obligations administratives. Le plan simple de gestion est un document agréé qui
        programme les coupes et les travaux. Il prouve qu'une gestion est prévue et contrôlée. Il
        peut programmer une coupe rase, c'est-à-dire l'abattage de tous les arbres d'une parcelle.
      </p>
      <p>
        La futaie régulière réunit sur une parcelle des arbres d'âge voisin, éclaircis
        périodiquement puis récoltés. La futaie irrégulière mélange les âges, les essences et les
        tailles, prélève par touches et maintient un couvert continu. Le{" "}
        <a href={RAPPORT_AN} target="_blank" rel="noreferrer">
          rapport de l'Assemblée nationale
        </a>{" "}
        juge que ce couvert préserve la fraîcheur et la qualité des sols, et note qu'il demande
        davantage d'interventions. Il cite aussi le mélange des essences et la baisse de la densité
        des peuplements parmi les moyens d'adapter la forêt au climat. La coupe rase reste le sujet
        le plus disputé de la politique forestière, et il existe des situations, après un
        dépérissement massif par exemple, où un forestier la juge nécessaire.
      </p>

      <h3>Que garantissent les certifications PEFC et FSC ?</h3>
      <p>
        PEFC et FSC sont les deux certifications forestières les plus reconnues. Elles attestent le
        respect d'un référentiel contrôlé en forêt. Une forêt certifiée peut connaître des coupes
        rases : le même rapport décrivait en 2023 des seuils PEFC de 2 hectares sur les pentes
        fortes et les zones sensibles et de 5 hectares ailleurs, portés à 10 lorsque la coupe est
        inscrite au document de gestion, des seuils que des associations jugent trop élevés. Les
        référentiels évoluent ; demandez la version appliquée et le numéro de certificat, puis
        vérifiez-le auprès de l'organisme.
      </p>

      <h3>Ce qu'un souscripteur peut vérifier</h3>
      <table>
        <thead>
          <tr>
            <th>Ce que vous cherchez</th>
            <th>Où le trouver</th>
            <th>Signal d'alerte</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Mode de sylviculture et surface des coupes rases prévues</td>
            <td>Plans simples de gestion, programme des coupes</td>
            <td>Plans non communiqués aux candidats souscripteurs</td>
          </tr>
          <tr>
            <td>Essences, part des monocultures, âge des peuplements</td>
            <td>Rapport annuel, expertises forestières</td>
            <td>Un seul massif ou une seule essence dominante</td>
          </tr>
          <tr>
            <td>Certification effective</td>
            <td>Numéro de certificat PEFC ou FSC</td>
            <td>Mention « géré durablement » sans certificat ni référentiel</td>
          </tr>
          <tr>
            <td>Dégâts de gibier, dépérissements, reboisements</td>
            <td>Rapports des trois dernières années</td>
            <td>Aucun sinistre évoqué sur plusieurs exercices, sans explication</td>
          </tr>
          <tr>
            <td>Assurance</td>
            <td>Note d'information et comptes</td>
            <td>Surfaces assurées non précisées</td>
          </tr>
        </tbody>
      </table>

      <h2>Acheter des parts de forêt compense-t-il du carbone ?</h2>
      <p>
        Les forêts métropolitaines absorbent environ 31 millions de tonnes de CO2 par an, selon le
        rapport parlementaire de 2023, et ce puits s'affaiblit avec la mortalité des arbres. Votre
        souscription a un effet plus limité que la formule « investir dans un puits de carbone » ne
        le suggère. Racheter une forêt existante change son propriétaire, et le carbone stocké y
        était déjà. Il y a un gain supplémentaire lorsque l'argent finance un boisement, la
        reconstitution d'un peuplement dégradé ou une gestion qui stocke davantage qu'auparavant, et
        lorsque cet écart est mesuré.
      </p>
      <p>
        Le{" "}
        <a href={BOFIP_CARBONE} target="_blank" rel="noreferrer">
          Label bas-carbone
        </a>{" "}
        reconnaît des projets forestiers de ce type. Si un groupement avance un bénéfice climatique,
        demandez le projet labellisé, les tonnes concernées et qui peut les revendiquer : des
        réductions déjà cédées à une entreprise ne sont pas les vôtres. Un incendie peut par
        ailleurs rendre à l'atmosphère ce qui avait été stocké.
      </p>

      <h2>GFI, SCPI ou fonds en assurance vie : lequel pour votre projet ?</h2>
      <table>
        <thead>
          <tr>
            <th>Critère</th>
            <th>GFI</th>
            <th>SCPI</th>
            <th>Fonds (unité de compte) en assurance vie</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ce que vous financez</td>
            <td>Des forêts</td>
            <td>Des immeubles loués</td>
            <td>Des actions, des obligations ou d'autres actifs selon le fonds</td>
          </tr>
          <tr>
            <td>Source du revenu</td>
            <td>Coupes, chasse, revalorisation</td>
            <td>Loyers, revalorisation</td>
            <td>Cours des titres, dividendes, coupons</td>
          </tr>
          <tr>
            <td>Régularité</td>
            <td>Faible</td>
            <td>Distributions régulières en général, sans garantie</td>
            <td>Variable selon les marchés</td>
          </tr>
          <tr>
            <td>Revente</td>
            <td>Difficile, sans garantie de délai</td>
            <td>Possible mais parfois longue</td>
            <td>Rachat en général rapide</td>
          </tr>
          <tr>
            <td>Avantage à l'entrée</td>
            <td>Crédit d'impôt de 25 %, plafonné, sous conditions</td>
            <td>Aucun dans le cas courant</td>
            <td>Aucun à l'entrée</td>
          </tr>
          <tr>
            <td>Transmission</td>
            <td>Exonération partielle possible, à confirmer</td>
            <td>Droit commun hors enveloppe</td>
            <td>Régime propre à l'assurance vie</td>
          </tr>
          <tr>
            <td>IFI</td>
            <td>Sans exonération des trois quarts</td>
            <td>Part immobilière imposable</td>
            <td>Part immobilière imposable pour certaines unités de compte</td>
          </tr>
          <tr>
            <td>Risque de perte en capital</td>
            <td>Oui</td>
            <td>Oui</td>
            <td>Oui</td>
          </tr>
        </tbody>
      </table>
      <p>
        La SCPI répond mieux à un besoin de revenu, et notre{" "}
        <LienArticle slug="guide-achat-scpi-isr">guide d'achat des SCPI ISR</LienArticle> donne la
        méthode pour les comparer. L'assurance vie convient à qui veut garder son argent accessible
        et préparer une transmission avec une clause bénéficiaire ; ses règles sont détaillées dans{" "}
        <LienArticle slug="fiscalite-assurance-vie-rachat-abattement-succession">
          la fiscalité des rachats et de la succession
        </LienArticle>
        . Le GFI ne se justifie que si vous voulez de la forêt en tant que telle.
      </p>

      <h2>Pour quel patrimoine, et quelle part y consacrer ?</h2>
      <p>
        À notre avis, un placement forestier peu liquide ne devrait pas dépasser 5 % du patrimoine
        financier. Le crédit d'impôt plafonne à 6 250 € de base pour une personne seule et 12 500 €
        pour un couple : au-delà, vous investissez sans avantage à l'entrée. À ces montants, la
        règle des 5 % suppose un patrimoine financier d'au moins 125 000 € pour une personne seule
        et 250 000 € pour un couple. En dessous, rien n'interdit de souscrire moins, mais les frais
        fixes et l'illiquidité pèsent plus lourd.
      </p>
      <p>Le GFI a un sens si vous réunissez ces conditions :</p>
      <ul>
        <li>une épargne de précaution disponible et des projets proches déjà financés ;</li>
        <li>un horizon d'au moins dix ans, idéalement lié à une transmission ;</li>
        <li>de la marge sous le plafond global des niches si vous visez le crédit d'impôt ;</li>
        <li>l'envie de suivre la gestion forestière, documents à l'appui.</li>
      </ul>
      <p>
        Il vaut mieux renoncer dans les cas suivants. Vous cherchez un revenu pour compléter une
        pension : les coupes ne tombent pas à date fixe. Vous pourriez avoir besoin de la somme
        avant huit ans : la revente est incertaine et l'avantage serait repris. Vous achetez pour
        réduire votre IFI : le GFI n'ouvre pas l'exonération. Vous souscrivez fin décembre sans
        avoir lu la note d'information, pour le seul crédit d'impôt : un avantage de quelques
        milliers d'euros ne compense pas une forêt mal choisie et des frais élevés. Le même
        raisonnement vaut pour les{" "}
        <LienArticle slug="dispositifs-fiscaux-demarche-ethique">
          autres dispositifs fiscaux à coloration responsable
        </LienArticle>{" "}
        et, avec un risque d'une autre nature, pour le{" "}
        <LienArticle slug="girardin-industriel-placement-ethique-ou-defiscalisation">
          Girardin industriel
        </LienArticle>
        .
      </p>

      <h2>Cas chiffré : un couple place 12 500 € pendant dix ans</h2>
      <p>
        Ces chiffres sont une illustration que nous avons construite, sans lien avec un groupement
        existant. Le couple verse 12 500 € une année donnée. Nous supposons 10 % de frais d'entrée
        inclus dans ce prix, soit 11 250 € investis dans les actifs, un revenu annuel net de tous
        frais de gestion égal à 1 % de ces 11 250 €, sauf après sinistre, et une revente au bout de
        dix ans à la valeur des actifs, sans décote ni frais de sortie. Cette dernière hypothèse est
        favorable. Le couple remplit les conditions du crédit d'impôt, sous le plafond global. Les
        impôts sur les revenus et sur la plus-value sont laissés de côté, et les euros ne sont pas
        corrigés de l'inflation.
      </p>
      <table>
        <thead>
          <tr>
            <th>Scénario sur dix ans</th>
            <th>Valeur à la revente</th>
            <th>Revenus cumulés</th>
            <th>Résultat sans crédit d'impôt</th>
            <th>Résultat avec 3 125 € de crédit</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Forêts revalorisées de 1 % par an</td>
            <td>12 427 €</td>
            <td>1 125 €</td>
            <td>+ 1 052 €</td>
            <td>+ 4 177 €</td>
          </tr>
          <tr>
            <td>Valeur stable</td>
            <td>11 250 €</td>
            <td>1 125 €</td>
            <td>- 125 €</td>
            <td>+ 3 000 €</td>
          </tr>
          <tr>
            <td>Sinistre : valeur en baisse de 20 %, revenu réduit de moitié</td>
            <td>9 000 €</td>
            <td>562 €</td>
            <td>- 2 938 €</td>
            <td>+ 188 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Avec des forêts stables, les frais d'entrée absorbent à eux seuls plus que les dix années de
        revenus : sans crédit d'impôt, le couple perd 125 €. La plus grande part du résultat positif
        vient du crédit de 3 125 €, et il est acquis seulement si les engagements tiennent. S'il
        revend à la cinquième année dans le scénario stable, il récupère 11 250 € et 562 € de
        revenus, rend le crédit et perd 688 €, à supposer qu'il trouve un acheteur au prix
        d'expertise. Le risque de perte en capital peut dépasser ces scénarios.
      </p>

      <h2>Quelles questions poser avant de souscrire ?</h2>
      <p>Posez-les par écrit, et attendez des réponses écrites avant de verser.</p>
      <ol>
        <li>
          Le groupement est-il un GFI, avec une note d'information visée par l'AMF, et quelle
          société de gestion agréée le gère ?
        </li>
        <li>
          La souscription ouvre-t-elle droit au crédit d'impôt de l'article 200 quindecies, et quel
          engagement le groupement prend-il ?
        </li>
        <li>Quel est le total des frais à l'entrée, chaque année et à la sortie ?</li>
        <li>Qu'a distribué le groupement sur les trois derniers exercices ?</li>
        <li>Combien de demandes de retrait ou de cession sont en attente, et depuis quand ?</li>
        <li>
          Où sont les forêts, quelles essences, quel âge, quelles coupes prévues sur dix ans, quelle
          surface en coupe rase ?
        </li>
        <li>Quelle surface est assurée, et contre quels risques ?</li>
        <li>
          Pour une transmission : le notaire confirme-t-il l'exonération partielle pour ce
          groupement ?
        </li>
      </ol>
      <p>
        Une société qui répond à ces questions, documents à l'appui, donne une base de travail.
        Celle qui répond par une plaquette et une date limite de souscription vous renseigne aussi.
      </p>

      <h2>Vos questions sur les groupements forestiers d'investissement</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Choisir la forêt d'abord, puis compter l'avantage fiscal</h2>
      <p>
        Un GFI peut financer une forêt bien conduite et alléger un peu l'impôt d'un foyer qui
        accepte d'attendre. Jugez d'abord les forêts, les frais et les conditions de sortie ; le
        crédit d'impôt vient ensuite. Signer en fin d'année sans ce travail expose à payer des frais
        élevés pour une part difficile à revendre, et à rendre l'avantage si la vie oblige à sortir.
      </p>
      <p>
        Pour situer ce placement dans l'ensemble de votre épargne, commencez par{" "}
        <LienArticle slug="allocation-actifs-construire-portefeuille-responsable">
          l'allocation d'un portefeuille responsable
        </LienArticle>
        , qui fixe ce qui doit rester disponible avant d'envisager un actif bloqué. Vous pouvez
        aussi <a href="/contact">échanger avec un conseiller</a> d'EXP Capital lors d'un premier
        rendez-vous gratuit, avec la note d'information en main.
      </p>
      <p>
        <em>
          Cet article est informatif. L'investissement forestier comporte un risque de perte en
          capital et de liquidité. Les règles, taux et plafonds cités sont ceux connus au 28
          décembre 2026 et peuvent évoluer.
        </em>
      </p>
    </>
  );
}
