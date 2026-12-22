import type { ArticleMeta } from "../article-types";
import { LienArticle } from "./lien";
import { FaqArticle } from "./faq";

export const meta: ArticleMeta = {
  slug: "guide-achat-epargne-solidaire-finansol",
  title: "Épargne solidaire : le guide d'achat 2026 pour bien choisir",
  excerpt:
    "Fonds 90/10, label Finansol, livrets, épargne salariale : critères de choix, différences, coûts, alternatives et étapes pour souscrire une épargne solidaire.",
  readingTime: "26 min",
  category: "Enveloppes",
  date: "2026-12-22",
  tags: [
    "guide d'achat",
    "épargne solidaire",
    "label Finansol",
    "fonds 90/10",
    "fonds 85/15",
    "livret solidaire",
    "épargne salariale solidaire",
    "assurance vie",
    "PER",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Quel est le meilleur placement solidaire ?",
      a: "Il n'existe pas de meilleur placement solidaire dans l'absolu. Pour une épargne de précaution, le livret solidaire ou de partage est le seul qui garde le capital garanti par la banque. Pour une épargne longue, un fonds solidaire logé dans une assurance vie, un PER ou un plan d'épargne salariale a du sens, avec un risque de perte en capital. Le bon choix dépend de votre horizon, de l'enveloppe dont vous disposez déjà, de la part solidaire réelle du produit et de ses frais.",
    },
    {
      q: "Combien faut-il pour commencer à épargner solidaire ?",
      a: "Peu. Un livret solidaire s'ouvre en général avec quelques dizaines d'euros, selon les conditions de la banque. En épargne salariale, il suffit de choisir le fonds solidaire au moment d'affecter votre intéressement, votre participation ou un versement volontaire. En assurance vie, le minimum dépend du contrat : de quelques centaines à quelques milliers d'euros à l'ouverture, puis des versements libres. Le minimum exact figure dans les conditions de chaque produit.",
    },
    {
      q: "Un fonds solidaire peut-il perdre de la valeur ?",
      a: "Oui. Un fonds solidaire est un fonds d'investissement : 85 à 95 % de son actif est placé sur les marchés, en actions, en obligations ou en monétaire selon sa stratégie, et le reste dans des entreprises solidaires non cotées. Sa valeur varie et le capital n'est pas garanti. L'indicateur de risque du document d'informations clés, noté de 1 à 7, donne le niveau de risque du fonds ; le label Finansol ne dit rien sur ce point.",
    },
    {
      q: "Le label Finansol suffit-il pour choisir ?",
      a: "Non. Le label atteste qu'un mécanisme solidaire existe, qu'il respecte des seuils minimaux et qu'il est contrôlé chaque année par un comité indépendant. Il ne juge ni le rendement, ni le niveau de risque, ni l'adéquation du produit à votre situation, et il apprécie les frais sans fixer de plafond chiffré. Il sert à écarter les produits qui se disent solidaires sans preuve, pas à départager deux produits labellisés.",
    },
    {
      q: "Y a-t-il un avantage fiscal à choisir un fonds solidaire ?",
      a: "Pas en tant que tel. Un fonds solidaire suit la fiscalité de l'enveloppe qui le contient : assurance vie, plan d'épargne retraite, plan d'épargne entreprise ou compte-titres. Deux cas ouvrent un avantage propre : les dons issus d'un produit de partage, qui peuvent donner droit à la réduction d'impôt pour dons, et la souscription directe au capital d'entreprises solidaires, qui peut relever d'une réduction d'impôt spécifique dont le taux et les plafonds sont à vérifier chaque année sur impots.gouv.fr.",
    },
    {
      q: "Puis-je mettre un fonds solidaire dans mon assurance vie actuelle ?",
      a: "Très probablement. Depuis le 1er janvier 2022, tout contrat d'assurance vie multisupport doit référencer au moins une unité de compte solidaire, une unité de compte labellisée ISR et une unité de compte labellisée Greenfin. Cherchez le support dans l'annexe financière de votre contrat, lisez son document d'informations clés, puis demandez un arbitrage. Un arbitrage à l'intérieur du contrat ne déclenche pas d'imposition, mais il peut supporter des frais prévus au contrat.",
    },
    {
      q: "Quelle part de mon épargne placer en solidaire ?",
      a: "Aucune règle ne fixe de proportion. La logique habituelle consiste à garder d'abord une épargne de précaution disponible, puis à raisonner le fonds solidaire comme n'importe quel fonds : sa classe d'actifs et son niveau de risque décident de sa place dans votre répartition, pas son étiquette. Une proportion adaptée à votre cas relève d'un conseil personnalisé, après analyse de votre situation, de votre horizon et de votre tolérance au risque.",
    },
    {
      q: "Où vérifier qu'un produit est bien labellisé Finansol ?",
      a: "Sur le site de l'association FAIR, finance-fair.org, qui publie la liste des produits labellisés. Le label est renouvelé chaque année après contrôle et peut être retiré : un logo sur une brochure ancienne ne prouve rien. Vérifiez le nom exact du produit, et pas seulement celui de l'établissement, car une banque ou un assureur peut distribuer côte à côte des produits labellisés et d'autres qui ne le sont pas.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> acheter de l'épargne solidaire, c'est choisir entre quatre
          produits qui n'ont ni le même risque ni le même effet. Un livret solidaire garde votre
          capital garanti et flèche une partie de l'encours ou des intérêts. Un fonds « 90/10 »,
          désormais « 85/15 », investit 5 à 15 % de son actif dans des entreprises solidaires non
          cotées et le reste sur les marchés, avec un risque de perte en capital ; vous le logez
          dans une assurance vie, un plan d'épargne retraite (PER) ou un plan d'épargne salariale.
          Le choix se fait dans cet ordre : votre horizon, l'enveloppe que vous possédez déjà, la
          part solidaire réelle, le contenu du reste du fonds, puis les frais cumulés. Le label
          Finansol écarte les faux produits solidaires ; il ne désigne pas le meilleur.
        </p>
      </div>

      <p>
        Vous avez décidé qu'une partie de votre épargne devait servir à autre chose qu'à elle-même.
        Puis vous avez ouvert la liste des supports de votre assurance vie, la brochure de votre
        banque ou l'espace de votre plan d'épargne entreprise, et le mot « solidaire » y recouvre
        des produits qui n'ont presque rien en commun. L'un garantit votre capital, l'autre peut
        baisser nettement une mauvaise année. L'un donne un quart de vos intérêts, l'autre place six
        centimes par euro dans des entreprises d'insertion. Et personne ne vous dit lequel
        correspond à ce que vous cherchez.
      </p>
      <p>
        L'épargne solidaire désigne les placements dont une partie de l'encours, ou une partie des
        revenus, finance des activités à forte utilité sociale ou environnementale : logement très
        social, insertion par l'emploi, énergies renouvelables citoyennes, agriculture biologique,
        microfinance. Elle pesait 34 milliards d'euros fin 2025, en hausse de 15 % sur un an, selon
        le{" "}
        <a
          href="https://www.finance-fair.org/sites/default/files/2026-06/Communiqu%C3%A9%20de%20presse%20-%20Barom%C3%A8tre%20de%20la%20finance%20solidaire%202026%20FAIR%20-%20La%20Croix.pdf"
          target="_blank"
          rel="noreferrer"
        >
          baromètre de la finance solidaire 2026 de FAIR et La Croix
        </a>
        . Cela représente 0,52 % de l'épargne financière des Français : un marché réel, mais encore
        petit, où l'offre est dispersée et le conseil souvent approximatif.
      </p>
      <p>
        Ce guide est construit pour une décision d'achat. Le fonctionnement détaillé des fonds et le
        référentiel du label sont traités ailleurs sur ce site ; ici, chaque section répond à une
        question que l'on se pose avant de signer : comment choisir, lequel est le meilleur, quelles
        différences, quelles alternatives, quel coût, et comment passer à l'acte.
      </p>
      <div className="callout">
        <p>
          <strong>Notre position, pour que vous sachiez d'où nous parlons.</strong> Notre cabinet,
          EXP Capital, est mandataire d'intermédiaire d'assurance (ORIAS n° 25005915). Nous pouvons
          intervenir sur les fonds solidaires logés dans une assurance vie, un contrat de
          capitalisation ou un PER assurantiel, et nous sommes rémunérés sur ces contrats. Nous ne
          distribuons ni livrets bancaires ni plans d'épargne salariale : ce que nous en disons ne
          nous rapporte rien, et il arrive souvent que ce soit par là qu'il faille commencer.
        </p>
      </div>

      <h2>Qu'achète-t-on exactement quand on achète de l'épargne solidaire ?</h2>
      <p>
        Quatre familles de produits portent ce nom. Les confondre est la première cause de
        déception, parce qu'elles ne répondent pas au même besoin.
      </p>
      <table>
        <thead>
          <tr>
            <th>Famille</th>
            <th>Nature du produit</th>
            <th>Votre capital</th>
            <th>Mécanisme solidaire</th>
            <th>Où l'acheter</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Livret solidaire ou de partage</strong>
            </td>
            <td>Dépôt bancaire</td>
            <td>Garanti par la banque, dans la limite de la garantie des dépôts</td>
            <td>
              Une part de l'encours prêtée à des structures solidaires, ou une part des intérêts
              donnée
            </td>
            <td>Banques, notamment coopératives et mutualistes</td>
          </tr>
          <tr>
            <td>
              <strong>Fonds solidaire « 90/10 » (85/15)</strong>
            </td>
            <td>Fonds d'investissement</td>
            <td>Non garanti</td>
            <td>5 à 15 % de l'actif en titres d'entreprises solidaires non cotées</td>
            <td>Assurance vie, contrat de capitalisation, PER, compte-titres</td>
          </tr>
          <tr>
            <td>
              <strong>Fonds solidaire d'épargne salariale</strong>
            </td>
            <td>Fonds commun de placement d'entreprise (FCPE)</td>
            <td>Non garanti, bloqué selon le plan</td>
            <td>Même poche de 5 à 15 %</td>
            <td>Plan d'épargne entreprise, PER d'entreprise collectif</td>
          </tr>
          <tr>
            <td>
              <strong>Actionnariat solidaire</strong>
            </td>
            <td>Parts ou actions d'une entreprise solidaire</td>
            <td>Non garanti, peu liquide</td>
            <td>100 % de la somme finance l'activité de l'entreprise</td>
            <td>Directement auprès de foncières et coopératives solidaires</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les volumes donnent une idée de ce que vous croiserez. D'après le même baromètre, l'épargne
        salariale concentre 54 % des encours solidaires (18,5 milliards d'euros), l'épargne bancaire
        et assurantielle 14,2 milliards, et l'actionnariat solidaire environ 1,3 milliard. Les
        livrets solidaires représentent 3,1 milliards d'euros, les fonds et unités de compte
        solidaires près de 6 milliards. Autrement dit, la majorité des épargnants solidaires le sont
        par leur entreprise, parfois sans le savoir.
      </p>
      <p>
        Deux mécanismes se cachent derrière ces produits, et ils n'ont pas la même portée.{" "}
        <strong>L'investissement solidaire</strong> place une fraction de votre argent dans des
        entreprises solidaires : l'argent reste à vous, il travaille ailleurs.{" "}
        <strong>Le partage</strong> donne une fraction de vos revenus à des associations : cet
        argent quitte votre patrimoine. Un même produit peut combiner les deux. Le fonctionnement de
        la poche solidaire, l'agrément ESUS (entreprise solidaire d'utilité sociale) et l'origine du
        « 90/10 » sont expliqués pas à pas dans{" "}
        <LienArticle slug="placement-ethique-solidaire-fonds-90-10-livrets">
          notre article sur les fonds 90/10 et les livrets solidaires
        </LienArticle>
        , à lire d'abord si ces notions vous sont nouvelles.
      </p>

      <h2>Comment choisir un placement d'épargne solidaire ?</h2>
      <p>
        L'erreur la plus courante consiste à partir du produit, parce qu'un conseiller vous le
        présente ou qu'il figure en tête de liste. La démarche qui évite les regrets part de vous et
        suit sept critères, dans un ordre qui compte : chaque critère élimine des options avant
        d'aborder le suivant.
      </p>
      <h3>1. Quand aurez-vous besoin de cet argent ?</h3>
      <p>
        C'est le critère qui tranche entre livret et fonds, et aucun argument solidaire ne doit le
        court-circuiter. Une somme dont vous pouvez avoir besoin dans les deux ou trois ans n'a pas
        sa place dans un fonds exposé aux marchés, qu'il soit solidaire ou non. Elle va sur un
        livret. Une somme que vous laissez travailler huit ans ou davantage peut supporter les
        variations d'un fonds diversifié. Entre les deux, tout dépend de la stratégie du fonds : un
        fonds solidaire monétaire ou obligataire court ne se comporte pas comme un fonds solidaire
        actions.
      </p>
      <h3>2. Quelle enveloppe possédez-vous déjà ?</h3>
      <p>
        Un fonds solidaire ne s'achète presque jamais seul : il se loge dans une enveloppe, et c'est
        elle qui fixe la fiscalité, la disponibilité et une partie des frais. Avant de souscrire
        quoi que ce soit de nouveau, regardez ce que vous avez.
      </p>
      <ul>
        <li>
          <strong>Un plan d'épargne entreprise.</strong> Le règlement du plan doit proposer au moins
          un fonds solidaire (
          <a
            href="https://code.travail.gouv.fr/code-du-travail/l3332-17"
            target="_blank"
            rel="noreferrer"
          >
            article L. 3332-17 du code du travail
          </a>
          ). Si votre employeur abonde vos versements, c'est souvent le premier endroit à regarder,
          l'abondement étant un avantage qu'aucune autre enveloppe n'offre.
        </li>
        <li>
          <strong>Une assurance vie multisupport.</strong> Depuis le 1er janvier 2022, elle doit
          référencer au moins une unité de compte solidaire (
          <a
            href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049720147"
            target="_blank"
            rel="noreferrer"
          >
            article L. 131-1-2 du code des assurances
          </a>
          ). Un simple arbitrage suffit, sans ouvrir de nouveau contrat.
        </li>
        <li>
          <strong>Un PER.</strong> L'offre solidaire y est variable selon les contrats : l'annexe
          financière vous dira si un support solidaire est accessible, en gestion libre ou dans une
          gestion pilotée.
        </li>
        <li>
          <strong>Rien de tout cela.</strong> Vous partez d'une page blanche, et le choix de
          l'enveloppe passe avant celui du fonds. Notre{" "}
          <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a> permet de situer
          assurance vie, PER et compte-titres selon votre horizon.
        </li>
      </ul>
      <h3>3. Quelle est la part solidaire réelle, et pas la part annoncée ?</h3>
      <p>
        La loi autorise une poche de 5 à 15 %. La pratique se situe près du plancher : sur 47 fonds
        labellisés Finansol étudiés par FAIR, la part solidaire moyenne était de 6,2 % au 31
        décembre 2024 (
        <a
          href="https://www.finance-fair.org/sites/default/files/2025-12/FAIR_Etude85-15_WEB.pdf"
          target="_blank"
          rel="noreferrer"
        >
          étude FAIR sur les fonds 85/15
        </a>
        ). Entre un fonds à 5 % et un fonds à 12 %, l'argent qui arrive aux entreprises solidaires
        varie de plus du simple au double pour la même somme placée. Demandez le chiffre constaté à
        la dernière date de reporting, et son évolution sur trois ans. Demandez aussi comment la
        poche est investie : en direct dans des entreprises agréées, ou par l'intermédiaire d'un
        fonds spécialisé qui conserve lui-même une réserve de liquidités.
      </p>
      <h3>4. Que contiennent les 85 à 95 % restants ?</h3>
      <p>
        C'est l'essentiel de votre argent, et c'est lui qui décide du risque et du rendement. Trois
        vérifications dans le document d'informations clés (DIC) et le prospectus :
      </p>
      <ul>
        <li>
          <strong>La classe d'actifs</strong> : monétaire, obligataire, diversifié ou actions.
          L'indicateur de risque, de 1 à 7, résume le niveau de variation attendu.
        </li>
        <li>
          <strong>La démarche extra-financière de la poche cotée</strong> : le fonds porte-t-il
          aussi le Label ISR ? Comment est-il classé au titre du règlement européen SFDR (Article 8
          ou Article 9) ? Un fonds solidaire n'a aucune obligation légale d'appliquer des critères
          ESG à sa poche cotée. Dans l'échantillon de FAIR, 60 % des fonds cumulaient au moins un
          autre label, ce qui laisse une part significative de fonds où la poche cotée n'est pas
          labellisée. Depuis le 1er janvier 2025, le règlement du label Finansol impose toutefois
          aux fonds de type 90/10 des exclusions sur l'ensemble du portefeuille, détaillées plus
          bas.
        </li>
        <li>
          <strong>L'inventaire</strong> : les dix premières lignes du portefeuille vous en disent
          plus que la plaquette. Si une ligne vous surprend, mieux vaut le découvrir avant.
        </li>
      </ul>
      <p>
        Pour lire ces mentions sans vous tromper, deux articles servent de mode d'emploi :{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ce que le Label ISR garantit vraiment
        </LienArticle>{" "}
        pour la poche cotée, et{" "}
        <LienArticle slug="sfdr-article-8-ou-9-ce-que-ca-garantit">
          ce que recouvre la classification SFDR Article 8 ou 9
        </LienArticle>{" "}
        pour ne pas prendre une catégorie de transparence pour un gage de qualité.
      </p>
      <h3>5. Combien coûte l'ensemble, enveloppe comprise ?</h3>
      <p>
        Les frais d'un fonds solidaire s'ajoutent à ceux de l'enveloppe. C'est la somme qui compte,
        et elle se demande par écrit. La section sur les coûts, plus bas, donne les ordres de
        grandeur et un exemple chiffré.
      </p>
      <h3>6. Le produit rend-il des comptes ?</h3>
      <p>
        Un produit solidaire sérieux publie chaque année ce qu'il a financé : nom ou catégorie des
        structures, montants, indicateurs (emplois créés, personnes relogées, hectares convertis).
        L'absence de reporting, ou un reporting qui se limite à des photographies et à des
        intentions, est une information en soi.
      </p>
      <h3>7. Le produit figure-t-il sur la liste du label Finansol ?</h3>
      <p>
        Ce critère vient en dernier dans la réflexion, mais il se vérifie en deux minutes et il
        écarte d'emblée les produits qui n'ont de solidaire que le nom. La liste est publiée par
        FAIR ; le label est renouvelé chaque année après contrôle. Ce que le label vérifie et ce
        qu'il laisse de côté est détaillé dans{" "}
        <LienArticle slug="label-finansol-finance-solidaire">
          notre analyse du label Finansol
        </LienArticle>
        .
      </p>
      <h3>La liste de contrôle avant de signer</h3>
      <ol>
        <li>J'ai une épargne de précaution disponible, distincte de la somme que je place.</li>
        <li>Je connais mon horizon pour cette somme, et il correspond au produit.</li>
        <li>J'ai vérifié les fonds solidaires déjà accessibles dans mes enveloppes actuelles.</li>
        <li>
          Le produit figure, sous son nom exact, sur la liste des produits labellisés Finansol.
        </li>
        <li>
          Je connais la part solidaire constatée au dernier reporting, pas seulement la cible.
        </li>
        <li>
          Je sais dans quelle classe d'actifs est investi le reste, et quel est l'indicateur de
          risque.
        </li>
        <li>
          Je sais si la poche cotée porte un label (ISR, Greenfin) et quelles exclusions elle
          applique.
        </li>
        <li>J'ai obtenu par écrit les frais annuels du fonds et ceux de l'enveloppe.</li>
        <li>J'ai lu le dernier rapport d'impact, ou constaté qu'il n'existe pas.</li>
        <li>Je sais comment et dans quel délai je peux récupérer mon argent.</li>
      </ol>
      <h3>Les pièges les plus fréquents</h3>
      <ul>
        <li>
          <strong>Croire que « solidaire » veut dire « sans risque ».</strong> Seuls les livrets
          garantissent le capital. Un fonds solidaire actions baisse quand les actions baissent.
        </li>
        <li>
          <strong>Croire que tout le fonds est solidaire.</strong> La poche est minoritaire par
          construction, pour une raison de liquidité : les titres non cotés ne se revendent pas du
          jour au lendemain.
        </li>
        <li>
          <strong>Confondre le fonds et le contrat.</strong> Un contrat d'assurance vie qui
          référence une unité de compte solidaire n'est pas un contrat solidaire. Le label s'attache
          au support, sauf rares contrats labellisés dans leur ensemble.
        </li>
        <li>
          <strong>Ouvrir un contrat cher pour accéder à un fonds déjà disponible ailleurs.</strong>{" "}
          Si votre plan d'épargne entreprise ou votre contrat actuel propose un fonds comparable, un
          nouveau contrat ajoute des frais sans ajouter d'impact.
        </li>
        <li>
          <strong>Renoncer à un abondement.</strong> Placer sur une assurance vie une somme que
          votre employeur aurait abondée sur le plan d'épargne entreprise est rarement un bon
          calcul.
        </li>
        <li>
          <strong>Se fier à un logo ancien.</strong> Un label se perd. Seule la liste à jour compte.
        </li>
      </ul>

      <h2>Quel est le meilleur placement solidaire ?</h2>
      <p>
        Il n'y en a pas, et un classement qui prétendrait le contraire mélangerait des produits qui
        ne se comparent pas. Un livret et un fonds actions ne concourent pas dans la même catégorie.
        Nous ne publions donc pas de palmarès. En revanche, on peut dire sans tricher quel type de
        produit convient à quelle situation, et sur quels critères départager deux produits d'une
        même famille.
      </p>
      <h3>Quel produit solidaire pour quelle situation ?</h3>
      <div className="callout">
        <p>
          <strong>Situations types construites pour illustrer le raisonnement.</strong> Elles ne
          décrivent aucun client réel et ne constituent pas un conseil personnalisé : votre
          situation peut conduire à une conclusion différente.
        </p>
      </div>
      <table>
        <thead>
          <tr>
            <th>Situation</th>
            <th>Produit à regarder en premier</th>
            <th>Pourquoi</th>
            <th>Ce qu'il faut accepter</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Vous constituez votre épargne de précaution</strong>
            </td>
            <td>Livret solidaire ou livret de partage labellisé</td>
            <td>Capital garanti et disponible ; la solidarité ne met pas votre sécurité en jeu</td>
            <td>
              Un taux fixé librement par la banque ; un don qui réduit vos intérêts si vous
              choisissez le partage
            </td>
          </tr>
          <tr>
            <td>
              <strong>Vous êtes salarié et votre entreprise a un plan d'épargne</strong>
            </td>
            <td>Le fonds solidaire du plan</td>
            <td>
              Il existe déjà, les frais de tenue de compte sont souvent pris en charge, l'abondement
              éventuel s'y ajoute
            </td>
            <td>
              Une épargne bloquée cinq ans en plan d'épargne entreprise, hors cas de déblocage ;
              parfois un seul fonds solidaire au choix
            </td>
          </tr>
          <tr>
            <td>
              <strong>Vous avez une assurance vie depuis plusieurs années</strong>
            </td>
            <td>L'unité de compte solidaire déjà référencée</td>
            <td>Un arbitrage suffit, sans fiscalité, en conservant l'antériorité du contrat</td>
            <td>
              Une offre limitée à ce que l'assureur a retenu, pas toujours la mieux pourvue en part
              solidaire
            </td>
          </tr>
          <tr>
            <td>
              <strong>Vous investissez une somme pour dix ans ou plus, sans contrat adapté</strong>
            </td>
            <td>Une assurance vie choisie pour sa gamme de supports solidaires et responsables</td>
            <td>Vous choisissez le contrat pour ce qu'il permet, et non l'inverse</td>
            <td>
              Un risque de perte en capital sur les unités de compte ; des frais de contrat à
              comparer
            </td>
          </tr>
          <tr>
            <td>
              <strong>Vous préparez votre retraite et êtes fortement imposé</strong>
            </td>
            <td>Un PER proposant un support solidaire</td>
            <td>
              La déduction des versements, dans les plafonds légaux, s'ajoute à l'orientation
              solidaire
            </td>
            <td>
              Une épargne indisponible jusqu'à la retraite, sauf cas prévus par la loi ; une
              imposition à la sortie
            </td>
          </tr>
          <tr>
            <td>
              <strong>Vous voulez un effet maximal sur une cause précise</strong>
            </td>
            <td>L'actionnariat solidaire, ou le don</td>
            <td>La totalité de la somme va à la structure choisie</td>
            <td>
              Une faible liquidité et un risque concentré pour l'actionnariat ; une somme
              définitivement donnée pour le don
            </td>
          </tr>
        </tbody>
      </table>
      <h3>Sur quels critères départager deux fonds solidaires ?</h3>
      <p>
        Une fois la famille choisie, la comparaison entre deux produits se fait sur des éléments
        vérifiables, que nous classons ainsi, du plus déterminant au moins déterminant :
      </p>
      <ol>
        <li>
          <strong>L'adéquation de la classe d'actifs à votre horizon.</strong> Un excellent fonds
          dans la mauvaise catégorie de risque reste un mauvais choix.
        </li>
        <li>
          <strong>La part solidaire constatée et sa stabilité.</strong> C'est la raison d'être du
          produit.
        </li>
        <li>
          <strong>La qualité de la poche cotée</strong> : labels complémentaires, politique
          d'exclusion, politique de vote et d'engagement actionnarial.
        </li>
        <li>
          <strong>Les frais courants</strong>, comparés à ceux de fonds de la même catégorie.
        </li>
        <li>
          <strong>La précision du rapport d'impact.</strong>
        </li>
        <li>
          <strong>La performance passée par rapport à l'indice de référence du DIC</strong>, sur
          cinq ans au moins, en dernier : elle renseigne sur la régularité de la gestion, pas sur
          l'avenir.
        </li>
      </ol>
      <p>
        Nous plaçons la performance passée en dernier pour une raison précise. FAIR a comparé les
        fonds de son échantillon à des indices sur 2022-2024 et précise elle-même que ces indices ne
        reflètent pas la composition des fonds (poche solidaire, exclusions). Les études sur la
        performance de l'investissement responsable se contredisent selon la période et la méthode
        retenues, comme le montre{" "}
        <LienArticle slug="investir-ethique-performance-chiffres">
          notre revue des chiffres sur la performance de l'investissement éthique
        </LienArticle>
        . Un guide qui vous promettrait qu'un fonds solidaire rapporte autant, ou moins, qu'un fonds
        ordinaire irait plus loin que ce que les données permettent de dire.
      </p>

      <h2>
        Quelle est la différence entre un fonds solidaire, un livret solidaire et un fonds ISR ?
      </h2>
      <p>
        Ces produits sont souvent présentés ensemble sous l'étiquette « épargne responsable ». Le
        tableau qui suit les compare sur ce qui change votre décision.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Livret solidaire ou de partage</th>
            <th>Fonds solidaire en assurance vie ou PER</th>
            <th>Fonds solidaire d'épargne salariale</th>
            <th>Fonds ISR non solidaire</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Capital</strong>
            </td>
            <td>
              Garanti par la banque (garantie des dépôts : 100 000 € par client et par
              établissement)
            </td>
            <td>Non garanti</td>
            <td>Non garanti</td>
            <td>Non garanti</td>
          </tr>
          <tr>
            <td>
              <strong>Seuil solidaire du label Finansol</strong>
            </td>
            <td>
              10 % au moins de l'encours finance des activités à impact social, ou 25 % au moins des
              intérêts donnés
            </td>
            <td>5 à 15 % de l'actif en entreprises agréées ESUS ou véhicules assimilés</td>
            <td>5 à 15 % de l'actif, mêmes cibles</td>
            <td>Aucun : ce n'est pas l'objet du produit</td>
          </tr>
          <tr>
            <td>
              <strong>Ce que le produit change</strong>
            </td>
            <td>L'usage d'une partie des dépôts ou des intérêts</td>
            <td>Le financement d'entreprises non cotées d'utilité sociale</td>
            <td>Le même financement, par l'épargne d'entreprise</td>
            <td>La sélection des titres cotés selon des critères ESG</td>
          </tr>
          <tr>
            <td>
              <strong>Disponibilité</strong>
            </td>
            <td>À tout moment, en principe</td>
            <td>
              Assurance vie : rachat possible à tout moment. PER : à la retraite, sauf cas prévus
            </td>
            <td>
              Plan d'épargne entreprise : cinq ans, sauf déblocage anticipé. PER collectif :
              retraite
            </td>
            <td>Selon l'enveloppe</td>
          </tr>
          <tr>
            <td>
              <strong>Fiscalité des gains</strong>
            </td>
            <td>Celle des intérêts de livrets non réglementés</td>
            <td>Celle de l'assurance vie ou du PER</td>
            <td>Celle de l'épargne salariale</td>
            <td>Celle de l'enveloppe</td>
          </tr>
          <tr>
            <td>
              <strong>Horizon cohérent</strong>
            </td>
            <td>Court terme, précaution</td>
            <td>Huit ans et plus pour un fonds diversifié ou actions</td>
            <td>Cinq ans au moins, ou retraite</td>
            <td>Selon la classe d'actifs</td>
          </tr>
          <tr>
            <td>
              <strong>Principal inconvénient</strong>
            </td>
            <td>Rémunération libre, souvent modeste ; effet limité à la part fléchée ou donnée</td>
            <td>Frais de l'enveloppe en plus de ceux du fonds ; poche solidaire minoritaire</td>
            <td>Choix restreint aux fonds retenus par l'entreprise ; blocage</td>
            <td>Aucun financement direct de l'économie sociale et solidaire</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les seuils de la deuxième ligne viennent du{" "}
        <a
          href="https://finance-fair.org/sites/default/files/2024-11/Reglement%20du%20label%20Finansol%202025_VF1.pdf"
          target="_blank"
          rel="noreferrer"
        >
          règlement du label Finansol applicable au 1er janvier 2025
        </a>
        , le montant de la garantie des dépôts du{" "}
        <a href="https://www.garantiedesdepots.fr/fr" target="_blank" rel="noreferrer">
          Fonds de garantie des dépôts et de résolution
        </a>
        . Un règlement de label évolue : vérifiez la version en vigueur le jour où vous souscrivez.
      </p>
      <h3>
        Unité de compte solidaire ou contrat d'assurance vie solidaire : est-ce la même chose ?
      </h3>
      <p>
        Non, et la nuance pèse sur ce que vous achetez. Dans le cas général, votre contrat est
        ordinaire et vous y sélectionnez une unité de compte solidaire : seule la somme placée sur
        ce support est concernée. Il existe aussi quelques contrats labellisés Finansol dans leur
        ensemble. Le règlement du label exige alors que le fonds en euros et toutes les unités de
        compte, hors supports labellisés ISR ou Greenfin, soient eux-mêmes labellisés Finansol ; le
        fonds en euros doit être investi à hauteur de 2,5 % au moins dans des activités à impact
        social, dont 1 % au minimum dans des structures agréées ESUS. Ces contrats sont rares : fin
        2025, FAIR en recensait deux, celui de la MAIF et celui de Generali Vie, cités dans son{" "}
        <a
          href="https://www.finance-fair.org/sites/default/files/2025-12/FAIR_Zoom2025_art5_WEB.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Zoom 2025 sur la finance solidaire
        </a>
        . Nous les mentionnons parce que la source les nomme, non pour les recommander : un contrat
        labellisé se juge comme un autre, sur ses frais, ses supports et votre situation, et la
        liste a pu changer depuis.
      </p>
      <p>
        La différence d'effet est réelle. Un fonds en euros « solidaire » garde un capital garanti
        par l'assureur, mais sa part solidaire minimale est faible (2,5 %). Une unité de compte
        solidaire porte une poche plus importante (5 à 15 %), sans garantie du capital. Le premier
        répond à une recherche de sécurité, la seconde à une recherche de financement plus marqué.
      </p>
      <h3>Solidaire, ISR, Greenfin, fonds à impact : comment s'y retrouver ?</h3>
      <ul>
        <li>
          <strong>Solidaire (label Finansol)</strong> : une part de l'argent finance directement des
          structures d'utilité sociale non cotées. La question posée est « que finance mon épargne
          en plus ? ».
        </li>
        <li>
          <strong>ISR (Label ISR)</strong> : une méthode de sélection des titres cotés selon des
          critères environnementaux, sociaux et de gouvernance. La question est « que mon fonds
          accepte-t-il de détenir ? ».
        </li>
        <li>
          <strong>Greenfin</strong> : une part du portefeuille orientée vers la transition
          écologique, avec des exclusions sur les énergies fossiles.
        </li>
        <li>
          <strong>Fonds « à impact »</strong> : une appellation de gestion, souvent associée à la
          classification SFDR Article 9, qui n'est pas un label. Elle suppose une intention, une
          mesure et, en principe, une additionnalité, c'est-à-dire un effet qui n'aurait pas eu lieu
          sans l'investissement. La démonstration varie beaucoup d'un fonds à l'autre.
        </li>
      </ul>
      <p>
        Ces approches se cumulent sans s'exclure. Les frontières entre elles sont expliquées dans{" "}
        <LienArticle slug="isr-esg-impact-investing-differences">
          notre comparaison entre ISR, ESG et investissement à impact
        </LienArticle>
        , utile si vous hésitez entre un fonds solidaire et un fonds thématique.
      </p>
      <h3>Que garantit le label Finansol sur le reste du fonds ?</h3>
      <p>
        Davantage qu'avant. Depuis le 1er janvier 2025, le règlement interdit aux fonds de type
        90/10 labellisés, pour l'ensemble de leur portefeuille, de financer notamment : les
        armements controversés visés par les conventions internationales ; les émetteurs tirant plus
        de 5 % de leur activité du tabac ou du charbon thermique ; ceux qui développent de nouveaux
        projets d'exploration, d'extraction ou de raffinage de pétrole et de gaz ; les producteurs
        d'électricité dont l'intensité carbone n'est pas compatible avec l'accord de Paris ; les
        sociétés soupçonnées de violations graves ou répétées du Pacte mondial des Nations unies.
        C'est un socle d'exclusions, pas une sélection ESG complète : un fonds labellisé Finansol
        sans Label ISR peut détenir des titres qu'un fonds ISR exigeant écarterait.
      </p>

      <h2>
        Faut-il loger son épargne solidaire dans une assurance vie, un PER ou un plan d'épargne
        salariale ?
      </h2>
      <p>
        Le fonds solidaire est une brique ; l'enveloppe est la maison. La même brique n'a pas le
        même intérêt selon la maison où vous la posez.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Assurance vie</th>
            <th>PER individuel</th>
            <th>Plan d'épargne entreprise</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Accès au fonds solidaire</strong>
            </td>
            <td>
              Au moins une unité de compte solidaire obligatoire dans tout contrat multisupport
            </td>
            <td>Variable selon le contrat ; à vérifier dans l'annexe financière</td>
            <td>Au moins un fonds solidaire obligatoire dans le règlement du plan</td>
          </tr>
          <tr>
            <td>
              <strong>Disponibilité</strong>
            </td>
            <td>Rachat partiel ou total à tout moment</td>
            <td>
              À la retraite, sauf achat de la résidence principale et accidents de la vie prévus par
              la loi
            </td>
            <td>Cinq ans après chaque versement, sauf cas de déblocage anticipé</td>
          </tr>
          <tr>
            <td>
              <strong>Avantage à l'entrée</strong>
            </td>
            <td>Aucun</td>
            <td>Versements déductibles du revenu imposable, dans les plafonds légaux</td>
            <td>
              Abondement éventuel de l'employeur ; intéressement et participation exonérés d'impôt
              sur le revenu s'ils sont placés
            </td>
          </tr>
          <tr>
            <td>
              <strong>Fiscalité des gains en 2026</strong>
            </td>
            <td>
              Après huit ans : abattement annuel de 4 600 € (9 200 € pour un couple) sur les gains
              retirés ; prélèvements sociaux de 17,2 %
            </td>
            <td>Imposition à la sortie, selon que vous sortez en capital ou en rente</td>
            <td>Gains exonérés d'impôt sur le revenu, soumis aux prélèvements sociaux de 18,6 %</td>
          </tr>
          <tr>
            <td>
              <strong>Changer de fonds</strong>
            </td>
            <td>Arbitrage sans imposition ; frais éventuels selon le contrat</td>
            <td>Arbitrage sans imposition</td>
            <td>Arbitrage entre les fonds du plan, selon les règles du teneur de compte</td>
          </tr>
          <tr>
            <td>
              <strong>Transmission</strong>
            </td>
            <td>Régime propre à l'assurance vie, avec clause bénéficiaire</td>
            <td>Régime dépendant de l'âge au décès et de la nature du PER</td>
            <td>Entre dans la succession</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les taux de prélèvements sociaux indiqués tiennent compte de la hausse de la contribution
        sociale généralisée entrée en vigueur au 1er janvier 2026, dont l'assurance vie a été
        exclue. Les règles fiscales changent chaque année : vérifiez-les sur{" "}
        <a href="https://www.impots.gouv.fr" target="_blank" rel="noreferrer">
          impots.gouv.fr
        </a>{" "}
        ou sur{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2142"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>{" "}
        avant de décider.
      </p>
      <p>Trois raisonnements reviennent souvent, à adapter à votre cas.</p>
      <ul>
        <li>
          <strong>L'abondement d'abord.</strong> Quand un employeur complète vos versements, le plan
          d'épargne entreprise bénéficie d'un avantage que les frais d'aucune autre enveloppe ne
          compensent. La lecture de la liste des fonds et les cas de déblocage sont traités dans{" "}
          <LienArticle slug="epargne-salariale-solidaire-isr-pee-per-collectif">
            notre article sur l'épargne salariale ISR et solidaire
          </LienArticle>
          .
        </li>
        <li>
          <strong>L'assurance vie pour la souplesse.</strong> Elle reste disponible, permet de
          changer de support sans fiscalité et de combiner fonds solidaire, fonds labellisés ISR ou
          Greenfin et fonds en euros. C'est l'enveloppe la plus simple pour faire évoluer une
          répartition dans le temps ; le choix du contrat lui-même fait l'objet de{" "}
          <LienArticle slug="guide-achat-assurance-vie-isr">
            notre guide d'achat de l'assurance vie ISR
          </LienArticle>
          , à lire avant d'ouvrir un contrat pour y loger un fonds solidaire.
        </li>
        <li>
          <strong>Le PER si la déduction vous est utile et le blocage acceptable.</strong> L'intérêt
          dépend de votre tranche d'imposition aujourd'hui et à la retraite. Les critères de
          sélection, les coûts et les alternatives sont dans{" "}
          <LienArticle slug="guide-achat-per-isr">notre guide d'achat du PER ISR</LienArticle>, et
          l'arbitrage entre les deux enveloppes dans{" "}
          <LienArticle slug="per-vs-assurance-vie-isr">
            PER ou assurance vie pour investir de façon responsable
          </LienArticle>
          .
        </li>
        <li>
          <strong>Le contrat luxembourgeois pour les patrimoines importants.</strong> Les supports
          solidaires de droit français n'y sont pas toujours référencés : si cette enveloppe vous
          concerne, posez la question avant de souscrire, en vous aidant de{" "}
          <LienArticle slug="guide-achat-assurance-vie-luxembourgeoise-responsable">
            notre guide d'achat de l'assurance vie luxembourgeoise responsable
          </LienArticle>
          .
        </li>
      </ul>
      <p>
        Reste la question de la proportion. Un fonds solidaire se raisonne d'abord comme un fonds :
        s'il est investi en actions, il prend place dans la part actions de votre épargne ; s'il est
        obligataire ou monétaire, dans la part prudente. L'étiquette solidaire ne modifie pas son
        niveau de risque. Concentrer toute une épargne sur un seul fonds, solidaire ou non, expose à
        la gestion d'une seule société et à une seule stratégie.
      </p>

      <h2>Combien coûte un placement solidaire ?</h2>
      <p>Le coût dépend de la famille de produit, et il ne prend pas toujours la forme de frais.</p>
      <table>
        <thead>
          <tr>
            <th>Produit</th>
            <th>Frais visibles</th>
            <th>Coût moins visible</th>
            <th>Où le lire</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Livret solidaire (encours fléché)</strong>
            </td>
            <td>En général aucun frais d'ouverture ni de gestion</td>
            <td>
              Un taux librement fixé par la banque, qui peut être inférieur ou supérieur à celui des
              livrets réglementés
            </td>
            <td>Conditions tarifaires et taux en vigueur de la banque</td>
          </tr>
          <tr>
            <td>
              <strong>Livret de partage</strong>
            </td>
            <td>En général aucun frais d'ouverture ni de gestion</td>
            <td>
              Le don lui-même : au moins 25 % des intérêts pour un produit labellisé, compensé en
              partie par la réduction d'impôt pour dons si les conditions sont réunies
            </td>
            <td>Convention de partage signée à la souscription</td>
          </tr>
          <tr>
            <td>
              <strong>Fonds solidaire en assurance vie ou PER</strong>
            </td>
            <td>
              Frais sur versement éventuels ; frais de gestion du contrat ; frais courants du fonds
              ; frais d'arbitrage éventuels
            </td>
            <td>Le cumul des deux couches de frais annuels, prélevé chaque année sur l'encours</td>
            <td>DIC du fonds, annexe financière et conditions générales du contrat</td>
          </tr>
          <tr>
            <td>
              <strong>Fonds solidaire d'épargne salariale</strong>
            </td>
            <td>
              Frais courants du fonds ; frais de tenue de compte souvent pris en charge par
              l'employeur tant que vous êtes salarié
            </td>
            <td>Les frais de tenue de compte à votre charge après votre départ de l'entreprise</td>
            <td>DIC du fonds, règlement du plan, relevé annuel</td>
          </tr>
          <tr>
            <td>
              <strong>Actionnariat solidaire</strong>
            </td>
            <td>Frais de souscription ou de dossier éventuels</td>
            <td>
              Une rémunération faible ou nulle, assumée ; une revente lente et sans garantie de prix
            </td>
            <td>Document d'information de l'émetteur</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le label Finansol n'encadre pas les frais par un plafond : son règlement demande qu'ils
        soient « raisonnables » et laisse le comité du label en juger par comparaison avec des
        produits similaires. Le travail de comparaison vous revient donc. À titre de repère, FAIR
        cite, d'après France Assureurs, des frais de gestion moyens d'environ 1,67 % par an pour les
        unités de compte responsables, hors frais du contrat ; ce chiffre porte sur l'ensemble des
        supports responsables, pas sur les seuls fonds solidaires.
      </p>
      <h3>Un exemple pour additionner les deux couches de frais</h3>
      <div className="callout">
        <p>
          <strong>Hypothèses fictives, choisies pour la lisibilité du calcul.</strong> Elles ne
          correspondent à aucun contrat ni à aucun fonds précis. Les frais de gestion de contrat de
          0,85 % se situent dans la fourchette couramment observée sur les unités de compte ; les
          frais de fonds de 1,60 % sont proches du repère cité ci-dessus ; la part solidaire de 6 %
          est voisine de la moyenne de 6,2 % relevée par FAIR. Le calcul porte sur une année, à
          encours constant, sans hypothèse de rendement : la valeur réelle d'un fonds varie à la
          hausse comme à la baisse.
        </p>
      </div>
      <table>
        <thead>
          <tr>
            <th>Pour 20 000 € placés sur une unité de compte solidaire</th>
            <th>Montant sur un an</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frais de gestion du contrat (0,85 %)</td>
            <td>170 €</td>
          </tr>
          <tr>
            <td>Frais courants du fonds (1,60 %)</td>
            <td>320 €</td>
          </tr>
          <tr>
            <td>
              <strong>Total des frais annuels (2,45 %)</strong>
            </td>
            <td>
              <strong>490 €</strong>
            </td>
          </tr>
          <tr>
            <td>Somme investie dans des entreprises solidaires (6 %)</td>
            <td>1 200 €</td>
          </tr>
          <tr>
            <td>Somme investie sur les marchés (94 %)</td>
            <td>18 800 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Deux enseignements. D'abord, les frais annuels cumulés peuvent représenter une part notable
        de la somme effectivement dirigée vers le solidaire : c'est une raison de plus pour regarder
        la part solidaire réelle et les frais ensemble, jamais séparément. Ensuite, un écart d'un
        demi-point de frais entre deux contrats, répété pendant quinze ans, pèse davantage sur le
        résultat que la plupart des différences entre deux fonds solidaires. La méthode pour
        additionner toutes les couches est détaillée dans{" "}
        <LienArticle slug="assurance-vie-isr-frais-reels-combien-ca-coute">
          notre article sur les frais réels d'une assurance vie ISR
        </LienArticle>
        , et notre <a href="/outils/simulateur">simulateur de projection</a> permet de mesurer
        l'effet d'un écart de frais sur la durée.
      </p>

      <h2>Quels sont les risques d'un placement solidaire ?</h2>
      <ul>
        <li>
          <strong>Le risque de marché.</strong> Il porte sur 85 à 95 % d'un fonds solidaire. Le
          capital peut être entamé, parfois durablement.
        </li>
        <li>
          <strong>Le risque de la poche non cotée.</strong> Les entreprises solidaires peuvent
          connaître des difficultés ; leurs titres n'ont pas de marché pour être revendus. La
          diversification entre plusieurs structures limite ce risque sans le supprimer.
        </li>
        <li>
          <strong>Le risque de liquidité.</strong> En cas de retraits massifs, un fonds vend d'abord
          ses actifs cotés ; la part non cotée grimpe alors mécaniquement. C'est la raison du
          plafond légal de 15 %.
        </li>
        <li>
          <strong>Le risque de l'enveloppe.</strong> Une unité de compte n'est pas garantie par
          l'assureur en valeur, seulement en nombre de parts. En cas de défaillance de l'assureur,
          la garantie du fonds de garantie des assurances de personnes est limitée à 70 000 € par
          assuré et par assureur.
        </li>
        <li>
          <strong>Le risque de déception.</strong> Découvrir après coup que la part solidaire est de
          5 %, que la poche cotée contient des titres que vous n'auriez pas choisis, ou que le fonds
          a perdu son label. Ce risque se réduit par la lecture des documents, pas par la confiance.
        </li>
        <li>
          <strong>Le risque de rémunération.</strong> Sur un livret non réglementé, la banque peut
          modifier le taux. Sur un produit de partage, vous renoncez par contrat à une partie de vos
          intérêts.
        </li>
      </ul>
      <p>
        Un débat mérite d'être posé sans le trancher à votre place. Certains jugent la poche
        solidaire trop faible pour justifier l'appellation, et préfèrent donner directement ou
        souscrire au capital d'une entreprise solidaire. D'autres répondent que ces 5 à 15 %,
        multipliés par des milliards d'euros d'encours, apportent aux entreprises solidaires des
        capitaux patients qu'elles trouveraient difficilement ailleurs : 848 millions d'euros de
        financements solidaires en 2025 selon le baromètre de FAIR, tous canaux confondus. Les deux
        lectures se tiennent ; elles conduisent simplement à des produits différents.
      </p>

      <h2>Quelles sont les alternatives à l'épargne solidaire ?</h2>
      <p>
        Si votre but est de mettre votre argent en accord avec vos convictions, l'épargne solidaire
        n'est qu'une voie parmi d'autres. Chacune a ses avantages et ses limites.
      </p>
      <table>
        <thead>
          <tr>
            <th>Alternative</th>
            <th>Ce qu'elle apporte</th>
            <th>Ses limites</th>
            <th>À envisager si</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Fonds labellisé ISR</strong>
            </td>
            <td>Une sélection ESG appliquée à tout le portefeuille ; une offre très large</td>
            <td>
              Pas de financement direct de l'économie sociale et solidaire ; exigence variable selon
              les fonds
            </td>
            <td>Vous voulez d'abord savoir ce que votre épargne détient</td>
          </tr>
          <tr>
            <td>
              <strong>Fonds labellisé Greenfin</strong>
            </td>
            <td>
              Une orientation environnementale explicite, avec exclusion des énergies fossiles
            </td>
            <td>Dimension sociale absente du référentiel ; offre plus étroite</td>
            <td>Le climat est votre priorité</td>
          </tr>
          <tr>
            <td>
              <strong>Fonds à impact classé Article 9</strong>
            </td>
            <td>Un objectif d'investissement durable sur l'ensemble du fonds</td>
            <td>Classification déclarative, sans contrôle de label ; mesure d'impact inégale</td>
            <td>Vous êtes prêt à lire les rapports d'impact en détail</td>
          </tr>
          <tr>
            <td>
              <strong>Actionnariat solidaire direct</strong>
            </td>
            <td>
              Toute la somme finance une structure que vous choisissez ; réduction d'impôt possible
              selon les dispositifs en vigueur
            </td>
            <td>Liquidité faible, risque concentré, rémunération modeste ou nulle</td>
            <td>Vous engagez une somme dont vous n'aurez pas besoin avant longtemps</td>
          </tr>
          <tr>
            <td>
              <strong>Don direct à une association</strong>
            </td>
            <td>
              Effet immédiat et intégral ; réduction d'impôt de 66 % des sommes versées dans la
              limite de 20 % du revenu imposable, dans le cas général
            </td>
            <td>La somme quitte votre patrimoine</td>
            <td>Vous cherchez à soutenir une cause, pas à placer</td>
          </tr>
          <tr>
            <td>
              <strong>Don depuis un LDDS</strong>
            </td>
            <td>Un geste simple depuis un livret réglementé à capital garanti</td>
            <td>
              Facultatif et peu utilisé : 2,6 millions d'euros de dons pour 160 milliards d'encours
              selon le baromètre de FAIR
            </td>
            <td>Vous avez déjà un LDDS et voulez donner sans changer de produit</td>
          </tr>
          <tr>
            <td>
              <strong>Financement participatif de projets solidaires</strong>
            </td>
            <td>Choix du projet, durée connue à l'avance</td>
            <td>
              Risque de défaut de l'emprunteur, pas de garantie, diversification à construire
              soi-même
            </td>
            <td>Vous acceptez de sélectionner et de suivre vous-même des projets</td>
          </tr>
          <tr>
            <td>
              <strong>SCPI à démarche sociale ou environnementale</strong>
            </td>
            <td>Un support immobilier avec des critères ESG ou une thématique sociale</td>
            <td>Frais d'entrée souvent élevés, liquidité non garantie, risque immobilier</td>
            <td>Vous cherchez une diversification immobilière de long terme</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les taux et plafonds de la réduction d'impôt pour dons sont ceux rappelés par{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F426"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        . Pour la souscription au capital d'entreprises solidaires, le taux de réduction et les
        plafonds ont varié d'une loi de finances à l'autre : nous ne donnons pas de chiffre ici,
        vérifiez le dispositif applicable l'année de votre versement sur impots.gouv.fr ou auprès de
        l'émetteur. Si la transmission est votre préoccupation, les fonds de partage et les
        libéralités sont traités dans{" "}
        <LienArticle slug="transmettre-patrimoine-engage-fonds-partage">
          notre article sur la transmission d'un patrimoine engagé
        </LienArticle>
        . Et pour l'épargne de court terme,{" "}
        <LienArticle slug="livrets-epargne-solidaire-alternative-livret-a">
          notre comparaison entre livrets solidaires et Livret A
        </LienArticle>{" "}
        détaille rendement net, sécurité et fiscalité.
      </p>
      <h3>Dans quels cas vaut-il mieux ne pas souscrire de fonds solidaire ?</h3>
      <ul>
        <li>
          <strong>Vous n'avez pas d'épargne de précaution.</strong> Commencez par un livret,
          solidaire si vous le souhaitez.
        </li>
        <li>
          <strong>Vous aurez besoin de la somme à court terme.</strong> Un fonds exposé aux marchés
          n'est pas fait pour cela.
        </li>
        <li>
          <strong>Vous ne supportez pas l'idée d'une baisse.</strong> Mieux vaut un livret de
          partage ou un don qu'un fonds que vous revendrez au plus mauvais moment.
        </li>
        <li>
          <strong>Vous attendez que 100 % de votre argent soit solidaire.</strong> Un fonds 90/10
          vous décevra ; l'actionnariat solidaire ou le don correspondent mieux à cette attente.
        </li>
        <li>
          <strong>Votre priorité est environnementale et précise.</strong> Un fonds Greenfin ou un
          fonds thématique documenté répondra plus directement.
        </li>
        <li>
          <strong>Le seul accès passe par un contrat coûteux ou inadapté.</strong> Les frais d'une
          mauvaise enveloppe effacent l'intérêt du support.
        </li>
        <li>
          <strong>Vous n'obtenez pas les documents.</strong> Pas de DIC, pas de part solidaire
          chiffrée, pas de reporting : passez votre chemin.
        </li>
      </ul>

      <h2>Quelles sont les offres du marché et comment souscrire ?</h2>
      <h3>Qui vend de l'épargne solidaire ?</h3>
      <table>
        <thead>
          <tr>
            <th>Type d'acteur</th>
            <th>Ce qu'il propose</th>
            <th>Atout</th>
            <th>Limite</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Banques de réseau, coopératives et mutualistes</strong>
            </td>
            <td>Livrets solidaires et de partage, fonds solidaires, assurance vie maison</td>
            <td>Simplicité, tout au même endroit</td>
            <td>Gamme limitée aux produits du groupe ; conseil inégal sur ces produits</td>
          </tr>
          <tr>
            <td>
              <strong>Assureurs et mutuelles d'assurance</strong>
            </td>
            <td>
              Contrats d'assurance vie et PER avec unités de compte solidaires ; quelques contrats
              labellisés dans leur ensemble
            </td>
            <td>Offre parfois construite autour de l'engagement</td>
            <td>Choix de supports restreint à la sélection de l'assureur</td>
          </tr>
          <tr>
            <td>
              <strong>Courtiers et contrats en ligne</strong>
            </td>
            <td>Contrats à frais réduits, large gamme de supports</td>
            <td>Coût souvent plus bas</td>
            <td>
              Peu ou pas d'accompagnement ; à vous de trouver et d'évaluer le support solidaire
            </td>
          </tr>
          <tr>
            <td>
              <strong>Conseillers en gestion de patrimoine et intermédiaires d'assurance</strong>
            </td>
            <td>Sélection d'un contrat et de supports après analyse de votre situation</td>
            <td>Accompagnement, vision d'ensemble du patrimoine</td>
            <td>
              Rémunération par commissions ou honoraires à connaître avant de s'engager ; gamme
              limitée aux partenaires du cabinet
            </td>
          </tr>
          <tr>
            <td>
              <strong>Teneurs de compte d'épargne salariale</strong>
            </td>
            <td>Fonds solidaires du plan de votre entreprise</td>
            <td>Accès immédiat, abondement éventuel</td>
            <td>Vous ne choisissez ni le teneur de compte ni la gamme</td>
          </tr>
          <tr>
            <td>
              <strong>Entreprises solidaires elles-mêmes</strong>
            </td>
            <td>Parts sociales, actions, titres participatifs</td>
            <td>Financement direct, lien avec le projet</td>
            <td>Pas d'intermédiaire pour vérifier l'adéquation à votre situation</td>
          </tr>
        </tbody>
      </table>
      <p>
        Un constat de FAIR invite à la prudence sur le conseil reçu. Lors d'entretiens « client
        mystère » menés en 2025 auprès d'une quinzaine de conseillers bancaires et d'assureurs, la
        majorité n'évoquaient jamais spontanément les supports ISR, Greenfin ou solidaires pourtant
        obligatoires dans chaque contrat, et un seul connaissait précisément les trois labels. La
        conséquence pratique est simple : demandez explicitement le support solidaire, par son nom
        si vous l'avez repéré dans l'annexe financière. Pour comparer les canaux de distribution
        point par point, voir{" "}
        <LienArticle slug="ou-souscrire-assurance-vie-isr-banque-courtier-en-ligne-cgp">
          où souscrire une assurance vie ISR : banque, courtier en ligne ou conseiller
        </LienArticle>
        .
      </p>
      <h3>Comment souscrire, selon le produit ?</h3>
      <p>
        La démarche tient en cinq temps, que l'on peut résumer ainsi :{" "}
        <strong>Inventorier → Vérifier → Comparer → Souscrire → Suivre</strong>.
      </p>
      <ol>
        <li>
          <strong>Inventorier.</strong> Relevez les fonds solidaires déjà accessibles dans votre
          plan d'épargne salariale, votre assurance vie et votre PER. Notez leur nom exact et leur
          code ISIN.
        </li>
        <li>
          <strong>Vérifier.</strong> Liste du label Finansol, DIC, part solidaire constatée, labels
          de la poche cotée, dernier rapport d'impact.
        </li>
        <li>
          <strong>Comparer.</strong> Frais du fonds et frais de l'enveloppe, par écrit. Si vous
          envisagez un nouveau contrat, comparez-en deux ou trois sur les mêmes critères.
        </li>
        <li>
          <strong>Souscrire.</strong> La démarche dépend du produit, comme le montre le tableau
          ci-dessous.
        </li>
        <li>
          <strong>Suivre.</strong> Une fois par an : le fonds est-il toujours labellisé ? La part
          solidaire a-t-elle bougé ? La stratégie ou les frais ont-ils changé ?
        </li>
      </ol>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Livret solidaire</th>
            <th>Fonds solidaire dans un contrat existant</th>
            <th>Nouvelle assurance vie ou nouveau PER</th>
            <th>Épargne salariale</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Démarche</strong>
            </td>
            <td>Ouverture en agence ou en ligne ; convention de partage le cas échéant</td>
            <td>
              Demande d'arbitrage ou versement fléché, depuis l'espace client ou par formulaire
            </td>
            <td>
              Recueil de vos besoins, questionnaire de profil et de préférences de durabilité,
              proposition, signature
            </td>
            <td>
              Choix du fonds lors de l'affectation de la prime ou d'un versement ; arbitrage en
              ligne
            </td>
          </tr>
          <tr>
            <td>
              <strong>Documents</strong>
            </td>
            <td>Pièce d'identité, justificatif de domicile, parfois RIB</td>
            <td>Aucun en général ; mise à jour du profil investisseur si elle est ancienne</td>
            <td>
              Pièce d'identité, justificatif de domicile, RIB, justificatif d'origine des fonds
              selon le montant
            </td>
            <td>Aucun : vos identifiants d'épargne salariale</td>
          </tr>
          <tr>
            <td>
              <strong>Délai habituel</strong>
            </td>
            <td>De l'immédiat à quelques jours</td>
            <td>Quelques jours ouvrés, selon les dates de valorisation du fonds</td>
            <td>
              De quelques jours à quelques semaines selon le canal et la complétude du dossier
            </td>
            <td>Selon le calendrier du teneur de compte</td>
          </tr>
          <tr>
            <td>
              <strong>Possibilité de revenir en arrière</strong>
            </td>
            <td>
              Retrait à tout moment ; délai de rétractation de 14 jours en principe pour une
              ouverture à distance, à vérifier dans la convention
            </td>
            <td>Nouvel arbitrage possible, à la valeur du jour</td>
            <td>
              Renonciation dans les 30 jours calendaires suivant l'information de la conclusion du
              contrat
            </td>
            <td>Arbitrage vers un autre fonds du plan ; pas de sortie du plan avant l'échéance</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les délais indiqués sont des ordres de grandeur : demandez un délai écrit à l'établissement.
        Le droit de renonciation de 30 jours est prévu par l'article L. 132-5-1 du code des
        assurances ; il s'exerce par lettre recommandée ou envoi recommandé électronique, et
        l'assureur restitue alors les sommes versées. Les neuf étapes d'une ouverture de contrat,
        pièce par pièce, sont décrites dans{" "}
        <LienArticle slug="souscrire-assurance-vie-isr-etapes-documents-delais">
          notre guide de la souscription d'une assurance vie ISR
        </LienArticle>
        .
      </p>
      <h3>Le questionnaire de durabilité : l'endroit où dire que vous voulez du solidaire</h3>
      <p>
        Avant toute proposition d'assurance vie ou de PER, le distributeur doit recueillir vos
        préférences en matière de durabilité. Ce questionnaire raisonne en parts d'investissement
        durable et d'alignement sur la taxonomie européenne ; il ne contient pas toujours de case «
        solidaire ». Si le financement de l'économie sociale et solidaire compte pour vous,
        écrivez-le en toutes lettres et demandez que cela figure dans le compte rendu de conseil. La
        manière de répondre sans se fermer inutilement l'offre est expliquée dans{" "}
        <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
          notre article sur le questionnaire de durabilité
        </LienArticle>
        .
      </p>
      <h3>Les questions à poser à tout vendeur, nous compris</h3>
      <ul>
        <li>
          Quels supports solidaires ce contrat référence-t-il, et lesquels sont labellisés Finansol
          ?
        </li>
        <li>Quelle était la part solidaire constatée au dernier reporting ?</li>
        <li>
          La poche cotée est-elle labellisée ISR ou Greenfin ? Quelle est sa classification SFDR ?
        </li>
        <li>
          Quels sont les frais annuels du fonds et ceux du contrat, et qu'est-ce que cela représente
          en euros pour mon versement ?
        </li>
        <li>Comment êtes-vous rémunéré sur ce contrat et sur ce support ?</li>
        <li>Pouvez-vous me transmettre le dernier rapport d'impact du fonds ?</li>
        <li>Que se passe-t-il si le fonds perd son label ou ferme ?</li>
      </ul>
      <h3>Où demander un avis ?</h3>
      <p>
        Pour un livret, votre banque et la liste de FAIR suffisent. Pour l'épargne salariale, le
        service des ressources humaines et le site du teneur de compte donnent accès au règlement du
        plan et aux DIC. Pour une assurance vie ou un PER, un intermédiaire immatriculé à l'ORIAS
        doit vous remettre un conseil écrit et motivé ; vérifiez son immatriculation sur orias.fr et
        demandez comment il est rémunéré. Si vous souhaitez notre regard sur des supports solidaires
        en assurance vie ou en PER, vous pouvez{" "}
        <a href="/contact">prendre rendez-vous depuis la page de contact</a> ; notre mode de
        rémunération est détaillé sur la page <a href="/tarifs">tarifs</a>.
      </p>

      <h2>Vos questions sur l'achat d'un placement solidaire</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Épargne solidaire : que retenir avant de vous décider ?</h2>
      <p>
        <strong>L'essentiel.</strong> Choisir une épargne solidaire revient à répondre à cinq
        questions dans l'ordre : quand aurai-je besoin de cet argent, quelle enveloppe ai-je déjà,
        quelle part du produit est réellement solidaire, que contient le reste, et combien coûte
        l'ensemble. Le livret convient à la précaution, le fonds solidaire à l'épargne longue,
        l'actionnariat solidaire et le don à ceux qui veulent un effet intégral. Le label Finansol
        vérifie que le mécanisme existe ; il ne choisit pas à votre place.
      </p>
      <p>
        <strong>Ce qu'il en coûte de ne rien vérifier.</strong> Sans ces vérifications, deux
        situations se répètent. Soit vous payez les frais d'un nouveau contrat pour un fonds qui
        dormait déjà dans votre plan d'épargne entreprise ou votre assurance vie. Soit vous
        découvrez, des années plus tard, que le support « solidaire » consacrait 5 % de son actif à
        ce que vous pensiez financer en totalité.
      </p>
      <p>
        <strong>La suite.</strong> Faites l'inventaire de vos enveloppes cette semaine : la liste
        des fonds de votre plan d'épargne salariale et l'annexe financière de votre assurance vie.
        Puis passez les supports repérés dans notre{" "}
        <a href="/outils/decodeur-label">décodeur de labels</a>, qui rappelle ce que chaque label
        français garantit et où le vérifier. Si vous hésitez encore sur l'enveloppe,{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          notre comparaison des enveloppes pour investir de façon éthique
        </LienArticle>{" "}
        est la lecture suivante.
      </p>
      <p>
        <strong>Notre rôle.</strong> Notre cabinet, EXP Capital, est mandataire d'intermédiaire
        d'assurance (ORIAS n° 25005915, vérifiable sur orias.fr). Nous intervenons sur l'assurance
        vie, les contrats de capitalisation et le PER, pas sur les livrets ni sur l'épargne
        salariale. Le premier échange est offert et sans engagement :{" "}
        <a href="/contact">vous pouvez le demander ici</a>, et consulter au préalable notre page{" "}
        <a href="/tarifs">tarifs</a> ainsi que{" "}
        <a href="/cgp-investissement-responsable">l'accompagnement proposé</a>.
      </p>
      <p>
        <em>
          Cet article est informatif et ne constitue pas un conseil personnalisé. Les fonds
          solidaires et les unités de compte supportent un risque de perte en capital ; les
          performances passées ne préjugent pas des performances futures. Les seuils, taux et règles
          mentionnés sont ceux connus à la date de publication et peuvent évoluer : vérifiez les
          sources officielles et les documents du produit avant toute décision.
        </em>
      </p>
    </>
  );
}
