import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "produits-structures-verts-esg-que-financent-ils",
  title: "Produit structuré vert ou ESG : que finance-t-il ?",
  excerpt:
    "Un produit structuré « vert » est d'abord un prêt à une banque. Ce que finance votre argent, le risque de perte et les questions à poser avant de signer.",
  readingTime: "12 min",
  category: "Labels & Greenwashing",
  date: "2026-12-26",
  tags: ["produit structuré", "ESG", "obligations vertes", "indice à décrément", "greenwashing"],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Un produit structuré ESG finance-t-il des entreprises responsables ?",
      a: "Non quand seul le sous-jacent est un indice ESG : votre argent est prêté à la banque émettrice, qui l'utilise pour ses besoins généraux, et l'indice sert uniquement à calculer ce qu'elle vous devra. Les entreprises de l'indice ne reçoivent rien de votre souscription. Un fléchage vers des actifs verts n'existe que si la documentation d'émission le prévoit expressément.",
    },
    {
      q: "Le capital d'un produit structuré vert est-il garanti ?",
      a: "Le qualificatif vert ou ESG n'apporte aucune garantie. Le niveau de protection figure dans la formule : protection totale à l'échéance, protection conditionnée à une barrière, ou aucune. Même une protection totale repose sur la capacité de l'émetteur à payer, et elle ne vaut en général qu'à l'échéance.",
    },
    {
      q: "Que devient mon argent si la banque émettrice fait défaut ?",
      a: "Vous êtes créancier de l'émetteur et pouvez perdre tout ou partie de votre capital, quelle que soit la performance de l'indice. La garantie des dépôts ne couvre pas un titre de créance. La garantie des titres intervient quand l'établissement qui conserve vos titres ne peut plus les restituer, ce qui est un autre cas.",
    },
    {
      q: "Puis-je sortir d'un produit structuré avant l'échéance ?",
      a: "Souvent oui, mais au prix du jour, qui peut être inférieur à votre mise même si l'indice n'a pas franchi la barrière. La formule de protection ne s'applique pas à une revente anticipée. Vérifiez dans le document d'informations clés les conditions de sortie, les frais de sortie et l'existence d'un rachat par l'émetteur.",
    },
    {
      q: "Le coupon affiché est-il un rendement assuré ?",
      a: "Dans la plupart des formules, non. Le coupon est versé si le sous-jacent respecte un seuil à une date d'observation. S'il ne le respecte pas, il est reporté ou perdu selon le contrat. Lisez la condition exacte avant de comparer ce chiffre au taux d'un fonds en euros ou d'un livret.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          Un produit structuré présenté comme « vert » ou « ESG » est un prêt que vous accordez à
          une banque, remboursé selon une formule. Si seul l'indice est filtré sur des critères ESG,
          les entreprises de cet indice ne reçoivent rien de votre argent. Si l'émetteur s'engage à
          affecter un montant équivalent à des actifs verts, cet engagement se lit dans la
          documentation d'émission, et la formule garde les mêmes risques. Nous conseillons de ne
          pas signer tant que vous ne pouvez pas dire lequel des deux cas s'applique, ce que vous
          perdez dans le pire scénario et ce que coûte le produit.
        </p>
      </div>

      <p>
        La proposition arrive en général avec une date limite : une plaquette, un coupon de
        plusieurs points au-dessus des livrets, un mot sur le climat, et une période de
        commercialisation qui se ferme dans quelques semaines. Avant de répondre, il vous faut
        savoir où va l'argent, ce qui conditionne le coupon et dans quels cas vous récupérez moins
        que votre mise. La date de clôture n'y change rien.
      </p>

      <h2>Qu'est-ce qu'un produit structuré ?</h2>
      <p>
        C'est, dans sa forme la plus courante, un titre de créance : une banque l'émet, vous le
        souscrivez, et elle vous doit à une date donnée une somme calculée par une formule. Certains
        produits prennent la forme de fonds à formule. Cet article traite surtout des titres de
        créance, que l'on achète sur un compte-titres ou que l'on loge en unité de compte dans un
        contrat d'assurance vie.
      </p>
      <p>La formule repose sur quelques pièces que l'on retrouve d'un produit à l'autre.</p>
      <ul>
        <li>
          Le <strong>sous-jacent</strong> est ce que la formule observe : un indice, une action, un
          panier d'actions.
        </li>
        <li>
          Le <strong>coupon</strong> est la rémunération promise si une condition est remplie.
        </li>
        <li>
          La <strong>barrière</strong> est un seuil exprimé en pourcentage du niveau de départ. Il
          en existe pour le coupon, pour le remboursement anticipé et pour la protection du capital.
        </li>
        <li>
          Le <strong>rappel anticipé</strong> met fin au produit avant l'échéance quand le
          sous-jacent dépasse un niveau à une date d'observation.
        </li>
      </ul>
      <p>
        Exemple pédagogique, avec des chiffres choisis pour le calcul : vous placez 10 000 € sur un
        produit de dix ans au plus, qui sert 7 % par année écoulée et se rembourse dès qu'à une date
        anniversaire l'indice est au moins à son niveau initial. La protection du capital joue à
        l'échéance tant que l'indice n'a pas perdu plus de 40 %.
      </p>
      <table>
        <thead>
          <tr>
            <th>Scénario</th>
            <th>Quand le produit s'arrête</th>
            <th>Somme remboursée avant frais d'enveloppe et impôts</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Indice en hausse au premier anniversaire</td>
            <td>Année 1</td>
            <td>10 700 €</td>
          </tr>
          <tr>
            <td>Indice revenu à son niveau initial à la quatrième date</td>
            <td>Année 4</td>
            <td>12 800 €</td>
          </tr>
          <tr>
            <td>Jamais de rappel, indice à -30 % au terme</td>
            <td>Année 10</td>
            <td>10 000 €</td>
          </tr>
          <tr>
            <td>Jamais de rappel, indice à -50 % au terme</td>
            <td>Année 10</td>
            <td>5 000 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Cette hypothèse est illustrative. Les performances passées ne préjugent pas des performances
        futures et le capital peut être perdu en partie ou en totalité, en particulier si l'émetteur
        fait défaut. Dans ce type de formule, une fois la barrière franchie, la perte se compte
        depuis le niveau de départ. Et la troisième ligne rend 10 000 € au bout de dix ans, sans
        rémunération et avec un pouvoir d'achat réduit par l'inflation.
      </p>

      <h2>Que finance un produit structuré « vert » ou « ESG » ?</h2>
      <p>
        Le plus souvent, il finance la banque qui l'émet. Le qualificatif responsable peut désigner
        deux montages différents, parfois combinés, et la plaquette ne les distingue pas toujours
        nettement.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Indice sous-jacent filtré ESG</th>
            <th>Émission verte ou sociale de la banque</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ce qui est « responsable »</td>
            <td>La règle de sélection des valeurs de l'indice</td>
            <td>L'affectation annoncée d'un montant équivalent aux fonds levés</td>
          </tr>
          <tr>
            <td>Qui reçoit votre argent</td>
            <td>L'émetteur, pour ses besoins généraux</td>
            <td>L'émetteur, qui s'engage sur des catégories d'actifs</td>
          </tr>
          <tr>
            <td>Ce qui détermine votre gain</td>
            <td>Le niveau de l'indice</td>
            <td>Le sous-jacent de la formule, souvent sans lien avec les actifs verts</td>
          </tr>
          <tr>
            <td>Ce que vous pouvez vérifier</td>
            <td>La méthode et la composition de l'indice</td>
            <td>Le document-cadre de l'émetteur et son rapport d'allocation</td>
          </tr>
          <tr>
            <td>Qui porte le risque sur les projets ou les entreprises</td>
            <td>Vous portez le risque de marché de l'indice, à travers la formule</td>
            <td>Vous portez le risque de crédit de l'émetteur, et non celui de chaque projet</td>
          </tr>
        </tbody>
      </table>

      <h3>L'indice ESG : une règle de calcul</h3>
      <p>
        Quand le produit suit un indice « climat » ou « ESG », aucune des entreprises de l'indice ne
        touche un euro de votre souscription. L'indice mesure l'évolution d'actions déjà en
        circulation, et il sert à calculer ce que la banque vous devra.
      </p>
      <p>
        L'AMF a traité ce point dans son{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2021-04/guide-communications-a-caractere-promotionnel-20210426.pdf"
          target="_blank"
          rel="noreferrer"
        >
          guide des communications promotionnelles sur les titres de créance structurés (26 avril
          2021)
        </a>{" "}
        : elle vérifie que la présentation ne laisse pas entendre qu'un titre indexé sur un indice
        ESG contribue directement au financement de l'économie verte ou sociale quand ce n'est pas
        le cas. Sa{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2025-12/doc-2010-05_decembre-2025_0.pdf"
          target="_blank"
          rel="noreferrer"
        >
          position DOC-2010-05, mise à jour le 8 décembre 2025
        </a>
        , vise aussi le risque d'une mise en relief disproportionnée du thème ESG par rapport aux
        caractéristiques du produit. Cherchez dans la brochure la phrase qui dit que les sommes
        collectées ne financent pas directement de projets ESG.
      </p>
      <p>
        Un filtre ESG peut aussi être très étroit et conserver des producteurs d'énergies fossiles.
        La méthode de l'indice et sa liste de valeurs le montrent. Notre article sur{" "}
        <LienArticle slug="reperer-greenwashing-fonds-vert-methode">
          la façon de repérer le greenwashing d'un fonds vert
        </LienArticle>{" "}
        donne une grille de lecture qui s'applique aussi à un indice.
      </p>

      <h3>L'émission verte : un engagement de l'émetteur</h3>
      <p>
        Ici, la banque annonce qu'elle affectera un montant équivalent à l'argent levé à des prêts
        ou à des actifs qu'elle classe comme verts ou sociaux, selon un document-cadre qu'elle
        rédige, et qu'elle publiera un suivi. L'argent entre dans son bilan et peut servir à
        refinancer des prêts déjà accordés. Vérifiez la part de refinancement, les catégories
        éligibles, l'existence d'une revue externe et la publication du rapport d'allocation. La
        mécanique de ce fléchage, avec ses limites, est détaillée dans{" "}
        <LienArticle slug="obligations-vertes-vs-obligations-classiques">
          notre comparaison entre obligation verte et obligation classique
        </LienArticle>
        , utile parce qu'elle isole ce que le « vert » change sans la couche de la formule.
      </p>
      <p>
        La{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2026-05/20250401_cartographie_produits_structures_pole_commun_ACPR_AMF.pdf"
          target="_blank"
          rel="noreferrer"
        >
          cartographie publiée en avril 2025 par le pôle commun de l'AMF et de l'ACPR
        </a>
        , qui porte sur les années 2021 à 2023, situe les deux montages. En fin de période, les
        indices à thème ESG ne concernaient plus que 5 % du nombre de produits commercialisés (18 %
        en 2021) et près d'un quart des encours (46 % en 2021). Les produits adossés à des
        obligations vertes ou sociales représentaient environ 1 % du nombre et environ 15 % des
        encours.
      </p>

      <h2>Qu'est-ce qu'un indice à décrément ?</h2>
      <p>
        C'est un indice calculé en réinvestissant les dividendes des entreprises, puis en
        retranchant chaque année un montant fixé d'avance, en pourcentage ou en points. L'écart
        entre les dividendes versés et ce prélèvement joue pour ou contre vous. Ce mécanisme aide la
        banque à couvrir son risque sur les dividendes, et il permet souvent d'afficher un coupon
        plus élevé. Des indices à thème ESG construits pour ces produits en comportent parfois un :
        le nom de l'indice et sa fiche le disent.
      </p>
      <p>
        Prenons, toujours à titre d'exemple, un indice qui démarre à 1 000 points, des actions dont
        les cours ne bougent pas pendant dix ans, 3 % de dividendes par an et un prélèvement de 50
        points par an appliqué en fin d'année. L'indice vaut 980 points après un an, 894 après six
        ans et environ 771 après dix ans. Il a perdu près de 23 % alors que les actions n'ont pas
        baissé. Le prélèvement en points pèse aussi davantage à mesure que l'indice recule : 50
        points font 5 % de 1 000, mais un peu plus de 7 % de 700.
      </p>
      <p>
        L'effet touche à la fois la probabilité de rappel et la barrière de protection. Dans sa{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2026-07/Cartographie%202026_01_07_2026.pdf"
          target="_blank"
          rel="noreferrer"
        >
          cartographie des marchés et des risques de juin 2026
        </a>
        , l'AMF relève que l'usage de ces indices, surtout en points, augmente la probabilité de
        perte. Selon le{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2026-01/etudes-produits-structures.pdf"
          target="_blank"
          rel="noreferrer"
        >
          groupe de travail réuni par ses commissions consultatives (janvier 2026)
        </a>
        , ils représentaient en 2023 environ 38 % des encours commercialisés et 26 % du nombre de
        produits.
      </p>

      <h2>Quels sont les risques d'un produit structuré ESG ?</h2>
      <p>Ils sont ceux de tout produit structuré. Le filtre ESG n'en retire aucun.</p>
      <h3>La perte en capital</h3>
      <p>
        Sous la barrière de protection, la perte suit la baisse du sous-jacent. Un panier d'une
        seule action ou un indice à décrément rendent le franchissement plus probable qu'un large
        indice d'actions avec dividendes. Quand la formule retient la moins bonne de plusieurs
        actions, il suffit qu'une seule chute.
      </p>
      <h3>Le risque de l'émetteur</h3>
      <p>
        Si la banque ne peut plus payer, la formule ne vaut plus rien, même avec un indice en
        hausse. En cas de résolution bancaire, les créances non garanties peuvent être réduites ou
        converties en actions (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042735172"
          target="_blank"
          rel="noreferrer"
        >
          article L613-55 du code monétaire et financier
        </a>
        , avec les exclusions prévues par les articles voisins). La{" "}
        <a
          href="https://www.garantiedesdepots.fr/sites/default/files/2026-01/FGDR-Plaquette_Explicative-2025_FR%20finale.pdf"
          target="_blank"
          rel="noreferrer"
        >
          garantie des titres du FGDR
        </a>
        , plafonnée à 70 000 € par client et par établissement, joue quand l'établissement qui
        conserve vos titres ne peut pas les restituer. Elle ne rembourse pas un émetteur défaillant.
        Regardez le nom de l'émetteur et de son garant éventuel : ils diffèrent souvent de
        l'enseigne qui vous vend le produit.
      </p>
      <h3>La durée incertaine</h3>
      <p>
        La durée réelle n'est pas connue à la signature. Un rappel intervient quand les marchés vont
        bien, et il faut alors replacer l'argent, avec de nouveaux frais si vous reprenez un produit
        du même type. Quand les marchés vont mal, le produit court jusqu'à son terme. Ne placez que
        de l'argent dont vous pouvez vous passer pendant toute la durée maximale.
      </p>
      <h3>La revente avant l'échéance</h3>
      <p>
        La protection annoncée vaut à l'échéance. Entre-temps, le prix dépend de l'indice, des taux
        d'intérêt, de la volatilité, de la situation de l'émetteur et des frais prélevés à
        l'émission. Il peut être nettement inférieur à votre mise, y compris quand la barrière n'a
        pas été touchée. Demandez qui rachète le titre, à quelle fréquence il est valorisé et avec
        quel écart entre prix d'achat et prix de vente.
      </p>

      <h2>Combien coûte un produit structuré et où le lire ?</h2>
      <p>
        Les frais sont pour l'essentiel compris dans le prix d'émission : vous payez 100 pour des
        instruments qui valent moins de 100 le premier jour, et la différence rémunère l'émetteur et
        le distributeur. Aucune ligne de prélèvement n'apparaît sur votre relevé.
      </p>
      <p>
        L'{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2026-06/Etude-du-pole-commun-amf-acpr-sur-la-distribution-les-frais-et-les-performances-des-produits-structures-juin_0.pdf"
          target="_blank"
          rel="noreferrer"
        >
          étude du pôle commun AMF et ACPR sur la distribution et les frais (juin 2026)
        </a>{" "}
        a mesuré sur 51 produits un coût d'entrée total de 5,83 % en moyenne, avec des écarts de
        1,20 % à 13,16 %. Elle relève aussi que la performance des produits analysés a été
        inférieure à celle des marchés sur 2022 à 2024, en raison des frais et de la protection du
        capital. Cette période a été haussière et ne dit pas ce qui se passerait dans un marché en
        baisse.
      </p>
      <p>
        Le chiffre se lit dans le document d'informations clés, ou DIC, que le distributeur doit
        vous remettre avant la souscription. Allez au tableau de composition des coûts et cherchez
        les coûts d'entrée. Vérifiez s'ils sont exprimés en montant total ou étalés par année sur la
        durée maximale : un chiffre annuel de 0,6 % sur dix ans correspond à environ 6 % payés dès
        le départ, et vous ne les récupérez pas si le produit s'arrête au bout d'un an. Or la durée
        moyenne de détention observée dépasse de peu une année, selon le groupe de travail cité plus
        haut. Lisez dans le même document l'indicateur de risque et les scénarios de performance. En
        assurance vie, ajoutez les frais annuels du contrat et demandez la rémunération que perçoit
        le distributeur sur ce produit précis, y compris à nous. Notre grille publiée, qui ne
        comporte pas à ce jour de ligne pour les produits structurés, figure sur la page{" "}
        <a href="/tarifs">tarifs et rémunération</a>.
      </p>

      <h2>Que disent l'AMF et l'ACPR de la complexité de ces produits ?</h2>
      <p>
        Les deux autorités les tiennent pour des produits complexes à surveiller. La position
        DOC-2010-05 de l'AMF retient quatre critères de risque de mauvaise commercialisation,
        notamment un sous-jacent peu familier pour un particulier et un nombre élevé de mécanismes
        dans la formule. Lorsqu'un titre protège moins de 90 % du capital à l'échéance et remplit au
        moins un critère, les supports promotionnels d'une offre au public doivent porter une mise
        en garde indiquant que l'AMF le considère comme trop complexe pour les investisseurs non
        professionnels. Si vous la trouvez sur la plaquette, prenez-la au mot.
      </p>
      <p>
        L'étude de juin 2026 rappelle qu'un particulier ne devrait pas investir dans un produit
        structuré s'il n'est pas en mesure d'en comprendre le fonctionnement, les conditions de
        performance et les risques de perte. Elle relève aussi des présentations de frais non
        conformes, en particulier des coûts annualisés alors qu'ils sont payés en une fois.
      </p>
      <p>
        Si le produit vous est proposé en assurance vie, le distributeur doit, avant la
        souscription, recueillir vos objectifs, dont vos éventuelles préférences en matière de
        durabilité, et justifier par écrit pourquoi le contrat proposé est approprié (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038611196"
          target="_blank"
          rel="noreferrer"
        >
          article L522-5 du code des assurances
        </a>
        ). Demandez cet écrit et comparez-le à ce que vous avez demandé. L'unité de compte ne
        garantit d'ailleurs que le nombre de parts, pas leur valeur (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006786185"
          target="_blank"
          rel="noreferrer"
        >
          article A132-5 du même code
        </a>
        ).
      </p>

      <h2>Quelles questions poser avant de signer ?</h2>
      <p>Posez-les par écrit et demandez des réponses écrites.</p>
      <table>
        <thead>
          <tr>
            <th>Question</th>
            <th>Où trouver la réponse</th>
            <th>Signal d'alerte</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Qui émet le titre, et qui le garantit ?</td>
            <td>DIC et documentation d'émission</td>
            <td>On vous cite seulement le nom de l'enseigne ou de la gamme</td>
          </tr>
          <tr>
            <td>Mon argent est-il affecté à des actifs verts, ou seul l'indice est-il filtré ?</td>
            <td>Conditions définitives, document-cadre de l'émetteur, mentions de la brochure</td>
            <td>Réponse orale enthousiaste sans document à l'appui</td>
          </tr>
          <tr>
            <td>Quelle est la règle exacte du sous-jacent, avec ou sans décrément ?</td>
            <td>Fiche et règlement de l'indice</td>
            <td>Décrément en points, indice récent sans historique réel, méthode introuvable</td>
          </tr>
          <tr>
            <td>Dans quels cas je récupère moins que ma mise, et combien ?</td>
            <td>Scénarios du DIC, formule de remboursement</td>
            <td>Seul le scénario de rappel la première année est commenté</td>
          </tr>
          <tr>
            <td>À quelle condition le coupon est-il versé ?</td>
            <td>Documentation d'émission, tableau des dates d'observation</td>
            <td>Le coupon est présenté comme un taux acquis</td>
          </tr>
          <tr>
            <td>Combien coûte le produit, en montant total ?</td>
            <td>Tableau des coûts du DIC, information sur la rémunération du distributeur</td>
            <td>Un pourcentage annuel seul, ou « il n'y a pas de frais »</td>
          </tr>
          <tr>
            <td>Comment sortir avant l'échéance, et à quel prix ?</td>
            <td>Rubrique du DIC sur la durée et le retrait anticipé</td>
            <td>« Vous pouvez sortir quand vous voulez », sans mention du prix</td>
          </tr>
          <tr>
            <td>Pourquoi ce produit plutôt qu'un fonds ou une obligation verte ?</td>
            <td>L'écrit de conseil remis avant la souscription</td>
            <td>L'argument principal est la date de clôture</td>
          </tr>
        </tbody>
      </table>

      <h2>Quand l'argument responsable ne tient-il pas ?</h2>
      <p>
        À notre avis, il ne tient pas dans cinq situations. La première : seul l'indice est filtré
        et la présentation suggère que vous financez la transition. La deuxième : la méthode de
        l'indice est introuvable, ou ses filtres laissent passer ce que vous vouliez écarter. La
        troisième : le label ou la notation mis en avant porte sur la banque ou sur un autre
        produit, et non sur le titre que vous achetez. La quatrième : l'émission se dit verte sans
        document-cadre consultable ni engagement de rapport. La cinquième : l'indice a été construit
        avec un décrément élevé pour soutenir le coupon, et le thème ESG sert surtout à l'habiller.
      </p>
      <p>
        Une émission fléchée, documentée et suivie peut avoir un sens pour qui accepte la formule et
        dispose de la durée. Nous la jugeons alors sur ses deux jambes, l'affectation des fonds et
        le rapport entre le coupon, le risque et le coût. Si votre but premier est d'orienter votre
        épargne, un produit structuré est rarement le chemin le plus lisible : un fonds dont on peut
        lire l'inventaire ou une obligation verte se vérifient avec moins d'intermédiaires entre
        votre argent et ce qu'il finance. Les{" "}
        <LienArticle slug="pieges-inconvenients-investissement-ethique">
          limites de l'investissement éthique
        </LienArticle>{" "}
        valent d'être lues avant d'en attendre un effet que ces supports n'ont pas toujours.
      </p>

      <FaqArticle items={meta.faq!} />

      <h2>Répondre avant la clôture, ou laisser passer</h2>
      <p>
        Obtenez par écrit le circuit de l'argent, la perte possible et le coût total. Sans ces trois
        réponses, laissez passer l'offre : d'autres périodes de commercialisation ouvriront, alors
        qu'une souscription mal comprise peut vous lier pendant dix ans.
      </p>
      <p>
        Pour savoir quelle place peut tenir un produit à capital risqué dans votre épargne,
        commencez par le{" "}
        <a href="/outils/profil-investisseur">questionnaire de profil investisseur</a>, qui fait
        ressortir votre horizon et votre tolérance à la perte et donne des pistes. Si vous avez la
        plaquette et le DIC en main, vous pouvez{" "}
        <a href="/cgp-investissement-responsable">
          échanger avec un conseiller en investissement responsable
        </a>{" "}
        d'EXP Capital. Le premier échange est offert et sans engagement.
      </p>
    </>
  );
}
