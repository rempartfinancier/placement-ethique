import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "reserve-hereditaire-quotite-disponible-donner-selon-ses-valeurs",
  title: "Réserve héréditaire et quotité disponible : que donner ?",
  excerpt:
    "La moitié, le tiers ou le quart selon le nombre d'enfants : calcul de la quotité disponible, donations, conjoint, assurance vie et cas chiffré.",
  readingTime: "22 min",
  category: "Transmission",
  date: "2026-12-26",
  tags: [
    "réserve héréditaire",
    "quotité disponible",
    "donation",
    "donation-partage",
    "succession",
    "donation au dernier vivant",
    "assurance vie",
  ],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Peut-on déshériter un enfant en France ?",
      a: "Non, lorsque la loi française s'applique à la succession : chaque enfant a droit à une part minimale, la réserve héréditaire. Vous pouvez en revanche l'avantager moins que les autres, en attribuant la quotité disponible à quelqu'un d'autre. L'enfant qui reçoit moins que sa réserve dispose d'une action pour obtenir une indemnité ; il peut aussi choisir de ne pas l'exercer.",
    },
    {
      q: "Quelle est la quotité disponible avec deux enfants ?",
      a: "Un tiers. Les deux enfants se partagent une réserve égale aux deux tiers, soit un tiers chacun. Ce tiers disponible se calcule sur les biens existants au décès, dettes déduites, augmentés des donations faites de votre vivant.",
    },
    {
      q: "Les donations de plus de quinze ans comptent-elles dans la réserve ?",
      a: "Oui. Le délai de quinze ans est une règle fiscale, qui porte sur les abattements et les tranches du barème. Pour vérifier que la réserve est respectée, le notaire réintègre en principe toutes les donations, quelle que soit leur date.",
    },
    {
      q: "Une donation qui dépasse la quotité disponible est-elle nulle ?",
      a: "Non, elle reste valable et elle est réductible. L'héritier réservataire lésé peut réclamer une indemnité au bénéficiaire, dans un délai de cinq ans à compter de l'ouverture de la succession, ou de deux ans à compter de la découverte de l'atteinte, sans dépasser dix ans après le décès. Sans demande de sa part, la donation s'exécute telle quelle.",
    },
    {
      q: "Peut-on léguer toute sa fortune à son conjoint ?",
      a: "Sans enfant, oui, par testament ou donation au dernier vivant, sous réserve du droit de retour des parents sur les biens qu'ils vous avaient donnés. Avec des enfants, le conjoint peut recevoir au maximum, selon son choix et ce que prévoit l'acte, l'usufruit de tout, un quart en pleine propriété et trois quarts en usufruit, ou la quotité disponible en pleine propriété.",
    },
    {
      q: "L'assurance vie permet-elle d'avantager librement une personne ?",
      a: "Dans une large mesure. Le capital versé au bénéficiaire désigné ne fait pas partie de la succession et n'entre pas dans le calcul de la quotité disponible. Deux limites existent : les primes manifestement exagérées au regard de vos facultés peuvent être réintégrées, et un contrat souscrit dans des conditions qui révèlent un dépouillement irrévocable peut être requalifié en donation.",
    },
    {
      q: "Faut-il un notaire pour donner à un enfant ?",
      a: "Pas pour un don manuel de somme d'argent, que le bénéficiaire doit déclarer à l'administration fiscale. Le notaire est obligatoire pour donner un bien immobilier, pour une donation-partage, pour une donation au dernier vivant et pour une renonciation anticipée à l'action en réduction, qui en exige deux.",
    },
    {
      q: "Le partenaire de Pacs ou le concubin a-t-il droit à une part ?",
      a: "Aucun des deux n'hérite par le seul effet de la loi. Il faut un testament, et la part léguée reste limitée par la réserve des enfants. Fiscalement, le partenaire de Pacs est exonéré de droits de succession, alors que le concubin est taxé à 60 % après un abattement de 1 594 €.",
    },
  ],
};

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const LEGI = "https://www.legifrance.gouv.fr/codes/";
const SENAT_REDUCTION = "https://www.senat.fr/rap/l05-343-1/l05-343-1122.html";
const SENAT_PARTAGE = "https://www.senat.fr/rap/l05-343-1/l05-343-133.html";

