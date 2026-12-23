import type { ArticleMeta } from "../article-types";
import { LienArticle } from "./lien";
import { FaqArticle } from "./faq";

export const meta: ArticleMeta = {
  slug: "assurance-vie-luxembourgeoise-responsable-cout-reel-cas-300000-euros",
  title:
    "Assurance vie luxembourgeoise responsable : ce qu'elle coûte vraiment, cas chiffré à 300 000 €",
  excerpt:
    "Les cinq couches de coûts d'un contrat luxembourgeois à gestion responsable, un cas chiffré sur 15 ans face à un contrat français, la fiscalité réelle pour un résident français et les pièges de l'étiquette « responsable ».",
  readingTime: "17 min",
  category: "Enveloppes",
  date: "2026-12-22",
  tags: [
    "assurance vie luxembourgeoise",
    "ISR",
    "frais",
    "fonds dédié",
    "fiscalité",
    "cas chiffré",
  ],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Une assurance vie luxembourgeoise est-elle moins taxée qu'un contrat français ?",
      a: "Pas pour un résident fiscal français. La fiscalité française de l'assurance vie s'applique aux rachats comme à la transmission, et le contrat doit être déclaré à l'administration fiscale. Les avantages se situent ailleurs : accès à des supports plus larges, protection des actifs par le triangle de sécurité et le super-privilège, souplesse en cas d'expatriation. Les modalités de déclaration sont à vérifier sur impots.gouv.fr.",
    },
    {
      q: "À partir de quel montant un contrat luxembourgeois a-t-il un sens ?",
      a: "Les assureurs luxembourgeois fixent leurs propres seuils, souvent autour de 250 000 € pour un contrat en gestion libre et davantage pour un fonds dédié. Aucune règle légale ne fixe ce seuil. En deçà de ces montants, les coûts fixes pèsent proportionnellement plus lourd. Vérifiez le minimum contractuel et les frais minimum annuels de chaque offre.",
    },
    {
      q: "Le fonds de garantie français de 70 000 € protège-t-il un contrat luxembourgeois ?",
      a: "Le plafond de 70 000 € est celui du Fonds de garantie des assurances de personnes (FGAP) français, qui couvre les assureurs soumis à ce dispositif. Pour un assureur luxembourgeois, la protection repose sur le triangle de sécurité et le super-privilège, qui ne sont pas plafonnés de la même manière mais ne protègent pas contre les baisses de marché. Ce point est à vérifier contrat par contrat.",
    },
    {
      q: "Un fonds interne dédié est-il plus responsable ?",
      a: "Pas par nature. Un fonds interne dédié (FID) est un portefeuille géré sur mesure dans le contrat. Il peut appliquer une politique responsable très stricte ou ne rien appliquer. Tout dépend du mandat de gestion, des exclusions écrites et des rapports fournis. Demandez-les avant de signer.",
    },
    {
      q: "Peut-on renoncer à un contrat luxembourgeois ?",
      a: "Oui. Pour un contrat commercialisé auprès d'un résident français, le droit de renonciation de 30 jours calendaires s'applique à compter du moment où vous êtes informé de la conclusion du contrat. Vérifiez la lettre type annexée à la notice et le point de départ exact du délai.",
    },
    {
      q: "La transmission est-elle la même qu'avec un contrat français ?",
      a: "Pour un souscripteur résident français et des bénéficiaires résidents, la fiscalité successorale de l'assurance vie française s'applique en principe, avec les abattements de l'article 990 I du Code général des impôts. Un souscripteur ou des bénéficiaires installés à l'étranger peuvent relever d'autres règles : consultez un professionnel avant de souscrire.",
    },
    {
      q: "Un contrat luxembourgeois peut-il contenir un fonds en euros ?",
      a: "Parfois. Les contrats luxembourgeois reposent surtout sur des unités de compte et des fonds internes ; certains, proposés le plus souvent par des filiales d'assureurs français, donnent accès à un fonds en euros réassuré en France, avec une part souvent limitée. Si la sécurisation d'une partie du capital compte pour vous, demandez si ce support existe, dans quelle limite et auprès de quel réassureur.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> une assurance vie luxembourgeoise « responsable » ne coûte
          pas moins cher qu'un contrat français, et pour un résident fiscal français elle ne coûte
          pas moins d'impôt. Dans un cas chiffré de 300 000 € sur 15 ans, un empilement de frais de
          2,2 % par an (contrat, gestionnaire du fonds dédié, supports, conservation) contre 1,5 %
          pour un contrat français produit environ 42 000 € de moins avant impôt, à rendement brut
          identique. Ce qui justifie le Luxembourg, c'est autre chose : l'étendue des supports, la
          protection des actifs, la souplesse internationale. Et le caractère « responsable » se
          vérifie dans le mandat écrit, pas dans la brochure. Les unités de compte présentent un
          risque de perte en capital.
        </p>
      </div>

      <p>
        On vous a parlé d'un contrat luxembourgeois comme d'un contrat « premium » : plus sûr, mieux
        géré, et naturellement compatible avec une approche responsable. Cela peut être vrai sur
        chacun de ces points, à condition de regarder de près ce que cela coûte et ce que cela
        change réellement pour un résident fiscal français. La brochure, elle, ne chiffre rien et ne
        compare pas.
      </p>
      <p>
        Une assurance vie luxembourgeoise est un contrat souscrit auprès d'un assureur établi au
        Luxembourg et proposé en libre prestation de services à des résidents français. Elle repose
        sur le droit luxembourgeois pour la protection des actifs, et sur le droit français pour la
        fiscalité de l'épargnant résident. L'approche responsable, elle, désigne une sélection
        d'investissements selon des critères environnementaux, sociaux et de gouvernance (ESG), sans
        label unique ni définition légale qui s'impose.
      </p>
      <p>
        Nous ne recommandons aucun assureur et ne classons aucun contrat. Notre{" "}
        <LienArticle slug="guide-achat-assurance-vie-luxembourgeoise-responsable">
          guide d'achat de l'assurance vie luxembourgeoise responsable
        </LienArticle>{" "}
        décrit le mécanisme et les étapes de souscription. Cet article va plus loin sur un point
        précis, celui qui décide le plus souvent de l'issue : le coût réel, et ce que l'on obtient
        en échange.
      </p>

      <h2>Combien coûte une assurance vie luxembourgeoise responsable ?</h2>
      <p>
        Cinq couches de coûts peuvent s'empiler. Elles sont rarement présentées ensemble, parce
        qu'elles sont facturées par des acteurs différents : l'assureur, le courtier ou le
        conseiller, la banque dépositaire, le gestionnaire du fonds et les sociétés de gestion des
        supports.
      </p>
      <table>
        <thead>
          <tr>
            <th>Couche</th>
            <th>Qui facture</th>
            <th>Ordre de grandeur indicatif</th>
            <th>À demander</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frais sur versements</td>
            <td>Assureur ou intermédiaire</td>
            <td>0 à 2 %, négociable aux montants élevés</td>
            <td>Le barème selon le montant et les versements ultérieurs</td>
          </tr>
          <tr>
            <td>Frais de gestion du contrat</td>
            <td>Assureur</td>
            <td>0,3 à 1 % par an</td>
            <td>Le taux par type de support et le minimum annuel</td>
          </tr>
          <tr>
            <td>Frais de gestion du fonds dédié ou du mandat</td>
            <td>Gestionnaire ou conseiller en investissement</td>
            <td>0,3 à 1,2 % par an</td>
            <td>Le barème, le seuil de dégressivité et la base de calcul</td>
          </tr>
          <tr>
            <td>Frais courants des supports</td>
            <td>Sociétés de gestion</td>
            <td>0,2 à 1,8 % par an selon la nature du fonds</td>
            <td>Le DIC de chaque support</td>
          </tr>
          <tr>
            <td>Conservation, courtage, change</td>
            <td>Banque dépositaire</td>
            <td>0,05 à 0,3 % par an plus coûts de transaction</td>
            <td>Le barème de la banque dépositaire</td>
          </tr>
        </tbody>
      </table>
      <p>
        Ces fourchettes sont indicatives et proviennent de pratiques de marché observées, non d'un
        barème officiel : elles sont à vérifier contrat par contrat. Elles montrent surtout que le
        total peut aisément dépasser 2 % par an dès qu'un fonds dédié, un gestionnaire et une banque
        s'ajoutent à l'assureur. Notre article sur{" "}
        <LienArticle slug="assurance-vie-isr-frais-reels-combien-ca-coute">
          les frais réels d'une assurance vie ISR
        </LienArticle>{" "}
        décrit la même logique en contrat français, où la chaîne est plus courte.
      </p>

      <h2>Cas chiffré : 300 000 € pendant 15 ans</h2>
      <p>
        Hypothèses. Vous versez 300 000 € en une fois. Dans les deux cas, les supports réaliseraient
        4 % par an brut de frais, hypothèse d'école, ni prévision ni promesse. Le contrat français
        cumule 1,5 % de frais par an. Le contrat luxembourgeois, avec fonds interne dédié à gestion
        responsable, en cumule 2,2 % : 0,5 % de contrat, 0,6 % de gestion du fonds dédié, 1,0 % de
        supports et 0,1 % de conservation. Aucun frais sur versement dans les deux cas, pour isoler
        l'effet des frais courants.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poste</th>
            <th>Contrat français</th>
            <th>Contrat luxembourgeois dédié</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frais annuels cumulés</td>
            <td>1,5 %</td>
            <td>2,2 %</td>
          </tr>
          <tr>
            <td>Rendement net annuel</td>
            <td>2,5 %</td>
            <td>1,8 %</td>
          </tr>
          <tr>
            <td>
              <strong>Capital à 15 ans, avant impôt</strong>
            </td>
            <td>
              <strong>≈ 434 500 €</strong>
            </td>
            <td>
              <strong>≈ 392 100 €</strong>
            </td>
          </tr>
          <tr>
            <td>Écart</td>
            <td colSpan={2}>
              ≈ 42 400 € en faveur du contrat français, soit environ 14 % du capital
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Le résultat n'est pas une critique des contrats luxembourgeois. Il rappelle qu'en l'absence
        d'avantage fiscal pour un résident français, ce contrat ne se justifie que par ce qu'il
        apporte en dehors du rendement. Si ces apports ne vous concernent pas, la sophistication est
        un coût. Dans la fourchette basse, un contrat luxembourgeois peu chargé en frais pourrait
        d'ailleurs se révéler équivalent à un contrat français ; seule la comparaison de deux
        tableaux de frais réels le dit.
      </p>
      <p>
        Une réserve de méthode : nous appliquons les frais en pourcentage constant et nous ignorons
        les minimums annuels, les frais de transaction ponctuels et les écarts de performance entre
        gestionnaires. Un gestionnaire plus performant pourrait compenser ses frais, mais aucun
        élément ne permet de le garantir à l'avance, et la performance passée ne préjuge pas de la
        performance future.
      </p>

      <h2>Quelle fiscalité pour un résident français ?</h2>
      <p>
        La fiscalité française s'applique, rachat par rachat. Après 8 ans, seule la part de gains
        comprise dans le rachat est imposée, avec un abattement annuel de 4 600 € pour une personne
        seule ou 9 200 € pour un couple soumis à imposition commune, puis un taux de 7,5 % sur la
        part des primes inférieure ou égale à 150 000 € (primes versées depuis le 27 septembre
        2017), et 12,8 % au-delà. Pour un versement de 300 000 €, sans autre contrat, environ la
        moitié des gains relève donc du taux de 12,8 %. Ces règles sont décrites par{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        .
      </p>
      <p>
        Les prélèvements sociaux, de 17,2 % sur les produits d'assurance vie, s'ajoutent. En 2026,
        la loi de financement de la sécurité sociale a relevé la CSG sur certains revenus du
        capital, mais les produits d'assurance vie sont exclus de cette hausse, d'après{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2329"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        . Pour un contrat souscrit auprès d'un assureur étranger, la manière dont ces prélèvements
        sont collectés, directement par l'assureur ou par déclaration de l'épargnant, doit être
        clarifiée avant de signer, car elle change la gestion de votre trésorerie à la sortie.
        Vérifiez-la auprès de l'assureur et du service des impôts.
      </p>
      <p>
        À cela s'ajoute une obligation de déclaration : un contrat souscrit à l'étranger doit être
        déclaré chaque année à l'administration fiscale française, avec la déclaration de revenus
        (formulaire 3916-3916 bis), sous peine d'une amende de 1 500 € par contrat non déclaré. Les
        modalités à jour figurent sur impots.gouv.fr.
      </p>
      <p>
        Enfin, un point à surveiller : le budget 2027, adopté par le Parlement le 18 décembre 2026
        selon la presse spécialisée, était encore soumis au Conseil constitutionnel et non promulgué
        à notre connaissance au 23 décembre. Son article 6 réserve le régime fiscal de l'assurance
        vie aux contrats qui respectent plusieurs conditions : primes versées en numéraire, unités
        de compte proches de celles admises en droit français, fonds dédiés sans actifs liés au
        souscripteur ou à ses proches. Ces conditions viseraient les contrats souscrits depuis le
        1er octobre 2026 et les primes versées depuis cette date sur les contrats plus anciens ;
        pour les fonds dédiés de ces derniers, l'échéance serait le 1er juillet 2027. Vérifiez le
        texte promulgué et ses décrets avant de souscrire.
      </p>
      <p>
        Côté transmission, l'assurance vie bénéficie du régime de l'article 990 I du Code général
        des impôts pour les primes versées avant 70 ans, avec un abattement par bénéficiaire. Le
        cadre est développé dans notre article sur{" "}
        <LienArticle slug="donation-transmission-coherence-valeurs">
          donation et transmission en cohérence avec ses valeurs
        </LienArticle>
        , et le cas de l'enfant ou du petit-enfant dans{" "}
        <LienArticle slug="assurance-vie-enfants-transmettre-valeurs">
          l'assurance vie pour transmettre ses valeurs
        </LienArticle>
        .
      </p>

      <h2>Ce que le Luxembourg apporte réellement</h2>
      <p>
        Quatre apports peuvent justifier un surcoût. Ils doivent correspondre à un besoin, non à un
        argument de vente.
      </p>
      <ul>
        <li>
          <strong>La protection des actifs.</strong> Le triangle de sécurité exige que les actifs du
          contrat soient déposés auprès d'une banque dépositaire distincte de l'assureur, sous le
          contrôle de l'autorité de supervision, et le super-privilège place les souscripteurs en
          créanciers prioritaires sur ces actifs. Cela protège contre la défaillance de l'assureur,
          jamais contre la baisse des marchés. Le fonds de garantie de 70 000 € par assureur est un
          mécanisme français qui ne joue pas de la même façon ici : vérifiez le dispositif
          applicable à votre contrat.
        </li>
        <li>
          <strong>L'étendue des supports.</strong> Fonds institutionnels, fonds dédiés, titres vifs
          : des univers souvent absents des contrats français grand public.
        </li>
        <li>
          <strong>La souplesse internationale.</strong> Devises multiples, adaptation en cas
          d'expatriation. Si un départ n'est pas envisagé, cet apport reste théorique.
        </li>
        <li>
          <strong>Le conseil sur mesure.</strong> Un fonds dédié peut intégrer des exclusions
          personnalisées, ce que les fonds du marché n'offrent pas.
        </li>
      </ul>
      <p>
        Quand ces besoins sont absents, la comparaison se fait à armes égales avec un contrat
        français, dont{" "}
        <LienArticle slug="assurance-vie-isr-guide-2026">
          le guide de l'assurance vie ISR
        </LienArticle>{" "}
        décrit le fonctionnement. Et pour lever un doute fréquent, notre article sur{" "}
        <LienArticle slug="assurance-vie-luxembourgeoise-investissement-responsable">
          l'assurance vie luxembourgeoise et l'investissement responsable
        </LienArticle>{" "}
        explique le cadre général.
      </p>

      <h2>Les pièges de l'étiquette « responsable » en contrat luxembourgeois</h2>
      <h3>Un fonds dédié sans cahier des charges écrit</h3>
      <p>
        « Gestion responsable sur mesure » ne vaut que si elle est écrite dans le mandat : liste
        d'exclusions sectorielles, seuils de controverses, politique de vote, fréquence et forme du
        reporting ESG. Sans cela, la promesse est invérifiable. Exigez le mandat avant la
        souscription et conservez-le.
      </p>
      <h3>Des supports labellisés dans la liste, pas dans le portefeuille</h3>
      <p>
        Une liste contenant des fonds labellisés ne signifie pas que le contrat les utilise. Le
        Label ISR est un label français qui s'attribue à des fonds : consultez la{" "}
        <a
          href="https://www.lelabelisr.fr/comment-investir/fonds-labellises/"
          target="_blank"
          rel="noreferrer"
        >
          liste officielle
        </a>{" "}
        et rapprochez-la de la composition réelle. Notre article sur{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ce que garantit le Label ISR
        </LienArticle>{" "}
        en précise les limites.
      </p>
      <h3>Une classification SFDR présentée comme une certification</h3>
      <p>
        Article 8 et Article 9 sont des déclarations de la société de gestion, soumises à un cadre
        en réforme. Le 19 novembre 2026, le Conseil et le Parlement européens ont trouvé un accord
        provisoire pour remplacer ces articles par trois catégories de produits ; le texte doit
        encore être adopté formellement et s'appliquera deux ans après sa publication.{" "}
        <LienArticle slug="sfdr-refonte-et-regles-esma-noms-de-fonds-ce-qui-change">
          Notre article sur la refonte de SFDR
        </LienArticle>{" "}
        expose les points à surveiller.
      </p>
      <h3>Un questionnaire de durabilité mal rempli</h3>
      <p>
        Depuis août 2022, les règles européennes sur la distribution d'assurances imposent aux
        distributeurs de recueillir vos préférences de durabilité lorsqu'ils vous conseillent un
        produit d'investissement. Vos réponses guident la sélection des supports : répondre trop
        vite risque de rendre ces supports incohérents avec vos souhaits.{" "}
        <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
          Comment répondre au questionnaire de durabilité
        </LienArticle>{" "}
        propose une méthode.
      </p>

      <h2>Quand ce n'est pas le bon outil</h2>
      <p>
        Un contrat luxembourgeois n'est pas adapté si votre patrimoine financier est inférieur aux
        minimums de souscription, si vous n'avez besoin ni d'un univers de supports élargi ni d'une
        dimension internationale, ou si la simplicité de lecture prime. Dans ces cas, un contrat
        français bien choisi, éventuellement complété d'une gestion pilotée responsable, répond à
        l'essentiel.{" "}
        <LienArticle slug="gestion-pilotee-ou-gestion-libre-assurance-vie-isr">
          Gestion pilotée ou gestion libre
        </LienArticle>{" "}
        aide à trancher. La question de l'enveloppe en amont est traitée dans{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          quelle enveloppe pour un investissement éthique
        </LienArticle>
        .
      </p>

      <h2>Cinq documents à exiger avant de signer</h2>
      <ol>
        <li>Le tableau détaillé des frais, assureur, gestionnaire, dépositaire et supports.</li>
        <li>Le mandat de gestion et la politique d'exclusions, signés.</li>
        <li>Le rapport de solvabilité et de situation financière de l'assureur.</li>
        <li>La note d'information, avec la lettre de renonciation type.</li>
        <li>Le calendrier du reporting ESG et son contenu minimal.</li>
      </ol>

      <h2>Huit questions à poser au gestionnaire d'un fonds dédié</h2>
      <p>
        Dans un contrat luxembourgeois, le gestionnaire du fonds dédié est un interlocuteur à part
        entière. Voici les questions qui séparent un mandat documenté d'une promesse commerciale.
      </p>
      <ol>
        <li>
          Quelle est la politique d'exclusion écrite, secteur par secteur, avec ses seuils de
          chiffre d'affaires ?
        </li>
        <li>
          Comment les controverses sont-elles traitées, et par qui, avec quelle fréquence de revue ?
        </li>
        <li>Quel reporting ESG recevrai-je, à quelle fréquence, et dans quel format ?</li>
        <li>
          Quels sont les frais totaux du mandat, y compris les rétrocessions éventuelles sur les
          supports ?
        </li>
        <li>
          Quelle part du portefeuille est investie en fonds de la société du gestionnaire ou d'un
          groupe lié ?
        </li>
        <li>
          Comment sont gérés les conflits d'intérêts entre l'intermédiaire, le gestionnaire et
          l'assureur ?
        </li>
        <li>
          Que se passe-t-il si je veux modifier mes exclusions en cours de contrat, et à quel coût ?
        </li>
        <li>
          Quelles sont les conditions de sortie du fonds dédié, et quels délais s'appliquent ?
        </li>
      </ol>
      <p>
        Les réponses se vérifient par écrit. Un gestionnaire qui ne peut pas chiffrer ses frais ni
        produire sa politique d'exclusion avant la signature ne les produira pas davantage après.
        Pour choisir l'interlocuteur qui vous accompagnera dans cette démarche, notre article{" "}
        <LienArticle slug="comment-choisir-conseiller-investissement-ethique-questions">
          comment choisir un conseiller en investissement éthique
        </LienArticle>{" "}
        propose des questions complémentaires, et{" "}
        <LienArticle slug="frais-conseiller-gestion-patrimoine-independant">
          celui sur les frais d'un conseiller en gestion de patrimoine indépendant
        </LienArticle>{" "}
        explique comment se rémunère un intermédiaire, ce qui compte dans le coût total.
      </p>

      <h2>Vos questions sur le coût d'une assurance vie luxembourgeoise</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Payer le Luxembourg pour ce qu'il apporte, pas pour son nom</h2>
      <p>
        Trois idées à retenir. Pour un résident français, le contrat luxembourgeois ne réduit pas
        l'impôt ; il se justifie par la protection, l'étendue des supports ou la souplesse
        internationale. Le coût cumulé de ses couches de frais peut dépasser nettement celui d'un
        contrat français, et l'écart se compte en dizaines de milliers d'euros sur 15 ans. Enfin, «
        responsable » doit être écrit, mesurable et contrôlable.
      </p>
      <p>
        Ne pas faire la comparaison chiffrée, c'est accepter un surcoût dont personne ne vous dira
        s'il est justifié. La prochaine étape : demandez deux tableaux de frais complets et refaites
        le cas ci-dessus avec vos montants, puis relisez{" "}
        <LienArticle slug="guide-achat-assurance-vie-luxembourgeoise-responsable">
          le guide d'achat
        </LienArticle>
        .
      </p>
      <p>
        EXP Capital, mandataire d'intermédiaire d'assurance immatriculé à l'Orias sous le n°
        25005915, peut vous aider à relire des propositions à partir de vos documents : vous pouvez{" "}
        <a href="/contact">prendre rendez-vous</a> ; les conditions d'intervention figurent sur la
        page <a href="/tarifs">tarifs</a>.
      </p>
    </>
  );
}
