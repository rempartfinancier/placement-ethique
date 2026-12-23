import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "guide-achat-scpi-isr",
  title: "Guide d'achat SCPI ISR : choisir, comparer, souscrire (2026)",
  excerpt:
    "Comment choisir une SCPI ISR, laquelle convient à votre situation, en direct ou en assurance vie, à quel coût réel, avec quelles alternatives et quelles étapes de souscription.",
  readingTime: "26 min",
  category: "Enveloppes",
  date: "2026-12-22",
  tags: [
    "SCPI",
    "guide d'achat",
    "label ISR",
    "immobilier durable",
    "assurance vie",
    "PER",
    "liquidité",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Quel montant faut-il pour acheter des parts de SCPI ISR ?",
      a: "Il n'existe pas de minimum légal. Chaque SCPI fixe son prix de part et son nombre minimal de parts pour une première souscription : cela va, selon les véhicules, de quelques centaines à quelques milliers d'euros. En assurance vie ou en PER, le minimum est celui du contrat et de l'unité de compte, souvent plus bas. Le bon repère n'est pas le minimum affiché mais la somme que vous pouvez laisser investie huit à dix ans sans en avoir besoin.",
    },
    {
      q: "Vaut-il mieux acheter une SCPI ISR en direct ou dans une assurance vie ?",
      a: "Cela dépend surtout de votre tranche d'imposition, de votre besoin de revenus et de l'importance que vous accordez à la liquidité. En direct, vous touchez l'intégralité des revenus distribués, mais ils sont imposés comme des revenus fonciers et la revente dépend du marché des parts. En assurance vie, la fiscalité est celle du contrat et l'assureur organise en général le rachat, mais les frais du contrat s'ajoutent et tous les loyers ne sont pas toujours reversés. Un foyer peu imposé qui cherche des revenus regarde d'abord le direct ; un foyer fortement imposé qui capitalise regarde d'abord l'assurance vie.",
    },
    {
      q: "Peut-on revendre ses parts de SCPI ISR quand on veut ?",
      a: "Non, pas avec certitude. Dans une SCPI à capital variable, votre retrait est servi lorsqu'une nouvelle souscription vient le compenser ; en l'absence de collecte, les demandes attendent. Dans une SCPI à capital fixe, la vente passe par un marché secondaire où le prix résulte de l'offre et de la demande. Le label ISR ne change rien à ce mécanisme. Demandez toujours, avant de souscrire, le volume de parts en attente de retrait et son évolution sur les derniers trimestres.",
    },
    {
      q: "Le label ISR garantit-il qu'une SCPI ne détient que des immeubles sobres en énergie ?",
      a: "Non. Le référentiel immobilier du label admet des immeubles peu performants à l'achat, à condition qu'un plan d'amélioration chiffré soit mis en œuvre et suivi. Le label certifie une méthode auditée par un organisme indépendant, pas un parc déjà exemplaire. La preuve se lit dans le rapport extra-financier annuel : part du patrimoine notée, consommation d'énergie et émissions par mètre carré, évolution d'une année sur l'autre.",
    },
    {
      q: "Une SCPI ISR rapporte-t-elle moins qu'une SCPI classique ?",
      a: "Rien ne permet de l'affirmer de façon générale. Le revenu d'une SCPI dépend de ses immeubles, de ses locataires, de son prix d'achat et de son endettement, bien plus que de son label. Les travaux d'amélioration pèsent sur les charges à court terme ; ils peuvent aussi protéger la valeur locative face aux obligations de rénovation. Dans tous les cas, ni les revenus ni le capital ne sont garantis, et les performances passées ne préjugent pas des performances futures.",
    },
    {
      q: "Quels frais paie-t-on réellement sur une SCPI ISR ?",
      a: "Trois grandes familles de frais. La commission de souscription, incluse dans le prix de la part, souvent de l'ordre de 8 à 12 % du montant investi (certaines SCPI n'en prélèvent pas à l'entrée et se rattrapent sur la gestion ou sur une sortie anticipée). La commission de gestion, prélevée sur les loyers avant distribution. Et des commissions ponctuelles sur les acquisitions, les cessions ou les travaux. En assurance vie ou en PER s'ajoutent les frais annuels du contrat. Tous figurent dans la note d'information et le document d'informations clés.",
    },
    {
      q: "Combien de temps faut-il garder des parts de SCPI ?",
      a: "Les sociétés de gestion recommandent en général une durée de détention d'au moins huit à dix ans, indiquée dans le document d'informations clés. Cette durée sert à amortir les frais de souscription et à traverser un cycle immobilier. Une somme dont vous pourriez avoir besoin dans les cinq ans n'a pas sa place en SCPI, labellisée ou non.",
    },
    {
      q: "Peut-on renoncer après avoir souscrit des parts de SCPI ?",
      a: "En assurance vie, oui : vous disposez de 30 jours calendaires à compter du moment où vous êtes informé de la conclusion du contrat pour y renoncer. Pour une souscription de parts en direct, il n'existe pas de délai de renonciation général équivalent ; des règles particulières s'appliquent en cas de démarchage ou de crédit affecté. Vérifiez ce point par écrit avec la société de gestion ou le distributeur avant de signer et de virer les fonds.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> une SCPI ISR se choisit dans cet ordre : d'abord votre
          horizon et votre besoin de liquidité, ensuite la solidité immobilière et financière du
          véhicule, puis les frais, puis la preuve extra-financière, enfin l'enveloppe (parts en
          direct, assurance vie ou PER). Il n'existe pas de « meilleure SCPI ISR » valable pour tout
          le monde : la bonne est celle dont le patrimoine, les frais et la fiscalité correspondent
          à votre situation, et dont la démarche se vérifie dans un rapport publié chaque année. Le
          label ISR atteste une méthode auditée ; il ne garantit ni le rendement, ni le capital, ni
          la possibilité de revendre vite. Comptez au moins huit à dix ans de détention.
        </p>
      </div>

      <p>
        Vous avez une somme à placer, vous voulez qu'elle finance des immeubles mieux gérés, et vous
        êtes sur le point de choisir. C'est le moment où les doutes arrivent. Les comparateurs ne
        classent pas les mêmes SCPI. Les taux de distribution affichés se ressemblent. Presque tous
        les véhicules portent un label. Et vous avez lu que des associés attendaient, parfois
        longtemps, de pouvoir revendre leurs parts.
      </p>
      <p>
        Ces doutes sont fondés. Une SCPI (société civile de placement immobilier) est un placement
        qu'on achète cher à l'entrée, qu'on garde longtemps et qu'on revend à un rythme que l'on ne
        maîtrise pas. Une erreur de choix se paie donc pendant des années. Une SCPI ISR est une SCPI
        qui détient le label ISR, le label d'État de l'investissement socialement responsable,
        décliné pour les fonds immobiliers depuis 2020. Ce label encadre la manière dont la société
        de gestion note, améliore et suit ses immeubles sur des critères environnementaux, sociaux
        et de gouvernance (ESG).
      </p>
      <p>
        Ce guide suit l'ordre d'une décision d'achat : comment choisir, laquelle retenir selon votre
        profil, ce qui distingue une SCPI ISR des placements voisins, quand préférer autre chose,
        puis combien cela coûte et comment souscrire. Si vous cherchez d'abord à comprendre l'offre,
        notre{" "}
        <LienArticle slug="scpi-isr-environnementales-panorama">
          panorama des familles de SCPI ISR
        </LienArticle>{" "}
        la cartographie ; ici, il s'agit de trancher.
      </p>

      <h2>Comment choisir une SCPI ISR ?</h2>
      <p>
        Par élimination, en cinq filtres passés dans l'ordre. Chaque filtre écarte des candidates ;
        il ne sert à rien d'étudier le rapport extra-financier d'une SCPI que votre horizon de
        placement exclut déjà.
      </p>
      <div className="callout">
        <p>
          <strong>Les cinq filtres, dans l'ordre :</strong> votre besoin → l'immobilier et les
          comptes → les frais → la preuve extra-financière → l'enveloppe et la fiscalité.
        </p>
      </div>

      <h3>
        Premier filtre : votre horizon, votre besoin de liquidité, la part de votre patrimoine
      </h3>
      <p>
        Trois questions, à trancher avant de regarder le moindre véhicule. Pouvez-vous laisser cette
        somme investie huit à dix ans ? Disposez-vous, à côté, d'une épargne de précaution
        disponible ? Quelle part de votre patrimoine financier l'immobilier collectif
        représentera-t-il après cet achat ? Si la première réponse est non, arrêtez-vous là : une
        SCPI ne convient pas. Si l'immobilier pèse déjà lourd chez vous (résidence principale,
        locatif), en ajouter concentre votre risque sur une seule classe d'actifs. Notre guide{" "}
        <LienArticle slug="ou-placer-argent-facon-ethique-montant">
          où placer son argent de façon éthique selon le montant
        </LienArticle>{" "}
        aide à situer cette poche dans l'ensemble.
      </p>

      <h3>Deuxième filtre : la solidité immobilière et financière</h3>
      <p>
        Une SCPI responsable reste d'abord une SCPI. Avant de juger sa démarche ESG, lisez dans le
        rapport annuel et le dernier bulletin d'information :
      </p>
      <ul>
        <li>
          <strong>Le patrimoine</strong> : types d'immeubles (bureaux, commerces, santé, logistique,
          résidentiel), pays, nombre d'actifs et de locataires. Une SCPI concentrée sur un seul type
          d'immeuble ou sur quelques locataires porte un risque plus élevé.
        </li>
        <li>
          <strong>Le taux d'occupation financier</strong> et la durée résiduelle des baux : ils
          disent si les loyers d'aujourd'hui ont des chances d'être encore là dans trois ans.
        </li>
        <li>
          <strong>Le prix de la part comparé à la valeur de reconstitution</strong> : la
          réglementation impose que le prix de souscription reste dans une fourchette de plus ou
          moins 10 % autour de cette valeur. Une part vendue nettement au-dessus de la valeur de
          reconstitution est plus exposée à une baisse de prix.
        </li>
        <li>
          <strong>L'endettement</strong> : une SCPI qui emprunte augmente son revenu quand tout va
          bien et sa fragilité quand les taux montent ou que les valeurs baissent.
        </li>
        <li>
          <strong>Les réserves</strong> (report à nouveau) et la provision pour gros entretien : une
          SCPI qui distribue tout et ne met rien de côté aura du mal à financer les travaux que sa
          démarche ISR annonce.
        </li>
        <li>
          <strong>Les parts en attente de retrait</strong> : leur volume, rapporté à la
          capitalisation, et son évolution sur quatre trimestres. C'est l'indicateur de liquidité le
          plus direct.
        </li>
        <li>
          <strong>L'historique du prix de part</strong> : une baisse passée n'est pas disqualifiante
          en soi (elle peut signaler une valorisation réaliste), mais vous devez la connaître.
        </li>
      </ul>

      <h3>Troisième filtre : les frais</h3>
      <p>
        La commission de souscription est le premier poste. Elle est incluse dans le prix de la part
        : si elle s'élève à 10 %, votre part vaut à la revente environ 10 % de moins que ce que vous
        avez payé, dès le lendemain. Viennent ensuite la commission de gestion, prélevée sur les
        loyers, et des commissions ponctuelles (acquisition, cession, suivi des travaux). Des SCPI
        récentes suppriment la commission d'entrée ; elles appliquent le plus souvent des frais de
        gestion plus élevés et une pénalité en cas de sortie avant un certain nombre d'années. Ni
        l'un ni l'autre modèle n'est meilleur par principe : comparez le coût total sur votre durée
        de détention prévue. Nous détaillons ce calcul plus bas.
      </p>

      <h3>Quatrième filtre : la preuve extra-financière</h3>
      <p>
        Le label est un point de départ. La liste des fonds labellisés est publiée par{" "}
        <a
          href="https://www.lelabelisr.fr/comment-investir/fonds-labellises/"
          target="_blank"
          rel="noreferrer"
        >
          le site officiel du label ISR
        </a>{" "}
        : vérifiez-y la présence de la SCPI, plutôt que sur une plaquette. Selon les décomptes
        publiés par la profession et la presse spécialisée, entre 170 et 185 fonds immobiliers
        portent aujourd'hui ce label. Il ne suffit donc plus à départager. Cinq éléments le
        permettent :
      </p>
      <ul>
        <li>
          <strong>L'approche retenue.</strong> « Best-in-class » : la SCPI achète des immeubles déjà
          bien notés et s'engage à les maintenir. « Best-in-progress » : elle achète des immeubles
          moyens ou médiocres et s'engage à les améliorer. Beaucoup mêlent les deux. Aucune approche
          n'est supérieure ; elles ne répondent pas à la même attente. Voulez-vous détenir un parc
          sobre, ou financer la rénovation d'un parc qui ne l'est pas encore ?
        </li>
        <li>
          <strong>La part du patrimoine réellement notée</strong> et la note moyenne, comparée à la
          note seuil que la société de gestion s'est fixée.
        </li>
        <li>
          <strong>Les indicateurs physiques publiés</strong> : consommation d'énergie en kWh par m²
          et par an, émissions de gaz à effet de serre en kg de CO₂ équivalent par m², et leur
          évolution d'une année sur l'autre. Une trajectoire se juge sur au moins deux ou trois
          exercices.
        </li>
        <li>
          <strong>Le budget de travaux</strong> associé aux plans d'amélioration, et son
          financement.
        </li>
        <li>
          <strong>La classification européenne</strong> (SFDR) et la part d'alignement à la
          taxonomie verte déclarée dans l'annexe précontractuelle. Ce sont des déclarations de la
          société de gestion, non un audit ; elles indiquent ce qu'elle s'engage à publier.
        </li>
      </ul>
      <p>
        Pour la méthode de lecture détaillée du rapport, immeuble par immeuble, reportez-vous à
        notre comparaison{" "}
        <LienArticle slug="scpi-isr-vs-scpi-classique">SCPI ISR ou SCPI classique</LienArticle>, et
        à notre article sur{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ce que le label ISR garantit et ne garantit pas
        </LienArticle>
        , qui vaut aussi pour l'immobilier.
      </p>
      <div className="callout">
        <p>
          <strong>À savoir fin 2026 :</strong> le référentiel immobilier du label vient d'être
          révisé. D'après{" "}
          <a
            href="https://www.linfodurable.fr/finance-durable/le-nouveau-label-isr-immobilier-valide-par-le-ministre-de-leconomie-59902"
            target="_blank"
            rel="noreferrer"
          >
            L'Info Durable
          </a>
          , l'arrêté a été publié au Journal officiel le 27 novembre 2026, pour une application aux
          nouveaux candidats à partir du 1ᵉʳ janvier 2027 et un délai d'un an laissé aux fonds déjà
          labellisés pour s'y conformer. Le texte renforce le volet climat : une part croissante des
          actifs (15 % en 2028, 25 % en 2029, 35 % en 2030, selon la même source) devra suivre une
          stratégie de décarbonation étayée par une trajectoire d'au moins dix ans. Conséquence
          pratique pour vous : demandez à la société de gestion sous quelle version du référentiel
          la SCPI est labellisée, et à quelle date tombe son prochain audit de renouvellement. Les
          modalités exactes de transition sont à vérifier dans les documents publiés par le label.
        </p>
      </div>

      <h3>Cinquième filtre : l'enveloppe et la fiscalité</h3>
      <p>
        La même SCPI peut s'acheter en direct (au comptant, à crédit, en nue-propriété), dans une
        assurance vie ou dans un plan d'épargne retraite (PER), sous forme d'unité de compte. Le
        revenu net que vous en tirerez varie fortement de l'une à l'autre. Ce choix se fait après
        les quatre premiers filtres, mais avant de signer : toutes les SCPI ne sont pas référencées
        dans tous les contrats.
      </p>

      <h3>Quels pièges éviter au moment de choisir ?</h3>
      <ul>
        <li>
          <strong>Choisir sur le seul taux de distribution.</strong> Il rapporte le revenu au prix
          de la part ; une part dont le prix a baissé affiche mécaniquement un taux plus élevé.
          Regardez aussi l'évolution du prix de part.
        </li>
        <li>
          <strong>Prendre le label pour un tri.</strong> Quand une large part du marché est
          labellisée, le label vous dit qu'une méthode existe, pas qu'elle est exigeante.
        </li>
        <li>
          <strong>Oublier le délai de jouissance.</strong> Vos parts ne produisent de revenus qu'au
          bout de quelques mois (souvent trois à six) après la souscription.
        </li>
        <li>
          <strong>Confondre stabilité du prix et sécurité.</strong> Le prix d'une part de SCPI bouge
          peu parce qu'il est fixé par la société de gestion à partir d'expertises, pas parce que
          les immeubles ne peuvent pas perdre de valeur.
        </li>
        <li>
          <strong>Acheter à crédit sans marge.</strong> Les mensualités sont fixes, les revenus de
          la SCPI ne le sont pas.
        </li>
        <li>
          <strong>Se fier aux mots « verte », « durable », « à impact ».</strong> Aucun n'est une
          catégorie réglementée pour une SCPI. Notre{" "}
          <LienArticle slug="reperer-greenwashing-fonds-vert-methode">
            méthode pour repérer le greenwashing
          </LienArticle>{" "}
          s'applique telle quelle à une plaquette de SCPI.
        </li>
      </ul>

      <h3>La liste de contrôle avant de retenir une SCPI ISR</h3>
      <ol>
        <li>
          Je peux immobiliser cette somme au moins huit ans, et j'ai une épargne disponible à côté.
        </li>
        <li>
          La SCPI figure sur la liste officielle des fonds labellisés, et je connais la date de son
          prochain audit.
        </li>
        <li>
          Je sais si elle achète des immeubles déjà performants, des immeubles à améliorer, ou les
          deux.
        </li>
        <li>
          J'ai lu le dernier rapport extra-financier et j'y ai trouvé des indicateurs chiffrés sur
          au moins deux exercices.
        </li>
        <li>
          Je connais le taux d'occupation, l'endettement et le volume de parts en attente de
          retrait.
        </li>
        <li>Je connais le prix de la part, la valeur de reconstitution et la valeur de retrait.</li>
        <li>
          J'ai additionné tous les frais sur ma durée de détention, y compris ceux du contrat le cas
          échéant.
        </li>
        <li>
          J'ai comparé l'achat en direct et l'achat en assurance vie pour ma tranche d'imposition.
        </li>
        <li>J'ai lu le document d'informations clés, la note d'information et les statuts.</li>
        <li>Je sais comment et à quel prix je pourrais revendre, et dans quel délai probable.</li>
      </ol>

      <h2>Quelle est la meilleure SCPI ISR ?</h2>
      <p>
        Il n'y en a pas une : la réponse dépend de votre fiscalité, de votre besoin de revenus, de
        votre horizon et de ce que vous attendez du mot « responsable ». Nous ne publions pas de
        palmarès de noms, pour trois raisons. Un classement fondé sur le taux de distribution de
        l'an passé ne dit rien des revenus futurs. Un label peut ne pas être renouvelé. Et un « top
        SCPI ISR » sans méthode publiée est le plus souvent la liste des véhicules que son auteur
        distribue. Nous distribuons nous-mêmes des SCPI et sommes rémunérés à la souscription (la
        grille figure sur notre page <a href="/tarifs">tarifs</a>) : raison de plus pour vous donner
        des critères que vous pouvez appliquer sans nous.
      </p>

      <h3>Sur quels critères classer les SCPI ISR entre elles ?</h3>
      <table>
        <thead>
          <tr>
            <th>Critère</th>
            <th>Ce qu'il mesure</th>
            <th>Où le trouver</th>
            <th>Signal d'alerte</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Diversification</strong>
            </td>
            <td>Nombre d'immeubles, de locataires, de secteurs et de pays</td>
            <td>Rapport annuel</td>
            <td>Un locataire ou un immeuble pèse une part importante des loyers</td>
          </tr>
          <tr>
            <td>
              <strong>Occupation</strong>
            </td>
            <td>Taux d'occupation financier, durée résiduelle des baux</td>
            <td>Bulletin trimestriel ou semestriel</td>
            <td>Baisse continue sur plusieurs trimestres</td>
          </tr>
          <tr>
            <td>
              <strong>Valorisation</strong>
            </td>
            <td>Écart entre prix de part et valeur de reconstitution</td>
            <td>Rapport annuel, bulletin</td>
            <td>Prix de part proche du haut de la fourchette réglementaire</td>
          </tr>
          <tr>
            <td>
              <strong>Liquidité</strong>
            </td>
            <td>Parts en attente de retrait, collecte nette</td>
            <td>Bulletin, société de gestion</td>
            <td>File d'attente qui s'allonge, collecte négative</td>
          </tr>
          <tr>
            <td>
              <strong>Frais</strong>
            </td>
            <td>Coût total sur la durée de détention</td>
            <td>Document d'informations clés, note d'information</td>
            <td>Commissions ponctuelles nombreuses et peu lisibles</td>
          </tr>
          <tr>
            <td>
              <strong>Preuve ESG</strong>
            </td>
            <td>Part du parc notée, indicateurs énergie et carbone, travaux réalisés</td>
            <td>Rapport extra-financier, annexe SFDR</td>
            <td>Engagements sans chiffres, indicateurs qui changent chaque année</td>
          </tr>
          <tr>
            <td>
              <strong>Ancienneté et taille</strong>
            </td>
            <td>Recul disponible, capacité à diversifier</td>
            <td>Note d'information</td>
            <td>Véhicule très récent sans historique, ou très gros parc ancien à rénover</td>
          </tr>
        </tbody>
      </table>

      <h3>Quelle SCPI ISR pour quel profil ?</h3>
      <p>
        Les situations ci-dessous sont des cas types, décrits pour montrer comment les critères se
        combinent. Elles ne remplacent pas l'examen de votre situation réelle.
      </p>
      <table>
        <thead>
          <tr>
            <th>Situation type</th>
            <th>Ce qui compte le plus</th>
            <th>Piste à étudier en priorité</th>
            <th>Point de vigilance</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Actif fortement imposé, qui n'a pas besoin de revenus immédiats</td>
            <td>La fiscalité des revenus</td>
            <td>
              SCPI en unité de compte dans une assurance vie, parts en nue-propriété, ou SCPI
              investie hors de France
            </td>
            <td>Frais du contrat, durée du démembrement, fiscalité étrangère à déclarer</td>
          </tr>
          <tr>
            <td>Retraité peu imposé, qui cherche un complément de revenus</td>
            <td>La régularité des distributions</td>
            <td>Parts en pleine propriété, en direct, sur un véhicule diversifié</td>
            <td>Revenus non garantis ; garder une réserve disponible</td>
          </tr>
          <tr>
            <td>Épargnant qui prépare sa retraite à quinze ou vingt ans</td>
            <td>La capitalisation et la fiscalité à l'entrée</td>
            <td>SCPI en unité de compte dans un PER, ou versements programmés en direct</td>
            <td>Blocage du PER jusqu'à la retraite, sauf cas prévus par la loi</td>
          </tr>
          <tr>
            <td>Épargnant qui veut avant tout financer la rénovation du parc existant</td>
            <td>L'effet concret sur les immeubles</td>
            <td>SCPI à approche « best-in-progress » avec budget de travaux publié</td>
            <td>Charges de travaux qui pèsent sur le revenu à court terme</td>
          </tr>
          <tr>
            <td>Épargnant qui veut un parc déjà sobre</td>
            <td>La performance actuelle des immeubles</td>
            <td>SCPI à approche « best-in-class », immeubles récents ou certifiés</td>
            <td>Prix d'acquisition élevés, peu de transformation réelle</td>
          </tr>
          <tr>
            <td>Épargnant qui aura besoin de la somme dans moins de cinq ans</td>
            <td>La disponibilité</td>
            <td>Aucune SCPI : voir les alternatives plus bas</td>
            <td>Frais d'entrée non amortis, revente incertaine</td>
          </tr>
        </tbody>
      </table>
      <p>
        Une règle simple se dégage de ce tableau : plus votre tranche marginale d'imposition est
        élevée, plus l'enveloppe pèse dans le résultat, parfois davantage que le choix de la SCPI
        elle-même. Notre <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a>{" "}
        permet de poser un premier ordre de grandeur.
      </p>

      <h3>Faut-il en choisir une seule ou plusieurs ?</h3>
      <p>
        Dès que la somme le permet, répartir entre deux ou trois SCPI aux patrimoines différents
        (secteurs, pays, sociétés de gestion) réduit le risque lié à un véhicule. Cela a un coût :
        plus de documents à suivre, et parfois des minimums de souscription à respecter pour
        chacune. En dessous de quelques milliers d'euros, une seule SCPI largement diversifiée, ou
        une unité de compte dans un contrat, reste plus raisonnable qu'un saupoudrage.
      </p>

      <h2>Quelle est la différence entre une SCPI ISR et les placements voisins ?</h2>
      <p>
        On compare souvent la SCPI ISR à la SCPI sans label. La comparaison utile est plus large :
        elle inclut les autres manières de détenir de l'immobilier collectif, et la même SCPI selon
        qu'elle est logée ou non dans un contrat.
      </p>

      <h3>SCPI ISR, SCPI sans label, SCPI « article 8 ou 9 » : quelles différences ?</h3>
      <p>
        Le label ISR repose sur un référentiel public et sur un audit par un organisme certificateur
        indépendant, renouvelé périodiquement. La classification SFDR (articles 8 et 9 du règlement
        européen) est une déclaration de la société de gestion sur le niveau d'ambition du fonds et
        sur les informations qu'elle publiera. Une SCPI sans label ni classification reste soumise
        aux mêmes obligations réglementaires de rénovation que les autres, notamment le dispositif
        Éco-énergie tertiaire, dont{" "}
        <a
          href="https://www.ecologie.gouv.fr/politiques-publiques/eco-energie-tertiaire-eet"
          target="_blank"
          rel="noreferrer"
        >
          le ministère de la Transition écologique
        </a>{" "}
        rappelle les objectifs de réduction de consommation (40 % en 2030, 50 % en 2040, 60 % en
        2050). La différence tient donc moins à ce que la SCPI doit faire qu'à ce qu'elle s'engage à
        mesurer, à publier et à faire vérifier.
      </p>
      <p>
        Le cadre européen est lui-même en cours de refonte : les catégories « article 8 » et «
        article 9 » doivent laisser place à trois nouvelles catégories de produits, selon l'accord
        provisoire trouvé le 19 novembre 2026 entre le Conseil et le Parlement européens, deux ans
        après la publication du texte définitif. Nous suivons ce dossier dans{" "}
        <LienArticle slug="sfdr-refonte-et-regles-esma-noms-de-fonds-ce-qui-change">
          notre article sur la refonte de SFDR
        </LienArticle>
        . Tant que les nouveaux textes ne s'appliquent pas, les documents des SCPI continuent de se
        référer aux articles 8 et 9, expliqués dans{" "}
        <LienArticle slug="sfdr-article-8-ou-9-ce-que-ca-garantit">
          ce que garantit la classification SFDR
        </LienArticle>
        .
      </p>

      <h3>
        SCPI ISR, OPCI, société civile en unités de compte, foncière cotée : le tableau comparatif
      </h3>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>SCPI ISR</th>
            <th>OPCI grand public</th>
            <th>Société civile (unité de compte)</th>
            <th>Foncières cotées, ETF immobilier</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Ce que vous détenez</strong>
            </td>
            <td>Des parts d'une société qui possède surtout des immeubles</td>
            <td>Un fonds mêlant immeubles, titres financiers et liquidités</td>
            <td>Un fonds de fonds immobiliers (SCPI, OPCI, immeubles)</td>
            <td>Des actions de sociétés immobilières cotées</td>
          </tr>
          <tr>
            <td>
              <strong>Accès</strong>
            </td>
            <td>Direct, assurance vie, PER</td>
            <td>Compte-titres, assurance vie</td>
            <td>Assurance vie et PER uniquement, le plus souvent</td>
            <td>Compte-titres, parfois PEA ou assurance vie selon les titres</td>
          </tr>
          <tr>
            <td>
              <strong>Frais d'entrée</strong>
            </td>
            <td>Élevés en général (souvent 8 à 12 %), parfois nuls</td>
            <td>Plus faibles</td>
            <td>Faibles (souvent quelques pour cent)</td>
            <td>Frais de courtage</td>
          </tr>
          <tr>
            <td>
              <strong>Liquidité</strong>
            </td>
            <td>Dépend des souscriptions nouvelles ou d'un marché secondaire</td>
            <td>Rachat par le fonds, qui peut être suspendu ou plafonné</td>
            <td>Assurée par l'assureur dans les conditions du contrat</td>
            <td>Quotidienne, au cours de bourse</td>
          </tr>
          <tr>
            <td>
              <strong>Variation du prix</strong>
            </td>
            <td>Par paliers, décidée par la société de gestion</td>
            <td>Valeur liquidative périodique</td>
            <td>Valeur liquidative périodique</td>
            <td>Forte, en continu</td>
          </tr>
          <tr>
            <td>
              <strong>Fiscalité en direct</strong>
            </td>
            <td>Revenus fonciers</td>
            <td>Revenus de capitaux mobiliers le plus souvent</td>
            <td>Celle du contrat</td>
            <td>Dividendes et plus-values mobilières</td>
          </tr>
          <tr>
            <td>
              <strong>Label ISR possible</strong>
            </td>
            <td>Oui, référentiel immobilier</td>
            <td>Oui, référentiel immobilier</td>
            <td>Oui, référentiel immobilier</td>
            <td>Pas pour la foncière elle-même ; oui pour un fonds qui en détient</td>
          </tr>
          <tr>
            <td>
              <strong>Durée conseillée</strong>
            </td>
            <td>8 à 10 ans au moins</td>
            <td>8 ans environ</td>
            <td>8 ans environ</td>
            <td>Long terme, avec acceptation de la volatilité</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les ordres de grandeur de ce tableau sont à vérifier dans les documents de chaque véhicule.
        Pour la voie cotée, notre analyse{" "}
        <LienArticle slug="foncieres-cotees-scpi-immobilier-durable-bourse">
          foncières cotées ou SCPI pour investir dans l'immobilier durable
        </LienArticle>{" "}
        détaille ce que l'on gagne en liquidité et ce que l'on accepte en volatilité.
      </p>

      <h3>La même SCPI ISR en direct, en assurance vie ou en PER : quelles différences ?</h3>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Parts en direct</th>
            <th>Unité de compte en assurance vie</th>
            <th>Unité de compte en PER</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Qui est associé de la SCPI</strong>
            </td>
            <td>Vous</td>
            <td>L'assureur ; vous détenez une créance sur lui</td>
            <td>L'assureur ou le gestionnaire du plan</td>
          </tr>
          <tr>
            <td>
              <strong>Revenus</strong>
            </td>
            <td>Versés sur votre compte</td>
            <td>Réinvestis dans le contrat ; reversés en totalité ou en partie selon l'assureur</td>
            <td>Réinvestis dans le plan</td>
          </tr>
          <tr>
            <td>
              <strong>Imposition des revenus</strong>
            </td>
            <td>
              Revenus fonciers : barème de l'impôt sur le revenu et prélèvements sociaux, chaque
              année
            </td>
            <td>Aucune tant qu'il n'y a pas de rachat ; fiscalité de l'assurance vie au rachat</td>
            <td>Aucune pendant l'épargne ; fiscalité du PER à la sortie</td>
          </tr>
          <tr>
            <td>
              <strong>Frais supplémentaires</strong>
            </td>
            <td>Aucun au-delà de ceux de la SCPI</td>
            <td>Frais de gestion annuels du contrat, parfois frais sur versement</td>
            <td>Frais de gestion annuels du plan, parfois frais sur versement</td>
          </tr>
          <tr>
            <td>
              <strong>Sortie</strong>
            </td>
            <td>Retrait ou vente des parts, sans garantie de délai</td>
            <td>Rachat auprès de l'assureur, dans les conditions du contrat</td>
            <td>À la retraite, sauf cas de déblocage anticipé prévus par la loi</td>
          </tr>
          <tr>
            <td>
              <strong>Crédit, démembrement</strong>
            </td>
            <td>Possibles</td>
            <td>Non</td>
            <td>Non</td>
          </tr>
          <tr>
            <td>
              <strong>Choix de SCPI</strong>
            </td>
            <td>Tout le marché</td>
            <td>Celles référencées par le contrat, parfois avec un plafond</td>
            <td>Celles référencées par le plan</td>
          </tr>
          <tr>
            <td>
              <strong>Transmission</strong>
            </td>
            <td>Droits de succession de droit commun</td>
            <td>Régime propre à l'assurance vie</td>
            <td>Régime propre au PER, selon l'âge au décès</td>
          </tr>
          <tr>
            <td>
              <strong>Droit de renoncer</strong>
            </td>
            <td>Pas de délai général</td>
            <td>30 jours calendaires</td>
            <td>30 jours calendaires pour un PER assurantiel</td>
          </tr>
        </tbody>
      </table>
      <p>
        Deux précisions sur la colonne assurance vie. D'abord, la « liquidité assurée par l'assureur
        » s'entend dans les limites du contrat : lisez les conditions générales et l'annexe propre
        aux supports immobiliers, qui peuvent prévoir une pénalité en cas de sortie dans les
        premières années ou des restrictions en période de tension. Ensuite, la part des revenus
        reversée varie d'un assureur à l'autre : demandez le chiffre par écrit. Pour choisir le
        contrat lui-même, voir notre{" "}
        <LienArticle slug="guide-achat-assurance-vie-isr">
          guide d'achat de l'assurance vie ISR
        </LienArticle>
        , notre <LienArticle slug="guide-achat-per-isr">guide d'achat du PER ISR</LienArticle> et la
        comparaison{" "}
        <LienArticle slug="per-vs-assurance-vie-isr">PER ou assurance vie ISR</LienArticle>.
      </p>

      <h2>Quelles sont les alternatives à une SCPI ISR ?</h2>
      <p>
        Une SCPI ISR répond à un besoin précis : détenir de l'immobilier professionnel géré selon
        une méthode auditée, sans s'occuper de la gestion, sur une longue durée. Si l'un de ces
        termes ne vous correspond pas, un autre placement fera mieux l'affaire.
      </p>
      <table>
        <thead>
          <tr>
            <th>Alternative</th>
            <th>Ses avantages</th>
            <th>Ses limites</th>
            <th>À envisager si</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Société civile en unité de compte</strong>
            </td>
            <td>Frais d'entrée plus faibles, diversification entre plusieurs fonds</td>
            <td>Couches de frais superposées, disponible surtout en assurance vie</td>
            <td>Vous investissez dans un contrat et voulez limiter le coût d'entrée</td>
          </tr>
          <tr>
            <td>
              <strong>OPCI</strong>
            </td>
            <td>Poche de liquidités, valorisation plus fréquente</td>
            <td>Exposition partielle aux marchés financiers ; rachats parfois plafonnés</td>
            <td>Vous acceptez un produit hybride pour un horizon un peu plus court</td>
          </tr>
          <tr>
            <td>
              <strong>Foncières cotées, fonds ou ETF immobiliers</strong>
            </td>
            <td>Revente quotidienne, frais d'entrée réduits</td>
            <td>Volatilité des actions ; sensibilité aux taux d'intérêt</td>
            <td>La liquidité prime et vous supportez de fortes variations</td>
          </tr>
          <tr>
            <td>
              <strong>Achat d'un logement à rénover</strong>
            </td>
            <td>Maîtrise complète des travaux, effet de levier du crédit, aides à la rénovation</td>
            <td>Temps, risque concentré sur un bien, gestion locative</td>
            <td>Vous voulez agir vous-même et disposez de temps</td>
          </tr>
          <tr>
            <td>
              <strong>Foncières solidaires et produits labellisés Finansol</strong>
            </td>
            <td>Utilité sociale directe (logement très social, lieux partagés)</td>
            <td>Rendement faible ou nul, liquidité limitée</td>
            <td>L'utilité sociale passe avant le revenu</td>
          </tr>
          <tr>
            <td>
              <strong>Fonds ISR en actions ou obligations vertes</strong>
            </td>
            <td>Diversification hors immobilier, liquidité, frais d'entrée faibles</td>
            <td>Risque de marché ; exigence variable selon les fonds</td>
            <td>L'immobilier pèse déjà lourd dans votre patrimoine</td>
          </tr>
          <tr>
            <td>
              <strong>Fonds en euros, livrets solidaires</strong>
            </td>
            <td>Capital garanti par l'assureur ou la banque, disponibilité</td>
            <td>Rendement modeste ; transparence limitée sur ce qui est financé</td>
            <td>Vous aurez besoin de la somme à court terme</td>
          </tr>
          <tr>
            <td>
              <strong>Financement participatif immobilier</strong>
            </td>
            <td>Durée courte, projet identifié</td>
            <td>Risque de défaut et de retard, capital non garanti, peu de diversification</td>
            <td>Vous y consacrez une petite part, en connaissance du risque</td>
          </tr>
        </tbody>
      </table>
      <p>
        Chacune de ces pistes a son article sur le site : les{" "}
        <LienArticle slug="obligations-vertes-vs-obligations-classiques">
          obligations vertes
        </LienArticle>
        , le <LienArticle slug="label-finansol-finance-solidaire">label Finansol</LienArticle>, les{" "}
        <LienArticle slug="livrets-epargne-solidaire-alternative-livret-a">
          livrets solidaires
        </LienArticle>
        , et{" "}
        <LienArticle slug="investissement-immobilier-responsable-commencer">
          l'immobilier responsable en direct
        </LienArticle>
        .
      </p>

      <h3>Dans quels cas vaut-il mieux ne pas souscrire de SCPI ISR ?</h3>
      <ul>
        <li>Vous pourriez avoir besoin de cette somme dans les cinq ans.</li>
        <li>Vous n'avez pas d'épargne de précaution disponible à côté.</li>
        <li>
          Votre patrimoine est déjà composé en grande majorité d'immobilier, et vous êtes fortement
          imposé sur vos revenus fonciers.
        </li>
        <li>
          Vous attendez du placement qu'il respecte des exclusions personnelles précises (un type de
          locataire, par exemple) que le référentiel du label ne prévoit pas : vérifiez la liste des
          locataires avant de conclure, car le label ne la filtre pas à votre place.
        </li>
        <li>
          Vous comptez sur un revenu fixe pour rembourser un crédit ou payer une charge
          incompressible.
        </li>
        <li>
          Vous n'acceptez pas l'idée que le prix de la part puisse baisser pendant plusieurs années.
        </li>
      </ul>

      <h2>Quelles sont les solutions du marché, à quel coût, et comment souscrire ?</h2>

      <h3>Auprès de qui peut-on acheter une SCPI ISR ?</h3>
      <table>
        <thead>
          <tr>
            <th>Acteur</th>
            <th>Ce qu'il propose</th>
            <th>Son intérêt</th>
            <th>Sa limite</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>La société de gestion</strong>
            </td>
            <td>Ses propres SCPI, en direct</td>
            <td>Information de première main</td>
            <td>Aucune comparaison avec les autres maisons</td>
          </tr>
          <tr>
            <td>
              <strong>Une banque</strong>
            </td>
            <td>En général les SCPI de son groupe, souvent en assurance vie</td>
            <td>Interlocuteur habituel, crédit possible</td>
            <td>Gamme restreinte</td>
          </tr>
          <tr>
            <td>
              <strong>Une plateforme en ligne</strong>
            </td>
            <td>Un large choix de SCPI, parfois une remise sur les frais</td>
            <td>Comparaison rapide, souscription dématérialisée</td>
            <td>Peu d'analyse de votre situation ; classements à lire avec recul</td>
          </tr>
          <tr>
            <td>
              <strong>Un conseiller en gestion de patrimoine ou un courtier</strong>
            </td>
            <td>Une sélection de SCPI et de contrats, avec étude de votre situation</td>
            <td>Choix de l'enveloppe, montage (crédit, démembrement), suivi</td>
            <td>Rémunéré par commission le plus souvent : demandez la grille</td>
          </tr>
          <tr>
            <td>
              <strong>Un assureur, via un contrat</strong>
            </td>
            <td>Des SCPI en unités de compte</td>
            <td>Fiscalité et liquidité du contrat</td>
            <td>Liste fermée, frais du contrat, revenus parfois reversés en partie</td>
          </tr>
        </tbody>
      </table>
      <p>
        Quel que soit le canal, le prix de la part est le même : il est fixé par la société de
        gestion. Ce qui change, c'est l'étendue du choix, la qualité de l'analyse et, parfois, une
        rétrocession d'une partie de la commission. Vérifiez l'immatriculation de votre
        interlocuteur sur le registre de l'ORIAS, et posez toujours la même question : comment
        êtes-vous rémunéré sur ce produit ? Notre article{" "}
        <LienArticle slug="comment-choisir-conseiller-investissement-ethique-questions">
          les questions à poser à un conseiller en investissement éthique
        </LienArticle>{" "}
        en donne la liste complète.
      </p>

      <h3>Combien coûte réellement une SCPI ISR ?</h3>
      <p>
        Le tableau ci-dessous repose sur des hypothèses fictives, choisies pour être rondes et
        proches des ordres de grandeur courants. Elles ne décrivent aucune SCPI réelle et ne
        constituent ni une prévision ni une promesse de revenu. Remplacez chaque chiffre par celui
        des documents du véhicule et du contrat que vous étudiez.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poste (exemple fictif, 20 000 € investis)</th>
            <th>En direct</th>
            <th>En assurance vie</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frais sur versement du contrat (hypothèse : 1 %)</td>
            <td>Sans objet</td>
            <td>200 €</td>
          </tr>
          <tr>
            <td>Commission de souscription de la SCPI (hypothèse : 10 %, incluse dans le prix)</td>
            <td>2 000 €</td>
            <td>Environ 1 980 € (sur 19 800 € investis)</td>
          </tr>
          <tr>
            <td>Valeur de revente théorique le lendemain</td>
            <td>18 000 €</td>
            <td>Environ 17 820 €</td>
          </tr>
          <tr>
            <td>Délai de jouissance (hypothèse : 5 mois)</td>
            <td>Pas de revenu pendant 5 mois</td>
            <td>Selon l'assureur, parfois réduit</td>
          </tr>
          <tr>
            <td>Commission de gestion de la SCPI (hypothèse : 11 % des loyers)</td>
            <td>Déjà déduite du revenu distribué</td>
            <td>Déjà déduite du revenu distribué</td>
          </tr>
          <tr>
            <td>Frais de gestion annuels du contrat (hypothèse : 0,85 %)</td>
            <td>Sans objet</td>
            <td>Environ 170 € par an</td>
          </tr>
          <tr>
            <td>Part des revenus reversée (hypothèse : 90 % en assurance vie)</td>
            <td>100 %</td>
            <td>90 %</td>
          </tr>
          <tr>
            <td>Impôt annuel sur les revenus</td>
            <td>Oui : barème et prélèvements sociaux</td>
            <td>Non, tant qu'il n'y a pas de rachat</td>
          </tr>
        </tbody>
      </table>
      <p>
        Ce tableau montre deux choses. Avec 10 % de commission d'entrée, il faut plusieurs années de
        revenus pour simplement retrouver la mise : c'est la raison arithmétique de la durée de
        détention conseillée. Et l'assurance vie n'est pas gratuite : elle échange une fiscalité
        plus douce contre des frais annuels et, parfois, une fraction des revenus. Le point
        d'équilibre dépend de votre tranche d'imposition. Pour le détail des frais d'un contrat,
        voir{" "}
        <LienArticle slug="assurance-vie-isr-frais-reels-combien-ca-coute">
          combien coûte réellement une assurance vie ISR
        </LienArticle>
        .
      </p>

      <h3>Quelle fiscalité s'applique en 2026 ?</h3>
      <ul>
        <li>
          <strong>En direct, en pleine propriété.</strong> Les revenus sont des revenus fonciers,
          soumis au barème de l'impôt sur le revenu et aux prélèvements sociaux. D'après{" "}
          <a
            href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2329"
            target="_blank"
            rel="noreferrer"
          >
            Service-Public.fr
          </a>
          , le taux des prélèvements sociaux reste de 17,2 % sur les revenus fonciers en 2026 : la
          hausse de la CSG votée pour 2026 ne les concerne pas. Le régime micro-foncier (abattement
          forfaitaire de 30 %) est réservé aux foyers dont les revenus fonciers bruts ne dépassent
          pas 15 000 € et qui louent aussi un bien nu en direct : il n'est pas ouvert si vos seuls
          revenus fonciers viennent de SCPI ; à défaut, le régime réel permet de déduire les
          intérêts d'un emprunt.
        </li>
        <li>
          <strong>SCPI investies hors de France.</strong> Les loyers de source étrangère sont
          imposés selon les conventions fiscales, avec un mécanisme qui évite la double imposition
          et, en principe, sans prélèvements sociaux français. La déclaration est plus complexe ; la
          société de gestion fournit chaque année un relevé fiscal.
        </li>
        <li>
          <strong>Revente des parts en direct.</strong> La plus-value relève du régime des
          plus-values immobilières, avec des abattements selon la durée de détention.
        </li>
        <li>
          <strong>Nue-propriété.</strong> Vous achetez les parts avec une décote et ne percevez
          aucun revenu pendant la durée du démembrement, donc aucun impôt sur ces revenus. Vous
          récupérez la pleine propriété au terme. La contrepartie : une immobilisation ferme et un
          marché de revente très étroit.
        </li>
        <li>
          <strong>Assurance vie.</strong> Aucune imposition tant que vous ne rachetez pas. Au
          rachat, seule la part de gains est imposée, avec un abattement annuel après huit ans. Les
          prélèvements sociaux sur l'assurance vie restent eux aussi de 17,2 % en 2026, d'après la
          même source.
        </li>
        <li>
          <strong>PER.</strong> Les versements sont déductibles du revenu imposable dans la limite
          d'un plafond ; la sortie est imposée. L'intérêt dépend de l'écart entre votre tranche
          d'imposition aujourd'hui et à la retraite.
        </li>
        <li>
          <strong>Impôt sur la fortune immobilière.</strong> Les parts de SCPI entrent dans
          l'assiette pour leur fraction immobilière, y compris, en principe, lorsqu'elles sont
          détenues dans un contrat d'assurance vie rachetable.
        </li>
      </ul>
      <p>
        Les règles fiscales changent presque chaque année, et leur effet dépend de votre situation :
        vérifiez-les sur les sources officielles ou avec un professionnel avant de décider. Notre
        article{" "}
        <LienArticle slug="passer-epargne-isr-fiscalite-par-enveloppe">
          la fiscalité par enveloppe quand on passe son épargne en ISR
        </LienArticle>{" "}
        en donne une vue d'ensemble.
      </p>

      <h3>Quelles sont les étapes pour souscrire des parts de SCPI ISR ?</h3>
      <ol>
        <li>
          <strong>Fixer le montant et l'horizon</strong>, après avoir isolé votre épargne de
          précaution.
        </li>
        <li>
          <strong>Choisir l'enveloppe</strong> : direct, assurance vie ou PER, selon votre fiscalité
          et votre besoin de revenus.
        </li>
        <li>
          <strong>Constituer une liste courte</strong> de deux à quatre SCPI à l'aide des cinq
          filtres, à partir de la liste officielle des fonds labellisés.
        </li>
        <li>
          <strong>Demander et lire les documents</strong> : document d'informations clés, note
          d'information visée par l'Autorité des marchés financiers (AMF), statuts, dernier rapport
          annuel, dernier bulletin d'information, rapport extra-financier, annexe SFDR.
        </li>
        <li>
          <strong>Répondre aux questionnaires réglementaires</strong> : connaissance et expérience,
          situation financière, objectifs, préférences en matière de durabilité. Notre article sur{" "}
          <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
            le questionnaire de durabilité
          </LienArticle>{" "}
          explique comment y répondre sans vous fermer de portes.
        </li>
        <li>
          <strong>Signer le bulletin de souscription</strong> (ou l'avenant d'arbitrage dans un
          contrat) et fournir les pièces.
        </li>
        <li>
          <strong>Verser les fonds</strong> par virement depuis un compte à votre nom.
        </li>
        <li>
          <strong>Recevoir l'attestation de parts</strong>, puis attendre la fin du délai de
          jouissance pour le premier revenu.
        </li>
        <li>
          <strong>Suivre</strong> : bulletin périodique, rapport annuel, rapport extra-financier,
          renouvellement du label. Une lecture par an suffit, à date fixe.
        </li>
      </ol>

      <h3>Quels documents faut-il fournir, et quels délais prévoir ?</h3>
      <p>
        En règle générale : une pièce d'identité en cours de validité, un justificatif de domicile
        récent, un relevé d'identité bancaire, et des informations sur l'origine des fonds, avec
        justificatifs pour les sommes importantes (relevé de compte, acte de vente, attestation de
        donation). La liste exacte dépend de la société de gestion et du montant.
      </p>
      <p>
        Les délais varient d'un acteur à l'autre. À titre indicatif, comptez de quelques jours à
        deux ou trois semaines entre un dossier complet et l'enregistrement des parts, puis le délai
        de jouissance propre à la SCPI avant le premier revenu. Un achat à crédit allonge le
        calendrier du temps d'obtention du prêt. Pour un achat dans un contrat d'assurance vie
        existant, un simple arbitrage suffit, dans les délais et aux dates de valeur prévus par le
        contrat. Pour ouvrir un contrat, les étapes sont décrites dans{" "}
        <LienArticle slug="souscrire-assurance-vie-isr-etapes-documents-delais">
          souscrire une assurance vie ISR : étapes, documents, délais
        </LienArticle>
        .
      </p>

      <h3>Peut-on revenir sur sa décision après avoir signé ?</h3>
      <p>
        En assurance vie et en PER assurantiel, vous disposez de 30 jours calendaires pour renoncer
        au contrat à compter du moment où vous êtes informé de sa conclusion. Ce droit porte sur le
        contrat, pas sur un arbitrage réalisé plus tard à l'intérieur. Pour des parts achetées en
        direct, il n'existe pas de délai de renonciation général équivalent. Des règles
        particulières existent en cas de démarchage ou de crédit affecté : faites-vous préciser par
        écrit, avant de signer, celles qui s'appliquent à votre souscription. Une fois les parts
        enregistrées, revenir en arrière signifie les revendre, à la valeur de retrait, donc en
        supportant la commission de souscription.
      </p>

      <h2>Quels sont les risques d'une SCPI ISR ?</h2>
      <p>
        Le label ne supprime aucun des risques d'une SCPI. Il en modifie un : l'exposition aux
        obligations de rénovation.
      </p>
      <ul>
        <li>
          <strong>Risque de perte en capital.</strong> La valeur des immeubles peut baisser, et le
          prix de la part avec elle. Plusieurs SCPI ont abaissé leur prix de part ces dernières
          années, après la remontée des taux d'intérêt.
        </li>
        <li>
          <strong>Risque de liquidité.</strong> La revente dépend de l'arrivée de nouveaux
          souscripteurs ou d'acheteurs sur le marché secondaire. Des associés de certaines SCPI ont
          dû patienter de longs mois. Aucune société de gestion ne garantit le rachat.
        </li>
        <li>
          <strong>Risque de revenu.</strong> Les distributions suivent les loyers encaissés : départ
          d'un locataire, renégociation de bail, travaux, tout cela les réduit.
        </li>
        <li>
          <strong>Risque de taux et d'endettement.</strong> La hausse des taux pèse sur la valeur
          des immeubles et sur le coût de la dette de la SCPI, comme sur celui de votre propre
          crédit.
        </li>
        <li>
          <strong>Risque lié aux travaux.</strong> Une SCPI qui s'engage à améliorer un parc ancien
          devra financer ces travaux. Si les budgets sont sous-estimés, le revenu distribué en
          pâtit. À l'inverse, un parc non rénové s'expose à une perte de valeur locative.
        </li>
        <li>
          <strong>Risque de perte du label.</strong> Le label est accordé pour une durée limitée. Un
          non-renouvellement n'entraîne aucune indemnisation et ne vous donne aucun droit de sortie
          particulier.
        </li>
        <li>
          <strong>Risque de déception sur le sens.</strong> Le référentiel porte sur la gestion des
          immeubles. Il ne dit rien de l'activité des locataires, sauf engagement propre à la SCPI.
        </li>
        <li>
          <strong>Risque fiscal et réglementaire.</strong> Les règles d'imposition, le référentiel
          du label et le cadre européen évoluent.
        </li>
      </ul>
      <p>
        Pour situer le marché sans en tirer de prévision :{" "}
        <a
          href="https://www.aspim.fr/actualites/collecte-et-performance-des-fonds-immobiliers-grand-public-en-2025-des-signaux-damelioration-dans-des-marches-encore-sous-contraintes/"
          target="_blank"
          rel="noreferrer"
        >
          l'ASPIM
        </a>
        , l'association professionnelle du secteur, publie chaque trimestre la collecte, les taux de
        distribution moyens et l'évolution des prix de parts. Ces moyennes recouvrent des écarts
        importants d'un véhicule à l'autre, et les performances passées ne préjugent pas des
        performances futures. Nos articles{" "}
        <LienArticle slug="pieges-inconvenients-investissement-ethique">
          les pièges de l'investissement éthique
        </LienArticle>{" "}
        et{" "}
        <LienArticle slug="investir-ethique-performance-chiffres">
          investissement éthique et performance : les chiffres
        </LienArticle>{" "}
        replacent ces risques dans un cadre plus large.
      </p>

      <h2>Vos questions sur l'achat d'une SCPI ISR</h2>
      <FaqArticle items={meta.faq!} />
      <p>
        Pour une question qui ne figure pas ici, la page <a href="/questions">questions</a> du site
        regroupe les réponses classées par thème.
      </p>

      <h2>Avant de signer : l'essentiel, et la suite</h2>
      <p>
        <strong>L'essentiel.</strong> Une SCPI ISR se choisit en cinq filtres : votre besoin,
        l'immobilier et les comptes, les frais, la preuve extra-financière, l'enveloppe. La
        meilleure est celle qui passe les cinq pour votre situation, pas celle qui affiche le taux
        de distribution le plus élevé ni celle qui multiplie les logos. Le label atteste une méthode
        auditée ; la preuve est dans le rapport annuel.
      </p>
      <p>
        <strong>Ce qu'il en coûte de choisir trop vite.</strong> Une commission d'entrée de l'ordre
        de 10 % qui ne se récupère qu'avec le temps, des revenus imposés au taux fort faute d'avoir
        comparé les enveloppes, et des parts que l'on ne revend pas au moment où l'on en a besoin.
        Ces trois erreurs sont les plus fréquentes, et toutes se préviennent avant la signature,
        aucune après.
      </p>
      <p>
        <strong>L'étape suivante.</strong> Ouvrez la liste officielle des fonds labellisés, retenez
        trois SCPI, et demandez pour chacune le dernier rapport extra-financier et le volume de
        parts en attente de retrait. Si vous hésitez encore sur l'intérêt du label, lisez{" "}
        <LienArticle slug="scpi-isr-vs-scpi-classique">
          SCPI ISR ou SCPI classique : les différences réelles
        </LienArticle>
        . Si c'est l'enveloppe qui vous arrête, notre{" "}
        <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a> et l'article{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          quelle enveloppe pour un investissement éthique
        </LienArticle>{" "}
        vous feront gagner du temps.
      </p>
      <p>
        <strong>Si vous préférez en parler.</strong> Notre cabinet, EXP Capital, est mandataire
        d'intermédiaire d'assurance (ORIAS n° 25005915, vérifiable sur orias.fr). Vous pouvez{" "}
        <a href="/contact">prendre rendez-vous</a> pour un premier échange, offert et sans
        engagement, afin de passer votre liste courte au crible des cinq filtres. Notre rémunération
        est détaillée sur la page <a href="/tarifs">tarifs</a>.
      </p>
      <p>
        <em>
          Ce guide est informatif et ne constitue pas un conseil personnalisé. Les parts de SCPI et
          les unités de compte présentent un risque de perte en capital et un risque de liquidité ;
          les revenus ne sont pas garantis ; les performances passées ne préjugent pas des
          performances futures. Les règles, taux et seuils cités peuvent évoluer : vérifiez les
          sources officielles avant toute décision.
        </em>
      </p>
    </>
  );
}
