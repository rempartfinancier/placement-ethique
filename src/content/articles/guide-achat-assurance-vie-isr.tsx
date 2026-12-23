import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "guide-achat-assurance-vie-isr",
  title: "Assurance vie ISR : le guide d'achat pour choisir, comparer et souscrire",
  excerpt:
    "Comment choisir une assurance vie ISR, laquelle retenir selon votre profil, ce qui la distingue d'un contrat classique, d'un PER ou d'un PEA, ses alternatives, son coût réel et les étapes pour souscrire.",
  readingTime: "26 min",
  category: "Enveloppes",
  date: "2026-12-22",
  tags: [
    "assurance vie",
    "ISR",
    "guide d'achat",
    "Greenfin",
    "Finansol",
    "unités de compte",
    "comparatif",
    "frais",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Quelle est la meilleure assurance vie ISR en 2026 ?",
      a: "Il n'existe pas de meilleur contrat dans l'absolu, et aucun classement ne peut le désigner honnêtement : le bon contrat dépend de votre montant, de votre horizon, de votre exigence en matière de durabilité et de votre envie de gérer vous-même. Un contrat se juge sur quatre points vérifiables : la profondeur de sa gamme de supports labellisés (ISR, Greenfin, Finansol), ses frais annuels totaux, la qualité de son fonds en euros et les informations qu'il publie. Notre grille de classement, plus haut dans ce guide, permet de noter vous-même deux ou trois contrats.",
    },
    {
      q: "Une assurance vie ISR rapporte-t-elle moins qu'une assurance vie classique ?",
      a: "Rien ne permet de l'affirmer de façon générale. Les études comparant fonds ISR et fonds conventionnels donnent des résultats contradictoires selon la période, la zone géographique et la méthode retenues. Deux éléments pèsent de façon plus certaine sur le résultat : les frais annuels, connus à l'avance, et la répartition entre fonds en euros et unités de compte. Les unités de compte, labellisées ou non, comportent un risque de perte en capital.",
    },
    {
      q: "Mon argent est-il garanti dans une assurance vie ISR ?",
      a: "Seule la part placée sur le fonds en euros bénéficie d'une garantie en capital donnée par l'assureur, parfois nette de frais de gestion, parfois brute : lisez la formulation exacte. Les unités de compte ne sont pas garanties : l'assureur s'engage sur un nombre de parts, pas sur leur valeur. Le label ISR, Greenfin ou Finansol ne protège pas contre une baisse des marchés.",
    },
    {
      q: "Combien faut-il pour ouvrir une assurance vie ISR ?",
      a: "Les minimums varient beaucoup d'un contrat à l'autre : de quelques dizaines ou centaines d'euros pour des contrats distribués en ligne, à plusieurs milliers d'euros pour certains contrats de réseaux ou certaines gestions pilotées. Le minimum figure dans la note d'information du contrat. Vérifiez aussi le minimum par support et celui des versements programmés.",
    },
    {
      q: "Peut-on perdre de l'argent avec un fonds labellisé ISR ?",
      a: "Oui. Un fonds labellisé ISR est un fonds d'actions, d'obligations ou diversifié comme un autre du point de vue du risque : sa valeur monte et baisse avec les marchés. Le label atteste d'une méthode de sélection et de son contrôle par un organisme tiers ; il ne dit rien du rendement futur ni du niveau de risque, qui se lit sur l'indicateur de risque du document d'informations clés.",
    },
    {
      q: "Puis-je rendre mon assurance vie actuelle plus responsable sans la fermer ?",
      a: "Souvent, oui. Tout contrat multisupport doit proposer au moins un support labellisé ISR, un support labellisé Greenfin et un support solidaire. Vous pouvez arbitrer vers ces supports sans conséquence fiscale, puisqu'un arbitrage à l'intérieur du contrat n'est pas un rachat. Si la gamme est trop étroite ou trop chère, demandez à votre assureur si une transformation vers un contrat plus récent de sa gamme est possible en conservant l'antériorité fiscale.",
    },
    {
      q: "Peut-on transférer une assurance vie vers un autre assureur pour avoir de meilleurs fonds ISR ?",
      a: "Non, pas à ce jour : le transfert d'une assurance vie d'un assureur à un autre n'existe pas. Seule la transformation au sein du même assureur conserve la date d'ouverture fiscale. Changer d'assureur suppose de racheter le contrat, avec la fiscalité correspondante sur les gains, puis d'en ouvrir un nouveau dont le compteur fiscal repart de zéro. Beaucoup d'épargnants conservent donc l'ancien contrat et en ouvrent un second.",
    },
    {
      q: "Dans quels cas vaut-il mieux ne pas souscrire d'assurance vie ISR ?",
      a: "Quand vous n'avez pas encore d'épargne de précaution disponible sur livrets, quand vous aurez besoin de la somme à très court terme, quand votre seul objectif est de réduire votre impôt sur le revenu aujourd'hui (le PER répond mieux à cette demande, au prix d'un blocage), ou quand vous souhaitez choisir vous-même des actions ou des ETF à frais très bas sans cadre successoral particulier (le PEA ou le compte-titres peuvent alors suffire).",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> une assurance vie ISR est un contrat d'assurance vie français
          ordinaire dans lequel vous choisissez des unités de compte labellisées ISR, Greenfin ou
          Finansol. Le contrat lui-même ne porte aucun label. Pour bien acheter, classez les
          contrats sur quatre points, dans cet ordre : la profondeur de la gamme labellisée, les
          frais annuels totaux (contrat et fonds additionnés), la qualité du fonds en euros, la
          transparence des documents. Il n'y a pas de meilleur contrat pour tout le monde : un
          épargnant qui verse 100 € par mois, un cadre qui place 50 000 € et un retraité qui prépare
          sa succession n'ont pas à retenir le même. Si votre priorité est la déduction fiscale
          immédiate, le PER est plus adapté ; si vous voulez des ETF à frais très bas sans objectif
          de transmission, le PEA mérite d'être étudié. Les unités de compte comportent un risque de
          perte en capital, label ou non.
        </p>
      </div>

      <p>
        Vous voulez que votre épargne cesse de financer ce que vous désapprouvez, et vous avez
        compris que l'assurance vie est l'enveloppe la plus souple pour le faire. Puis vous avez
        ouvert trois comparateurs, et tout s'est brouillé : chaque contrat se dit « responsable »,
        chaque assureur affiche un logo vert, et personne ne vous dit lequel acheter ni sur quels
        critères trancher. La crainte est double : payer trop cher un contrat banal repeint en vert,
        ou signer pour quinze ans un produit qui ne correspond pas à vos convictions.
      </p>
      <p>
        Une assurance vie ISR est un contrat multisupport dont une partie des supports applique une
        démarche d'investissement socialement responsable (ISR), c'est-à-dire une sélection des
        entreprises sur des critères environnementaux, sociaux et de gouvernance (ESG) en plus des
        critères financiers. Ce guide est un guide d'achat : il sert à décider. Il répond à cinq
        questions dans l'ordre où elles se posent avant une signature : comment choisir, quel
        contrat est le meilleur pour votre cas, ce qui le distingue des produits voisins, quelles
        sont les autres solutions, et comment passer à l'acte. Nous ne citons aucun contrat
        commercial et ne promettons aucun rendement. Rien de ce qui suit n'est un conseil
        personnalisé.
      </p>
      <p>
        Deux articles du site complètent celui-ci sans le répéter. Le premier,{" "}
        <LienArticle slug="assurance-vie-isr-guide-2026">
          notre guide de l'assurance vie ISR
        </LienArticle>
        , explique le cadre légal et la méthode de vérification d'un contrat ; lisez-le si la notion
        même vous est nouvelle. Le second,{" "}
        <LienArticle slug="souscrire-assurance-vie-isr-etapes-documents-delais">
          souscrire une assurance vie ISR : étapes, documents, délais
        </LienArticle>
        , déroule la démarche administrative une fois votre choix arrêté. Le présent guide se place
        entre les deux : au moment de la décision.
      </p>

      <h2>Qu'achète-t-on exactement quand on souscrit une assurance vie ISR ?</h2>
      <p>
        Vous achetez trois choses empilées, et chacune se juge séparément. C'est la première clé de
        lecture d'une offre.
      </p>
      <ul>
        <li>
          <strong>Un contrat.</strong> C'est l'enveloppe juridique et fiscale : frais de gestion,
          règles de versement et de rachat, options de gestion, clause bénéficiaire. Elle est
          identique à celle de n'importe quelle assurance vie française.
        </li>
        <li>
          <strong>Un fonds en euros.</strong> C'est le support à capital garanti par l'assureur. Il
          est géré par l'assureur lui-même, sur son actif général, et il ne porte presque jamais de
          label. Sa politique d'investissement responsable se lit dans les rapports de l'assureur,
          pas sur une étiquette.
        </li>
        <li>
          <strong>Des unités de compte (UC).</strong> Ce sont les fonds dans lesquels vous
          investissez : fonds d'actions, d'obligations, diversifiés, ETF (fonds indiciels cotés),
          supports immobiliers. Les labels et les classifications européennes s'appliquent à ce
          niveau, fonds par fonds.
        </li>
      </ul>
      <p>
        La loi Pacte impose un socle à tous les contrats multisupports (article L. 131-1-2 du Code
        des assurances) : depuis le 1ᵉʳ janvier 2022, chacun doit proposer au moins une unité de
        compte labellisée ISR, une labellisée Greenfin et une solidaire, et l'assureur doit indiquer
        avant la souscription la part de supports labellisés du contrat, comme le rappelle le{" "}
        <a
          href="https://www.lelabelisr.fr/loi-pacte-lassurance-vie-en-soutien-de-linvestissement-socialement-responsable/"
          target="_blank"
          rel="noreferrer"
        >
          site officiel du Label ISR
        </a>
        . Autrement dit, tout contrat récent est « un peu ISR ». Ce qui distingue une bonne
        assurance vie ISR d'un contrat qui respecte seulement le minimum légal, c'est le nombre et
        la qualité des supports au-delà de ces trois-là.
      </p>

      <h3>Quatre repères à ne pas confondre : ISR, Greenfin, Finansol et SFDR</h3>
      <table>
        <thead>
          <tr>
            <th>Repère</th>
            <th>Nature</th>
            <th>Ce qu'il atteste</th>
            <th>Ce qu'il n'atteste pas</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Label ISR</td>
            <td>Label public français, attribué après audit par un organisme tiers</td>
            <td>
              Une méthode de sélection ESG contrôlée ; depuis le référentiel entré en vigueur le 1ᵉʳ
              mars 2024, des exclusions (charbon, hydrocarbures non conventionnels, nouveaux projets
              d'hydrocarbures) et une sélectivité renforcée
            </td>
            <td>Un portefeuille sans secteur controversé à vos yeux ; un impact mesuré</td>
          </tr>
          <tr>
            <td>Label Greenfin</td>
            <td>Label public français, centré sur la transition écologique</td>
            <td>
              Une part d'investissement dans des activités vertes définies par le référentiel et
              l'exclusion des énergies fossiles
            </td>
            <td>Une prise en compte poussée des critères sociaux ; une faible volatilité</td>
          </tr>
          <tr>
            <td>Label Finansol</td>
            <td>Label associatif de la finance solidaire (FAIR)</td>
            <td>
              Le financement d'activités d'utilité sociale ou environnementale ; pour les fonds dits
              « 90-10 », une poche de 5 à 15 % (10 % au plus avant le relèvement du plafond) en
              titres d'entreprises solidaires
            </td>
            <td>Que le reste du fonds réponde à vos critères : vérifiez sa gestion</td>
          </tr>
          <tr>
            <td>SFDR, article 8 ou 9</td>
            <td>Classification européenne déclarée par la société de gestion</td>
            <td>
              Un niveau d'information : le fonds promeut des caractéristiques ESG (article 8) ou
              vise un objectif d'investissement durable (article 9)
            </td>
            <td>Un contrôle par un tiers : ce n'est pas un label</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le site du label recensait environ un millier de fonds labellisés ISR à l'été 2026 ; le
        nombre exact évolue chaque mois et se vérifie sur{" "}
        <a href="https://www.lelabelisr.fr" target="_blank" rel="noreferrer">
          lelabelisr.fr
        </a>
        . Le référentiel Greenfin a été révisé en 2024 : consultez la version en vigueur sur le site
        du ministère chargé de la Transition écologique avant de vous appuyer sur une exclusion
        précise. Enfin, la classification SFDR est en cours de refonte : le 19 novembre 2026, le
        Conseil et le Parlement européens ont trouvé un accord provisoire pour remplacer les
        articles 8 et 9 par trois catégories ; le texte doit encore être adopté formellement et
        s'appliquera deux ans après sa publication. Nous suivons ce dossier dans{" "}
        <LienArticle slug="sfdr-refonte-et-regles-esma-noms-de-fonds-ce-qui-change">
          notre article sur la refonte du SFDR et les règles de l'ESMA sur les noms de fonds
        </LienArticle>
        . Pour approfondir chaque label avant d'acheter :{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ce que le Label ISR garantit vraiment
        </LienArticle>
        , <LienArticle slug="label-greenfin-vs-label-isr">Greenfin face au Label ISR</LienArticle>{" "}
        et{" "}
        <LienArticle slug="label-finansol-finance-solidaire">
          le label Finansol et la finance solidaire
        </LienArticle>
        .
      </p>

      <h2>Comment choisir une assurance vie ISR ?</h2>
      <p>
        Choisissez dans l'ordre suivant. Les sept critères sont classés du plus déterminant au moins
        déterminant : un contrat qui échoue sur l'un des trois premiers ne se rattrape pas sur les
        suivants.
      </p>

      <h3>1. La profondeur de la gamme labellisée</h3>
      <p>
        Demandez la liste des unités de compte du contrat avec, pour chacune, le label et la
        classification SFDR. Comptez ensuite. Un contrat qui propose trois supports labellisés sur
        trois cents respecte la loi et ne vous laisse aucun choix. Un contrat sérieux sur ce terrain
        permet de bâtir une allocation complète avec des supports labellisés : actions mondiales,
        actions européennes, obligations, un support monétaire ou prudent, et si possible un ou deux
        supports thématiques (climat, solidaire). Vérifiez aussi la part d'unités de compte
        labellisées, que l'assureur doit vous communiquer avant la souscription.
      </p>

      <h3>2. Les frais annuels totaux</h3>
      <p>
        Additionnez les frais de gestion du contrat sur les unités de compte et les frais courants
        des fonds que vous retiendrez. C'est cette somme, prélevée chaque année, qui pèse sur le
        résultat à long terme, bien davantage que les frais d'entrée. Le rapport 2026 de
        l'Observatoire des produits d'épargne financière (Banque de France) donne les moyennes du
        marché : 0,88 % par an pour la gestion du contrat sur les UC et 1,60 % par an pour les frais
        courants des fonds, soit environ 2,5 % par an en additionnant les deux. Un contrat sobre
        garni d'ETF se situe nettement en dessous. Le détail poste par poste figure dans{" "}
        <LienArticle slug="assurance-vie-isr-frais-reels-combien-ca-coute">
          notre article sur les frais réels d'une assurance vie ISR
        </LienArticle>
        .
      </p>

      <h3>3. La présence de supports à frais bas</h3>
      <p>
        Un contrat peut afficher des frais de gestion modestes et ne proposer que des fonds actifs
        chargés. Regardez s'il donne accès à des ETF appliquant un filtre ISR ou alignés sur les
        indices climatiques européens, et à des parts de fonds dites « nettes de rétrocessions »
        quand elles existent. Le choix entre gestion indicielle et gestion active a aussi une
        dimension extra-financière, que nous exposons dans{" "}
        <LienArticle slug="etf-isr-ou-fonds-isr-actif-lequel-choisir">
          ETF ISR ou fonds ISR actif : lequel choisir
        </LienArticle>
        .
      </p>

      <h3>4. Le fonds en euros et la politique de l'assureur</h3>
      <p>
        Si vous comptez y placer une part significative de votre épargne, le fonds en euros compte
        autant que les unités de compte. Trois vérifications : la garantie est-elle brute ou nette
        de frais de gestion ; l'accès au fonds en euros est-il conditionné à une part minimale
        d'unités de compte ; que publie l'assureur sur la politique d'investissement de son actif
        général (exclusions, part d'obligations vertes, trajectoire climatique) ? Ces informations
        se trouvent dans le rapport dit « article 29 de la loi énergie-climat » que chaque assureur
        publie. Notre article{" "}
        <LienArticle slug="que-finance-votre-assurance-vie-comment-le-savoir">
          que finance votre assurance vie et comment le savoir
        </LienArticle>{" "}
        explique où chercher.
      </p>

      <h3>5. Le mode de gestion proposé</h3>
      <p>
        Gestion libre, vous choisissez et arbitrez vous-même. Gestion pilotée, vous confiez les
        arbitrages à un gérant contre un supplément de frais. Une gestion pilotée dite « responsable
        » se juge sur pièces : composition réelle des profils, part de supports labellisés, coût
        total. Les éléments de décision sont dans{" "}
        <LienArticle slug="gestion-pilotee-ou-gestion-libre-assurance-vie-isr">
          gestion pilotée ou gestion libre en assurance vie ISR
        </LienArticle>
        .
      </p>

      <h3>6. La souplesse d'usage</h3>
      <p>
        Minimum à l'ouverture, minimum des versements programmés, frais et délais d'arbitrage,
        options automatiques (investissement progressif, sécurisation des gains), délai de versement
        des fonds en cas de rachat, possibilité d'avance. Ces points ne font pas la qualité
        responsable du contrat, mais ils font son confort pendant quinze ans.
      </p>

      <h3>7. La solidité et le service de l'assureur</h3>
      <p>
        L'assureur porte la garantie du fonds en euros et conserve vos unités de compte. Sa
        solvabilité est publiée chaque année dans son rapport sur la solvabilité et la situation
        financière. Regardez aussi la qualité de l'espace client, la clarté des relevés et la
        possibilité de joindre quelqu'un.
      </p>

      <h3>La liste de contrôle avant de retenir un contrat</h3>
      <table>
        <thead>
          <tr>
            <th>Question à poser par écrit</th>
            <th>Réponse attendue</th>
            <th>Où la vérifier</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Combien d'unités de compte labellisées ISR, Greenfin et Finansol ?</td>
            <td>Une liste nominative, avec le label de chaque support</td>
            <td>Annexe financière du contrat ; sites officiels des labels</td>
          </tr>
          <tr>
            <td>Quels sont les frais de gestion annuels sur les UC ?</td>
            <td>Un taux unique, sans supplément caché selon le support</td>
            <td>Note d'information, tableau des frais</td>
          </tr>
          <tr>
            <td>Quels sont les frais courants de chaque fonds envisagé ?</td>
            <td>Un taux par fonds, rétrocessions comprises</td>
            <td>Document d'informations clés (DIC) de chaque support</td>
          </tr>
          <tr>
            <td>Y a-t-il des frais sur versement et sur arbitrage ?</td>
            <td>Le taux maximal du contrat et le taux qui vous sera appliqué</td>
            <td>Note d'information ; proposition écrite du distributeur</td>
          </tr>
          <tr>
            <td>La garantie du fonds en euros est-elle brute ou nette de frais ?</td>
            <td>La formulation exacte de la clause</td>
            <td>Conditions générales</td>
          </tr>
          <tr>
            <td>Le fonds en euros impose-t-il une part minimale d'UC ?</td>
            <td>Un pourcentage, ou « aucune contrainte »</td>
            <td>Conditions générales ou avenant en vigueur</td>
          </tr>
          <tr>
            <td>Comment le distributeur est-il rémunéré ?</td>
            <td>Commissions, honoraires, ou les deux, avec des ordres de grandeur</td>
            <td>Document d'entrée en relation ; registre de l'ORIAS</td>
          </tr>
        </tbody>
      </table>

      <h3>Les pièges les plus courants au moment du choix</h3>
      <ul>
        <li>
          <strong>Le nom du contrat.</strong> Un contrat baptisé « Vert », « Durable » ou «
          Responsable » n'est soumis à aucune règle particulière. Les règles de l'Autorité
          européenne des marchés financiers (ESMA) sur les noms visent les fonds, pas les contrats.
        </li>
        <li>
          <strong>L'article 8 présenté comme un label.</strong> Un fonds classé article 8 n'a été
          audité par personne sur ce point : il s'agit d'une déclaration de la société de gestion.
          Voir{" "}
          <LienArticle slug="sfdr-article-8-ou-9-ce-que-ca-garantit">
            ce que garantissent les articles 8 et 9
          </LienArticle>
          .
        </li>
        <li>
          <strong>Les frais d'entrée comme seul critère.</strong> Un contrat sans frais d'entrée
          mais à 1 % de gestion et des fonds à 2 % coûte plus cher en quelques années qu'un contrat
          à 2 % d'entrée et 1,2 % de frais annuels totaux.
        </li>
        <li>
          <strong>La gestion pilotée « ISR » non détaillée.</strong> Si le distributeur ne peut pas
          vous montrer la composition d'un profil, ne signez pas le mandat.
        </li>
        <li>
          <strong>La prime de bienvenue.</strong> Une offre de quelques dizaines ou centaines
          d'euros ne compense pas un demi-point de frais annuels sur quinze ans.
        </li>
        <li>
          <strong>Le label périmé.</strong> Un fonds peut perdre son label. Vérifiez la date de
          labellisation sur le site officiel, et refaites le contrôle une fois par an.
        </li>
      </ul>
      <p>
        Pour reconnaître un discours trop beau, notre{" "}
        <LienArticle slug="reperer-greenwashing-fonds-vert-methode">
          méthode pour repérer le greenwashing d'un fonds
        </LienArticle>{" "}
        s'applique support par support, et le{" "}
        <a href="/outils/decodeur-label">décodeur de labels</a> situe chaque mention en quelques
        clics.
      </p>

      <h2>Quelle est la meilleure assurance vie ISR ?</h2>
      <p>
        Cela dépend de vous, et nous préférons le dire nettement plutôt que de publier un palmarès.
        Un classement unique supposerait que tous les épargnants ont le même montant, le même
        horizon et la même idée de ce qui est « responsable ». Ce n'est pas le cas. De plus, un
        distributeur qui classe des contrats dont certains le rémunèrent est juge et partie : nous
        distribuons nous-mêmes des contrats d'assurance vie, et c'est pourquoi ce guide vous donne
        une grille à appliquer vous-même plutôt qu'un podium.
      </p>

      <h3>La grille pour classer vous-même deux ou trois contrats</h3>
      <p>
        Notez chaque contrat de 0 à 5 sur chaque ligne, multipliez par le poids, additionnez. Les
        poids ci-dessous sont ceux que nous jugeons raisonnables pour un épargnant de long terme ;
        modifiez-les si vos priorités diffèrent.
      </p>
      <table>
        <thead>
          <tr>
            <th>Critère</th>
            <th>Poids proposé</th>
            <th>Note 5 sur 5 si…</th>
            <th>Note 1 sur 5 si…</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Gamme labellisée</td>
            <td>30 %</td>
            <td>Une allocation complète est possible avec des supports labellisés</td>
            <td>Le contrat se limite au minimum légal</td>
          </tr>
          <tr>
            <td>Frais annuels totaux</td>
            <td>30 %</td>
            <td>Nettement sous la moyenne du marché pour votre allocation</td>
            <td>Au-dessus de 3 % par an tout compris</td>
          </tr>
          <tr>
            <td>Fonds en euros et politique de l'assureur</td>
            <td>15 %</td>
            <td>Accès sans contrainte, politique d'investissement publiée et précise</td>
            <td>Accès très conditionné, aucune information exploitable</td>
          </tr>
          <tr>
            <td>Transparence des documents</td>
            <td>15 %</td>
            <td>Liste des supports, labels et frais accessibles avant tout rendez-vous</td>
            <td>Informations obtenues seulement après plusieurs relances</td>
          </tr>
          <tr>
            <td>Souplesse et service</td>
            <td>10 %</td>
            <td>Minimums bas, arbitrages en ligne, interlocuteur joignable</td>
            <td>Minimums élevés, opérations sur papier</td>
          </tr>
        </tbody>
      </table>

      <h3>Quel type de contrat pour quel profil ?</h3>
      <p>
        Les cinq profils qui suivent sont des cas types construits pour illustrer le raisonnement.
        Ce ne sont ni des clients réels ni des recommandations.
      </p>
      <table>
        <thead>
          <tr>
            <th>Profil type</th>
            <th>Critère qui passe en premier</th>
            <th>Type de contrat à regarder d'abord</th>
            <th>Point de vigilance</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Débute avec 50 à 150 € par mois</td>
            <td>Minimums bas et absence de frais sur versement</td>
            <td>Contrat en ligne à frais réduits, avec quelques ETF ou fonds labellisés</td>
            <td>Ne pas multiplier les supports : deux ou trois suffisent</td>
          </tr>
          <tr>
            <td>Place 30 000 à 100 000 € pour quinze ans, veut gérer seul</td>
            <td>Frais annuels totaux et largeur de la gamme</td>
            <td>Contrat en architecture ouverte, gestion libre</td>
            <td>Tenir une allocation dans la durée, sans arbitrer au gré de l'actualité</td>
          </tr>
          <tr>
            <td>Même montant, ne veut pas gérer</td>
            <td>Qualité et coût de la gestion pilotée</td>
            <td>Contrat avec mandat responsable détaillé, ou accompagnement par un conseiller</td>
            <td>Exiger la composition du profil et le coût total par écrit</td>
          </tr>
          <tr>
            <td>Exigence climatique forte</td>
            <td>Présence de supports Greenfin et de fonds à objectif durable</td>
            <td>Contrat dont la gamme dépasse nettement le socle de la loi Pacte</td>
            <td>Concentration sectorielle et volatilité plus élevées</td>
          </tr>
          <tr>
            <td>Prépare sa succession après 60 ans</td>
            <td>Fonds en euros, clause bénéficiaire, service</td>
            <td>Contrat solide sur le fonds en euros, avec une poche d'UC labellisées mesurée</td>
            <td>Les règles changent pour les versements après 70 ans</td>
          </tr>
        </tbody>
      </table>
      <p>
        Pour situer votre propre cas, le{" "}
        <a href="/outils/profil-investisseur">questionnaire de profil investisseur</a> et les{" "}
        <a href="/outils/portefeuilles-types">portefeuilles types</a> du site donnent un point de
        départ que vous pourrez ensuite confronter aux contrats étudiés.
      </p>

      <h2>
        Quelle est la différence entre une assurance vie ISR et une assurance vie classique, un PER
        ou un PEA ?
      </h2>
      <p>
        Deux comparaisons se mélangent souvent. La première oppose des assurances vie entre elles :
        elles ont le même cadre fiscal, seule l'offre de supports diffère. La seconde oppose
        l'assurance vie à d'autres enveloppes : là, ce sont la fiscalité, la disponibilité et la
        transmission qui changent.
      </p>

      <h3>Entre assurances vie : ce qui change vraiment</h3>
      <table>
        <thead>
          <tr>
            <th>Variante</th>
            <th>Ce qui la caractérise</th>
            <th>Avantage</th>
            <th>Limite</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Assurance vie classique</td>
            <td>Gamme généraliste, socle légal de trois supports labellisés</td>
            <td>Offre très large, parfois des frais bas</td>
            <td>Le tri responsable est entièrement à votre charge</td>
          </tr>
          <tr>
            <td>Assurance vie à gamme ISR étendue</td>
            <td>De nombreux supports labellisés dans toutes les classes d'actifs</td>
            <td>Allocation complète possible avec des supports labellisés</td>
            <td>Le fonds en euros reste celui de l'assureur, sans label</td>
          </tr>
          <tr>
            <td>Assurance vie à gamme entièrement filtrée</td>
            <td>Tous les supports répondent à une charte ou à des labels</td>
            <td>Cohérence d'ensemble, choix simplifié</td>
            <td>
              Choix plus étroit, frais parfois supérieurs, dépendance à la charte du distributeur
            </td>
          </tr>
          <tr>
            <td>Gestion pilotée responsable</td>
            <td>Mandat d'arbitrage confié à un gérant sur des profils ISR</td>
            <td>Aucune décision à prendre au quotidien</td>
            <td>Supplément de frais, composition à contrôler</td>
          </tr>
          <tr>
            <td>Assurance vie luxembourgeoise</td>
            <td>Contrat de droit luxembourgeois, fonds dédiés ou spécialisés</td>
            <td>Univers d'investissement sur mesure, protection propre au Luxembourg</td>
            <td>Ticket d'entrée élevé, pas de fonds en euros comparable, coût du sur-mesure</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les rendements comparés d'un contrat responsable et d'un contrat classique ne se déduisent
        pas de l'étiquette : ils dépendent des supports retenus, de leur coût et de la période. Nous
        exposons les études disponibles, y compris celles qui se contredisent, dans{" "}
        <LienArticle slug="investir-ethique-performance-chiffres">
          investir éthique : ce que disent les chiffres de performance
        </LienArticle>
        . La comparaison détaillée entre contrat responsable et contrat ordinaire se trouve dans{" "}
        <LienArticle slug="assurance-vie-ethique-ou-classique-differences">
          assurance vie éthique ou classique : les différences
        </LienArticle>
        , et le cas particulier du Luxembourg dans{" "}
        <LienArticle slug="assurance-vie-luxembourgeoise-investissement-responsable">
          l'assurance vie luxembourgeoise au service de l'investissement responsable
        </LienArticle>
        .
      </p>

      <h3>Face aux autres enveloppes : fiscalité, disponibilité, transmission</h3>
      <table>
        <thead>
          <tr>
            <th>Point comparé</th>
            <th>Assurance vie ISR</th>
            <th>PER ISR</th>
            <th>PEA</th>
            <th>Compte-titres</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Disponibilité</td>
            <td>Rachat possible à tout moment</td>
            <td>Bloqué jusqu'à la retraite, sauf cas prévus par la loi</td>
            <td>Retrait possible, régime favorable après cinq ans</td>
            <td>Totale</td>
          </tr>
          <tr>
            <td>Avantage fiscal à l'entrée</td>
            <td>Aucun</td>
            <td>Versements déductibles du revenu imposable, dans un plafond</td>
            <td>Aucun</td>
            <td>Aucun</td>
          </tr>
          <tr>
            <td>Fiscalité des gains à la sortie</td>
            <td>
              Seule la part de gains du rachat est taxée ; après huit ans, abattement annuel de 4
              600 € (9 200 € pour un couple) ; prélèvements sociaux de 17,2 %
            </td>
            <td>Capital et gains imposés à la sortie selon des règles propres</td>
            <td>Gains exonérés d'impôt sur le revenu après cinq ans, prélèvements sociaux dus</td>
            <td>Prélèvement forfaitaire unique sur dividendes et plus-values</td>
          </tr>
          <tr>
            <td>Supports accessibles</td>
            <td>Fonds en euros, fonds et ETF référencés par l'assureur, immobilier</td>
            <td>Proche de l'assurance vie</td>
            <td>Actions et fonds européens éligibles, ETF éligibles</td>
            <td>Tous les titres cotés</td>
          </tr>
          <tr>
            <td>Capital garanti possible</td>
            <td>Oui, sur le fonds en euros</td>
            <td>Oui, sur le fonds en euros des PER assurantiels</td>
            <td>Non</td>
            <td>Non</td>
          </tr>
          <tr>
            <td>Transmission</td>
            <td>Cadre propre, hors succession dans certaines limites</td>
            <td>Cadre proche de l'assurance vie pour les PER assurantiels, selon l'âge</td>
            <td>Entre dans la succession</td>
            <td>Entre dans la succession</td>
          </tr>
          <tr>
            <td>Plafond de versement</td>
            <td>Aucun</td>
            <td>Aucun (seule la déduction est plafonnée)</td>
            <td>150 000 € de versements</td>
            <td>Aucun</td>
          </tr>
        </tbody>
      </table>
      <p>
        Deux précisions fiscales pour 2026. Pour les versements effectués depuis le 27 septembre
        2017, les gains rachetés avant huit ans relèvent en principe du prélèvement forfaitaire de
        12,8 % d'impôt, auxquels s'ajoutent les prélèvements sociaux ; après huit ans, le taux
        d'impôt est de 7,5 % jusqu'à 150 000 € de versements tous contrats confondus, après
        l'abattement annuel, comme le détaille{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        . Par ailleurs, la loi de financement de la Sécurité sociale pour 2026 a relevé la CSG sur
        une partie des revenus du capital, portant les prélèvements sociaux à 18,6 % pour les
        placements concernés ; d'après les commentaires publiés depuis, l'assurance vie reste à 17,2
        %, alors que le PEA, le compte-titres et le PER sont touchés. Ce point est récent :
        vérifiez-le sur impots.gouv.fr au moment de votre décision. Le caractère responsable des
        supports ne modifie en rien la fiscalité.
      </p>
      <p>
        Le match le plus fréquent, assurance vie contre plan d'épargne retraite, est traité en
        détail dans{" "}
        <LienArticle slug="per-vs-assurance-vie-isr">PER ou assurance vie ISR</LienArticle>, et la
        vue d'ensemble dans{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          quelle enveloppe choisir pour investir de façon éthique
        </LienArticle>
        . Le <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a> fait le même
        exercice avec vos propres paramètres.
      </p>

      <h2>Combien coûte réellement une assurance vie ISR ?</h2>
      <p>
        Une assurance vie ISR ne coûte pas plus cher par nature qu'une autre : les frais du contrat
        sont les mêmes quel que soit le support, et un fonds labellisé n'est pas mécaniquement plus
        chargé qu'un fonds qui ne l'est pas. Ce qui fait le coût, c'est la combinaison de cinq
        postes.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poste de frais</th>
            <th>Sur quoi il porte</th>
            <th>Moyenne du marché (2025)</th>
            <th>Fourchette couramment observée</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frais sur versement</td>
            <td>Chaque somme versée</td>
            <td>0,57 % vers les UC</td>
            <td>De 0 % à 3 % ou plus selon le canal</td>
          </tr>
          <tr>
            <td>Frais de gestion du contrat, UC</td>
            <td>L'encours en unités de compte, chaque année</td>
            <td>0,88 % par an</td>
            <td>De 0,5 % à 1 % environ</td>
          </tr>
          <tr>
            <td>Frais de gestion du contrat, fonds en euros</td>
            <td>L'encours du fonds en euros, chaque année</td>
            <td>0,67 % par an</td>
            <td>Déjà déduits du taux servi</td>
          </tr>
          <tr>
            <td>Frais courants des fonds</td>
            <td>La valeur de chaque fonds, chaque année</td>
            <td>1,60 % par an (0,29 % pour les ETF actions)</td>
            <td>De 0,2 % à plus de 2 % selon le fonds</td>
          </tr>
          <tr>
            <td>Frais de mandat de gestion pilotée</td>
            <td>L'encours géré sous mandat</td>
            <td>Inclus dans la moyenne de 1,08 % de gestion en mode délégué</td>
            <td>Supplément souvent de 0,1 % à 0,5 % par an</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les moyennes viennent du{" "}
        <a
          href="https://www.banque-france.fr/fr/publications-et-statistiques/publications/rapport-annuel-2026-de-lobservatoire-des-produits-depargne-financiere-opef"
          target="_blank"
          rel="noreferrer"
        >
          rapport 2026 de l'Observatoire des produits d'épargne financière
        </a>{" "}
        ; elles portent sur tous les contrats, pas sur les seuls contrats orientés ISR. Les
        fourchettes sont des ordres de grandeur tirés de la lecture de notes d'information : celles
        du contrat que vous étudiez priment.
      </p>

      <h3>Une illustration chiffrée, avec des hypothèses fictives</h3>
      <p>
        <em>
          Les hypothèses qui suivent sont fournies à titre purement illustratif. Elles ne
          constituent ni une prévision ni une garantie de performance et devront être adaptées à
          votre situation.
        </em>{" "}
        Nous retenons un versement unique de 20 000 €, entièrement en unités de compte, conservé
        quinze ans, avec un rendement brut constant de 4 % par an avant tout frais. Ce taux n'est
        pas une estimation du rendement des fonds ISR : il est choisi rond et modéré pour isoler
        l'effet des frais, et il est le même dans les trois cas. La réalité sera irrégulière et peut
        être négative.
      </p>
      <table>
        <thead>
          <tr>
            <th>Montage fictif</th>
            <th>Frais sur versement</th>
            <th>Frais annuels totaux</th>
            <th>Capital après 15 ans</th>
            <th>Écart avec l'absence de frais</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>A : contrat sobre, ETF à filtre ISR</td>
            <td>0 %</td>
            <td>0,9 %</td>
            <td>Environ 31 600 €</td>
            <td>Environ 4 400 €</td>
          </tr>
          <tr>
            <td>B : contrat moyen, fonds actifs labellisés</td>
            <td>0,5 %</td>
            <td>2,3 %</td>
            <td>Environ 25 600 €</td>
            <td>Environ 10 400 €</td>
          </tr>
          <tr>
            <td>C : gestion pilotée, fonds actifs</td>
            <td>2 %</td>
            <td>3,0 %</td>
            <td>Environ 22 800 €</td>
            <td>Environ 13 300 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Sans aucun frais, le même calcul donnerait environ 36 000 €. La lecture à retenir n'est pas
        que le montage A est « le meilleur » : il suppose que vous gérez seul, sans conseil, avec
        des fonds indiciels dont le filtre ESG est plus mécanique. Les montages B et C achètent
        autre chose : une sélection active, un dialogue avec les entreprises, une délégation, un
        accompagnement. La question à se poser est simple : le service rendu vaut-il, pour vous,
        l'écart mesuré ? Le <a href="/outils/simulateur">simulateur de projection</a> refait ce
        calcul avec vos montants et vos durées.
      </p>

      <h2>Quels sont les risques d'une assurance vie ISR ?</h2>
      <p>
        Les mêmes que ceux d'une assurance vie multisupport, auxquels s'ajoutent deux risques
        propres à la finance durable : la déception sur le contenu des fonds et l'évolution des
        labels.
      </p>
      <ul>
        <li>
          <strong>Le risque de perte en capital.</strong> Les unités de compte ne sont pas
          garanties. Un fonds d'actions labellisé peut perdre une part importante de sa valeur lors
          d'une crise de marché, comme n'importe quel fonds d'actions.
        </li>
        <li>
          <strong>Le risque de concentration.</strong> Les fonds thématiques (énergies
          renouvelables, eau, climat) sont investis sur peu de secteurs. Ils varient davantage qu'un
          fonds diversifié.
        </li>
        <li>
          <strong>Le risque de déception sur le contenu.</strong> Un fonds labellisé peut détenir
          des entreprises que vous n'auriez pas choisies. Les approches dites « best-in-class »
          retiennent les mieux notées de chaque secteur, sans écarter le secteur lui-même. Lisez
          l'inventaire du fonds avant d'acheter.
        </li>
        <li>
          <strong>Le risque réglementaire.</strong> Les labels et les classifications évoluent. Un
          fonds peut perdre son label ou changer de catégorie, et la refonte du SFDR modifiera les
          repères actuels.
        </li>
        <li>
          <strong>Le risque lié à l'assureur.</strong> En cas de défaillance, le Fonds de garantie
          des assurances de personnes intervient dans la limite de 70 000 € par assuré et par
          assureur. En cas de menace grave pour le système financier, le Haut Conseil de stabilité
          financière peut limiter temporairement les rachats (article L. 631-2-1 du Code monétaire
          et financier).
        </li>
        <li>
          <strong>Le risque fiscal.</strong> Les règles d'imposition peuvent changer pendant la vie
          du contrat ; les débats budgétaires de 2025 sur les prélèvements sociaux l'ont rappelé.
        </li>
      </ul>
      <p>
        Les limites propres à l'investissement responsable sont détaillées, sans complaisance, dans{" "}
        <LienArticle slug="pieges-inconvenients-investissement-ethique">
          les pièges et inconvénients de l'investissement éthique
        </LienArticle>
        .
      </p>

      <h2>Quelles sont les alternatives à l'assurance vie ISR ?</h2>
      <p>
        L'assurance vie n'est pas la seule façon d'aligner son épargne sur ses valeurs, et ce n'est
        pas toujours la meilleure. Le tableau compare les autres solutions à l'assurance vie ISR :
        leurs points forts, leurs points faibles, et le cas où chacune mérite d'être étudiée.
      </p>
      <table>
        <thead>
          <tr>
            <th>Alternative</th>
            <th>Son point fort</th>
            <th>Son point faible</th>
            <th>À envisager si…</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>PER avec supports ISR</td>
            <td>Déduction des versements du revenu imposable</td>
            <td>Épargne bloquée jusqu'à la retraite, fiscalité à la sortie</td>
            <td>Vous êtes fortement imposé et l'objectif est la retraite</td>
          </tr>
          <tr>
            <td>PEA avec ETF ou fonds ISR</td>
            <td>Frais très bas, exonération d'impôt sur le revenu après cinq ans</td>
            <td>Pas de fonds en euros, univers surtout européen, pas de cadre successoral</td>
            <td>Vous visez les actions à long terme et gérez vous-même</td>
          </tr>
          <tr>
            <td>Compte-titres</td>
            <td>Univers illimité, y compris obligations vertes en direct et ETF mondiaux</td>
            <td>Aucun avantage fiscal, imposition annuelle des revenus</td>
            <td>Vous cherchez un titre ou un fonds introuvable ailleurs</td>
          </tr>
          <tr>
            <td>Livrets et comptes à terme solidaires</td>
            <td>Capital disponible et sans risque de marché, utilité sociale directe</td>
            <td>Rendement limité, plafonds</td>
            <td>Il s'agit de votre épargne de précaution</td>
          </tr>
          <tr>
            <td>Épargne salariale solidaire</td>
            <td>Abondement de l'employeur, fonds solidaire obligatoire dans l'offre</td>
            <td>Blocage, choix limité aux fonds du plan</td>
            <td>Votre entreprise propose un plan avec abondement</td>
          </tr>
          <tr>
            <td>SCPI labellisées ISR en direct</td>
            <td>Exposition immobilière directe, revenus distribués</td>
            <td>Frais de souscription élevés, liquidité non garantie, revenus fonciers imposés</td>
            <td>Vous voulez des revenus et acceptez un horizon de dix ans ou plus</td>
          </tr>
          <tr>
            <td>Contrat de capitalisation</td>
            <td>Même gestion que l'assurance vie, transmissible par donation</td>
            <td>Pas de régime successoral propre à l'assurance vie</td>
            <td>Vous avez déjà beaucoup versé en assurance vie, ou vous préparez une donation</td>
          </tr>
          <tr>
            <td>Assurance vie luxembourgeoise</td>
            <td>Univers sur mesure, fonds dédié possible</td>
            <td>Ticket élevé, coût du sur-mesure</td>
            <td>Votre patrimoine financier est important ou votre vie est internationale</td>
          </tr>
        </tbody>
      </table>
      <p>
        Chaque ligne a son article : les{" "}
        <LienArticle slug="livrets-epargne-solidaire-alternative-livret-a">
          livrets d'épargne solidaire
        </LienArticle>
        , l'
        <LienArticle slug="epargne-salariale-solidaire-isr-pee-per-collectif">
          épargne salariale solidaire
        </LienArticle>
        , les{" "}
        <LienArticle slug="scpi-isr-environnementales-panorama">SCPI labellisées ISR</LienArticle>,
        les <LienArticle slug="etf-isr-debutants">ETF ISR pour débuter</LienArticle> et{" "}
        <LienArticle slug="quel-per-choisir-investir-ethique-criteres">
          les critères de choix d'un PER éthique
        </LienArticle>
        .
      </p>

      <h3>Dans quels cas vaut-il mieux ne pas souscrire ?</h3>
      <ul>
        <li>
          <strong>Vous n'avez pas d'épargne de précaution.</strong> Constituez d'abord quelques mois
          de dépenses sur des livrets, solidaires si vous le souhaitez.
        </li>
        <li>
          <strong>Vous aurez besoin de la somme dans moins de trois ans.</strong> Les unités de
          compte ne sont pas faites pour cet horizon, et le fonds en euros seul ne justifie pas
          toujours les frais d'un contrat.
        </li>
        <li>
          <strong>Votre seul objectif est de payer moins d'impôt cette année.</strong> L'assurance
          vie n'offre aucune déduction à l'entrée.
        </li>
        <li>
          <strong>Vous avez des dettes coûteuses.</strong> Rembourser un crédit à la consommation
          rapporte, sans risque, le taux de ce crédit.
        </li>
        <li>
          <strong>Aucun contrat accessible ne correspond à vos critères d'exclusion.</strong> Si vos
          exigences sont très strictes, des titres choisis un par un sur un compte-titres ou un PEA
          peuvent mieux y répondre, au prix d'un travail personnel.
        </li>
      </ul>
      <p>
        Le montant disponible oriente aussi la réponse : notre article{" "}
        <LienArticle slug="ou-placer-argent-facon-ethique-montant">
          où placer son argent de façon éthique selon le montant
        </LienArticle>{" "}
        donne des repères par palier.
      </p>

      <h2>Quelles sont les offres du marché et comment souscrire une assurance vie ISR ?</h2>
      <p>
        Il n'existe pas de rayon « assurance vie ISR » chez un assureur unique : les mêmes familles
        de contrats sont distribuées par plusieurs types d'acteurs, avec des gammes, des frais et un
        niveau d'accompagnement différents.
      </p>

      <h3>Les types d'acteurs</h3>
      <table>
        <thead>
          <tr>
            <th>Acteur</th>
            <th>Offre responsable typique</th>
            <th>Niveau de frais habituel</th>
            <th>Accompagnement</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Banques et réseaux d'assureurs</td>
            <td>Fonds de la maison, souvent labellisés ; gamme externe réduite</td>
            <td>Plutôt élevé, frais d'entrée négociables</td>
            <td>Conseiller en agence, généraliste</td>
          </tr>
          <tr>
            <td>Mutuelles et assureurs à engagement affiché</td>
            <td>Gamme resserrée, politique de l'actif général mise en avant</td>
            <td>Intermédiaire</td>
            <td>Variable selon le réseau</td>
          </tr>
          <tr>
            <td>Courtiers en ligne</td>
            <td>Large choix de fonds et d'ETF, labellisés ou non</td>
            <td>Bas</td>
            <td>Limité : vous triez et décidez seul</td>
          </tr>
          <tr>
            <td>Plateformes spécialisées dans l'épargne responsable</td>
            <td>Gamme entièrement filtrée selon une charte, gestion pilotée</td>
            <td>Intermédiaire, souvent tout compris</td>
            <td>Parcours en ligne, conseil à distance</td>
          </tr>
          <tr>
            <td>Conseillers en gestion de patrimoine</td>
            <td>Contrats de plusieurs assureurs, sélection de supports</td>
            <td>Variable ; rémunération par commissions ou honoraires</td>
            <td>Étude de la situation d'ensemble, suivi dans le temps</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les forces et les faiblesses de chaque canal, avec les questions à poser à chacun, sont
        développées dans{" "}
        <LienArticle slug="ou-souscrire-assurance-vie-isr-banque-courtier-en-ligne-cgp">
          où souscrire une assurance vie ISR : banque, courtier en ligne ou conseiller
        </LienArticle>
        . Quel que soit l'acteur, vérifiez son immatriculation sur le registre de l'
        <a href="https://www.orias.fr" target="_blank" rel="noreferrer">
          ORIAS
        </a>{" "}
        et demandez comment il est rémunéré.
      </p>

      <h3>Du choix à l'investissement : les étapes, les documents, les délais</h3>
      <table>
        <thead>
          <tr>
            <th>Étape</th>
            <th>Votre part du travail</th>
            <th>Documents en jeu</th>
            <th>Durée indicative</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1. Cadrer</td>
            <td>Fixer le montant, l'horizon, la part que vous acceptez de voir fluctuer</td>
            <td>Vos relevés d'épargne, votre dernier avis d'imposition</td>
            <td>Une soirée</td>
          </tr>
          <tr>
            <td>2. Présélectionner</td>
            <td>Retenir deux ou trois contrats et leur appliquer la grille de ce guide</td>
            <td>Notes d'information, annexes financières, DIC</td>
            <td>Quelques jours</td>
          </tr>
          <tr>
            <td>3. Répondre aux questionnaires</td>
            <td>Connaissances, situation, objectifs, risque, préférences de durabilité</td>
            <td>Questionnaires du distributeur</td>
            <td>Trente minutes à une heure</td>
          </tr>
          <tr>
            <td>4. Constituer le dossier</td>
            <td>Réunir les pièces et justifier l'origine des fonds si nécessaire</td>
            <td>Pièce d'identité, justificatif de domicile, RIB, justificatifs de fonds</td>
            <td>Variable selon vos pièces</td>
          </tr>
          <tr>
            <td>5. Choisir les supports et la clause</td>
            <td>Répartir le versement, rédiger la clause bénéficiaire</td>
            <td>Bulletin de souscription</td>
            <td>Une heure, davantage pour une clause sur mesure</td>
          </tr>
          <tr>
            <td>6. Signer et verser</td>
            <td>Signer, puis virer depuis un compte à votre nom</td>
            <td>Projet de contrat, conditions générales</td>
            <td>De quelques jours à quelques semaines selon l'assureur</td>
          </tr>
          <tr>
            <td>7. Contrôler</td>
            <td>Vérifier que les supports investis sont ceux demandés</td>
            <td>Certificat d'adhésion ou conditions particulières</td>
            <td>Dans les jours suivant l'investissement</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les durées sont des ordres de grandeur et dépendent de l'assureur ; demandez un délai écrit.
        Le questionnaire de préférences de durabilité mérite une attention particulière : vos
        réponses orientent les supports qu'on a le droit de vous proposer. Nous expliquons chaque
        question dans{" "}
        <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
          comment répondre au questionnaire de durabilité
        </LienArticle>
        . Le parcours complet, avec les erreurs fréquentes à chaque étape, est décrit dans{" "}
        <LienArticle slug="souscrire-assurance-vie-isr-etapes-documents-delais">
          souscrire une assurance vie ISR : étapes, documents, délais
        </LienArticle>
        .
      </p>

      <h3>Le droit de renoncer : trente jours pour changer d'avis</h3>
      <p>
        Après la signature, vous disposez de trente jours calendaires révolus pour renoncer au
        contrat, à compter du moment où vous êtes informé qu'il est conclu (article L. 132-5-1 du
        Code des assurances). La renonciation se fait par lettre recommandée ou envoi recommandé
        électronique, et l'assureur doit restituer l'intégralité des sommes versées dans les trente
        jours suivant sa réception, comme le précise{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15268"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        . Certains assureurs placent le versement sur un support d'attente pendant ce délai :
        vérifiez-le, car cela retarde l'investissement sur les supports choisis.
      </p>

      <h3>Où et comment demander un avis avant de signer ?</h3>
      <p>
        Trois possibilités, de la plus autonome à la plus accompagnée. Vous pouvez appliquer seul la
        grille de ce guide et faire un premier tri avec le{" "}
        <a href="/outils/diagnostic">diagnostic en ligne</a>. Vous pouvez soumettre les documents
        d'un contrat à un conseiller pour un second regard. Vous pouvez enfin demander une étude
        complète de votre situation, dont l'assurance vie ne sera qu'une pièce : le déroulement d'un
        tel rendez-vous est décrit dans{" "}
        <LienArticle slug="bilan-patrimonial-investissement-ethique-rendez-vous">
          le bilan patrimonial en investissement éthique
        </LienArticle>
        . Pour choisir l'interlocuteur,{" "}
        <LienArticle slug="comment-choisir-conseiller-investissement-ethique-questions">
          les questions à poser à un conseiller en investissement éthique
        </LienArticle>{" "}
        s'appliquent à tout cabinet, le nôtre compris. Si vous souhaitez échanger avec nous, la
        prise de rendez-vous se fait depuis la page <a href="/contact">contact</a>.
      </p>

      <h2>
        Vous avez déjà une assurance vie : faut-il la garder, la transformer ou en ouvrir une autre
        ?
      </h2>
      <p>
        C'est la situation la plus fréquente, et la décision d'achat y est différente. Un contrat
        ancien a une valeur que le nouveau n'aura pas avant des années : son antériorité fiscale.
        Procédez en trois temps.
      </p>
      <ol>
        <li>
          <strong>Regardez d'abord ce que votre contrat permet déjà.</strong> Demandez la liste des
          supports labellisés et leurs frais. Un arbitrage à l'intérieur du contrat n'est pas un
          rachat : il ne déclenche aucune imposition.
        </li>
        <li>
          <strong>Demandez si une transformation est possible.</strong> La loi Pacte permet de
          transformer un contrat en un contrat plus récent du même assureur sans perdre la date
          d'ouverture fiscale. Le transfert vers un autre assureur, lui, n'existe pas.
        </li>
        <li>
          <strong>Sinon, ouvrez un second contrat et alimentez-le.</strong> Vous conservez l'ancien
          pour son antériorité et dirigez vos nouveaux versements vers le contrat mieux pourvu. Un
          rachat total de l'ancien ne se justifie que si le gain attendu dépasse nettement l'impôt
          dû sur les gains accumulés : faites le calcul avant.
        </li>
      </ol>
      <p>
        Le coût fiscal d'un changement, enveloppe par enveloppe, est chiffré dans{" "}
        <LienArticle slug="passer-epargne-isr-fiscalite-par-enveloppe">
          passer son épargne à l'ISR : la fiscalité par enveloppe
        </LienArticle>
        .
      </p>

      <h2>Assurance vie ISR et transmission : que faut-il savoir avant de verser ?</h2>
      <p>
        L'assurance vie obéit à des règles successorales propres, identiques que les supports soient
        responsables ou non. Pour les versements effectués avant 70 ans, chaque bénéficiaire dispose
        d'un abattement de 152 500 € sur les capitaux reçus, tous contrats du même assuré confondus
        (article 990 I du Code général des impôts) ; au-delà, un prélèvement de 20 % puis de 31,25 %
        s'applique. Pour les versements effectués après 70 ans, l'abattement est de 30 500 € sur les
        primes versées, partagé entre tous les bénéficiaires (article 757 B du même code), les gains
        échappant aux droits de succession. Le conjoint ou le partenaire de pacs bénéficiaire est
        exonéré. Ces seuils sont ceux en vigueur à la date de cet article : vérifiez-les sur
        impots.gouv.fr.
      </p>
      <p>
        Deux conséquences pour un achat. Si vous approchez de 70 ans, la date de vos versements
        compte autant que le choix du contrat. Et la clause bénéficiaire mérite plus de soin que le
        choix des fonds : une clause mal rédigée peut ruiner un projet de transmission, y compris un
        projet de don à une association ou à une fondation. Sur ces sujets :{" "}
        <LienArticle slug="assurance-vie-enfants-transmettre-valeurs">
          l'assurance vie pour transmettre à ses enfants
        </LienArticle>{" "}
        et{" "}
        <LienArticle slug="transmettre-patrimoine-engage-fonds-partage">
          transmettre un patrimoine engagé
        </LienArticle>
        .
      </p>

      <h2>Vos questions sur l'achat d'une assurance vie ISR</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Assurance vie ISR : ce qu'il faut retenir avant d'acheter</h2>
      <p>
        <strong>L'essentiel.</strong> Vous n'achetez pas un contrat « ISR » : vous achetez une
        enveloppe, un fonds en euros et des supports, et seuls ces derniers portent des labels. Le
        bon contrat est celui qui obtient la meilleure note, pour votre profil, sur quatre points
        vérifiables : gamme labellisée, frais annuels totaux, fonds en euros, transparence. Il
        n'existe pas de meilleur contrat pour tous, et un PER, un PEA ou un simple livret solidaire
        conviennent mieux dans certains cas.
      </p>
      <p>
        <strong>Le prix de l'attente, et celui de la précipitation.</strong> Laisser son épargne sur
        un contrat dont on ne connaît ni les frais ni le contenu, c'est financer sans le savoir des
        activités qu'on réprouve peut-être, et payer chaque année des frais qu'on n'a jamais
        additionnés. Signer le premier contrat à logo vert, c'est prendre le même risque avec une
        étiquette en plus. Dans notre illustration, l'écart entre deux montages atteint plusieurs
        milliers d'euros sur quinze ans pour 20 000 € versés.
      </p>
      <p>
        <strong>L'étape suivante.</strong> Retenez deux ou trois contrats, demandez par écrit la
        liste des supports labellisés et les frais annuels totaux, puis appliquez la grille. Une
        fois le contrat choisi, suivez{" "}
        <LienArticle slug="souscrire-assurance-vie-isr-etapes-documents-delais">
          les étapes de la souscription
        </LienArticle>{" "}
        ; si vous hésitez encore sur l'enveloppe, commencez par le{" "}
        <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a>.
      </p>
      <p>
        <strong>Notre rôle.</strong> Notre cabinet, EXP Capital, est mandataire d'intermédiaire
        d'assurance (ORIAS n° 25005915, vérifiable sur orias.fr). Nous distribuons des contrats
        d'assurance vie : nous sommes donc juge et partie, et c'est la raison pour laquelle ce guide
        s'appuie sur des documents que vous pouvez contrôler sans nous. Si vous souhaitez un regard
        extérieur sur un contrat ou sur votre situation, vous pouvez{" "}
        <a href="/contact">prendre rendez-vous</a> ; notre mode de rémunération est publié sur la
        page <a href="/tarifs">tarifs</a>, et{" "}
        <a href="/cgp-investissement-responsable">l'accompagnement proposé</a> est décrit sur sa
        page.
      </p>
      <p>
        <em>
          Cet article est informatif et ne constitue pas un conseil personnalisé. Les unités de
          compte supportent un risque de perte en capital ; les performances passées ne préjugent
          pas des performances futures. Les règles, taux et seuils mentionnés sont ceux connus au 22
          décembre 2026 et peuvent évoluer : vérifiez les sources officielles avant toute décision.
        </em>
      </p>
    </>
  );
}
