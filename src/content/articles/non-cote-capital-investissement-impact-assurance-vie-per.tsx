import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "non-cote-capital-investissement-impact-assurance-vie-per",
  title: "Non coté « à impact » en assurance vie ou PER : y aller ?",
  excerpt:
    "Le non coté à impact se défend pour une petite part d'argent immobilisable dix ans, avec un rapport d'impact lisible. Sinon, mieux vaut s'abstenir.",
  readingTime: "12 min",
  category: "Performance",
  date: "2026-12-26",
  tags: ["non coté", "capital-investissement", "impact", "assurance vie", "PER", "frais"],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Suis-je obligé d'avoir du non coté dans mon assurance vie ?",
      a: "Non. Des parts minimales s'attachent à certains profils de gestion pilotée, dans les contrats souscrits depuis le 24 octobre 2024. En assurance vie, le profil prudent n'en comporte pas, vous pouvez changer de profil sans frais, et la gestion libre reste possible si votre contrat la propose.",
    },
    {
      q: "Quelle part de non coté dans un profil équilibré ou dynamique ?",
      a: "En assurance vie, au minimum 4 % des versements en profil équilibré et 8 % en profil dynamique, d'après la fiche de service-public.gouv.fr. Le PER a sa propre grille, qui dépend aussi du temps restant avant la retraite.",
    },
    {
      q: "Puis-je racheter à tout moment un contrat qui contient du non coté ?",
      a: "La demande de rachat reste possible, mais le montant de la ligne non cotée peut être calculé sur une valeur estimative. Des limites au rachat du fonds peuvent aussi entraîner une indemnité plus élevée qu'à l'ordinaire ou, dans les cas prévus par le code des assurances, une remise de titres. Lisez les modalités de rachat de chaque fonds avant de verser.",
    },
    {
      q: "Existe-t-il un label « impact » pour les fonds non cotés ?",
      a: "Il n'existe pas de label public consacré à l'impact. Un fonds peut porter un autre label ou relever de l'article 9 du règlement SFDR, ce qui ne prouve pas qu'il produit un effet mesuré. La preuve à demander est un rapport d'impact avec des objectifs chiffrés, une méthode et des résultats.",
    },
    {
      q: "Le non coté rapporte-t-il plus que la bourse ?",
      a: "Personne ne peut vous le promettre. Les résultats varient fortement d'un fonds à l'autre, les frais sont élevés et la valeur n'est connue avec certitude qu'à la revente des participations. Une perte en capital est possible.",
    },
    {
      q: "Mieux vaut-il loger du non coté dans un PER ou une assurance vie ?",
      a: "Le PER s'accorde avec un placement long parce que l'argent y est bloqué jusqu'à la retraite, hors cas de déblocage anticipé. Il devient mal adapté quand la retraite approche à moins de dix ans, durée fréquente d'un fonds non coté. L'assurance vie laisse plus de liberté de retrait, sous réserve de la liquidité du fonds lui-même.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          Oui pour une petite part d'un patrimoine financier déjà bien assis, avec de l'argent dont
          vous n'aurez pas besoin avant dix ans et un fonds qui publie des objectifs d'impact
          chiffrés. Non si vous pouvez avoir besoin de cette somme, si vous approchez de la retraite
          sur votre PER, ou si le mot « impact » n'est appuyé par aucun rapport. Vous pouvez refuser
          cette poche : le profil de gestion pilotée se change.
        </p>
      </div>

      <p>
        Votre gestion pilotée affiche une nouvelle ligne, ou votre conseiller vous propose de
        consacrer quelques dizaines de milliers d'euros à un fonds qui finance des entreprises non
        cotées « à impact ». L'argument est séduisant : votre argent entre au capital d'entreprises,
        au lieu de racheter des actions à un autre investisseur. En face, vous acceptez des frais
        plus lourds, un argent immobilisé et une valeur que personne ne constate chaque jour sur un
        marché. Avant de signer, il faut savoir ce que vous achetez, ce que la loi impose à votre
        contrat et ce qui reste de votre liberté.
      </p>

      <h2>Quels fonds non cotés un particulier peut-il détenir ?</h2>
      <p>
        Le non coté désigne les titres d'entreprises absentes de la bourse, et par extension les
        fonds qui les détiennent. Le capital-investissement en est la forme la plus courante : le
        fonds prend des participations, accompagne les entreprises quelques années puis revend.
        D'autres fonds prêtent à ces entreprises (dette privée) ou financent des infrastructures.
      </p>
      <p>
        Les sigles que vous rencontrerez renvoient à des cadres juridiques. Les FCPR, FCPI et FIP
        sont des fonds de capital-investissement conçus pour les particuliers, les deux derniers
        avec des contraintes d'investissement sur les entreprises innovantes ou régionales. Les
        fonds ELTIF relèvent d'un règlement européen dédié à l'investissement de long terme et
        peuvent être ouverts au grand public. Les FPCI et les fonds professionnels spécialisés
        visent d'abord des investisseurs avertis. L'
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/contenu_simple/guide/guide_pedagogique/S'informer%20sur%20%20Les%20fonds%20de%20capital%20investissement%20(FCPR,%20FCPI,%20FIP).pdf"
          target="_blank"
          rel="noreferrer"
        >
          AMF consacre un guide
        </a>{" "}
        aux trois premiers.
      </p>
      <p>
        Vous pouvez les détenir en direct, ou sous forme d'unités de compte dans une assurance vie
        ou un PER. Dans le second cas, l'assureur choisit les fonds référencés et ajoute ses propres
        frais. L'accès à certains fonds réservés aux professionnels suppose des conditions de
        patrimoine, de connaissances ou d'expérience. La{" "}
        <a
          href="https://www.assemblee-nationale.fr/dyn/16/textes/l16t0173_texte-adopte-seance"
          target="_blank"
          rel="noreferrer"
        >
          loi industrie verte
        </a>{" "}
        écarte les conditions de connaissances et d'expérience quand le contrat est sous mandat
        d'arbitrage, et en dispense les fonds ELTIF commercialisables aux particuliers. Un fonds
        complexe peut donc entrer dans votre contrat par la gestion pilotée sans qu'on vous ait
        interrogé sur votre pratique du non coté.
      </p>
      <p>
        L'univers des fonds référençables s'est aussi resserré. Un{" "}
        <a
          href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054027062"
          target="_blank"
          rel="noreferrer"
        >
          décret du 30 avril 2026
        </a>{" "}
        met fin au référencement de nouveaux fonds de la catégorie dite « autres FIA », la moins
        réglementée, avec des exceptions et un régime transitoire pour les lignes existantes. Si
        votre contrat en contient une, demandez à l'assureur ce qu'elle devient.
      </p>

      <h2>Loi industrie verte : quelle part de non coté en gestion pilotée ?</h2>
      <p>
        La loi n° 2023-973 du 23 octobre 2023 permet à un arrêté d'imposer une part minimale de
        fonds investis en actifs non cotés dans les profils de gestion pilotée. Son article 35 entre
        en vigueur un an après sa publication et vise, pour ces profils, les contrats et adhésions
        nouveaux à partir de cette date, soit le 24 octobre 2024. Les grilles figurent dans deux
        arrêtés du 1er juillet 2024, l'un pour l'
        <a
          href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049888609"
          target="_blank"
          rel="noreferrer"
        >
          assurance vie et le contrat de capitalisation
        </a>
        , l'autre pour le{" "}
        <a
          href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049880444"
          target="_blank"
          rel="noreferrer"
        >
          PER
        </a>
        .
      </p>
      <p>
        En assurance vie,{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>{" "}
        (fiche vérifiée le 25 septembre 2026) donne les minimums suivants.
      </p>
      <table>
        <thead>
          <tr>
            <th>Profil en assurance vie</th>
            <th>Non coté, part minimale des versements</th>
            <th>Supports à faible risque, minimum</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Prudent</td>
            <td>Aucune</td>
            <td>50 % (30 % au-delà de 10 ans d'horizon)</td>
          </tr>
          <tr>
            <td>Équilibré</td>
            <td>4 %</td>
            <td>30 % (20 % au-delà de 10 ans)</td>
          </tr>
          <tr>
            <td>Dynamique</td>
            <td>8 %</td>
            <td>20 % (10 % au-delà de 10 ans)</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le PER fonctionne par « horizon retraite », avec quatre profils : prudent, équilibré,
        dynamique et offensif. Sans choix de votre part, le profil équilibré s'applique, selon la{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          fiche PER de service-public.gouv.fr
        </a>
        . Les parts minimales de non coté y varient selon le profil et les années qui vous séparent
        de la retraite. La grille applicable à votre contrat figure dans sa notice : demandez-la à
        votre assureur avant de choisir un profil.
      </p>
      <p>
        Ces planchers ne disent rien de l'impact ni de la durabilité. Un profil peut respecter la
        règle avec un fonds de reprise d'entreprises sans aucune ambition environnementale. Ils ne
        s'imposent pas non plus à la gestion libre. En assurance vie, l'article{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049736233"
          target="_blank"
          rel="noreferrer"
        >
          L. 132-5-4 du code des assurances
        </a>{" "}
        vous permet de modifier sans frais votre profil. Ce que change le choix entre déléguer et
        décider est détaillé dans{" "}
        <LienArticle slug="gestion-pilotee-ou-gestion-libre-assurance-vie-isr">
          gestion pilotée ou gestion libre en assurance vie ISR
        </LienArticle>
        , à lire si vous hésitez à reprendre la main.
      </p>

      <h2>Fonds non coté « à impact » : que garantit ce mot ?</h2>
      <p>
        Pris seul, il ne garantit rien, et aucun label public ne lui est consacré. Un investisseur à
        impact annonce un objectif social ou environnemental, le mesure et en publie le résultat. La
        différence avec l'ESG et l'ISR est expliquée dans{" "}
        <LienArticle slug="isr-esg-impact-investing-differences">
          ISR, ESG et impact investing
        </LienArticle>
        , qui donne le vocabulaire nécessaire pour lire une plaquette.
      </p>
      <p>
        Le non coté se prête mieux que la bourse à cette démonstration, puisque le fonds apporte
        souvent de l'argent neuf et siège auprès des dirigeants. Cela reste à prouver fonds par
        fonds. Une classification « article 9 » au sens du règlement SFDR est une obligation
        d'information, sans valeur de certification. Un fonds peut aussi porter un label existant,
        qui atteste les critères de son propre référentiel : vérifiez-le sur la liste officielle du
        label, et utilisez notre <a href="/outils/decodeur-label">décodeur de labels</a> pour savoir
        ce qu'il couvre.
      </p>
      <p>Cinq documents ou réponses permettent de juger un fonds qui revendique un impact :</p>
      <ol>
        <li>l'objectif d'impact écrit dans le règlement du fonds ou son annexe de durabilité ;</li>
        <li>les indicateurs chiffrés suivis pour chaque participation, avec leur cible ;</li>
        <li>le dernier rapport d'impact, ou celui d'un fonds précédent de la même équipe ;</li>
        <li>
          le lien entre la rémunération de performance des gérants et l'atteinte des cibles, s'il
          existe ;
        </li>
        <li>l'identité de celui qui vérifie les chiffres publiés.</li>
      </ol>
      <p>
        Un fonds en début de vie n'a pas encore de résultats à montrer. Les trois premières lignes
        restent exigibles, et leur absence suffit à nous faire refuser le mot « impact ».
      </p>

      <h2>Combien coûte un fonds non coté dans un contrat ?</h2>
      <p>
        Nettement plus qu'un fonds coté, avec des frais répartis sur plusieurs étages. Le fonds
        prélève des frais de gestion et de fonctionnement, parfois des droits d'entrée, des frais
        liés aux transactions sur ses participations et un intéressement à la performance des
        gérants, appelé <em>carried interest</em>. Le contrat ajoute ses frais de gestion sur unités
        de compte, et le mandat de gestion pilotée peut ajouter les siens.
      </p>
      <p>
        L'AMF a publié en janvier 2025 une{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2025-01/publication_performance_fonds_actifs_non_cotes_retails_012025.pdf"
          target="_blank"
          rel="noreferrer"
        >
          étude sur les fonds non cotés destinés aux particuliers
        </a>
        . Elle relève des frais annuels élevés, les plus lourds pour les FIP et les FCPI, sans
        compter ceux de l'enveloppe qui loge le fonds. Elle montre aussi des résultats très
        dispersés et prévient que l'historique des fonds réservés aux professionnels ne peut pas
        être transposé aux fonds grand public. La brochure qui vous cite les performances du «
        private equity » en général parle souvent des premiers.
      </p>
      <div className="callout">
        <p>
          <strong>Exemple pédagogique, hypothèses choisies par nous.</strong> Vous placez 10 000 €
          pendant dix ans. Pour isoler les frais, la performance avant frais est supposée nulle.
          Avec 3,3 % de frais par an (2,5 % pour le fonds non coté et 0,8 % pour le contrat), il
          reste environ 7 150 €. Avec 1,8 % (1 % pour un fonds coté et 0,8 % pour le contrat), il
          reste environ 8 340 €. L'écart d'environ 1 190 € est ce que le fonds non coté doit gagner
          en plus, avant frais, pour faire jeu égal dans ce calcul simplifié. Il ne s'agit pas d'une
          prévision : les performances passées ne préjugent pas des performances futures et le
          capital peut être perdu.
        </p>
      </div>
      <p>
        Avant de verser, relevez dans le document d'informations clés (DIC) le coût annuel total,
        puis cherchez dans le règlement le mode de calcul de l'intéressement des gérants. Ajoutez
        les frais du contrat et du mandat. La grille de notre cabinet et la façon dont nous sommes
        rémunérés sont publiées sur la page <a href="/tarifs">tarifs</a>, et la même question mérite
        d'être posée à quiconque vous propose ce type de fonds.
      </p>

      <h2>Peut-on retirer son argent d'un fonds non coté ?</h2>
      <p>
        Difficilement, et parfois pas avant le terme du fonds. Les participations ne se vendent pas
        en quelques jours. Un fonds fermé immobilise les parts pendant toute sa durée de vie,
        souvent longue et parfois prorogeable. Un fonds dit <em>evergreen</em> accepte les rachats à
        certaines dates, mais son règlement peut les plafonner ou les suspendre quand les demandes
        dépassent la trésorerie disponible.
      </p>
      <p>
        La valeur est elle aussi différente. La société de gestion estime les participations, à
        intervalles espacés. La loi industrie verte permet à l'assureur d'exécuter versements,
        rachats et arbitrages sur une valeur estimative, calculée par la société de gestion, quand
        la valeur liquidative est publiée trop rarement. Le prix auquel vous sortez est alors une
        estimation, et la baisse d'un marché peut n'y apparaître qu'avec retard.
      </p>
      <p>
        L'assurance vie ne supprime pas ces limites. Un rachat doit en principe être payé dans les
        deux mois, et l'indemnité de rachat est plafonnée à 5 % et interdite après dix ans, selon{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        . Pour certaines unités de compte non cotées dont le fonds bride ou exclut les rachats, l'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038611240"
          target="_blank"
          rel="noreferrer"
        >
          article L. 132-21-1 du code des assurances
        </a>{" "}
        et ses textes d'application permettent une indemnité plus élevée. L'article{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038611256"
          target="_blank"
          rel="noreferrer"
        >
          L. 131-1
        </a>{" "}
        prévoit en outre des cas de remise de titres à la place d'un paiement en argent. L'assureur
        doit indiquer les modalités de rachat de ces fonds et leurs conséquences : réclamez ce
        document et lisez-le avant le premier versement.
      </p>
      <p>
        Sur un PER, l'argent est de toute façon bloqué jusqu'à la retraite, sauf accident de la vie
        ou achat de la résidence principale. La difficulté apparaît à la sortie ou au transfert, si
        le fonds n'est pas arrivé à terme.
      </p>

      <h2>Non coté ou fonds coté labellisé : le comparatif</h2>
      <table>
        <thead>
          <tr>
            <th>Ce qui pèse dans la décision</th>
            <th>Fonds coté labellisé</th>
            <th>Fonds non coté « à impact »</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Preuve de la démarche</td>
            <td>Label audité, inventaire publié</td>
            <td>Règlement et rapport d'impact, à juger vous-même</td>
          </tr>
          <tr>
            <td>Effet de votre argent</td>
            <td>Le plus souvent indirect (achat de titres existants)</td>
            <td>Souvent un apport direct à l'entreprise</td>
          </tr>
          <tr>
            <td>Frais du fonds</td>
            <td>Modérés à moyens</td>
            <td>Élevés, avec intéressement des gérants</td>
          </tr>
          <tr>
            <td>Sortie</td>
            <td>En général à tout moment</td>
            <td>Limitée, parfois impossible avant le terme</td>
          </tr>
          <tr>
            <td>Valeur</td>
            <td>Calculée fréquemment sur des cours</td>
            <td>Estimée, à intervalles espacés</td>
          </tr>
          <tr>
            <td>Diversification</td>
            <td>Souvent des dizaines de lignes</td>
            <td>Peu de participations, résultats dispersés d'un fonds à l'autre</td>
          </tr>
          <tr>
            <td>À qui il convient</td>
            <td>Au socle d'une épargne responsable</td>
            <td>En complément, pour une somme immobilisable</td>
          </tr>
        </tbody>
      </table>
      <p>
        Pour la partie cotée, le choix entre indiciel et gestion active est traité dans{" "}
        <LienArticle slug="etf-isr-ou-fonds-isr-actif-lequel-choisir">
          ETF ISR ou fonds ISR actif
        </LienArticle>
        , qui sert à construire le socle avant d'ajouter quoi que ce soit d'illiquide.
      </p>

      <h2>Quelle part de son patrimoine placer en non coté à impact ?</h2>
      <p>
        À notre avis, 5 % du patrimoine financier est un bon point de départ, et nous déconseillons
        de dépasser 10 % pour un particulier. Ce total inclut le non coté déjà logé dans vos
        gestions pilotées et vos PER, qu'on oublie facilement de compter. Il suppose une épargne de
        précaution constituée et aucun projet qui réclame cette somme dans les dix ans. Sur un
        patrimoine financier de 500 000 €, cela représente 25 000 € pour commencer, répartis de
        préférence sur plusieurs fonds et plusieurs années de lancement si les montants minimaux le
        permettent.
      </p>
      <p>La réponse est non dans les situations suivantes :</p>
      <ul>
        <li>
          vous pourriez avoir besoin du capital pour un achat, une aide familiale ou un coup dur ;
        </li>
        <li>votre retraite arrive dans moins de dix ans et il s'agit de votre PER ;</li>
        <li>vous prévoyez de racheter le contrat pour vous procurer des revenus ;</li>
        <li>une baisse ou une perte de cette somme modifierait votre train de vie ;</li>
        <li>vous attendez un impact prouvé et le fonds ne publie ni cible ni indicateur.</li>
      </ul>
      <p>
        Une transmission envisagée à court terme appelle aussi de la prudence : demandez comment la
        ligne non cotée sera réglée aux bénéficiaires du contrat.
      </p>

      <h2>Vos questions sur le non coté à impact</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Avant d'accepter la ligne non cotée de votre contrat</h2>
      <p>
        La décision se prend en quatre vérifications. Comptez le non coté que vous détenez déjà.
        Demandez le DIC, le règlement, les modalités de rachat et le rapport d'impact. Additionnez
        les frais du fonds, du contrat et du mandat. Fixez la somme que vous acceptez de ne pas
        revoir avant dix ans. Si une pièce manque, gardez votre argent sur des supports liquides
        jusqu'à l'obtenir ; si le profil piloté vous impose une poche que vous refusez, changez de
        profil.
      </p>
      <p>
        Laisser faire a un coût : la poche s'installe au fil des versements, et vous la découvrez le
        jour où vous voulez sortir. La prochaine lecture utile est{" "}
        <LienArticle slug="gestion-pilotee-ou-gestion-libre-assurance-vie-isr">
          le comparatif entre gestion pilotée et libre
        </LienArticle>
        , pour régler la question du mandat. Si vous préférez passer ces documents en revue à deux,
        vous pouvez{" "}
        <a href="/cgp-investissement-responsable">
          échanger avec un conseiller en investissement responsable
        </a>
        . Le premier échange est offert et sans engagement.
      </p>
    </>
  );
}
