import type { ArticleMeta } from "../article-types";
import { LienArticle } from "./lien";
import { FaqArticle } from "./faq";

export const meta: ArticleMeta = {
  slug: "epargne-solidaire-combien-va-vraiment-aux-projets-cas-10000-euros",
  title:
    "Épargne solidaire : sur 10 000 €, combien finance réellement des projets solidaires, et à quel coût ?",
  excerpt:
    "Cas chiffré de 10 000 € placés en fonds solidaire, en livret de partage ou en don direct : part réellement mobilisée, coût de la poche solidaire, fiscalité, pièges de l'étiquette Finansol et points à vérifier.",
  readingTime: "16 min",
  category: "Enveloppes",
  date: "2026-12-22",
  tags: [
    "épargne solidaire",
    "Finansol",
    "fonds 90/10",
    "livret solidaire",
    "coût",
    "don",
    "greenwashing",
  ],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Que finance exactement un fonds solidaire dit « 90/10 » ?",
      a: "L'essentiel de l'encours est investi comme un fonds classique, et une part limitée, de 5 à 15 % depuis que le plafond de 10 % a été relevé, est investie dans des entreprises solidaires non cotées, souvent agréées ESUS (entreprise solidaire d'utilité sociale). Il ne s'agit pas d'un don : l'argent est investi en titres ou en prêts, que l'entreprise doit en principe rembourser ou rémunérer. La part constatée figure dans le reporting du fonds.",
    },
    {
      q: "Que signifie le label Finansol ?",
      a: "Le label Finansol, géré par l'association FAIR, atteste qu'un produit d'épargne présente des garanties de solidarité et de transparence, après examen par un comité indépendant. Il ne garantit ni le rendement, ni le capital, ni la qualité de gestion du reste du portefeuille. La liste des produits labellisés est publique sur le site de FAIR.",
    },
    {
      q: "Un livret solidaire garantit-il mon capital ?",
      a: "Pour un livret bancaire réglementé ou assimilé, le capital et les intérêts restent acquis dans les conditions du produit ; la partie solidaire consiste à reverser une partie des intérêts sous forme de dons, ou à flécher les encours vers des financements solidaires. Vérifiez dans la notice si le produit est réglementé, quel est le plafond, et quelle fraction des intérêts est effectivement reversée.",
    },
    {
      q: "Peut-on déduire quelque chose de l'impôt ?",
      a: "Les dons à des organismes d'intérêt général ouvrent droit à une réduction d'impôt, de 66 % des sommes versées dans la limite de 20 % du revenu imposable, avec des règles particulières pour l'aide aux personnes en difficulté. Les taux et plafonds sont à vérifier sur service-public.gouv.fr, car ils changent. Un fonds solidaire, lui, suit la fiscalité de son enveloppe ; certains placements non cotés en titres solidaires ont leur propre régime, à vérifier.",
    },
    {
      q: "Peut-on perdre de l'argent en épargne solidaire ?",
      a: "Oui, pour les fonds. La part cotée est exposée aux marchés comme tout fonds, et la part solidaire non cotée comporte un risque de défaut et de liquidité : les titres solidaires sont difficiles à revendre. Les livrets solidaires bénéficient en revanche des garanties du livret.",
    },
    {
      q: "Dans quelle enveloppe détenir un fonds solidaire ?",
      a: "Selon votre objectif : en assurance vie pour un horizon long et une transmission, en PER pour la retraite, en épargne salariale si votre entreprise en propose, en compte-titres sinon. Les frais du contrat s'ajoutent à ceux du fonds. Notre guide d'achat détaille les arbitrages.",
    },
    {
      q: "La part solidaire est-elle la même dans tous les fonds ?",
      a: "Non. Elle varie selon le produit, le régime juridique et la gestion, et elle fluctue d'un reporting à l'autre. Les études de FAIR sur les produits labellisés montrent des moyennes de quelques points de pourcentage de l'encours ; les valeurs précises sont à vérifier dans le dernier rapport publié.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> placer 10 000 € dans un fonds solidaire « 90/10 » ne finance
          pas 10 000 € de projets solidaires, mais en général quelques centaines d'euros : à 6 % de
          part solidaire constatée, environ 600 €. Le reste est investi comme un fonds classique, à
          des frais souvent plus élevés. Dans notre cas, la poche solidaire coûte environ 80 € par
          an de frais supplémentaires, soit 13 % par an des 600 € effectivement mobilisés. Un livret
          de partage fait un autre choix : le capital reste disponible, et seule une fraction des
          intérêts, de quelques dizaines d'euros, est reversée. Ces chiffres sont des illustrations,
          pas des promesses. Ce qui se vérifie, c'est la part constatée, le coût et la nature du
          support.
        </p>
      </div>

      <p>
        Vous voulez que votre épargne serve à quelque chose. Un produit estampillé « solidaire »,
        labellisé Finansol, vous plaît : il promet de financer l'emploi, le logement, l'insertion.
        La question qu'on ne vous pose pas, et qui décide de tout, est celle-ci : sur chaque euro
        placé, combien arrive réellement à un projet solidaire, et à quel prix ?
      </p>
      <p>
        L'épargne solidaire désigne l'ensemble des placements qui orientent une partie de l'argent,
        ou des intérêts, vers des organisations à finalité sociale ou environnementale. Selon les
        produits, cela passe par un investissement dans des entreprises solidaires (un fonds), par
        un don d'une partie des intérêts (un livret de partage), ou par un financement bancaire
        fléché. Le label Finansol, géré par l'association FAIR, signale les produits qui respectent
        des critères de solidarité et de transparence ; il ne dit rien du rendement ni de la gestion
        du reste du portefeuille.
      </p>
      <p>
        Nous ne recommandons aucun produit nommé. Cet article décompose un cas de 10 000 € pour
        chiffrer ce que l'on mobilise et ce que cela coûte, puis liste les pièges de lecture. Pour
        les étapes d'achat, reportez-vous à{" "}
        <LienArticle slug="guide-achat-epargne-solidaire-finansol">
          notre guide d'achat de l'épargne solidaire
        </LienArticle>
        .
      </p>

      <h2>Trois façons de « placer solidaire », trois mécanismes différents</h2>
      <p>
        Sous le même mot, des mécaniques opposées. Les confondre est la première source de
        déception.
      </p>
      <table>
        <thead>
          <tr>
            <th>Mécanisme</th>
            <th>Ce qui est mobilisé</th>
            <th>Capital</th>
            <th>Ce que vous finançez</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Fonds 90/10</strong>
            </td>
            <td>Une part limitée de l'encours, investie en titres d'entreprises solidaires</td>
            <td>Non garanti ; risque de perte</td>
            <td>Un investissement, remboursable ou rémunéré, dans des structures solidaires</td>
          </tr>
          <tr>
            <td>
              <strong>Livret de partage</strong>
            </td>
            <td>Une fraction des intérêts, reversée sous forme de dons</td>
            <td>Selon le produit, garanti dans les conditions du livret</td>
            <td>Des dons à des associations</td>
          </tr>
          <tr>
            <td>
              <strong>Livret ou dépôt à financement fléché</strong>
            </td>
            <td>Le dépôt est employé à des financements solidaires par la banque</td>
            <td>Selon le produit</td>
            <td>Des prêts à des structures solidaires</td>
          </tr>
          <tr>
            <td>
              <strong>Don direct</strong>
            </td>
            <td>La totalité de la somme versée</td>
            <td>Sans objet : l'argent est donné</td>
            <td>Un organisme de votre choix ; réduction d'impôt possible</td>
          </tr>
        </tbody>
      </table>
      <p>
        L'argent d'un fonds 90/10 n'est donc pas donné, il est investi. C'est à la fois sa force
        (l'argent peut revenir et servir de nouveau) et sa limite (le risque existe et le montant
        mobilisé est faible). Pour comprendre l'architecture 90/10 et les livrets, lisez{" "}
        <LienArticle slug="placement-ethique-solidaire-fonds-90-10-livrets">
          notre article sur les fonds 90/10 et les livrets solidaires
        </LienArticle>{" "}
        et{" "}
        <LienArticle slug="livrets-epargne-solidaire-alternative-livret-a">
          celui sur les livrets solidaires comme alternative au Livret A
        </LienArticle>
        .
      </p>

      <h2>Cas chiffré : 10 000 € placés de trois façons</h2>
      <p>
        Hypothèses illustratives, à adapter avec les documents du produit que vous regardez. Fonds
        solidaire : part solidaire constatée de 6 %, frais courants de 1,6 % par an, contre 0,8 %
        pour un fonds comparable sans poche solidaire. Livret de partage : taux de 2,5 %, don de 25
        % des intérêts. Aucun de ces chiffres n'est une prévision, et le taux d'un livret change
        avec le marché.
      </p>
      <table>
        <thead>
          <tr>
            <th>10 000 € placés</th>
            <th>Fonds 90/10</th>
            <th>Livret de partage</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Montant effectivement mobilisé pour des projets solidaires</td>
            <td>≈ 600 € investis (6 %), mobilisés en permanence</td>
            <td>≈ 62 € de dons par an (25 % de 250 € d'intérêts)</td>
          </tr>
          <tr>
            <td>Nature du flux</td>
            <td>Investissement, remboursable ou rémunéré</td>
            <td>Don, non récupérable</td>
          </tr>
          <tr>
            <td>Frais annuels sur 10 000 €</td>
            <td>≈ 160 € (1,6 %)</td>
            <td>Pas de frais de gestion au sens d'un fonds</td>
          </tr>
          <tr>
            <td>Surcoût imputable à la poche solidaire</td>
            <td>≈ 80 € par an (écart de 0,8 point avec un fonds comparable)</td>
            <td>≈ 62 € par an de revenu cédé</td>
          </tr>
          <tr>
            <td>Risque</td>
            <td>Perte en capital possible ; liquidité de la poche solidaire limitée</td>
            <td>Capital disponible selon les conditions du livret</td>
          </tr>
        </tbody>
      </table>
      <p>
        Ce tableau n'établit pas que l'un vaut mieux que l'autre. Il montre que la comparaison se
        fait sur des grandeurs différentes : un investissement de 600 € mobilisé en continu d'un
        côté, un don de 62 € chaque année de l'autre. Pour le fonds, le coût de la poche solidaire,
        environ 80 € par an pour 600 € mobilisés, représente 13 % par an du montant mobilisé. Ce
        calcul dépend entièrement de l'écart de frais que vous constaterez entre le fonds solidaire
        et un fonds comparable : si l'écart est nul, la poche solidaire est gratuite ; s'il est de
        1,5 point, elle coûte environ 25 % par an. Faites ce calcul avec les documents du produit.
      </p>
      <p>
        Une lecture complémentaire, honnête mais inconfortable : si votre objectif est de maximiser
        le montant affecté à des causes solidaires, un don direct est plus efficace que n'importe
        quel placement. La réduction d'impôt pour dons, de 66 % des sommes versées dans la limite de
        20 % du revenu imposable (taux et plafonds à vérifier sur{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F426"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        ), ramène le coût net d'un don de 100 € à environ 34 € pour un contribuable qui en
        bénéficie. Le placement solidaire répond à un autre objectif : faire travailler votre
        épargne dans un sens cohérent, en conservant la possibilité de récupérer votre argent.
      </p>

      <h2>Les pièges de lecture de l'épargne solidaire</h2>
      <h3>La part annoncée n'est pas la part constatée</h3>
      <p>
        La documentation affiche souvent une fourchette cible de part solidaire, alors que la part
        réelle varie à chaque reporting. Selon les études de l'association FAIR sur les produits
        labellisés, la moyenne observée se situe à quelques points de pourcentage de l'encours
        (notre guide d'achat cite 6,2 % à une date donnée). Demandez le dernier reporting,
        l'historique sur trois ans, et la politique de gestion des entrées et sorties qui peut
        diluer la part.
      </p>
      <h3>Le label Finansol n'est pas un label de gestion</h3>
      <p>
        Il atteste d'un niveau de solidarité et de transparence du produit. Il ne dit rien de ce que
        contient la partie non solidaire du fonds, 85 à 95 % de l'actif, ni de ses frais, ni de sa
        performance. Un fonds peut être labellisé Finansol et détenir des entreprises que vous ne
        souhaitez pas financer. Pour sa portée précise, lisez{" "}
        <LienArticle slug="label-finansol-finance-solidaire">
          notre article sur le label Finansol
        </LienArticle>
        .
      </p>
      <h3>La confusion avec l'ISR</h3>
      <p>
        Un fonds solidaire n'est pas nécessairement un fonds ISR, et réciproquement. Le Label ISR
        atteste d'une méthode de sélection ESG sur l'ensemble du portefeuille, le label Finansol
        d'une poche solidaire. Certains fonds portent les deux. Vérifiez la mention dans la{" "}
        <a
          href="https://www.lelabelisr.fr/comment-investir/fonds-labellises/"
          target="_blank"
          rel="noreferrer"
        >
          liste officielle des fonds labellisés ISR
        </a>{" "}
        et sur celle de FAIR, et consultez{" "}
        <LienArticle slug="isr-esg-impact-investing-differences">
          les différences entre ISR, ESG et impact
        </LienArticle>
        .
      </p>
      <h3>Une classification SFDR qui ne dit rien de la poche solidaire</h3>
      <p>
        Un fonds classé Article 8 ou 9 déclare une ambition de durabilité, sans lien nécessaire avec
        la part solidaire. Le cadre européen est en cours de réforme : le 19 novembre 2026, le
        Conseil et le Parlement européens ont trouvé un accord provisoire pour remplacer les
        Articles 8 et 9 par trois catégories de produits ; le texte doit encore être adopté
        formellement et s'appliquera deux ans après sa publication.{" "}
        <LienArticle slug="sfdr-article-8-ou-9-ce-que-ca-garantit">
          Ce que garantissent les Articles 8 et 9
        </LienArticle>{" "}
        décrit l'état actuel.
      </p>
      <h3>La liquidité de la poche solidaire</h3>
      <p>
        Les titres d'entreprises solidaires non cotées se revendent difficilement. Les gérants
        gèrent cette contrainte par des mécanismes de liquidité qui peuvent, en période de tension,
        limiter ou retarder des rachats. Lisez la section risque du prospectus.
      </p>

      <h2>Où détenir de l'épargne solidaire ?</h2>
      <p>
        L'enveloppe détermine la fiscalité et les frais supplémentaires. En assurance vie, un
        contrat multisupport doit proposer au moins une unité de compte solidaire : un minimum
        légal, qui ne garantit ni la qualité ni le coût du support. En épargne salariale, les plans
        d'entreprise proposent souvent un fonds solidaire, à vérifier dans le règlement du plan.
        Notre article sur{" "}
        <LienArticle slug="epargne-salariale-solidaire-isr-pee-per-collectif">
          l'épargne salariale solidaire et ISR
        </LienArticle>{" "}
        détaille ces plans. Pour le choix global,{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          quelle enveloppe pour un investissement éthique
        </LienArticle>
        , et pour les fiscalités comparées,{" "}
        <LienArticle slug="passer-epargne-isr-fiscalite-par-enveloppe">
          la fiscalité par enveloppe
        </LienArticle>
        .
      </p>
      <p>
        Les frais du contrat s'ajoutent à ceux du fonds. Un fonds solidaire à 1,6 % dans un contrat
        à 0,8 % coûte 2,4 % par an : le surcoût de la poche solidaire se calcule sur ce total.{" "}
        <LienArticle slug="assurance-vie-isr-frais-reels-combien-ca-coute">
          Notre article sur les frais réels d'une assurance vie ISR
        </LienArticle>{" "}
        détaille les couches à additionner.
      </p>

      <h2>Quand la solidarité passe par autre chose que le placement</h2>
      <p>
        Il existe d'autres voies, qui ne se substituent pas à un placement mais le complètent.
        L'investissement direct au capital d'entreprises solidaires ou coopératives, parfois assorti
        d'avantages fiscaux dont les taux et plafonds changent régulièrement : à vérifier au moment
        de l'opération. Le don, y compris la transmission de patrimoine à une structure, dont le
        régime est présenté dans{" "}
        <LienArticle slug="transmettre-patrimoine-engage-fonds-partage">
          transmettre un patrimoine engagé : fonds de partage
        </LienArticle>
        . Et l'engagement non financier, que nous ne chiffrons pas.
      </p>

      <h2>Les risques, résumés</h2>
      <ul>
        <li>
          <strong>Perte en capital</strong> sur les fonds solidaires, comme sur tout fonds.
        </li>
        <li>
          <strong>Illiquidité</strong> de la poche non cotée, avec des mécanismes de limitation des
          rachats possibles.
        </li>
        <li>
          <strong>Impact modeste</strong> : la part mobilisée reste limitée par construction.
        </li>
        <li>
          <strong>Risque de déception</strong> si l'on attend d'un placement l'effet d'un don.
        </li>
        <li>
          <strong>Risque d'étiquette</strong> : un label ou une classification ne remplace pas la
          lecture du reporting.
        </li>
      </ul>

      <h2>Pourquoi la part solidaire reste-t-elle aussi limitée ?</h2>
      <p>
        Trois raisons structurelles, qui ne relèvent d'aucune mauvaise volonté des gérants. Les
        entreprises solidaires sont peu nombreuses à émettre des titres, et leurs besoins en
        financement sont souvent modestes à l'échelle d'un fonds de plusieurs centaines de millions
        d'euros. Leurs titres ne sont pas cotés, ce qui impose de limiter leur poids pour pouvoir
        honorer les demandes de rachat. Enfin, leur risque est plus élevé et leur rendement plus
        incertain : le règlement d'un fonds ouvert au grand public ne peut pas y consacrer
        l'essentiel de l'actif.
      </p>
      <p>
        Il en résulte un équilibre : plus la collecte des produits solidaires augmente, plus la
        poche solidaire doit trouver de projets à financer, et plus le risque de dilution de la part
        constatée existe. Un fonds qui annonce une part cible élevée sans expliquer comment il la
        maintient mérite une question directe. Rien de tout cela ne rend ces produits inutiles : ils
        contribuent à structurer un financement que les circuits classiques n'assurent pas. Mais
        cela pose une limite à l'attente raisonnable : l'épargne solidaire oriente une fraction de
        votre argent, et ne transforme pas l'ensemble de votre épargne en projet à impact.
      </p>
      <h2>Lire un reporting solidaire : sept lignes à repérer</h2>
      <p>
        Le reporting annuel d'un fonds solidaire est le seul document qui dit ce qui s'est
        réellement passé. Sept informations méritent d'être relevées, et comparées d'une année sur
        l'autre.
      </p>
      <ol>
        <li>La part solidaire constatée à la clôture, comparée à la cible du produit.</li>
        <li>
          Le nombre de structures solidaires financées, et leur secteur (emploi, logement, énergie,
          santé).
        </li>
        <li>
          La part de ces investissements en capital et en prêts, qui ne comportent pas les mêmes
          risques.
        </li>
        <li>Les mouvements sur la poche solidaire : entrées, sorties, défauts, dépréciations.</li>
        <li>Les frais courants, à comparer à un fonds équivalent sans poche solidaire.</li>
        <li>La composition de la poche non solidaire et la politique ESG qui s'y applique.</li>
        <li>Les éventuelles mesures de gestion de la liquidité, comme des plafonds de rachat.</li>
      </ol>
      <p>
        Un produit qui ne publie pas ces informations de façon lisible ne permet pas de savoir où va
        l'argent, quelle que soit la qualité de son label. Gardez ces rapports comme vous gardez vos
        relevés : ils servent aussi à constater, des années plus tard, qu'une orientation a changé.
        Pour un cadre plus global sur la façon de choisir un accompagnement, voyez{" "}
        <LienArticle slug="bilan-patrimonial-investissement-ethique-rendez-vous">
          préparer un bilan patrimonial d'investissement éthique
        </LienArticle>
        .
      </p>

      <h2>Vos questions sur l'épargne solidaire</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Poser la bonne question : combien, et à quel prix ?</h2>
      <p>
        Trois idées à garder. La part solidaire d'un fonds 90/10 est limitée par construction, de
        l'ordre de quelques pour cent de l'encours. Elle a un coût que l'on peut chiffrer en
        comparant les frais à ceux d'un fonds équivalent. Et un livret de partage, un fonds et un
        don répondent à des objectifs différents, qu'il faut choisir en connaissance de cause.
      </p>
      <p>
        Ne pas poser la question, c'est risquer d'acheter une étiquette plutôt qu'un effet. La
        prochaine étape : demandez, pour deux produits, la part solidaire constatée sur trois ans,
        les frais courants et la liste des structures financées, puis suivez les étapes du{" "}
        <LienArticle slug="guide-achat-epargne-solidaire-finansol">guide d'achat</LienArticle>.
      </p>
      <p>
        EXP Capital, mandataire d'intermédiaire d'assurance immatriculé à l'Orias sous le n°
        25005915, peut relire une proposition à partir de vos documents : vous pouvez{" "}
        <a href="/contact">prendre rendez-vous</a> ; les conditions d'intervention figurent sur la
        page <a href="/tarifs">tarifs</a>.
      </p>
    </>
  );
}
