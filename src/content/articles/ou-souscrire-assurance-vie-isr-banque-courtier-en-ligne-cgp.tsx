import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "ou-souscrire-assurance-vie-isr-banque-courtier-en-ligne-cgp",
  title: "Où souscrire une assurance vie ISR : banque, courtier ou CGP ?",
  excerpt:
    "Banque, courtier en ligne ou conseiller en gestion de patrimoine : frais, gamme ISR, conseil et limites de chaque canal pour souscrire une assurance vie ISR.",
  readingTime: "16 min",
  category: "Conseil",
  date: "2026-12-21",
  tags: ["assurance vie", "ISR", "banque", "courtier en ligne", "CGP", "comparatif", "frais"],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Où est-il le moins cher de souscrire une assurance vie ISR ?",
      a: "Il n'existe pas de canal systématiquement moins cher. Les contrats distribués en ligne affichent souvent des frais sur versement nuls et des frais de gestion plus bas ; les contrats bancaires ou d'agence ont des frais plus élevés en moyenne mais ils sont souvent négociables ; un conseiller ajoute une rémunération, qui doit vous être présentée par écrit. Comparez toujours le total annuel (contrat + fonds + éventuelle rémunération du conseil), pas une seule ligne.",
    },
    {
      q: "Un courtier en ligne propose-t-il un vrai choix de fonds ISR ?",
      a: "Souvent, oui : les contrats distribués en ligne sont fréquemment à architecture ouverte, avec de nombreux supports. Mais « beaucoup de supports » ne signifie pas « beaucoup de fonds labellisés » : faites compter les fonds portant le Label ISR dans la liste réellement ouverte à la souscription, et vérifiez leurs frais courants dans le DIC.",
    },
    {
      q: "Ma banque est-elle obligée de me proposer des fonds ISR ?",
      a: "Elle doit recueillir vos préférences de durabilité lorsqu'elle vous conseille un produit d'assurance à composante d'investissement, et l'offre doit en tenir compte. Elle peut en revanche vous présenter sa propre gamme, parfois réduite. Vous pouvez demander la liste complète des supports accessibles et le nombre de fonds labellisés.",
    },
    {
      q: "Comment vérifier qu'un conseiller est bien autorisé à vendre une assurance vie ?",
      a: "Un intermédiaire d'assurance doit être immatriculé à l'ORIAS, le registre officiel consultable gratuitement sur orias.fr. Vous y vérifiez le numéro, la catégorie (courtier, agent général, mandataire…) et les mentions. Demandez aussi par écrit comment il est rémunéré et par qui.",
    },
    {
      q: "Peut-on cumuler un contrat en ligne et un contrat via un conseiller ?",
      a: "Oui, rien ne l'interdit : il est possible de détenir plusieurs contrats d'assurance vie, chez des assureurs ou via des canaux différents. L'ancienneté fiscale se compte contrat par contrat. Avoir plusieurs contrats complexifie le suivi : tenez un tableau de vos supports, de leurs frais et des clauses bénéficiaires.",
    },
    {
      q: "Peut-on changer de canal après avoir souscrit ?",
      a: "Le contrat reste chez son assureur ; ce qui change éventuellement, c'est l'intermédiaire qui le suit. Transférer le contrat vers un autre assureur suppose de vérifier les conséquences sur l'ancienneté fiscale et les frais. Dans certains cas, le transfert d'un contrat vers un autre du même assureur est encadré par la loi : demandez-le par écrit avant toute décision.",
    },
    {
      q: "Que faire si l'offre qu'on me présente ne correspond pas à mes préférences de durabilité ?",
      a: "Demandez par écrit comment vos réponses au questionnaire ont été prises en compte et sur quels supports. Si l'explication ne vous convainc pas, vous pouvez refuser, comparer avec un autre acteur, ou renoncer dans les 30 jours calendaires qui suivent la conclusion du contrat. En cas de litige persistant, la médiation de l'assurance est un recours gratuit.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> il n'existe pas de « meilleur canal » pour souscrire une
          assurance vie ISR, il existe un canal adapté à votre besoin de conseil. Le courtier en
          ligne est souvent le plus économe en frais mais vous laisse seul pour le choix des fonds
          ISR ; la banque ou l'agence est simple et familière, avec une gamme parfois réduite et des
          frais négociables ; le conseiller en gestion de patrimoine apporte du temps et de la
          méthode contre une rémunération qu'il faut chiffrer. Ce qui compte n'est pas le canal mais
          trois chiffres que vous devez obtenir par écrit : les frais annuels totaux, le nombre de
          fonds labellisés réellement accessibles, et la rémunération du distributeur.
        </p>
      </div>

      <p>
        Vous avez décidé d'ouvrir une assurance vie avec des supports responsables. Reste à choisir
        la porte d'entrée : la banque où vous avez déjà vos comptes, une plateforme en ligne qui
        affiche des frais bas, ou un conseiller indépendant. Chacun vous dira que son offre est la
        plus adaptée, et chacun a un intérêt dans la réponse. Cet article met les trois canaux côte
        à côte, sur des critères que vous pouvez vérifier vous-même.
      </p>
      <p>
        Une précision de méthode. Nous sommes un cabinet qui distribue des contrats d'assurance vie :
        nous avons donc un intérêt dans la comparaison, et nous le disons. Nous ne nommons ni contrat
        ni distributeur ; nous décrivons des mécanismes, des questions à poser et des documents à
        demander. Les chiffres cités viennent de sources publiques datées, et lorsque nous n'avons
        pas de chiffre vérifiable, nous le disons. Rien ne vaut la lecture des documents du contrat
        que vous envisagez.
      </p>

      <h2>Ce que le canal change, et ce qu'il ne change pas</h2>
      <p>
        Avant de comparer, séparons ce qui dépend du contrat de ce qui dépend du canal. Le canal
        détermine qui vous conseille, quelle gamme vous est présentée, et à quel prix se rajoute
        éventuellement ce conseil. Il ne change pas les règles de base de l'assurance vie : la
        fiscalité, le délai de renonciation de 30 jours calendaires, le Label ISR attribué aux fonds
        et non aux contrats. Deux personnes qui ouvrent le même contrat par deux canaux différents
        ont les mêmes droits ; elles n'ont pas forcément les mêmes frais, ni la même information.
      </p>
      <table>
        <thead>
          <tr>
            <th>Dépend du canal</th>
            <th>Dépend du contrat</th>
            <th>Ne dépend ni de l'un ni de l'autre</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Qui vous conseille et sous quel statut</td>
            <td>Frais de gestion et de versement affichés</td>
            <td>Fiscalité des gains et de la transmission</td>
          </tr>
          <tr>
            <td>Gamme présentée en priorité</td>
            <td>Architecture ouverte ou fermée</td>
            <td>Délai de renonciation de 30 jours calendaires</td>
          </tr>
          <tr>
            <td>Rémunération du distributeur</td>
            <td>Fonds en euros et conditions d'accès</td>
            <td>Risque de perte en capital sur les unités de compte</td>
          </tr>
          <tr>
            <td>Qualité du suivi dans le temps</td>
            <td>Liste des supports labellisés accessibles</td>
            <td>Label ISR décerné aux fonds, non aux contrats</td>
          </tr>
        </tbody>
      </table>

      <h2>Le courtier ou la plateforme en ligne : économe, mais autonome</h2>
      <p>
        Les contrats distribués en ligne ont popularisé l'assurance vie à frais réduits : frais sur
        versement souvent nuls, frais de gestion annuels plus bas sur les unités de compte, et une
        liste de supports très étendue. Pour un investisseur à l'aise avec les documents financiers,
        c'est un canal pertinent, et son avantage de coût est réel.
      </p>
      <h3>Ce que le canal en ligne fait bien</h3>
      <ul>
        <li>
          <strong>Le coût d'entrée.</strong> L'absence de frais sur versement, pratique courante
          dans ce canal, évite de perdre d'emblée une fraction de chaque versement : les frais sur
          versement, fixés librement par chaque contrat, sont prélevés à la souscription et à chaque
          versement ultérieur, et atteignent couramment plusieurs pour cent dans les réseaux
          traditionnels.
        </li>
        <li>
          <strong>L'étendue de l'univers.</strong> Une architecture ouverte permet souvent d'accéder à
          des fonds de nombreuses sociétés de gestion, donc à un choix plus large de fonds
          labellisés.
        </li>
        <li>
          <strong>L'autonomie.</strong> Vous gérez vos arbitrages quand vous voulez, sans rendez-vous.
        </li>
      </ul>
      <h3>Ce qu'il ne fait pas pour vous</h3>
      <ul>
        <li>
          <strong>Le tri des fonds ISR.</strong> Un catalogue de plusieurs centaines de supports ne
          dit pas lesquels sont réellement exigeants. Il vous appartient de lire les DIC, de
          vérifier le Label ISR sur la liste officielle et de comparer les frais courants. Notre
          méthode pour cela est détaillée dans{" "}
          <LienArticle slug="reperer-greenwashing-fonds-vert-methode">
            comment repérer le greenwashing d'un fonds
          </LienArticle>
          .
        </li>
        <li>
          <strong>Le questionnaire de durabilité.</strong> Vous y répondez seul. Les distributeurs
          sans conseil ont des obligations différentes de celles d'un distributeur qui conseille :
          vérifiez ce que le site vous propose réellement, et comment vos réponses sont utilisées.
        </li>
        <li>
          <strong>La cohérence d'ensemble.</strong> Personne ne vous dira que votre épargne
          responsable est concentrée sur un seul thème ou que la part de fonds en euros est trop
          élevée par rapport à votre objectif.
        </li>
        <li>
          <strong>La contrainte sur le fonds en euros.</strong> Certains contrats conditionnent
          l'accès au fonds en euros à une part minimale d'unités de compte : c'est légitime, mais
          cela se lit avant de verser.
        </li>
      </ul>
      <p>
        Verdict général : si vous savez ce que vous cherchez, que vous êtes prêt à lire les DIC et à
        suivre vos supports chaque année, le canal en ligne est le plus économe. Si vous n'avez pas
        le temps ou la confiance pour le faire, l'économie de frais peut être annulée par une
        mauvaise allocation.
      </p>

      <h2>La banque ou l'agence d'assureur : simple, mais gamme à vérifier</h2>
      <p>
        La banque de détail et les agences d'assurance sont le premier réflexe de beaucoup
        d'épargnants. L'interlocuteur est connu, l'ouverture est rapide, et le contrat peut être lié
        à d'autres produits. C'est un canal pertinent pour qui veut de la simplicité.
      </p>
      <h3>Les atouts</h3>
      <ul>
        <li>
          <strong>La proximité et la simplicité.</strong> Un seul interlocuteur, des démarches
          réalisées en rendez-vous, sans recherche préalable.
        </li>
        <li>
          <strong>La continuité de la relation.</strong> Si vous avez déjà vos comptes, l'ouverture
          et les versements sont simples.
        </li>
        <li>
          <strong>La négociabilité.</strong> Les frais d'entrée affichés sont un plafond, pas un
          tarif : ABE Infoservice (Banque de France) indique que certains frais, comme
          les frais d'entrée, se négocient. Demander une réduction est légitime, surtout pour un
          versement conséquent.
        </li>
      </ul>
      <h3>Les limites à surveiller</h3>
      <ul>
        <li>
          <strong>Une gamme parfois centrée sur le groupe.</strong> Le conseiller présente
          naturellement les contrats et les fonds de son établissement. Cela n'a rien d'illégitime,
          mais cela réduit le nombre de supports labellisés parmi lesquels choisir, et peut
          concentrer votre épargne sur les sociétés de gestion du groupe.
        </li>
        <li>
          <strong>Des frais plus élevés en moyenne.</strong> Frais sur versement et de gestion
          sont souvent supérieurs à ceux du canal en ligne. L'écart, répété sur quinze ans, pèse :
          notre calcul illustratif dans{" "}
          <LienArticle slug="assurance-vie-isr-frais-reels-combien-ca-coute">
            l'article sur le coût réel d'une assurance vie ISR
          </LienArticle>{" "}
          chiffre à environ 15 000 € l'écart entre un montage à près de 2,5 % par an et un
          montage à un peu plus de 1 % sur 50 000 €.
        </li>
        <li>
          <strong>Des objectifs commerciaux.</strong> Le conseiller d'agence peut avoir des objectifs
          de vente de produits maison. Demandez qui le rémunère et comment : l'obligation de
          transparence existe, utilisez-la.
        </li>
        <li>
          <strong>Le conseil sur l'ISR variable.</strong> La connaissance fine des labels et de la
          classification SFDR n'est pas homogène d'un conseiller à l'autre ; posez les questions
          de notre liste plus bas.
        </li>
      </ul>
      <p>
        Verdict général : un bon choix si vous voulez de la simplicité et que la gamme ISR proposée
        résiste à la vérification. Négociez les frais, demandez la liste complète des supports
        labellisés, et n'acceptez pas une réponse du type « notre fonds est responsable » sans
        document.
      </p>

      <h2>Le conseiller en gestion de patrimoine : du temps, de la méthode, un coût</h2>
      <p>
        Le conseiller en gestion de patrimoine (CGP) est un professionnel indépendant ou rattaché à
        un cabinet qui sélectionne des contrats auprès de plusieurs assureurs. Son apport est de
        mettre en regard votre situation d'ensemble (revenus, patrimoine, transmission, retraite)
        avec la solution d'épargne. Pour une épargne à vocation responsable, il peut aussi trier les
        supports, selon vos critères d'exclusion et vos préférences de durabilité.
      </p>
      <h3>Les apports possibles</h3>
      <ul>
        <li>
          <strong>Une vue globale.</strong> Assurance vie, PER, immobilier, transmission : le choix
          de l'enveloppe se fait en cohérence, ce que nous détaillons dans{" "}
          <LienArticle slug="quelle-enveloppe-investissement-ethique">
            quelle enveloppe pour un investissement éthique
          </LienArticle>
          .
        </li>
        <li>
          <strong>Un accès à plusieurs contrats.</strong> Selon son statut, un conseiller peut
          présenter plusieurs contrats, dont certains à architecture ouverte ou luxembourgeoise.
        </li>
        <li>
          <strong>Un accompagnement dans le temps.</strong> Arbitrages, suivi des labels, revue de
          la clause bénéficiaire : le suivi est un vrai service si le conseiller le fait
          effectivement.
        </li>
      </ul>
      <h3>Les points de vigilance</h3>
      <ul>
        <li>
          <strong>La rémunération.</strong> Elle peut prendre la forme de frais d'entrée, de
          rétrocessions sur les frais de gestion ou d'honoraires. Le conseiller doit vous
          l'indiquer avant la souscription. Notre article{" "}
          <LienArticle slug="frais-conseiller-gestion-patrimoine-independant">
            sur les frais d'un conseiller en gestion de patrimoine indépendant
          </LienArticle>{" "}
          détaille les modèles.
        </li>
        <li>
          <strong>L'indépendance réelle.</strong> Le mot « indépendant » dans un nom commercial ne
          garantit pas, à lui seul, un conseil indépendant au sens réglementaire (qui interdit de
          conserver des rétrocessions sur les placements financiers) : demandez
          combien d'assureurs partenaires et combien de contrats le conseiller peut effectivement
          vous proposer, et selon quelle logique ils ont été choisis.
        </li>
        <li>
          <strong>Le statut.</strong> Un intermédiaire d'assurance doit être immatriculé à l'ORIAS
          (orias.fr) ; vérifiez le numéro et la catégorie avant de signer.
        </li>
        <li>
          <strong>La qualité du suivi.</strong> L'avantage du conseil se joue après la signature :
          demandez la fréquence des points et leur forme.
        </li>
      </ul>
      <p>
        Verdict général : un canal pertinent si votre situation est complexe, si vous voulez
        déléguer le tri des fonds ISR ou si vous cherchez une vision d'ensemble. Comparez toujours le
        coût total avec celui d'une souscription en ligne : l'écart est le prix du conseil, et
        c'est à vous de juger s'il en vaut la peine. Nous comparons en détail les deux approches dans{" "}
        <LienArticle slug="cgp-independant-vs-conseiller-bancaire-ethique">
          CGP indépendant ou conseiller bancaire : le comparatif
        </LienArticle>
        .
      </p>

      <h2>Les trois canaux côte à côte</h2>
      <p>
        Ce tableau synthétise des tendances générales. Il ne décrit aucun acteur en particulier :
        chaque contrat et chaque distributeur diffère, et les moyennes ne valent pas pour votre
        dossier.
      </p>
      <table>
        <thead>
          <tr>
            <th>Critère</th>
            <th>En ligne</th>
            <th>Banque / agence</th>
            <th>Conseiller en gestion de patrimoine</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frais sur versement</td>
            <td>Souvent nuls</td>
            <td>Souvent plus élevés, négociables</td>
            <td>Variables, parfois négociés</td>
          </tr>
          <tr>
            <td>Frais de gestion du contrat</td>
            <td>Souvent plus bas</td>
            <td>Souvent plus élevés</td>
            <td>Variables selon contrat et mode de rémunération</td>
          </tr>
          <tr>
            <td>Étendue de la gamme de supports</td>
            <td>Large, à trier</td>
            <td>Parfois centrée sur le groupe</td>
            <td>Large ou sélectionnée selon le cabinet</td>
          </tr>
          <tr>
            <td>Tri des fonds ISR</td>
            <td>À votre charge</td>
            <td>Variable selon le conseiller</td>
            <td>Au cœur de la prestation, à vérifier</td>
          </tr>
          <tr>
            <td>Conseil sur la situation d'ensemble</td>
            <td>Peu ou pas</td>
            <td>Limité à l'offre de l'établissement</td>
            <td>Oui, c'est le cœur du service</td>
          </tr>
          <tr>
            <td>Suivi dans le temps</td>
            <td>Autonomie</td>
            <td>Selon l'agence</td>
            <td>À contractualiser</td>
          </tr>
          <tr>
            <td>Rémunération du distributeur</td>
            <td>Intégrée aux frais</td>
            <td>Intégrée aux frais</td>
            <td>À vous faire présenter par écrit</td>
          </tr>
          <tr>
            <td>Public typique</td>
            <td>Autonome, à l'aise avec les DIC</td>
            <td>Cherche la simplicité</td>
            <td>Situation complexe ou besoin d'accompagnement</td>
          </tr>
        </tbody>
      </table>

      <h2>Les dix questions à poser quel que soit le canal</h2>
      <p>
        Ces questions fonctionnent à l'identique face à un site, un guichet ou un cabinet. Si
        l'interlocuteur ne sait pas ou ne veut pas répondre par écrit, c'est déjà une information.
      </p>
      <ol>
        <li>
          Quels sont les <strong>frais annuels totaux</strong> (contrat, fonds, éventuelle
          rémunération du conseil) pour les supports que je retiendrais ?
        </li>
        <li>
          Combien de <strong>fonds portant le Label ISR</strong> sont accessibles à la souscription
          dans mon mode de gestion ?
        </li>
        <li>
          Quel est le niveau des <strong>frais sur versement</strong>, sont-ils négociables ?
        </li>
        <li>
          Le <strong>fonds en euros</strong> est-il accessible sans condition, ou soumis à un
          minimum en unités de compte ?
        </li>
        <li>
          Quelles sont les <strong>modalités de rachat et de transfert</strong>, et les éventuels
          frais associés ?
        </li>
        <li>
          Comment mes <strong>préférences de durabilité</strong> ont-elles été prises en compte
          dans la proposition ?
        </li>
        <li>
          Qui <strong>vous rémunère</strong>, et comment (frais, rétrocessions, honoraires) ?
        </li>
        <li>
          Quel est votre <strong>numéro ORIAS</strong> et votre catégorie d'intermédiaire ?
        </li>
        <li>
          Quelle est la <strong>fréquence du suivi</strong> et que contient-il concrètement ?
        </li>
        <li>
          Que se passe-t-il si un fonds <strong>perd son label</strong> ou change de stratégie ?
        </li>
      </ol>
      <p>
        Pour approfondir les questions propres au conseil, notre article{" "}
        <LienArticle slug="comment-choisir-conseiller-investissement-ethique-questions">
          comment choisir un conseiller en investissement éthique
        </LienArticle>{" "}
        les développe, avec les réponses qui doivent vous inquiéter.
      </p>

      <h2>Un exemple chiffré : ce que représente l'écart de canal sur 15 ans</h2>
      <p>
        L'exemple suivant est purement illustratif : il ne décrit aucun contrat réel et ne constitue
        pas une prévision de rendement. Il montre seulement l'effet cumulé d'écarts de frais
        annuels. Hypothèse : un versement unique de 50 000 €, un rendement brut annuel identique de
        4 % dans les trois cas, sans autre versement, sur 15 ans, avant fiscalité.
      </p>
      <table>
        <thead>
          <tr>
            <th>Montage illustratif</th>
            <th>Frais annuels totaux supposés</th>
            <th>Rendement net annuel</th>
            <th>Capital final approximatif</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>A (frais bas)</td>
            <td>1,0 %</td>
            <td>3,0 %</td>
            <td>environ 77 900 €</td>
          </tr>
          <tr>
            <td>B (frais intermédiaires)</td>
            <td>1,8 %</td>
            <td>2,2 %</td>
            <td>environ 69 300 €</td>
          </tr>
          <tr>
            <td>C (frais élevés)</td>
            <td>2,5 %</td>
            <td>1,5 %</td>
            <td>environ 62 500 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Entre A et C, l'écart approche 15 000 € sur 15 ans, uniquement du fait des frais. Cet ordre
        de grandeur explique pourquoi nous insistons sur le chiffre « frais annuels totaux » : il
        pèse plus lourd que la plupart des choix de fonds. Il explique aussi pourquoi le conseil
        peut valoir son prix, ou ne pas le valoir : la différence se joue sur la qualité de
        l'allocation et du suivi, qu'aucun tableau ne remplace. Pour mesurer cet effet avec vos propres
        hypothèses, utilisez notre{" "}
        <a href="/outils/simulateur">simulateur de projection</a>.
      </p>

      <h2>Les pièges propres à chaque canal, et comment les contourner</h2>
      <p>
        Chaque canal a son angle mort. Les connaître avant de choisir évite de les découvrir à la
        première relecture annuelle.
      </p>
      <h3>En ligne : le piège de l'abondance</h3>
      <p>
        Face à plusieurs centaines de supports, la tentation est de choisir sur un critère simple :
        la performance des douze derniers mois, ou un nom qui sonne responsable. Or une performance
        passée ne préjuge pas de la suivante, et un nom n'est pas une garantie. Une méthode
        sobre consiste à partir de vos critères (exclusions, thème, niveau de risque), à filtrer sur
        le Label ISR puis sur la classification SFDR, à lire le DIC des deux ou trois fonds restants,
        et à comparer leurs frais courants. Comptez une heure par fonds la première fois ; c'est le
        prix de l'autonomie. Notre{" "}
        <a href="/outils/decodeur-label">décodeur de labels</a> vous aide à situer chaque mention.
      </p>
      <h3>En agence : le piège de la gamme maison</h3>
      <p>
        Le risque n'est pas qu'on vous propose un mauvais fonds, mais qu'on ne vous propose que
        ceux-là. Pour le tester, demandez deux choses : la liste complète des supports ouverts à votre
        contrat, et le nombre de sociétés de gestion extérieures au groupe qu'elle contient. Si la
        réponse est « aucune » ou « peu », vous savez que la comparaison devra se faire ailleurs. Une
        gamme restreinte n'est pas rédhibitoire si elle contient les supports labellisés qui
        correspondent à vos critères ; elle l'est si elle vous oblige à renoncer à une exigence.
      </p>
      <h3>Chez un conseiller : le piège de l'opacité</h3>
      <p>
        Le risque principal est de ne pas savoir ce que coûte réellement le conseil, ni comment le
        conseiller choisit ses contrats. Exigez la rémunération par écrit (montant en euros ou en
        pourcentage, et sa source), la liste des assureurs partenaires et la logique de sélection.
        Un conseiller qui présente un seul contrat sans le comparer n'exerce pas la même
        prestation qu'un conseiller qui compare plusieurs solutions et motive son choix. Dans les
        deux cas, vous avez le droit de refuser et de renoncer dans les 30 jours calendaires qui
        suivent la conclusion.
      </p>
      <h3>Dans tous les canaux : le piège de la signature rapide</h3>
      <p>
        Le point commun des mauvaises souscriptions n'est pas le canal mais la précipitation :
        un rendez-vous qui se conclut le jour même, une promotion limitée dans le temps, un parcours
        en ligne qui ne vous laisse pas relire. Aucune offre sérieuse n'interdit de prendre une
        semaine pour comparer. Demandez les documents par écrit, relisez-les à tête reposée, et
        n'oubliez pas que le délai de renonciation existe précisément pour corriger une décision
        prise trop vite, sans vous en dispenser.
      </p>

      <h2>Quel canal selon votre profil ? Des repères, pas un verdict</h2>
      <p>
        Les situations ci-dessous sont des cas généraux. Elles ne remplacent pas l'examen de votre
        situation personnelle.
      </p>
      <table>
        <thead>
          <tr>
            <th>Votre situation</th>
            <th>Canal qui mérite d'être regardé en premier</th>
            <th>Pourquoi, et la réserve</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Épargnant autonome, versement modeste, à l'aise avec les DIC</td>
            <td>En ligne</td>
            <td>Frais réduits ; mais vous triez et suivez les fonds ISR vous-même</td>
          </tr>
          <tr>
            <td>Vous voulez de la simplicité et un interlocuteur de proximité</td>
            <td>Banque ou agence</td>
            <td>Simplicité ; mais gamme à vérifier et frais à négocier</td>
          </tr>
          <tr>
            <td>Patrimoine à structurer, transmission, plusieurs enveloppes</td>
            <td>Conseiller en gestion de patrimoine</td>
            <td>Vue d'ensemble ; mais coût du conseil à chiffrer</td>
          </tr>
          <tr>
            <td>Exigences ISR strictes (exclusions précises, impact)</td>
            <td>En ligne autonome ou conseiller spécialisé</td>
            <td>Architecture ouverte nécessaire ; la compétence ISR du conseiller est à tester</td>
          </tr>
          <tr>
            <td>Versement important, clientèle patrimoniale</td>
            <td>Conseiller, éventuellement contrat luxembourgeois</td>
            <td>Cadre spécifique ; voir nos atouts et limites sur l'assurance vie luxembourgeoise</td>
          </tr>
        </tbody>
      </table>
      <p>
        Pour le dernier cas, notre article sur{" "}
        <LienArticle slug="assurance-vie-luxembourgeoise-investissement-responsable">
          l'assurance vie luxembourgeoise appliquée à l'investissement responsable
        </LienArticle>{" "}
        décrit le cadre, ses atouts et ses limites sans le présenter comme une solution universelle.
      </p>

      <h2>Après le choix du canal : le contrat, pas le canal, fait la performance</h2>
      <p>
        Quel que soit le canal, l'ouverture suit les mêmes étapes (questionnaires, pièces, premier
        versement, clause bénéficiaire, délai de renonciation), que nous avons détaillées dans{" "}
        <LienArticle slug="souscrire-assurance-vie-isr-etapes-documents-delais">
          souscrire une assurance vie ISR : étapes, documents, délais
        </LienArticle>
        . La suite se joue sur trois points : le choix du mode de gestion (libre ou pilotée, voir{" "}
        <LienArticle slug="gestion-pilotee-ou-gestion-libre-assurance-vie-isr">
          notre comparatif
        </LienArticle>
        ), la sélection des fonds, et la revue annuelle.
      </p>
      <p>
        Si vous découvrez après coup que le canal choisi ne vous convient plus, rien n'est
        irréversible : vous pouvez arbitrer vers des supports plus adaptés, ouvrir un second contrat
        ou, dans certains cas, transférer le contrat, en mesurant d'abord les conséquences fiscales
        décrites dans{" "}
        <LienArticle slug="passer-epargne-isr-fiscalite-par-enveloppe">
          passer son épargne en ISR : quelle fiscalité par enveloppe
        </LienArticle>
        .
      </p>

      <h2>Vos questions sur le choix d'un canal de souscription</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Banque, courtier en ligne ou conseiller : ce qu'il faut retenir</h2>
      <p>
        <strong>La réponse.</strong> Aucun canal n'est meilleur dans l'absolu. Le courtier en ligne
        est en général le plus économe, au prix de l'autonomie ; la banque est la plus simple, avec
        une gamme à vérifier et des frais à négocier ; le conseiller apporte la vue d'ensemble et le
        suivi, avec un coût qu'il faut chiffrer et comparer. Les trois chiffres qui décident : frais
        annuels totaux, nombre de fonds labellisés accessibles, rémunération du distributeur.
      </p>
      <p>
        <strong>Le coût de l'inaction.</strong> Souscrire par réflexe, sans comparer, c'est accepter
        un écart de frais qui peut atteindre plusieurs milliers d'euros sur quinze ans pour un même
        versement, ou ne pas bénéficier d'un conseil dont on aurait eu besoin. Dans les deux cas, ce
        n'est pas le canal qui coûte, c'est de ne pas avoir posé les questions.
      </p>
      <p>
        <strong>La prochaine étape.</strong> Choisissez deux canaux, demandez à chacun les dix
        réponses de la liste ci-dessus par écrit, et comparez les frais annuels totaux et la liste
        des fonds labellisés. Notre <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a>{" "}
        aide à vérifier que l'assurance vie est bien l'enveloppe adaptée avant d'aller plus loin.
      </p>
      <p>
        <strong>Et si vous préférez en parler.</strong> Notre cabinet, EXP Capital, est mandataire
        d'intermédiaire d'assurance (ORIAS n° 25005915, vérifiable sur orias.fr). Nous pouvons faire
        le point avec vous sur votre projet et la lecture des contrats ; le premier échange est
        offert et sans engagement.{" "}
        <a href="/cgp-investissement-responsable">L'accompagnement proposé</a> ; rémunération
        détaillée sur <a href="/tarifs">tarifs</a>.
      </p>
      <p>
        <em>
          Cet article est informatif et ne constitue pas un conseil personnalisé. Les unités de
          compte supportent un risque de perte en capital ; les performances passées ne préjugent
          pas des performances futures. Les exemples chiffrés sont illustratifs.
        </em>
      </p>
    </>
  );
}
