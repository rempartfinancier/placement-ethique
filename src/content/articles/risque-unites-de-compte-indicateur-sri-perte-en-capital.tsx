import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "risque-unites-de-compte-indicateur-sri-perte-en-capital",
  title: "Unités de compte : quel risque et comment le lire ?",
  excerpt:
    "L'assureur garantit un nombre de parts, leur valeur peut baisser. Risques, indicateur de 1 à 7, scénarios du DIC et règle pour doser vos supports.",
  readingTime: "20 min",
  category: "Fondamentaux",
  date: "2026-12-26",
  tags: ["unités de compte", "risque", "perte en capital", "SRI", "DIC", "assurance vie", "ISR"],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Peut-on perdre tout son argent sur une unité de compte ?",
      a: "La perte totale reste possible sur un support concentré sur un seul émetteur ou sur quelques sociétés non cotées. Sur un fonds diversifié de plusieurs centaines de titres, elle supposerait l'effondrement simultané de tous les émetteurs, ce qui est très improbable. Une baisse forte et durable est en revanche un scénario à prévoir, et c'est sur elle qu'il faut dimensionner son placement.",
    },
    {
      q: "Une unité de compte notée 1 ou 2 sur 7 est-elle sans risque ?",
      a: "Non. L'AMF précise que la classe la plus basse de l'indicateur ne signifie pas une absence de risque. La note traduit un risque de marché et de crédit faible par rapport aux autres produits, pour une détention sur la durée recommandée. Elle ne garantit pas le capital.",
    },
    {
      q: "Les frais du contrat sont-ils pris en compte dans l'indicateur et les scénarios du fonds ?",
      a: "Le document d'un fonds décrit le fonds. Les frais de gestion que l'assureur prélève sur le contrat s'y ajoutent et se lisent dans la documentation du contrat. Ils sont le plus souvent prélevés en diminuant le nombre de parts que vous détenez.",
    },
    {
      q: "Puis-je retirer mon argent à tout moment d'une unité de compte ?",
      a: "Le contrat d'assurance vie reste rachetable et l'assureur dispose en principe de deux mois au plus pour verser la valeur de rachat. Le montant versé dépend du cours des supports à la date de l'opération. Des restrictions temporaires sont prévues par la loi dans certaines situations : support qui ne publie plus de valeur ou plafonne ses rachats, ou mesure de stabilité financière décidée par le Haut Conseil de stabilité financière.",
    },
    {
      q: "Le fonds de garantie des assurances me rembourse-t-il si mes unités de compte baissent ?",
      a: "Non. Le fonds de garantie des assurances de personnes intervient quand un assureur ne peut plus tenir ses engagements, dans la limite de 70 000 € par assuré et par assureur (90 000 € pour certaines rentes). Une baisse des marchés n'est pas une défaillance de l'assureur : vous la supportez.",
    },
    {
      q: "Vaut-il mieux arbitrer vers le fonds en euros dès que les marchés baissent ?",
      a: "Arbitrer après une baisse transforme une perte de valeur en perte définitive, puisque vous renoncez à la remontée éventuelle sur les parts vendues. Si la baisse vous est insupportable, la part en unités de compte était trop élevée : réduisez-la, de préférence selon une règle écrite à froid. Si votre horizon s'est raccourci, la sécurisation progressive se justifie.",
    },
    {
      q: "Quel est le pourcentage d'unités de compte conseillé ?",
      a: "Aucun pourcentage ne vaut pour tout le monde. Il se déduit de deux chiffres : la somme dont vous n'aurez pas besoin avant au moins cinq ans, et la perte en euros que vous pouvez encaisser sans changer vos projets. Avec une hypothèse de travail d'une baisse de moitié des actions, la part en actions ne dépasse pas le double de la perte que vous acceptez, exprimée en pourcentage de votre épargne.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> avec une unité de compte, l'assureur vous garantit un nombre
          de parts et vous portez les variations de leur valeur. Vous pouvez donc récupérer moins
          que vos versements, parfois beaucoup moins si vous sortez au mauvais moment. Avant
          d'investir, lisez dans le document d'informations clés de chaque support l'indicateur de
          risque de 1 à 7, la durée de détention recommandée et le scénario de tension, puis
          convertissez la baisse possible en euros. Les labels ISR, Greenfin et Finansol ne
          protègent pas le capital.
        </p>
      </div>

      <p>
        Vous connaissez le Livret A et le fonds en euros : le solde affiché ne recule pas, et la
        seule inconnue est le taux. Puis on vous propose de placer une partie de la somme sur des
        unités de compte, avec des logos verts, des courbes et un chiffre entre 1 et 7. La question
        utile tient en une ligne : sur 50 000 €, combien pouvez-vous perdre, et pendant combien de
        temps ?
      </p>
      <p>
        Une unité de compte est un support d'investissement logé dans un contrat d'assurance vie, de
        capitalisation ou un plan d'épargne retraite : part de fonds d'actions ou d'obligations,
        fonds indiciel, part de société civile immobilière, titre d'un fonds non coté. Le montant de
        votre contrat se calcule en multipliant le nombre de parts par leur valeur du jour.
      </p>

      <h2>Sur une unité de compte, que garantit l'assureur ?</h2>
      <p>
        L'assureur garantit un nombre de parts. La fiche officielle{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public sur le fonctionnement de l'assurance vie
        </a>{" "}
        l'écrit ainsi : « Seul le nombre d'unités de compte est garanti par l’assureur, mais pas
        leur valeur. » La règle découle de l'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038611256"
          target="_blank"
          rel="noreferrer"
        >
          article L. 131-1 du Code des assurances
        </a>
        , qui autorise un contrat à exprimer le capital ou la rente en unités de compte. L'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006786185"
          target="_blank"
          rel="noreferrer"
        >
          article A. 132-5
        </a>{" "}
        impose à l'assureur de vous en avertir par écrit, en précisant que la valeur des parts peut
        monter comme baisser.
      </p>
      <p>
        Un exemple avec des chiffres choisis pour la démonstration. Vous versez 10 000 € sur un
        support qui cote 100 € : vous détenez 100 parts. La part descend à 70 € : vous avez toujours
        100 parts, et 7 000 €. L'assureur a tenu son engagement à la lettre.
      </p>
      <p>
        Le nombre de parts lui-même diminue avec le temps. Les frais de gestion du contrat sont le
        plus souvent prélevés en retirant une fraction de part, chaque année ou chaque trimestre.
        Sur un support dont la valeur stagne, le capital recule donc lentement. Prenons 10 000 €, un
        cours immobile et 2 % de frais annuels au total, hypothèse illustrative qui réunit frais du
        contrat et frais du fonds : il reste environ 8 500 € au bout de huit ans. La fiscalité et
        les éventuels dividendes réinvestis ne sont pas comptés.
      </p>

      <table>
        <thead>
          <tr>
            <th>Question</th>
            <th>Fonds en euros</th>
            <th>Unité de compte</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Sur quoi l'assureur s'engage-t-il ?</td>
            <td>
              Un capital en euros, selon la formule du contrat (brut ou net de frais de gestion)
            </td>
            <td>Un nombre de parts</td>
          </tr>
          <tr>
            <td>Qui supporte une baisse des marchés ?</td>
            <td>L'assureur</td>
            <td>Vous</td>
          </tr>
          <tr>
            <td>Le montant peut-il passer sous les versements ?</td>
            <td>Seulement par les frais, si la garantie est brute de frais</td>
            <td>Oui, sans limite contractuelle hors garantie spécifique</td>
          </tr>
          <tr>
            <td>Prélèvements sociaux</td>
            <td>Prélevés chaque année sur les intérêts</td>
            <td>Dus au rachat ou au dénouement, sur les gains</td>
          </tr>
        </tbody>
      </table>

      <h3>La garantie plancher ne joue qu'au décès</h3>
      <p>
        Certains contrats ajoutent une garantie plancher. Elle joue au décès : si la valeur du
        contrat est alors inférieure à un montant de référence, souvent les sommes versées,
        l'assureur complète au profit des bénéficiaires. Un{" "}
        <a
          href="https://www.senat.fr/commission/fin/pjlf2011/articles/08/081.html"
          target="_blank"
          rel="noreferrer"
        >
          rapport de la commission des finances du Sénat
        </a>{" "}
        distingue la garantie plancher simple, la garantie indexée et la garantie « cliquet », qui
        retient le plus haut niveau atteint. Aucune ne vous rend votre mise si vous retirez l'argent
        de votre vivant. Elle a un coût, des plafonds et souvent une limite d'âge, inscrits dans les
        conditions du contrat.
      </p>
      <p>
        Une option permet aussi, avec l'accord de l'assureur, de recevoir des titres ou des parts
        non cotés au lieu d'euros au moment du rachat. Elle est irrévocable et concerne surtout les
        patrimoines qui investissent dans le non coté. Lisez la clause avant de cocher quoi que ce
        soit : recevoir des titres invendables ne règle pas un besoin de trésorerie.
      </p>

      <h2>Quels sont les risques d'une unité de compte ?</h2>
      <p>
        Un même support en cumule plusieurs. Les distinguer permet de savoir ce qu'on diversifie et
        ce qu'on accepte.
      </p>

      <h3>Le risque de marché</h3>
      <p>
        C'est la baisse générale des prix : actions, obligations ou immobilier perdent de la valeur
        parce que les investisseurs révisent leurs attentes sur l'économie, les taux ou les
        bénéfices. Ajouter des lignes ne le supprime pas. Un portefeuille de dix fonds d'actions
        mondiales baisse à peu près comme un seul, parce qu'ils détiennent en grande partie les
        mêmes entreprises.
      </p>
      <p>
        Une baisse et la hausse qui l'efface n'ont pas la même taille. C'est de l'arithmétique, à
        garder en tête quand on vous parle de « rattrapage ».
      </p>
      <table>
        <thead>
          <tr>
            <th>Baisse subie</th>
            <th>10 000 € deviennent</th>
            <th>Hausse nécessaire pour revenir à 10 000 €</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>10 %</td>
            <td>9 000 €</td>
            <td>environ 11 %</td>
          </tr>
          <tr>
            <td>20 %</td>
            <td>8 000 €</td>
            <td>25 %</td>
          </tr>
          <tr>
            <td>35 %</td>
            <td>6 500 €</td>
            <td>environ 54 %</td>
          </tr>
          <tr>
            <td>50 %</td>
            <td>5 000 €</td>
            <td>100 %</td>
          </tr>
        </tbody>
      </table>

      <h3>Le risque de crédit</h3>
      <p>
        Une obligation est un prêt. Si l'emprunteur voit sa solidité se dégrader, le prix de son
        obligation baisse ; s'il fait défaut, une partie ou la totalité de la somme prêtée est
        perdue. Un fonds obligataire répartit ce risque entre de nombreux émetteurs, sans le faire
        disparaître. Un rendement affiché nettement supérieur à celui des emprunts d'État signale en
        général un crédit plus fragile. Regardez la notation moyenne du portefeuille et la part de
        titres « à haut rendement » dans le reporting mensuel du fonds.
      </p>
      <p>
        Une obligation verte suit les mêmes règles : elle dépend de la solvabilité de son émetteur,
        quel que soit le projet financé.
      </p>

      <h3>Le risque de taux</h3>
      <p>
        Quand les taux d'intérêt montent, le prix des obligations à taux fixe déjà émises baisse :
        personne ne paie plein tarif un titre qui rapporte moins que les nouveaux. L'AMF explique ce
        mécanisme dans une{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/pdf/59282/fr/Pourquoi_le_prix_des_obligations_baisse_lorsque_les_taux_montent_.pdf"
          target="_blank"
          rel="noreferrer"
        >
          fiche dédiée aux obligations
        </a>
        . La baisse est d'autant plus forte que l'échéance est lointaine. Un fonds obligataire long
        peut ainsi perdre nettement sur une année de remontée des taux, ce qui surprend l'épargnant
        qui l'avait choisi comme placement « prudent ».
      </p>
      <p>
        Le chiffre à chercher dans le reporting s'appelle la sensibilité (ou duration modifiée). Une
        sensibilité de 5 signifie, en première approximation, qu'une hausse des taux d'un point fait
        perdre environ 5 % au portefeuille, et qu'une baisse d'un point lui en fait gagner autant.
      </p>

      <h3>Le risque de change</h3>
      <p>
        Un fonds d'actions américaines ou mondiales détient des titres en dollars, en yens, en
        francs suisses. Votre contrat est compté en euros. Si ces devises reculent face à l'euro,
        votre part baisse même quand les actions tiennent. L'effet joue aussi en votre faveur dans
        l'autre sens. Un fonds « couvert » (la mention <em>hedged</em> figure souvent dans son nom)
        neutralise une grande partie de ces variations, moyennant un coût. La devise de cotation de
        la part ne suffit pas à vous renseigner : une part libellée en euros peut détenir des actifs
        en dollars.
      </p>

      <h3>Le risque de liquidité</h3>
      <p>
        C'est le risque de ne pas pouvoir sortir au moment voulu, ou de devoir accepter un prix
        dégradé. Sur un grand fonds d'actions cotées, il est faible en temps normal. L'assureur
        dispose au plus de deux mois pour verser la valeur de rachat (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000030461815"
          target="_blank"
          rel="noreferrer"
        >
          article L. 132-21 du Code des assurances
        </a>
        ).
      </p>
      <p>
        La loi prévoit des exceptions. Si un fonds servant d'unité de compte ne publie plus sa
        valeur ou plafonne ses rachats, l'assureur peut proposer une remise de parts, puis suspendre
        ou restreindre certaines opérations sur la fraction du contrat concernée (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033577720"
          target="_blank"
          rel="noreferrer"
        >
          article L. 131-4
        </a>
        ). Par ailleurs, en cas de menace pour la stabilité financière, le Haut Conseil de stabilité
        financière peut limiter temporairement les rachats, les arbitrages et les avances, pour
        trois mois renouvelables ; la limitation des rachats ne peut pas dépasser six mois
        consécutifs (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000034386882"
          target="_blank"
          rel="noreferrer"
        >
          article L. 631-2-1 du Code monétaire et financier
        </a>
        ). Cette seconde mesure peut aussi viser le fonds en euros.
      </p>

      <h3>Le risque de concentration</h3>
      <p>
        Un fonds consacré à l'eau, à l'hydrogène, aux énergies renouvelables ou à un seul pays
        détient des entreprises qui réagissent aux mêmes nouvelles. Une modification de subvention
        ou un changement de réglementation les touche toutes le même jour. Ouvrez la liste des dix
        premières lignes et la répartition sectorielle : si dix valeurs pèsent la moitié du fonds,
        ou qu'un seul secteur domine, vous avez acheté un pari sectoriel. Il peut avoir sa place
        pour une petite fraction de l'épargne, à côté d'un socle large.
      </p>

      <h3>L'immobilier en unités de compte : SCPI, SCI, OPCI</h3>
      <p>
        La valeur d'une part immobilière vient d'expertises périodiques, faute de cotation
        permanente. La courbe paraît calme, puis baisse par paliers quand les experts réévaluent les
        immeubles. La sortie peut se bloquer : hors assurance vie, une demande de retrait de parts
        de SCPI peut rester en attente sans date, faute d'acheteurs, comme le rappelle le{" "}
        <a
          href="https://www.amf-france.org/en/amf-ombudsman/ombudsman-online-diary/latest/scpi-redemption-request-even-if-order-may-be-executed-within-indefinite-period-time"
          target="_blank"
          rel="noreferrer"
        >
          médiateur de l'AMF
        </a>
        . Un OPCI détient une poche d'actifs plus liquides, mais ses rachats peuvent être plafonnés.
      </p>
      <p>
        Dans un contrat d'assurance, les conditions de sortie dépendent de l'annexe du support :
        certains assureurs assurent la liquidité, d'autres se réservent de la suspendre. Cette
        annexe mentionne aussi les frais d'entrée propres au support et la part des loyers qui vous
        est reversée, parfois inférieure à 100 %.
      </p>

      <h3>Le non coté : capital-investissement et dette privée</h3>
      <p>
        Les fonds investis dans des sociétés non cotées détiennent des titres qui ne s'échangent
        pas. L'argent revient au rythme des cessions, sur de longues années, et la durée de vie
        annoncée peut être dépassée. La valeur est estimée par le gestionnaire à partir de modèles,
        ce qui lisse les variations. Le{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2023-06/GUIDE-CAPITAL-INVESTISSEMENT-2023.pdf"
          target="_blank"
          rel="noreferrer"
        >
          guide de l'AMF sur le capital-investissement
        </a>{" "}
        rappelle le risque de perte partielle ou totale. Une volatilité affichée basse ne dit rien
        de rassurant sur ces supports.
      </p>

      <h2>Que mesure l'indicateur de risque de 1 à 7 du DIC ?</h2>
      <p>
        Il classe le produit de 1 (risque le plus faible) à 7 (le plus élevé) en combinant le risque
        de marché et le risque de crédit. Vous le trouvez dans le document d'informations clés
        (DIC), remis avant la souscription, que présente le{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2023-06/Guide%20comprendre%20le%20DIC_MAJ2023_DEF.pdf"
          target="_blank"
          rel="noreferrer"
        >
          guide de l'AMF sur le DIC
        </a>
        . La méthode est européenne (règlement PRIIPs), ce qui permet de comparer des produits de
        sociétés différentes.
      </p>
      <p>
        Attention au niveau auquel vous lisez. Le document d'un contrat qui propose des dizaines de
        supports affiche souvent une fourchette, par exemple de la classe la plus basse à la plus
        haute disponibles. La note utile est celle du document propre à chaque support que vous
        envisagez.
      </p>

      <h3>Comment il est construit</h3>
      <p>
        Le calcul part des variations passées du produit, ou d'une référence comparable quand
        l'historique manque : plus les prix ont oscillé, plus la classe de risque de marché est
        élevée. Une mesure du risque de crédit, qui tient à la capacité de la contrepartie à payer,
        peut relever la note pour les produits concernés. La formule détaillée figure à l'annexe II
        du règlement délégué (UE) 2017/653.
      </p>
      <p>
        La note suppose que vous conservez le produit pendant toute la durée de détention
        recommandée. Vendre avant change le résultat, parfois beaucoup.
      </p>

      <h3>Ce que la note ne vous dit pas</h3>
      <p>
        Elle ne chiffre pas la perte maximale. Deux supports classés 4 peuvent reculer de montants
        différents lors d'une crise, et un support classé 4 peut perdre davantage qu'un quart de sa
        valeur si la situation sort de ce que l'historique contenait.
      </p>
      <p>
        Le risque de change, le risque de liquidité et certains risques propres à la stratégie
        peuvent être décrits en toutes lettres sous l'échelle au lieu d'entrer dans le chiffre.
        Lisez ces lignes : elles sont courtes et propres au produit.
      </p>
      <p>
        Les frais de votre contrat ne sont pas dans le document du fonds. L'inflation non plus : un
        support classé 1 peut perdre du pouvoir d'achat chaque année. L'AMF précise d'ailleurs, dans
        sa{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/pdf/59166/fr/Document_d'informations_cles__comprendre_l'information_sur_le_risque_du_placement.pdf"
          target="_blank"
          rel="noreferrer"
        >
          fiche sur l'information sur le risque
        </a>
        , que la classe la plus basse ne veut pas dire absence de risque.
      </p>
      <p>
        Enfin, un actif valorisé rarement oscille peu sur le papier. Sur l'immobilier et le non
        coté, la note peut paraître modérée alors que la sortie est incertaine. Sur ces supports,
        les paragraphes sur la liquidité pèsent plus lourd que le chiffre.
      </p>

      <h2>Scénarios et durée recommandée : que lire dans le DIC ?</h2>
      <h3>Les quatre scénarios de performance</h3>
      <p>
        Le DIC montre ce que deviendrait un placement, en général de 10 000 €, dans quatre
        situations : tension, défavorable, intermédiaire et favorable. Les montants sont donnés en
        euros et en pourcentage annuel, frais du produit inclus, au moins à un an et à la durée
        recommandée. L'AMF détaille leur lecture dans une{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/pdf/59165/fr/Document_d'informations_cles__comprendre_les_scenarios_de_performance.pdf"
          target="_blank"
          rel="noreferrer"
        >
          fiche sur les scénarios
        </a>
        .
      </p>
      <p>
        Ces chiffres sont des estimations tirées du passé et ne constituent aucun engagement. Les
        performances passées ne préjugent pas des performances futures. Trois limites comptent à la
        lecture. La période observée colore tout : après dix bonnes années, même le scénario
        défavorable peut ressortir positif, sans qu'une perte soit exclue pour autant. Le scénario
        intermédiaire est une valeur de milieu de distribution, que rien ne désigne comme le
        résultat attendu. Et le scénario de tension illustre des conditions extrêmes sans fixer de
        plancher : la réalité peut faire pire.
      </p>
      <p>
        Notre usage de ce tableau : nous lisons d'abord la ligne de tension et la ligne défavorable
        à un an, en euros, et nous demandons à la personne si elle aurait conservé son placement
        devant ce montant. La colonne favorable ne sert à aucune décision.
      </p>

      <h3>La durée recommandée pèse plus que la note</h3>
      <p>
        La durée de détention recommandée est la durée minimale pendant laquelle il est conseillé de
        garder le produit pour que sa stratégie ait une chance de produire ses effets. Un support
        noté 4 avec une durée de huit ans peut convenir à une épargne de retraite. Le même support
        est inadapté à un apport immobilier prévu dans dix-huit mois, parce qu'une baisse n'aurait
        pas le temps d'être effacée.
      </p>
      <p>
        L'horizon qui compte est celui de votre projet. L'ancienneté du contrat, souvent citée à
        propos des huit ans de l'assurance vie, relève de la fiscalité et ne protège aucun capital.
        Une durée recommandée ne garantit pas non plus de gain à l'échéance : elle réduit la
        probabilité de sortir en perte, sans l'annuler.
      </p>
      <p>
        Le DIC indique aussi les coûts, qui réduisent chaque scénario. Notre article{" "}
        <LienArticle slug="fonds-etf-isr-lire-un-dic-frais-courants-cas-20-ans">
          sur la lecture d'un DIC côté frais
        </LienArticle>{" "}
        chiffre ce que représente un écart de frais sur vingt ans ; lisez-le une fois le niveau de
        risque choisi, pour départager deux supports comparables.
      </p>

      <h2>Un label ISR, Greenfin ou Finansol réduit-il le risque ?</h2>
      <p>
        Il ne réduit pas le risque de marché. Un fonds d'actions labellisé reste un fonds d'actions.
        Le label renseigne sur la méthode de sélection ou sur la destination de l'argent, et il est
        contrôlé par un tiers. Il n'accorde aucune garantie de capital ou de performance.
      </p>
      <p>
        Il modifie en revanche la composition du portefeuille. Le{" "}
        <a
          href="https://www.tresor.economie.gouv.fr/Articles/2023/12/11/label-isr-publication-du-nouveau-referentiel"
          target="_blank"
          rel="noreferrer"
        >
          référentiel du Label ISR en vigueur depuis le 1er mars 2024
        </a>{" "}
        exclut notamment les entreprises qui exploitent du charbon ou des hydrocarbures non
        conventionnels et celles qui lancent de nouveaux projets d'hydrocarbures. Greenfin, encadré
        par un{" "}
        <a
          href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000048566932"
          target="_blank"
          rel="noreferrer"
        >
          décret sur les labels reconnus par l'État
        </a>
        , va plus loin en écartant les énergies fossiles et le nucléaire, et impose une part
        minimale d'activités vertes.
      </p>
      <p>
        Ces choix créent des biais. Un portefeuille qui détient peu ou pas de pétrole et de gaz fait
        moins bien que le marché quand ce secteur flambe, et mieux quand il recule. Les fonds
        thématiques verts pèsent souvent davantage en valeurs industrielles, en services aux
        collectivités et en entreprises de taille moyenne, sensibles aux taux et aux subventions.
        L'écart avec un indice large est le prix, positif ou négatif selon les années, de la
        sélection. Les études sont partagées et nous les passons en revue dans{" "}
        <LienArticle slug="investir-ethique-performance-chiffres">
          investir éthique rapporte-t-il moins ?
        </LienArticle>
        , à lire si la crainte d'un rendement inférieur vous retient.
      </p>
      <p>
        Finansol signale un produit d'épargne solidaire. Une partie de l'argent finance des
        activités à utilité sociale, et l'AMF rappelle dans sa{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2023-12/2023_epargne_solidaire.pdf"
          target="_blank"
          rel="noreferrer"
        >
          brochure sur l'épargne solidaire
        </a>{" "}
        que le capital n'est pas pour autant protégé. Sur un fonds solidaire dit « 90-10 », la poche
        investie en titres cotés, très majoritaire, porte la plus grande part des variations.
      </p>
      <p>
        La loi impose par ailleurs aux contrats en unités de compte de proposer des supports
        labellisés (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049720147"
          target="_blank"
          rel="noreferrer"
        >
          article L. 131-1-2 du Code des assurances
        </a>
        ). La présence d'un label dans la gamme est donc courante et n'indique rien sur le niveau de
        risque du support proposé.
      </p>

      <h2>Que se passe-t-il si l'assureur fait faillite ?</h2>
      <p>
        Un fonds de garantie des assurances de personnes intervient quand un assureur adhérent ne
        peut plus tenir ses engagements et que le transfert de ses contrats ne suffit pas. Il couvre
        les prestations à venir jusqu'à 70 000 € par assuré, souscripteur ou bénéficiaire auprès
        d'un même assureur, et 90 000 € pour les rentes d'incapacité, d'invalidité ou issues de
        contrats en cas de décès (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006821576"
          target="_blank"
          rel="noreferrer"
        >
          article R. 423-7 du Code des assurances
        </a>
        ). Plusieurs contrats chez le même assureur partagent ce plafond. Les assurés disposent en
        outre d'un privilège sur les actifs de l'assureur (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044073120"
          target="_blank"
          rel="noreferrer"
        >
          article L. 327-2
        </a>
        ).
      </p>
      <p>
        Ce fonds est distinct du Fonds de garantie des dépôts et de résolution, qui couvre les
        banques : sa{" "}
        <a
          href="https://www.garantiedesdepots.fr/fr/connaitre-vos-garanties"
          target="_blank"
          rel="noreferrer"
        >
          page sur les garanties
        </a>{" "}
        annonce 100 000 € par client et par établissement pour les dépôts et 70 000 € pour les
        titres, sans mentionner l'assurance vie.
      </p>
      <p>
        Pour les unités de compte, gardez deux points séparés. La garantie porte sur ce que
        l'assureur vous doit, soit un nombre de parts : elle ne compense aucune baisse de leur
        valeur. Les modalités d'évaluation de ces parts en cas de défaillance méritent d'être
        demandées à l'assureur quand les montants sont importants. Au-delà de 70 000 €, répartir
        entre deux assureurs est un réflexe de bon sens, surtout pour le fonds en euros.
      </p>

      <h2>Quelle part de son épargne placer en unités de compte ?</h2>
      <p>
        La part se déduit de la date à laquelle vous aurez besoin de l'argent et de la perte que
        vous pouvez encaisser en euros. L'enthousiasme pour une thématique ou le rendement de l'an
        dernier n'entrent pas dans le calcul.
      </p>

      <h3>Ce que le questionnaire doit produire</h3>
      <p>
        Avant de vous proposer un contrat, l'assureur ou l'intermédiaire recueille vos exigences,
        vos besoins, votre situation financière, vos objectifs, vos connaissances et votre
        expérience. Quand il délivre une recommandation, il explique en quoi les supports proposés
        conviennent à votre tolérance au risque et à votre capacité à subir des pertes (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048252377"
          target="_blank"
          rel="noreferrer"
        >
          article L. 522-5
        </a>
        ). Ce profil se réactualise, au plus tard tous les quatre ans, ou tous les deux ans quand un
        service de recommandation est fourni (
        <a
          href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049723785"
          target="_blank"
          rel="noreferrer"
        >
          arrêté du 12 juin 2024
        </a>
        ).
      </p>
      <p>
        La tolérance décrit ce que vous supportez nerveusement, la capacité ce que votre budget
        supporte. Quelqu'un que les baisses n'inquiètent pas, mais qui doit solder un prêt dans deux
        ans, a une tolérance forte et une capacité faible : la capacité l'emporte. Exigez un
        document écrit qui relie vos réponses aux supports retenus, avec la durée et la perte
        envisagée. Une case « dynamique » cochée sans montant en euros ne vaut pas grand-chose. Vos
        préférences environnementales et sociales font l'objet de questions distinctes, expliquées
        dans{" "}
        <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
          comment répondre au questionnaire de durabilité
        </LienArticle>
        . Vous pouvez aussi préparer ce rendez-vous avec notre{" "}
        <a href="/outils/profil-investisseur">quiz de profil investisseur</a>, qui donne des pistes
        sur votre rapport au risque et votre horizon.
      </p>

      <h3>Notre règle en quatre temps</h3>
      <ol>
        <li>
          Mettez de côté l'épargne de précaution, sur livrets. Nous retenons en général trois à six
          mois de dépenses, davantage pour un revenu irrégulier.
        </li>
        <li>
          Sortez les projets datés. L'argent nécessaire dans moins de trois ans reste en supports à
          capital garanti. Entre trois et cinq ans, les unités de compte restent marginales et
          plutôt obligataires ou diversifiées prudentes.
        </li>
        <li>
          Sur le reste, écrivez la perte en euros qui ne changerait aucun de vos projets.
          Convertissez-la en pourcentage de l'épargne placée.
        </li>
        <li>
          Limitez la part en actions au double de ce pourcentage. La règle repose sur une hypothèse
          de travail sévère, une baisse de moitié des actions, choisie par prudence et sans valeur
          de prévision.
        </li>
      </ol>

      <h3>Un cas chiffré</h3>
      <p>
        Exemple pédagogique. Une épargnante dispose de 100 000 € à placer pour au moins dix ans, une
        fois sa précaution constituée. Elle accepte de voir son capital reculer de 15 000 €, pas
        davantage. La règle plafonne les actions à 30 %, soit 30 000 €, et le reste va au fonds en
        euros.
      </p>
      <table>
        <thead>
          <tr>
            <th>Part en actions</th>
            <th>Actions après une baisse de 50 %</th>
            <th>Perte sur les 100 000 €</th>
            <th>Compatible avec une limite de 15 000 € ?</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>20 000 €</td>
            <td>10 000 €</td>
            <td>10 000 €</td>
            <td>Oui, avec de la marge</td>
          </tr>
          <tr>
            <td>30 000 €</td>
            <td>15 000 €</td>
            <td>15 000 €</td>
            <td>Oui, à la limite</td>
          </tr>
          <tr>
            <td>60 000 €</td>
            <td>30 000 €</td>
            <td>30 000 €</td>
            <td>Non, le double de la limite</td>
          </tr>
        </tbody>
      </table>
      <p>
        Hypothèse illustrative : fonds en euros stable, frais et fiscalité ignorés. Ce calcul ne
        prédit rien. Les performances passées ne préjugent pas des performances futures, et les
        unités de compte comportent un risque de perte en capital. Si la poche contient aussi des
        obligations longues, des supports immobiliers ou du non coté, ajoutez leur propre perte
        possible et abaissez la part en actions d'autant.
      </p>

      <h3>Repères par grande classe d'actifs</h3>
      <p>
        Ces appréciations sont les nôtres. Elles décrivent des familles, et le DIC d'un support
        précis peut les contredire : dans ce cas, fiez-vous au DIC et à l'annexe du support.
      </p>
      <table>
        <thead>
          <tr>
            <th>Classe d'actifs</th>
            <th>Niveau de risque</th>
            <th>Horizon minimal</th>
            <th>Liquidité</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Monétaire</td>
            <td>Très faible, sans garantie du capital</td>
            <td>Quelques mois</td>
            <td>Élevée</td>
          </tr>
          <tr>
            <td>Obligations de court terme et bien notées</td>
            <td>Faible à modéré</td>
            <td>2 à 3 ans</td>
            <td>Élevée</td>
          </tr>
          <tr>
            <td>Obligations longues ou à haut rendement</td>
            <td>Modéré à élevé</td>
            <td>5 ans</td>
            <td>Correcte, dégradée en période de tension</td>
          </tr>
          <tr>
            <td>Fonds diversifiés</td>
            <td>Variable selon la part d'actions</td>
            <td>3 à 8 ans</td>
            <td>Élevée en général</td>
          </tr>
          <tr>
            <td>Actions larges (monde, Europe)</td>
            <td>Élevé</td>
            <td>8 ans</td>
            <td>Élevée</td>
          </tr>
          <tr>
            <td>Actions thématiques, sectorielles ou d'un seul pays</td>
            <td>Élevé à très élevé</td>
            <td>8 à 10 ans</td>
            <td>Variable</td>
          </tr>
          <tr>
            <td>Immobilier (SCPI, SCI, OPCI)</td>
            <td>Modéré à élevé, peu visible au jour le jour</td>
            <td>8 à 10 ans</td>
            <td>Limitée, suspensions possibles</td>
          </tr>
          <tr>
            <td>Non coté</td>
            <td>Très élevé</td>
            <td>10 ans</td>
            <td>Très faible</td>
          </tr>
        </tbody>
      </table>
      <p>
        La <a href="/outils/portefeuilles-types">page des portefeuilles types</a> montre comment ces
        familles se combinent dans des exemples génériques, sans lien avec vos réponses à un quiz.
      </p>

      <h2>Quelles erreurs coûtent le plus cher avec les unités de compte ?</h2>
      <h3>Vendre pendant la baisse</h3>
      <p>
        L'arbitrage vers le fonds en euros après une chute fige le montant atteint. L'épargnant
        attend ensuite une accalmie pour revenir, et rachète souvent plus haut. La parade se prépare
        avant : une part en actions supportable, et une règle écrite sur ce qu'on fera à moins 20 %.
        La bonne réponse est fréquemment de ne rien faire. Elle change quand votre projet a changé
        de date ou que vos revenus se sont dégradés.
      </p>
      <h3>Prendre une garantie plancher pour une garantie du capital</h3>
      <p>
        La garantie plancher paie au décès. En cas de rachat de votre vivant, vous recevez la valeur
        du marché. Si vous cherchez à protéger un capital que vous comptez utiliser, seuls des
        supports à capital garanti répondent à la demande, avec les limites de cette garantie.
      </p>
      <h3>Ignorer les frais</h3>
      <p>
        Frais du contrat, frais courants du fonds et, pour la gestion pilotée, frais de mandat
        s'additionnent. Ils sont prélevés les bonnes et les mauvaises années. Demandez le total
        annuel en pourcentage pour chaque support, puis en euros sur votre montant. La grille de
        rémunération de notre cabinet est publiée sur la <a href="/tarifs">page tarifs</a>.
      </p>
      <h3>Lire la courbe calme comme une preuve de sécurité</h3>
      <p>
        Une ligne qui monte régulièrement sur trois ans peut venir d'un actif valorisé par
        expertise. Avant de vous y fier, cherchez comment et à quelle fréquence le prix est établi,
        et ce qui se passe si beaucoup de porteurs veulent sortir en même temps.
      </p>
      <h3>Confondre diversification et empilement</h3>
      <p>
        Six fonds ISR d'actions internationales peuvent détenir les mêmes grandes valeurs. Comparez
        leurs dix premières lignes. La diversification vient du mélange de classes d'actifs, de
        zones et d'émetteurs, et du fonds en euros ou des livrets conservés à côté.
      </p>

      <h2>Vos questions sur le risque des unités de compte</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Avant de signer : une perte en euros que vous avez écrite</h2>
      <p>
        Le risque des unités de compte se lit avant d'investir. Trois documents suffisent à
        l'évaluer : le DIC de chaque support, l'annexe du contrat pour les supports immobiliers ou
        non cotés, et le recueil de votre profil. Notez la perte que vous acceptez, puis vérifiez
        que la répartition proposée tient dans ce montant avec une baisse de moitié des actions.
      </p>
      <p>
        Rester entièrement sur livrets et fonds en euros évite ce risque et expose à un autre, celui
        d'un rendement inférieur à l'inflation sur longue période. Pour une épargne dont vous
        n'aurez pas besoin avant dix ans, la question mérite d'être posée avec des chiffres.
      </p>
      <p>
        La suite dépend de votre point de départ. Sans profil établi, commencez par le{" "}
        <a href="/outils/profil-investisseur">quiz de profil investisseur</a>. Avec un contrat déjà
        ouvert, relevez la note et la durée recommandée de chaque support et comparez-les à la date
        de vos projets. Si vous souhaitez échanger avec un conseiller, notre page{" "}
        <a href="/cgp-investissement-responsable">accompagnement en investissement responsable</a>{" "}
        décrit notre façon de travailler ; le premier échange est offert et sans engagement.
      </p>
    </>
  );
}