function Source({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          La part que vous pouvez donner ou léguer à qui vous voulez, appelée{" "}
          <strong>quotité disponible</strong>, est de la moitié de votre patrimoine avec un enfant,
          d'un tiers avec deux et d'un quart avec trois ou plus. Sans enfant, elle est des trois
          quarts si vous êtes marié, et de la totalité sinon. Ces fractions s'appliquent à ce que
          vous laisserez à votre décès, dettes déduites, augmenté de ce que vous aurez donné de
          votre vivant. L'assurance vie reste en principe en dehors de ce calcul.
        </p>
      </div>

      <p>
        Vous voulez laisser davantage à la fille qui a repris l'affaire familiale, protéger un fils
        qui ne sera jamais autonome, mettre à l'abri la personne avec qui vous vivez, ou réserver
        une somme à une cause. Puis quelqu'un vous dit qu'« en France, on ne peut pas déshériter ses
        enfants », et la conversation s'arrête là. La phrase est exacte et elle laisse une marge
        large : la loi protège une fraction du patrimoine pour les enfants et vous laisse maître du
        reste.
      </p>
      <p>
        La fraction protégée s'appelle la <strong>réserve héréditaire</strong>. L'
        <Source href={`${LEGI}id/LEGISCTA000006150544/`}>article 912 du Code civil</Source> la
        définit comme la part des biens et droits successoraux que la loi assure, libre de charges,
        à certains héritiers, à condition qu'ils viennent à la succession et l'acceptent. Le reste
        forme la quotité disponible. La difficulté tient surtout à la somme sur laquelle ces
        fractions se calculent, et au traitement de chaque donation déjà consentie.
      </p>

      <h2>Quelle part de son patrimoine peut-on donner librement ?</h2>
      <p>
        Elle dépend du nombre et de la qualité de vos héritiers réservataires : vos enfants (ou
        leurs descendants s'ils sont décédés), et à défaut de descendant votre conjoint.
      </p>
      <table>
        <thead>
          <tr>
            <th>Situation au décès</th>
            <th>Réserve héréditaire</th>
            <th>Quotité disponible</th>
            <th>Texte</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Un enfant</td>
            <td>1/2</td>
            <td>1/2</td>
            <td>
              <Source href={`${LEGI}article_lc/LEGIARTI000043982288`}>art. 913</Source>
            </td>
          </tr>
          <tr>
            <td>Deux enfants</td>
            <td>2/3, soit 1/3 chacun</td>
            <td>1/3</td>
            <td>art. 913</td>
          </tr>
          <tr>
            <td>Trois enfants ou plus</td>
            <td>3/4, partagés à égalité</td>
            <td>1/4</td>
            <td>art. 913</td>
          </tr>
          <tr>
            <td>Aucun descendant, conjoint marié non divorcé</td>
            <td>1/4 au conjoint</td>
            <td>3/4</td>
            <td>
              <Source href={`${LEGI}section_lc/LEGITEXT000006070721/LEGISCTA000006136335/`}>
                art. 914-1
              </Source>
            </td>
          </tr>
          <tr>
            <td>Aucun descendant, pas de conjoint</td>
            <td>Aucune</td>
            <td>Totalité</td>
            <td>
              <Source href={`${LEGI}section_lc/LEGITEXT000006070721/LEGISCTA000006136335/`}>
                art. 916
              </Source>
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Les fractions figurent aussi sur la{" "}
        <Source href={`${SP}F606`}>
          fiche « Peut-on déshériter ses enfants ? » de service-public
        </Source>
        . Les enfants nés d'unions différentes et les enfants adoptés en la forme plénière comptent
        à égalité. Des petits-enfants qui représentent leur père ou leur mère prédécédé ne comptent
        ensemble que pour une branche. L'adoption simple obéit à des règles particulières à l'égard
        des grands-parents adoptifs, et un enfant qui renonce à la succession peut modifier le
        décompte : ces deux situations se vérifient avec un notaire.
      </p>
      <p>
        Le conjoint n'est héritier réservataire qu'en l'absence de descendant. Lorsqu'il y a des
        enfants, il hérite en vertu de la loi mais un testament peut réduire sa part, certains
        droits sur le logement restant à examiner à part. Les parents ne sont plus réservataires
        depuis la réforme des successions de 2006. Ils conservent un{" "}
        <Source href={`${SP}F16276`}>droit de retour</Source> sur les biens qu'ils vous avaient
        donnés si vous mourez sans descendance, dans la limite d'un quart de la succession pour
        chacun d'eux.
      </p>
      <p>
        La quotité disponible peut aller à n'importe qui : un enfant en plus de sa réserve, votre
        conjoint, un partenaire de Pacs, un concubin, un filleul, une voisine, une association
        habilitée à recevoir des legs. Vous n'avez aucune justification à donner.
      </p>

      <h3>Et si une loi étrangère s'applique ?</h3>
      <p>
        Certains droits étrangers ignorent la réserve. Pour les successions ouvertes depuis le 1er
        novembre 2021, les enfants peuvent alors opérer un prélèvement compensatoire sur les biens
        situés en France, si le défunt ou l'un d'eux est ressortissant ou résident d'un État de
        l'Union européenne et si la loi étrangère ne prévoit aucun mécanisme réservataire. Les
        conditions sont détaillées par <Source href={`${SP}F606`}>service-public</Source>. Une
        expatriation ou un bien à l'étranger justifient une consultation notariale avant tout acte.
      </p>

      <h2>Sur quelle somme calcule-t-on la quotité disponible ?</h2>
      <p>
        Sur un patrimoine reconstitué, tel qu'il serait si vous n'aviez jamais rien donné. L'
        <Source href={`${LEGI}article_lc/LEGIARTI000006433755/2022-04-11`}>
          article 922 du Code civil
        </Source>{" "}
        impose trois opérations, faites par le notaire à l'ouverture de la succession :
      </p>
      <ol>
        <li>Recenser les biens existant au jour du décès, y compris ceux que vous léguez.</li>
        <li>
          Déduire les dettes (emprunts restant dus, impôts, frais funéraires). Les droits de
          succession ne se déduisent pas.
        </li>
        <li>
          Ajouter fictivement les biens donnés de votre vivant. Personne n'a rien à restituer à ce
          stade : l'opération est un calcul.
        </li>
      </ol>
      <p>
        Cette troisième étape, la <strong>réunion fictive</strong>, concerne les donations quelle
        que soit leur date et leur bénéficiaire. Un{" "}
        <Source href={SENAT_REDUCTION}>rapport du Sénat sur la réforme de 2006</Source> détaille le
        mécanisme. Les frais d'entretien et d'éducation, ainsi que les présents d'usage
        proportionnés à vos moyens, n'y entrent en principe pas.
      </p>

      <h3>À quelle valeur une donation ancienne est-elle comptée ?</h3>
      <p>
        Le bien donné est pris dans l'état où il se trouvait le jour de la donation, pour sa valeur
        au jour du décès. Un appartement reçu à l'état de ruine et rénové par votre enfant est donc
        évalué comme une ruine, au prix qu'atteindrait une ruine à la date du décès. Si le bien a
        été vendu, on retient sa valeur au jour de la vente. Si le prix a servi à acheter un autre
        bien, c'est ce nouveau bien qui est évalué, sauf lorsqu'il perd de la valeur par nature,
        comme une voiture : la valeur au jour de la vente est alors retenue. Les dettes et charges
        attachées au bien donné viennent en déduction.
      </p>
      <p>
        Une donation ancienne peut ainsi peser bien plus lourd qu'au jour où elle a été signée. Des
        parts de société données à un enfant qui les a fait fructifier pendant vingt ans posent
        cette question avec une acuité particulière, puisque l'état du jour de la donation reste à
        reconstituer.
      </p>

      <h3>Qu'est-ce que l'imputation des libéralités ?</h3>
      <p>
        Une libéralité est une donation ou un legs. Une fois la masse établie, le notaire range
        chacune dans l'une des deux cases. Ce qui est donné à une personne non réservataire s'impute
        sur la quotité disponible. Ce qui est donné à un enfant s'impute sur sa propre réserve s'il
        s'agit d'une avance sur héritage, le surplus éventuel glissant sur la quotité disponible.
        Une donation faite « hors part successorale » à un enfant s'impute directement sur la
        quotité disponible. Les libéralités qui ne trouvent plus de place sont excessives.
      </p>

      <h2>Donation simple, hors part, donation-partage : qu'est-ce que ça change ?</h2>
      <p>
        Trois actes qui transmettent le même bien peuvent aboutir à des successions très
        différentes. La différence porte sur la case d'imputation et sur la date d'évaluation.
      </p>
      <table>
        <thead>
          <tr>
            <th>Forme</th>
            <th>Ce qu'elle exprime</th>
            <th>Imputation</th>
            <th>Au partage entre enfants</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Donation simple, en avance de part successorale</td>
            <td>L'enfant reçoit plus tôt une partie de son héritage</td>
            <td>Sur sa réserve, puis sur la quotité disponible</td>
            <td>Rapportée, pour une valeur actualisée</td>
          </tr>
          <tr>
            <td>Donation simple, hors part successorale</td>
            <td>Vous avantagez le bénéficiaire</td>
            <td>Sur la quotité disponible</td>
            <td>Non rapportée</td>
          </tr>
          <tr>
            <td>Donation-partage</td>
            <td>Vous répartissez de votre vivant entre plusieurs héritiers</td>
            <td>Sur la réserve de chacun, sauf lot attribué hors part</td>
            <td>Non rapportée ; valeurs figées sous conditions</td>
          </tr>
        </tbody>
      </table>

      <h3>La donation simple est une avance, sauf mention contraire</h3>
      <p>
        Si l'acte ne dit rien, la donation à un enfant est une avance sur sa part. Au partage, il la
        « rapporte » : sa valeur est ajoutée aux biens à partager puis retranchée de ce qu'il doit
        recevoir. La valeur retenue est en principe celle du bien au jour du partage, selon son état
        au jour de la donation (
        <Source href={`${LEGI}article_lc/LEGIARTI000006432904`}>article 860</Source>), et l'acte
        peut prévoir une autre règle. Un don manuel de somme d'argent sans écrit est traité de la
        même façon, et il reste dû même si les autres enfants n'en ont rien su à l'époque.
      </p>
      <p>
        Pour avantager un enfant, l'acte doit le dire : la donation est alors consentie hors part
        successorale. L'enfant la conserve en plus de sa part, à concurrence de la quotité
        disponible. Vous pouvez aussi donner ce caractère après coup, par un acte ultérieur. Faites
        rédiger la clause par un notaire, car une formulation ambiguë se règle devant un juge, après
        votre mort.
      </p>

      <h3>La donation-partage fige les valeurs, à trois conditions</h3>
      <p>
        La <Source href={`${SP}F1266`}>donation-partage</Source> distribue tout ou partie de vos
        biens entre vos héritiers présomptifs. Elle passe obligatoirement par un notaire. Les lots
        ne sont pas rapportables, et pour le calcul de la réserve les biens sont évalués au jour de
        l'acte (<Source href={`${LEGI}article_lc/LEGIARTI000006435332`}>article 1078</Source>)
        lorsque trois conditions sont réunies : tous les enfants vivants ou représentés au décès ont
        reçu un lot, chacun l'a expressément accepté, et aucune réserve d'usufruit ne porte sur une
        somme d'argent. L'acte peut aussi écarter ce gel des valeurs.
      </p>
      <p>
        Un enfant oublié, ou né après l'acte, conserve une action pour obtenir sa part. Si tous
        n'ont pas reçu de lot, les évaluations repassent à la date du décès et la stabilité
        recherchée disparaît. La donation-partage peut aussi inclure des petits-enfants, avec
        l'accord de l'enfant qui leur cède sa place, et des époux peuvent la consentir ensemble, y
        compris dans une famille recomposée sous des conditions précises.
      </p>
      <p>
        Les lots n'ont pas à être identiques. Le donateur peut attribuer un bien à un enfant à
        charge pour lui de verser une somme (la soulte) aux autres, et il peut avantager l'un d'eux
        dans la limite de la quotité disponible, comme l'expose le{" "}
        <Source href={SENAT_PARTAGE}>rapport du Sénat sur les articles 1076 et suivants</Source>.
      </p>

      <h2>Que se passe-t-il quand la réserve est entamée ?</h2>
      <p>
        L'héritier lésé peut exercer une <strong>action en réduction</strong>. Les legs et donations
        restent valables ; leur bénéficiaire doit indemniser la réserve à hauteur du dépassement. La
        réduction n'est jamais automatique : il faut la demander, et seuls les héritiers
        réservataires, leurs héritiers ou leurs ayants cause peuvent le faire.
      </p>

      <h3>Qui est réduit en premier ?</h3>
      <p>
        Les legs, avant toute donation (
        <Source href={`${LEGI}article_lc/LEGIARTI000006433758`}>article 923</Source> et suivants).
        Si cela ne suffit pas, les donations sont réduites en commençant par la plus récente, puis
        en remontant dans le temps. La cause inscrite dans votre testament passe donc après tout ce
        que vous avez déjà donné. Un testateur peut indiquer qu'un legs doit être acquitté de
        préférence aux autres, ce qui règle l'ordre entre légataires.
      </p>

      <h3>En argent ou en nature ?</h3>
      <p>
        En argent, par principe. Le bénéficiaire garde le bien et verse une indemnité, calculée sur
        la valeur du bien à l'époque du partage (ou de sa vente), selon son état lors de la
        libéralité. Il peut choisir de restituer en nature la partie excessive s'il est encore
        propriétaire du bien libre de toute charge nouvelle. Le réservataire qui a lui-même reçu
        l'excédent l'impute d'abord sur sa part.
      </p>
      <p>
        Lorsque le donataire a revendu un immeuble et se révèle insolvable, l'
        <Source href={`${LEGI}article_lc/LEGIARTI000019017529`}>article 924-4</Source> permet, dans
        certaines conditions, d'agir contre l'acquéreur. Le consentement de tous les héritiers
        réservataires à la vente écarte ce risque, et c'est la raison pour laquelle un notaire le
        demande lors de la revente d'un bien reçu par donation.
      </p>

      <h3>Dans quels délais ?</h3>
      <p>
        Cinq ans à compter de l'ouverture de la succession, ou deux ans à compter du jour où
        l'héritier a connu l'atteinte à sa réserve, sans pouvoir dépasser dix ans après le décès (
        <Source href={SENAT_REDUCTION}>article 921, présenté dans le rapport du Sénat</Source>).
        Pour une donation-partage, l'action ne peut être engagée qu'après le décès du donateur et se
        prescrit par cinq ans (article 1077-2) ; en cas de donation-partage faite par les deux
        époux, le point de départ est en principe le décès du second.
      </p>

      <h3>Un enfant peut-il renoncer d'avance à agir ?</h3>
      <p>
        Oui, par une{" "}
        <Source href={`${SP}F16251`}>renonciation anticipée à l'action en réduction</Source>, aussi
        appelée pacte successoral (articles 929 à 930-5). L'héritier présomptif majeur accepte
        qu'une libéralité désignée, au profit d'une personne déterminée, entame sa réserve. L'acte
        est reçu par deux notaires, dont l'un désigné par la chambre des notaires, et le futur
        défunt doit l'accepter. La renonciation peut porter sur tout ou partie de la réserve.
        L'enfant reste héritier, et la renonciation ne joue qu'à hauteur de l'atteinte portée.
      </p>
      <p>
        Le cas classique est celui d'un enfant handicapé : ses frères et sœurs s'engagent à ne pas
        remettre en cause ce qu'il reçoit au-delà de sa part. Le renonçant peut demander
        l'annulation si le futur défunt manque à ses obligations alimentaires envers lui, s'il est
        dans le besoin à l'ouverture de la succession, ou si le bénéficiaire a commis un crime ou un
        délit contre lui, chaque fois dans un délai d'un an.
      </p>

      <h2>Que pouvez-vous laisser de plus à votre conjoint ?</h2>
      <p>
        Entre époux, la loi prévoit une quotité disponible spéciale (
        <Source href={`${LEGI}article_lc/LEGIARTI000006435800`}>article 1094-1</Source>), plus large
        que celle dont bénéficie un tiers. Sans aucune disposition de votre part, le conjoint d'un
        défunt qui laisse des enfants communs{" "}
        <Source href={`${SP}F1270`}>
          choisit entre l'usufruit de la totalité et le quart en pleine propriété
        </Source>
        . Si l'un des enfants est né d'une autre union, il reçoit le quart en pleine propriété, sans
        choix.
      </p>
      <p>
        La <Source href={`${SP}F2767`}>donation au dernier vivant</Source>, signée chez le notaire,
        ou un testament, ouvrent au conjoint trois formules :
      </p>
      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Ce que reçoit le conjoint</th>
            <th>Ce qu'elle favorise</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Usufruit de la totalité</td>
            <td>L'usage et les revenus de tous les biens ; les enfants ont la nue-propriété</td>
            <td>Le maintien du niveau de vie et du logement</td>
          </tr>
          <tr>
            <td>1/4 en pleine propriété et 3/4 en usufruit</td>
            <td>Un quart dont il dispose librement, l'usage du reste</td>
            <td>Le compromis entre liberté et revenus</td>
          </tr>
          <tr>
            <td>Quotité disponible en pleine propriété</td>
            <td>La moitié, le tiers ou le quart selon le nombre d'enfants</td>
            <td>Un capital libre, sans indivision d'usufruit avec les enfants</td>
          </tr>
        </tbody>
      </table>
      <p>
        Vous pouvez laisser le choix au conjoint ou le restreindre. Il a aussi la faculté de
        cantonner ce qu'il reçoit, c'est-à-dire de n'en prendre qu'une partie, le reste allant aux
        héritiers. Nous conseillons en général de laisser le choix ouvert : à la signature, personne
        ne connaît son âge ni ses besoins au jour du décès.
      </p>
      <p>
        La donation au dernier vivant ne porte que sur les biens laissés au décès. Elle reste
        révocable à tout moment, sans que le conjoint en soit informé, et le divorce l'anéantit sauf
        volonté contraire de celui qui l'a consentie.
      </p>

      <h3>Dans une famille recomposée</h3>
      <p>
        Les enfants qui ne sont pas issus du couple disposent de deux protections. Face à une
        libéralité en pleine propriété au nouveau conjoint, chacun peut, sauf clause contraire non
        équivoque, lui substituer l'abandon de l'usufruit de la part qu'il aurait recueillie en
        l'absence de conjoint (
        <Source href={`${LEGI}article_lc/LEGIARTI000006435467`}>article 1098</Source>). Face à un
        régime matrimonial très favorable au survivant, comme une communauté universelle avec
        attribution intégrale, ils peuvent exercer une{" "}
        <Source href="https://www.senat.fr/rap/l05-343-1/l05-343-1156.html">
          action en retranchement
        </Source>
        . Un contrat de mariage n'efface donc pas la réserve des enfants d'un premier lit.
      </p>

      <h2>L'assurance vie permet-elle de dépasser la quotité disponible ?</h2>
      <p>
        En grande partie, oui. Le capital payé au décès à un bénéficiaire désigné ne fait pas partie
        de la succession. Il échappe au rapport et à la réduction, et il n'entre pas dans la masse
        qui sert à calculer la réserve, comme le rappelle le ministère de la Justice dans une{" "}
        <Source href="https://www.senat.fr/questions/base/2015/qSEQ151018027.html">
          réponse à une question sénatoriale
        </Source>{" "}
        sur les articles L. 132-12 et L. 132-13 du Code des assurances.
      </p>
      <p>
        La limite écrite dans la loi vise les primes <strong>manifestement exagérées</strong> au
        regard de vos facultés. Aucun seuil chiffré n'existe. Les juges regardent votre âge, votre
        situation patrimoniale et familiale au moment de chaque versement, et l'utilité que le
        contrat avait alors pour vous. Le seul fait de dépasser la quotité disponible ne suffit pas,
        selon la jurisprudence citée dans une{" "}
        <Source href="https://www.senat.fr/questions/base/2020/qSEQ200415361.html">
          réponse ministérielle plus récente
        </Source>
        . Un versement massif à un âge avancé, qui absorbe la plus grande part des avoirs et dont le
        souscripteur ne pouvait plus espérer se servir, est le profil le plus exposé. Seconde limite
        : un contrat qui révèle la volonté de se dépouiller irrévocablement peut être requalifié en
        donation, et réintégré au calcul.
      </p>
      <p>
        La fiscalité suit une autre logique. Pour les primes versées avant 70 ans, chaque
        bénéficiaire dispose d'un{" "}
        <Source href="https://bofip.impots.gouv.fr/bofip/1335-PGP.html/identifiant=BOI-TCAS-AUT-60-20230330">
          abattement de 152 500 €
        </Source>
        , puis d'un prélèvement de 20 % jusqu'à 700 000 € de part taxable et de 31,25 % au-delà.
        Pour les primes versées après 70 ans, les{" "}
        <Source href="https://bofip.impots.gouv.fr/bofip/3456-PGP.html/identifiant=BOI-ENR-DMTG-10-10-20-20-20230330">
          droits de succession s'appliquent au-delà de 30 500 €
        </Source>
        , abattement commun à l'ensemble des contrats et des bénéficiaires, les gains restant
        exonérés. Le conjoint survivant et le partenaire de Pacs ne paient ni ce prélèvement ni ces
        droits.
      </p>
      <p>
        La rédaction de la clause bénéficiaire décide de qui reçoit quoi. La formule standard (« mon
        conjoint, à défaut mes enfants ») traduit rarement le souhait d'avantager un proche ou une
        cause. Relisez-la après un mariage, une séparation, une naissance ou un décès.
      </p>

      <h2>Quels droits paie-t-on sur une donation ?</h2>
      <p>
        La réserve est une règle civile, les droits de donation une règle fiscale. Un don peut
        entamer la réserve sans coûter un euro d'impôt, et l'inverse est vrai aussi. Les{" "}
        <Source href={`${SP}F14203`}>abattements</Source> s'appliquent à chaque couple formé par un
        donateur et un bénéficiaire, et se reconstituent tous les quinze ans.
      </p>
      <table>
        <thead>
          <tr>
            <th>Bénéficiaire</th>
            <th>Abattement sur une donation</th>
            <th>Au décès</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Enfant</td>
            <td>100 000 € par parent</td>
            <td>100 000 € par parent, barème de 5 % à 45 %</td>
          </tr>
          <tr>
            <td>Petit-enfant</td>
            <td>31 865 €</td>
            <td>Règles propres, à vérifier selon qu'il hérite par représentation</td>
          </tr>
          <tr>
            <td>Arrière-petit-enfant</td>
            <td>5 310 €</td>
            <td>Même vérification</td>
          </tr>
          <tr>
            <td>Époux ou partenaire de Pacs</td>
            <td>80 724 €</td>
            <td>
              <Source href={`${SP}F35794`}>Exonéré</Source>
            </td>
          </tr>
          <tr>
            <td>Concubin, ami</td>
            <td>Aucun abattement, taux de 60 %</td>
            <td>Abattement de 1 594 €, puis 60 %</td>
          </tr>
        </tbody>
      </table>
      <p>
        Entre parent et enfant, le barème après abattement va de 5 % jusqu'à 8 072 € à 45 % au-delà
        de 1 805 677 €, la tranche à 20 % couvrant l'intervalle de 15 933 € à 552 324 €. Une
        donation de 200 000 € d'un parent à son enfant, sans donation antérieure de moins de quinze
        ans, laisse ainsi 100 000 € taxables et coûte 18 194 € de droits. Un bénéficiaire handicapé
        dispose d'un abattement supplémentaire de 159 325 €.
      </p>
      <p>
        S'y ajoute le <Source href={`${SP}F36656`}>don familial de somme d'argent</Source>, exonéré
        jusqu'à 31 865 € et renouvelable tous les quinze ans, si le donateur a moins de 80 ans et le
        bénéficiaire est majeur ou émancipé. La même page décrit une exonération temporaire pour
        l'achat d'un logement neuf ou la rénovation énergétique, ouverte jusqu'au 31 décembre 2026.
        La loi de finances pour 2027, adoptée en décembre et soumise au Conseil constitutionnel,
        n'est pas promulguée à la date de cet article. Les débats ont porté sur un régime temporaire
        des dons d'argent en 2027 (
        <Source href="https://www.assemblee-nationale.fr/dyn/17/dossiers/PLF_2027">
          dossier législatif
        </Source>
        ) : vérifiez le texte publié avant de choisir la date d'un don.
      </p>
      <p>
        Le délai de quinze ans ne concerne que l'impôt. Il permet de recommencer à utiliser les
        abattements, sans effacer la donation du calcul de la réserve. Les montages fiscaux les plus
        courants, pacte adjoint et clause de remploi compris, sont décrits dans notre article sur{" "}
        <LienArticle slug="donation-transmission-coherence-valeurs">
          la donation alignée sur ses valeurs
        </LienArticle>
        , utile une fois que vous connaissez la part dont vous disposez.
      </p>

      <h2>Peut-on donner à une cause, et jusqu'où ?</h2>
      <p>
        Jusqu'à la quotité disponible, en additionnant tout ce que vous avez donné à des tiers. Un
        don à une association s'impute sur cette part comme un don à un ami, et un legs
        testamentaire passe le premier à la réduction. Les droits dus par l'organisme vont de zéro à
        60 % selon son statut (<Source href={`${SP}F2722`}>détail sur service-public</Source>), ce
        qui se vérifie avant de rédiger. Les voies possibles et leur fiscalité font l'objet de notre
        article{" "}
        <LienArticle slug="transmettre-patrimoine-engage-fonds-partage">
          léguer à une association
        </LienArticle>
        , qui prend la suite de celui-ci pour les lecteurs concernés.
      </p>

      <h2>Cas chiffré : trois enfants, une donation ancienne et une cause</h2>
      <p>
        Exemple pédagogique, sans rapport avec un dossier réel. Une mère veuve a trois enfants, que
        nous appelons Aline, Bruno et Chloé. Il y a douze ans, elle a donné à Aline un appartement
        qui valait 150 000 €. Il y a cinq ans, elle a donné 60 000 € à un ami. Son testament lègue
        150 000 € à une fondation. À son décès, elle laisse 600 000 € de biens et 30 000 € de
        dettes. Dans son état d'origine, l'appartement d'Aline vaut alors 240 000 €, valeur que nous
        supposons inchangée au partage. La somme donnée à l'ami est supposée dépensée et comptée
        pour son montant. Il n'y a ni assurance vie ni renonciation anticipée.
      </p>
      <table>
        <thead>
          <tr>
            <th>Étape</th>
            <th>Montant</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Biens existants moins dettes</td>
            <td>570 000 €</td>
          </tr>
          <tr>
            <td>Réunion fictive de l'appartement d'Aline</td>
            <td>240 000 €</td>
          </tr>
          <tr>
            <td>Réunion fictive du don à l'ami</td>
            <td>60 000 €</td>
          </tr>
          <tr>
            <td>Masse de calcul</td>
            <td>870 000 €</td>
          </tr>
          <tr>
            <td>Quotité disponible (1/4)</td>
            <td>217 500 €</td>
          </tr>
          <tr>
            <td>Réserve de chaque enfant (1/4)</td>
            <td>217 500 €</td>
          </tr>
        </tbody>
      </table>

      <h3>Si la donation à Aline est une avance sur sa part</h3>
      <p>
        Les 240 000 € remplissent d'abord sa réserve de 217 500 €. L'excédent de 22 500 € passe sur
        la quotité disponible, puis le don à l'ami pour 60 000 €. Il reste 135 000 € pour le legs :
        la fondation reçoit cette somme au lieu de 150 000 €.
      </p>
      <p>
        Au partage, il y a 435 000 € de biens (570 000 moins le legs réduit), auxquels Aline
        rapporte 240 000 €. Chacun a droit à 225 000 €. Bruno et Chloé les reçoivent. Aline a déjà
        davantage et doit leur verser 15 000 € au total.
      </p>

      <h3>Si la même donation est faite hors part</h3>
      <p>
        Les 240 000 € s'imputent directement sur la quotité disponible de 217 500 € et la dépassent
        de 22 500 €. Plus rien ne reste pour la suite. Le legs à la fondation est entièrement
        réduit. Les donations le sont ensuite, de la plus récente à la plus ancienne : l'ami doit
        indemniser les 60 000 € reçus, puis Aline 22 500 €. Les trois enfants disposent alors chacun
        de leur réserve de 217 500 €, et Aline garde en plus 217 500 € au titre de la quotité
        disponible.
      </p>
      <p>
        Une mention de trois mots dans un acte vieux de douze ans déplace donc tout : dans le
        premier scénario, l'ami conserve ses 60 000 € et la fondation reçoit 135 000 € ; dans le
        second, aucun des deux ne garde quoi que ce soit, sauf si les enfants renoncent à agir.
      </p>

      <h3>Ce qu'aurait changé une donation-partage</h3>
      <p>
        Supposons qu'il y a douze ans la mère ait donné en même temps l'appartement à Aline et 150
        000 € en argent à Bruno et à Chloé, sommes qu'ils ont dépensées. Voici la valeur retenue
        pour chacun au décès.
      </p>
      <table>
        <thead>
          <tr>
            <th>Enfant</th>
            <th>Trois donations simples</th>
            <th>Une donation-partage remplissant les conditions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Aline (appartement)</td>
            <td>240 000 €</td>
            <td>150 000 €</td>
          </tr>
          <tr>
            <td>Bruno (argent)</td>
            <td>150 000 €</td>
            <td>150 000 €</td>
          </tr>
          <tr>
            <td>Chloé (argent)</td>
            <td>150 000 €</td>
            <td>150 000 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Avec des donations simples, Aline est réputée avoir reçu 90 000 € de plus que son frère et
        sa sœur, et le partage des biens restants doit compenser l'écart. Avec la donation-partage,
        la plus-value lui reste et personne ne rouvre les comptes. Si Bruno avait placé sa somme
        dans un bien, la valeur de ce bien aurait compté dans la colonne des donations simples.
      </p>

      <h2>Quelles sont les idées fausses les plus répandues ?</h2>

      <h3>« La réserve porte sur ce que je possède à ma mort »</h3>
      <p>
        Elle porte sur ce patrimoine augmenté des donations. Donner tôt réduit les biens présents au
        décès sans réduire la masse de calcul.
      </p>

      <h3>« Après quinze ans, une donation ne compte plus »</h3>
      <p>
        Pour l'impôt, l'abattement est reconstitué. Pour les héritiers, la donation reste dans les
        comptes.
      </p>

      <h3>« J'ai donné la même somme à chacun, ils sont à égalité »</h3>
      <p>
        L'égalité du jour de la donation peut disparaître au décès si l'un a acheté un bien qui a
        pris de la valeur et l'autre a dépensé la somme. La donation-partage répond à ce risque.
      </p>

      <h3>« Une donation excessive est annulée »</h3>
      <p>
        Elle produit ses effets. Le bénéficiaire peut devoir une indemnité, à condition qu'un
        héritier réservataire la demande dans les délais.
      </p>

      <h3>« Mon conjoint est protégé d'office »</h3>
      <p>
        Il hérite, mais il n'est réservataire qu'en l'absence de descendant, et sa part légale se
        limite au quart en pleine propriété dès qu'un enfant est né d'une autre union.
      </p>

      <h3>« Mon partenaire de Pacs héritera »</h3>
      <p>
        Le Pacs exonère de droits de succession, il ne désigne personne comme héritier. Sans
        testament, votre partenaire ne reçoit rien de vos biens.
      </p>

      <h3>« Mes enfants m'ont donné leur accord par écrit »</h3>
      <p>
        Une lettre, même signée de tous, ne vaut pas renonciation à l'action en réduction. Seul
        l'acte reçu par deux notaires la produit.
      </p>

      <h3>« L'assurance vie règle tout »</h3>
      <p>
        Elle sort de la succession, sous les deux limites vues plus haut. Et elle ne transmet que
        les sommes du contrat : la maison, les comptes et les parts de société suivent les règles de
        cet article.
      </p>

      <h2>Comment préparer une transmission sans mauvaise surprise ?</h2>
      <ol>
        <li>
          Dressez la liste de ce que vous avez déjà donné : date, bénéficiaire, bien, valeur, forme
          de l'acte et mention « hors part » éventuelle. Les dons manuels non déclarés y figurent
          aussi.
        </li>
        <li>
          Estimez la masse de calcul d'aujourd'hui (biens, moins dettes, plus donations) et la
          quotité disponible qui en résulte. Refaites ce calcul avec une hausse de la valeur des
          biens déjà donnés.
        </li>
        <li>
          Ne donnez que ce dont vous pourrez vous passer, y compris en cas de dépendance. Une
          donation ne se reprend pas parce que vos besoins ont changé.
        </li>
        <li>
          Portez ce dossier chez un notaire, qui choisira la forme de l'acte et vérifiera votre
          régime matrimonial. Relisez testament et clause bénéficiaire après chaque événement
          familial.
        </li>
      </ol>
      <p>
        Nous ne sommes ni notaires ni avocats. Les actes, leur rédaction et l'interprétation d'une
        situation successorale relèvent d'eux, en particulier avec un bien immobilier, une
        entreprise, une famille recomposée, un enfant vulnérable ou un élément à l'étranger.
      </p>

      <h2>Vos questions sur la réserve héréditaire et la quotité disponible</h2>
      <FaqArticle items={meta.faq!} />

      <h2>La marge dont vous disposez se calcule dès maintenant</h2>
      <p>
        Vous pouvez avantager un enfant, protéger votre conjoint ou soutenir une cause sans priver
        les réservataires de leur part, à condition de connaître la masse de calcul et la forme de
        chaque acte. Attendre laisse la loi répartir à votre place, laisse des donations anciennes
        sans qualification claire et reporte sur vos proches des comptes que vous étiez le mieux
        placé pour régler.
      </p>
      <p>
        Pour la suite, deux lectures selon votre rôle. Si vos enfants sont mineurs,{" "}
        <LienArticle slug="assurance-vie-enfants-transmettre-valeurs">
          l'assurance vie ouverte à leur nom
        </LienArticle>{" "}
        montre comment donner en gardant un cadre. Si vous êtes du côté de celui qui reçoit,{" "}
        <LienArticle slug="heritage-donation-investir-valeurs">
          notre article sur l'héritage ou la donation reçue
        </LienArticle>{" "}
        traite du placement de la somme une fois sur votre compte.
      </p>
      <p>
        Au cabinet, nous regardons avec vous la part financière du sujet, contrats d'assurance vie
        et placements compris, avant ou après votre rendez-vous chez le notaire. Vous pouvez{" "}
        <a href="/cgp-investissement-responsable">échanger avec un conseiller</a> lors d'un premier
        échange offert et sans engagement.
      </p>
    </>
  );
}
