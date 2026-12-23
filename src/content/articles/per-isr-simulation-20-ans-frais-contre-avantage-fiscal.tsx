import type { ArticleMeta } from "../article-types";
import { LienArticle } from "./lien";
import { FaqArticle } from "./faq";

export const meta: ArticleMeta = {
  slug: "per-isr-simulation-20-ans-frais-contre-avantage-fiscal",
  title:
    "PER ISR : sur 20 ans, un écart de frais peut absorber près de la moitié de l'avantage fiscal",
  excerpt:
    "Simulation chiffrée d'un PER responsable sur 20 ans : économie d'impôt à l'entrée, fiscalité à la sortie, poids des frais et pièges de la gestion pilotée « responsable ».",
  readingTime: "17 min",
  category: "Enveloppes",
  date: "2026-12-22",
  tags: ["PER", "ISR", "simulation", "frais", "fiscalité", "gestion pilotée"],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Un PER ISR est-il rentable si je suis imposé à 30 % ?",
      a: "Souvent oui sur le papier, mais le gain dépend de votre tranche à la retraite et des frais du contrat. L'économie d'impôt à l'entrée est un report : les sommes déduites seront imposées à la sortie. L'avantage net correspond à l'écart entre votre tranche d'aujourd'hui et celle de demain, diminué du coût des frais.",
    },
    {
      q: "Quel est le plafond de déduction d'un PER en 2026 ?",
      a: "Pour les salariés, le plafond annuel est de 10 % des revenus professionnels de l'année précédente, dans la limite de 10 % de 8 plafonds annuels de la sécurité sociale, avec un minimum de 10 % d'un plafond. Sur la base du plafond 2025 (47 100 €), cela donne un maximum d'environ 37 680 € et un minimum d'environ 4 710 € : service-public.gouv.fr affiche de son côté un maximum de 38 448 €, qui correspond au plafond de la sécurité sociale de 2026. Le montant qui fait foi est celui de votre avis d'imposition, reports inclus.",
    },
    {
      q: "Que se passe-t-il si mes versements sont plus élevés que mon plafond ?",
      a: "La fraction excédentaire n'est pas déductible de votre revenu imposable. Vous pouvez cependant utiliser vos plafonds non utilisés des années précédentes : ils sont reportables trois ans pour ceux constitués jusqu'en 2025, cinq ans à partir de ceux de 2026. Vérifiez sur l'avis d'impôt le montant disponible avant de verser.",
    },
    {
      q: "Peut-on récupérer son PER avant la retraite ?",
      a: "Seulement dans les cas prévus par la loi : achat de la résidence principale (hors versements obligatoires), décès du conjoint ou du partenaire de Pacs, invalidité, surendettement, fin des droits au chômage, cessation d'activité non salariée après liquidation judiciaire. Les modalités de sortie sont décrites sur service-public.gouv.fr.",
    },
    {
      q: "Combien coûte un transfert vers un autre PER ?",
      a: "Les frais de transfert sont plafonnés à 1 % de l'épargne accumulée pendant les cinq premières années et sont supprimés au-delà. Le gestionnaire dispose d'un délai maximal pour transférer les fonds, de l'ordre de deux à trois mois selon les textes ; ce délai est à confirmer au moment de la demande.",
    },
    {
      q: "Un PER ISR protège-t-il mieux mon capital qu'un PER classique ?",
      a: "Non. Le caractère responsable d'un support ne réduit pas son risque de marché. La gestion pilotée à horizon réduit progressivement la part risquée à l'approche de la retraite, qu'elle soit responsable ou non, mais ne garantit pas le capital, comme le rappelle l'AMF.",
    },
    {
      q: "Peut-on avoir un PER ISR sans fonds en euros ?",
      a: "Oui. Un PER ouvert sous forme de compte-titres ne comporte pas de fonds en euros. Il permet de détenir des fonds et des ETF, sans garantie en capital, et n'offre pas la clause bénéficiaire de l'assurance. Les deux formes se comparent point par point dans notre guide d'achat.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> un PER « responsable » vous fait économiser de l'impôt
          aujourd'hui et vous en demandera demain. Dans notre simulation, 3 000 € versés chaque
          année pendant 20 ans, par un contribuable imposé à 30 %, génèrent environ 18 000 €
          d'économie d'impôt, dont 11 400 € de gain net si l'on est imposé à 11 % à la retraite. Or
          l'écart de frais entre un PER sobre et un PER cher, à gestion identique, représente à lui
          seul environ 7 500 € d'épargne en moins, soit environ 5 200 € après impôt sur les gains :
          près de la moitié de cet avantage. Avant de comparer des logos de label, additionnez donc
          les frais, vérifiez le contenu réel de la gestion pilotée et demandez la composition de la
          poche non cotée. Les unités de compte présentent un risque de perte en capital, et
          l'épargne est bloquée jusqu'à la retraite hors cas légaux.
        </p>
      </div>

      <p>
        Le plan d'épargne retraite est vendu sur un argument : « vous économisez de l'impôt ». C'est
        exact, et c'est insuffisant. Ce que l'on vous économise à l'entrée, on vous le reprend en
        partie à la sortie, et entre les deux, vingt ans de frais prélèvent leur part. Ajoutez le
        mot « responsable » sur la brochure et la discussion se déplace vers la sélection des fonds,
        alors que le coût du contrat décide souvent de l'issue.
      </p>
      <p>
        Le PER est une enveloppe de long terme : les versements volontaires sont déductibles du
        revenu imposable dans la limite d'un plafond, l'épargne est bloquée jusqu'à la retraite sauf
        exceptions, et la sortie se fait en capital, en rente ou de façon mixte, comme le détaille{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        . L'investissement socialement responsable (ISR) désigne une sélection des entreprises
        financées selon des critères environnementaux, sociaux et de gouvernance. Un « PER ISR »
        n'est pas une catégorie officielle : c'est un PER dont tout ou partie des supports sont
        labellisés ou classés Article 8 ou 9.
      </p>
      <p>
        Cet article ne vous dit pas quel contrat souscrire et ne cite aucun produit. Il pose une
        simulation, montre ce que les frais font à l'avantage fiscal, décrit les pièges propres à la
        gestion pilotée « responsable » et indique quoi demander avant de signer. Le parcours
        complet de souscription est dans{" "}
        <LienArticle slug="guide-achat-per-isr">notre guide d'achat du PER ISR</LienArticle>.
      </p>

      <h2>L'avantage fiscal d'un PER : combien, exactement ?</h2>
      <p>
        L'économie d'impôt à l'entrée est le produit de votre versement par votre tranche marginale
        d'imposition. Elle est automatique, immédiate et visible sur l'avis d'imposition de l'année
        suivante. Elle n'est pas une exonération : c'est un report.
      </p>
      <table>
        <thead>
          <tr>
            <th>Tranche marginale</th>
            <th>Économie pour 3 000 € versés</th>
            <th>Effort réel</th>
            <th>Sur 20 ans (3 000 €/an)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>11 %</td>
            <td>330 €</td>
            <td>2 670 €</td>
            <td>6 600 € d'économie</td>
          </tr>
          <tr>
            <td>30 %</td>
            <td>900 €</td>
            <td>2 100 €</td>
            <td>18 000 € d'économie</td>
          </tr>
          <tr>
            <td>41 %</td>
            <td>1 230 €</td>
            <td>1 770 €</td>
            <td>24 600 € d'économie</td>
          </tr>
          <tr>
            <td>45 %</td>
            <td>1 350 €</td>
            <td>1 650 €</td>
            <td>27 000 € d'économie</td>
          </tr>
        </tbody>
      </table>
      <p>
        Calcul purement arithmétique, qui suppose que chaque versement tient dans votre plafond et
        ne vous fait pas changer de tranche. Ce plafond, pour un salarié, est de 10 % de vos revenus
        professionnels de l'année précédente, plafonné à 10 % de huit fois le plafond annuel de la
        sécurité sociale (soit environ 37 680 € avec le plafond de 47 100 € de 2025), avec un
        minimum d'environ 4 710 €. Votre avis d'imposition indique le montant exact disponible,
        plafonds non utilisés des années précédentes inclus. Depuis le 1er janvier 2026, les
        versements effectués à compter de 70 ans ne sont plus déductibles, d'après{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/actualites/A18841"
          target="_blank"
          rel="noreferrer"
        >
          la présentation de la loi de finances pour 2026
        </a>
        .
      </p>

      <h2>Simulation : 3 000 € par an pendant 20 ans, deux PER, une même gestion</h2>
      <p>
        Hypothèses. Vous versez 3 000 € à la fin de chaque année pendant 20 ans, soit 60 000 €
        versés. Les deux PER investissent selon une gestion pilotée identique, dont le rendement
        brut avant frais serait de 4 % par an. Ce chiffre est une hypothèse d'école, pas une
        prévision. Le PER A cumule 1,2 % de frais annuels, tous niveaux confondus ; le PER B en
        cumule 2,2 % (frais du contrat, frais des supports, option de gestion pilotée). Aucun frais
        sur versement dans les deux cas pour isoler l'effet des frais courants.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poste</th>
            <th>PER A</th>
            <th>PER B</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Versements cumulés</td>
            <td>60 000 €</td>
            <td>60 000 €</td>
          </tr>
          <tr>
            <td>Frais annuels cumulés</td>
            <td>1,2 %</td>
            <td>2,2 %</td>
          </tr>
          <tr>
            <td>Rendement net annuel</td>
            <td>2,8 %</td>
            <td>1,8 %</td>
          </tr>
          <tr>
            <td>
              <strong>Capital à 20 ans</strong>
            </td>
            <td>
              <strong>≈ 79 000 €</strong>
            </td>
            <td>
              <strong>≈ 71 500 €</strong>
            </td>
          </tr>
          <tr>
            <td>Écart dû aux frais</td>
            <td colSpan={2}>≈ 7 500 € en faveur du PER A</td>
          </tr>
        </tbody>
      </table>
      <p>
        Mettons maintenant cet écart en regard de l'avantage fiscal. À 30 % de tranche marginale à
        l'entrée, les 60 000 € versés sont déduits : 18 000 € d'impôt économisé. À la sortie, ces
        mêmes 60 000 € seront imposés au barème de l'impôt sur le revenu, comme le décrit
        service-public.gouv.fr. Si votre tranche à la retraite est de 11 %, cela représente 6 600 €.
        L'arbitrage de tranche vaut donc 18 000 − 6 600 = 11 400 €. L'écart de frais réduit les
        gains de 7 500 €, soit environ 5 200 € une fois déduits les 31,4 % qui auraient été prélevés
        sur ces gains : près de la moitié (45 %) de l'avantage fiscal.
      </p>
      <p>
        Trois réserves. D'abord, la sortie en capital en une seule fois peut vous faire monter de
        tranche l'année de la sortie : fractionner le retrait ou choisir la rente change le calcul.
        Ensuite, la part de gains est soumise au prélèvement forfaitaire unique et aux prélèvements
        sociaux : 31,4 % depuis le 1er janvier 2026 (12,8 % d'impôt et 18,6 % de prélèvements
        sociaux). Ces règles ont changé en 2026 et peuvent changer encore d'ici à votre sortie.
        Enfin, nous ignorons ici votre tranche à la retraite, qui est la variable décisive : si elle
        reste à 30 %, l'arbitrage s'annule et seule subsiste la question des frais.
      </p>
      <p>
        Le détail de ces arbitrages, ainsi que la manière de choisir un montant de versement, se
        trouvent dans{" "}
        <LienArticle slug="per-ethique-optimiser-retraite">
          notre article sur l'optimisation d'un PER éthique
        </LienArticle>
        , et le choix du mode de sortie dans{" "}
        <LienArticle slug="retraite-capital-ou-rente-per-ethique">
          sortie en capital ou en rente
        </LienArticle>
        .
      </p>

      <h2>La gestion pilotée « responsable » : ce qu'elle cache souvent</h2>
      <p>
        À défaut d'indication contraire, votre PER est placé en gestion pilotée à horizon retraite.
        C'est donc la grille de cette gestion, et non la gamme de fonds du contrat, qui détermine ce
        que votre argent finance. Quatre vérifications s'imposent, trop rarement faites.
      </p>
      <h3>Quelle part de la grille est réellement labellisée ?</h3>
      <p>
        « À dominante responsable » ne signifie pas 100 %. Demandez le pourcentage de fonds
        labellisés ISR, Greenfin ou classés Article 9, pour votre profil et votre horizon, puis
        vérifiez les fonds dans la{" "}
        <a
          href="https://www.lelabelisr.fr/comment-investir/fonds-labellises/"
          target="_blank"
          rel="noreferrer"
        >
          liste officielle des fonds labellisés ISR
        </a>
        . Une grille de 60 % d'actions ISR et de 40 % d'obligations classiques n'est pas une grille
        responsable à 100 %.
      </p>
      <h3>Que devient la grille à l'approche de la retraite ?</h3>
      <p>
        La gestion pilotée réduit progressivement la part risquée, au profit d'obligations, du
        monétaire ou du fonds en euros. Ces supports sont rarement labellisés. Un PER responsable à
        35 ans peut donc l'être beaucoup moins à 58 ans. L'
        <a
          href="https://www.amf-france.org/fr/espace-epargnants/actualites-mises-en-garde/plan-depargne-retraite-comprendre-la-gestion-pilotee-horizon"
          target="_blank"
          rel="noreferrer"
        >
          AMF explique ce mécanisme
        </a>{" "}
        et rappelle qu'il ne garantit pas le capital.
      </p>
      <h3>Quelle est la poche non cotée, et que contient-elle ?</h3>
      <p>
        Depuis l'arrêté du 1er juillet 2024, les grilles de gestion pilotée doivent comporter une
        part d'actifs non cotés, en capital-investissement notamment. Ces actifs sont moins
        liquides, plus difficiles à valoriser et leur information extra-financière est hétérogène.
        Demandez quels fonds la composent, leur classification SFDR et leurs frais.
      </p>
      <h3>Y a-t-il une couche de frais spécifique à l'option « responsable » ?</h3>
      <p>
        Certains contrats facturent une gestion pilotée responsable plus cher que la gestion pilotée
        standard. Comparez les deux, à contenu égal. Si l'option verte coûte 0,3 point de plus par
        an, elle réduit la valeur finale d'environ 3 % après 20 ans de versements annuels réguliers,
        et de près de 6 % pour une somme placée dès le départ : ce peut être justifié, à condition
        de savoir pourquoi.
      </p>

      <h2>Les autres pièges de lecture d'un PER « responsable »</h2>
      <ul>
        <li>
          <strong>L'argument « fonds labellisés disponibles ».</strong> Pour un PER individuel,
          aucune obligation légale de proposer des supports labellisés ne pèse sur le gestionnaire,
          selon les textes que nous avons consultés ; l'article L224-3 du Code monétaire et
          financier ne l'impose qu'aux PER d'entreprise. Une gamme responsable relève donc d'un
          choix commercial, à vérifier contrat par contrat.
        </li>
        <li>
          <strong>Le PER d'entreprise ignoré.</strong> Si votre employeur propose un PER collectif
          avec abondement, cet abondement est un gain que nul contrat individuel ne reproduit :
          commencez par là, et voyez{" "}
          <LienArticle slug="epargne-salariale-solidaire-isr-pee-per-collectif">
            l'épargne salariale solidaire et ISR
          </LienArticle>
          .
        </li>
        <li>
          <strong>L'argument « déduction avant le 31 décembre ».</strong> Verser en urgence sur un
          contrat mal choisi pour gagner une année de déduction est une erreur classique. Le gain
          d'une année de déduction se retrouve : un contrat inadapté, lui, se paie pendant vingt
          ans.
        </li>
        <li>
          <strong>La confusion entre SFDR et label.</strong> Une classification Article 8 est
          déclarée par la société de gestion. Le cadre est en cours de refonte : le 19 novembre
          2026, le Conseil et le Parlement européens ont trouvé un accord provisoire pour remplacer
          les Articles 8 et 9 par trois catégories de produits ; le texte doit encore être adopté
          formellement et s'appliquera deux ans après sa publication.{" "}
          <LienArticle slug="sfdr-refonte-et-regles-esma-noms-de-fonds-ce-qui-change">
            Notre article sur la refonte de SFDR
          </LienArticle>{" "}
          détaille ces évolutions.
        </li>
      </ul>

      <h2>Quand le PER n'est pas le bon outil</h2>
      <p>
        Si votre tranche d'imposition est de 0 % ou de 11 %, l'économie à l'entrée est faible ou
        nulle, alors que l'épargne reste bloquée. Si vous n'avez pas de réserve de précaution, un
        PER crée un risque de liquidité. Si votre horizon est inférieur à dix ans, les frais ont
        moins de temps pour être amortis. Dans ces cas, une assurance vie investie en supports
        labellisés ou un PEA conviennent souvent mieux. La comparaison point par point figure dans{" "}
        <LienArticle slug="per-vs-assurance-vie-isr">PER ou assurance vie ISR</LienArticle>, et un
        plan plus large dans{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          quelle enveloppe pour un investissement éthique
        </LienArticle>
        .
      </p>
      <p>
        Un autre cas mérite d'être signalé : le PER comme outil de transmission. Souscrit sous forme
        d'assurance, il permet de désigner des bénéficiaires, et sa fiscalité au décès diffère de
        celle d'une sortie à la retraite. Ce point est traité dans{" "}
        <LienArticle slug="per-protection-familiale">
          notre article sur la protection familiale offerte par le PER
        </LienArticle>
        .
      </p>

      <h2>Que demander avant de verser le premier euro ?</h2>
      <ol>
        <li>
          Le tableau complet des frais, à lire sur les quatre niveaux : versements, gestion du
          contrat, supports, options. Demandez la version applicable à votre profil.
        </li>
        <li>
          La grille de gestion pilotée pour votre âge, avec le pourcentage de fonds labellisés.
        </li>
        <li>
          La composition de la poche non cotée et le nom des fonds, pour vérifier leur
          classification et leur méthode de valorisation.
        </li>
        <li>
          Les conditions de transfert : frais plafonnés à 1 % pendant cinq ans puis supprimés, délai
          d'exécution, et pièces demandées.
        </li>
        <li>
          Le délai de renonciation de 30 jours calendaires pour un PER d'assurance, et son point de
          départ.
        </li>
        <li>
          Le calcul de votre propre plafond sur l'avis d'imposition, et la prise en compte d'un
          éventuel PER d'entreprise.
        </li>
      </ol>
      <p>
        Si vous hésitez entre plusieurs contrats, la grille des critères détaillés est dans{" "}
        <LienArticle slug="quel-per-choisir-investir-ethique-criteres">
          quel PER choisir pour investir de façon éthique
        </LienArticle>
        , et les questions à poser à un intermédiaire dans{" "}
        <LienArticle slug="comment-choisir-conseiller-investissement-ethique-questions">
          comment choisir un conseiller en investissement éthique
        </LienArticle>
        .
      </p>

      <h2>
        Versements programmés, ponctuels, sans déduction : trois choix qui changent le résultat
      </h2>
      <p>
        La simulation suppose un versement annuel régulier. En pratique, trois décisions modifient
        le résultat, et elles se prennent bien après le choix du contrat.
      </p>
      <p>
        <strong>Programmer ou verser en une fois.</strong> Un versement mensuel lisse le prix
        d'entrée sur les marchés et évite de verser sous la pression du 31 décembre. À l'inverse, un
        versement unique en début d'année investit plus longtemps, ce qui est favorable si les
        marchés progressent et défavorable dans le cas contraire : aucune des deux méthodes ne
        domine de façon certaine. Le point décisif est le contrôle de votre plafond : un versement
        programmé qui dépasse votre plafond disponible n'apporte aucune déduction sur la fraction
        excédentaire.
      </p>
      <p>
        <strong>Déduire ou renoncer à la déduction.</strong> Pour chaque versement volontaire, vous
        indiquez à votre gestionnaire si vous choisissez la déduction. Si vous y renoncez, vous
        bénéficiez d'une fiscalité atténuée à la sortie, comme le précise service-public.gouv.fr :
        le capital correspondant aux versements non déduits n'est alors pas imposé au barème. Cette
        option se justifie surtout si votre tranche est basse aujourd'hui et plus élevée demain.
        Elle est irréversible versement par versement : décidez-la avec le calcul de vos tranches
        futures.
      </p>
      <p>
        <strong>Rente ou capital.</strong> La rente viagère est imposée selon un régime propre,
        différent de la sortie en capital, et elle protège du risque de longévité en échange de la
        perte du capital transmissible. La question se prépare des années à l'avance, car elle
        oriente la composition de la grille de gestion pilotée. Pour une vue d'ensemble de
        l'optimisation avant la retraite, voyez aussi{" "}
        <LienArticle slug="preparer-retraite-epargne-alignee-valeurs">
          préparer sa retraite avec une épargne alignée sur ses valeurs
        </LienArticle>
        .
      </p>

      <h2>Vos questions sur le coût et la fiscalité d'un PER responsable</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Un PER se juge sur vingt ans, pas sur sa déduction de l'année</h2>
      <p>
        L'essentiel tient en trois points. L'avantage fiscal d'un PER est un report dont le gain net
        dépend de l'écart entre votre tranche d'aujourd'hui et celle de demain. Les frais sont la
        variable que vous maîtrisez, et ils peuvent absorber une large part de cet avantage. Le
        caractère responsable se vérifie dans la grille réelle de gestion pilotée, pas dans le nom
        du contrat.
      </p>
      <p>
        Ne pas faire ce travail coûte discrètement : un contrat trop cher se paie chaque année, sans
        facture, sur une épargne que vous ne pouvez pas retirer.
      </p>
      <p>
        La prochaine étape est simple : refaites le tableau de simulation avec vos chiffres, deux
        contrats et vos propres frais, puis lisez{" "}
        <LienArticle slug="guide-achat-per-isr">le guide d'achat</LienArticle> pour la souscription.
        EXP Capital, mandataire d'intermédiaire d'assurance immatriculé à l'Orias sous le n°
        25005915, peut relire une proposition de PER à partir de vos documents : vous pouvez{" "}
        <a href="/contact">prendre rendez-vous</a> ; les conditions d'intervention figurent sur la
        page <a href="/tarifs">tarifs</a>.
      </p>
    </>
  );
}
