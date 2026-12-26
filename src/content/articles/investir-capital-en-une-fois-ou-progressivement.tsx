import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "investir-capital-en-une-fois-ou-progressivement",
  title: "Investir un capital en une fois ou progressivement ?",
  excerpt:
    "En une fois si l'horizon est long et la baisse supportable. Sinon, sur 6 à 12 mois : ce que le lissage protège, ce qu'il coûte, et comment décider.",
  readingTime: "20 min",
  category: "Conseil",
  date: "2026-12-26",
  tags: [
    "investissement progressif",
    "placer un capital",
    "assurance vie",
    "lissage",
    "fonds en euros",
    "allocation",
  ],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Est-il plus rentable d'investir en une fois ou en plusieurs fois ?",
      a: "En moyenne attendue, en une fois, dès lors que le placement choisi doit rapporter davantage que le support d'attente : chaque mois passé à attendre est un mois de ce surplus en moins. Sur une période donnée, le résultat peut s'inverser. Si le marché baisse pendant le lissage puis remonte, l'investissement progressif finit devant. Personne ne sait à l'avance dans quel cas vous serez.",
    },
    {
      q: "Sur combien de mois faut-il lisser un capital de 100 000 € ?",
      a: "Nous conseillons 6 à 12 mois, pour la seule part destinée aux actifs qui fluctuent. Le montant compte moins que cette part : 100 000 € dont 30 000 € en actions ne posent pas la même question que 100 000 € investis entièrement en actions. Au-delà de 18 mois, on reporte surtout la décision.",
    },
    {
      q: "Faut-il attendre une baisse des marchés pour investir ?",
      a: "Nous le déconseillons. Attendre une baisse suppose de fixer à l'avance le niveau qui déclenchera l'achat, puis d'acheter au moment où les nouvelles sont mauvaises. Sans règle écrite, l'attente se prolonge. Un calendrier à dates fixes achète pendant la baisse si elle survient, et investit quand même si elle ne vient pas.",
    },
    {
      q: "L'investissement progressif protège-t-il contre la perte en capital ?",
      a: "Non. Il réduit le montant exposé pendant les premiers mois, donc la perte possible sur cette période. Une fois la dernière tranche investie, votre capital est exposé comme s'il avait été placé d'un coup, à un prix d'achat moyen différent. Les unités de compte ne sont pas garanties.",
    },
    {
      q: "Les arbitrages du lissage sont-ils imposés en assurance vie ?",
      a: "Non. Un arbitrage déplace l'épargne à l'intérieur du contrat sans rachat, et les gains ne sont soumis à l'impôt sur le revenu qu'au rachat ou au dénouement. Le contrat peut en revanche facturer des frais d'arbitrage, et les prélèvements sociaux sont retenus chaque année sur les intérêts du fonds en euros.",
    },
    {
      q: "Puis-je arrêter un investissement progressif en cours de route ?",
      a: "En général oui : l'option se résilie comme elle se met en place, avec un délai de prise en compte fixé par le contrat. Lisez l'avenant avant de signer. Arrêter parce que le marché a baissé revient à renoncer aux achats les moins chers, c'est-à-dire à ce que le dispositif devait permettre.",
    },
    {
      q: "Où laisser une grosse somme en attendant de l'investir ?",
      a: "Sur un compte bancaire, la garantie des dépôts couvre 100 000 € par client et par établissement. Elle est relevée de 500 000 € pendant trois mois pour certaines sommes exceptionnelles, comme le prix de vente d'un logement ou une succession. Au-delà de ces limites, répartir entre établissements ou placer sans tarder la part destinée au fonds en euros réduit l'exposition à une seule banque.",
    },
    {
      q: "Le choix de fonds responsables change-t-il la réponse ?",
      a: "Non sur le principe : un fonds d'actions labellisé ISR monte et baisse avec les marchés comme un autre. Il faut seulement avoir choisi les supports avant de programmer le lissage, et vérifier que l'option automatique du contrat accepte les fonds labellisés que vous visez.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          Si votre horizon dépasse huit ans et que vous supportez de voir la part investie en
          actions perdre 30 % dès la première année sans vendre, investissez en une fois. Si cette
          perspective vous ferait vendre ou vous empêche de commencer, investissez par tranches
          mensuelles sur 6 à 12 mois, avec des dates fixées à l'avance. Le lissage réduit le risque
          d'avoir tout acheté juste avant une baisse, et le regret qui va avec. Il se paie par une
          partie du capital qui attend, et qui manque le rendement si le marché monte. La part
          destinée au fonds en euros n'a pas à être lissée.
        </p>
      </div>

      <p>
        La somme est arrivée sur votre compte : un bien vendu, un héritage, une prime, des années
        d'épargne laissées sur place. Vous savez qu'elle devrait être investie. Vous savez aussi
        qu'un versement fait la veille d'une chute de marché se voit sur le relevé pendant
        longtemps, et cette image suffit à repousser la décision d'un mois, puis d'un trimestre.
      </p>
      <p>
        L'investissement progressif (on dit aussi lissage, ou investissement programmé) consiste à
        placer une somme déjà disponible en plusieurs fois, selon un calendrier, au lieu de tout
        verser le même jour. Il ressemble aux versements mensuels de quelqu'un qui épargne sur son
        salaire, à une différence près : votre argent est déjà là, et ce qui n'est pas investi doit
        attendre quelque part.
      </p>

      <h2>Vaut-il mieux investir en une fois ou progressivement ?</h2>
      <p>
        Le calcul financier penche pour le versement unique. On achète des actions ou des
        obligations parce qu'on en attend, sur la durée, davantage que d'un placement sans
        fluctuation, en échange du risque pris. Si cette attente est fondée, chaque euro qui
        patiente sur un support d'attente renonce à l'écart entre les deux pendant le temps où il
        patiente. Sur un grand nombre de scénarios possibles, le versement immédiat arrive donc
        devant en moyenne.
      </p>
      <p>
        Une moyenne ne dit rien de l'année qui vous attend. Entre le jour de votre versement et les
        douze mois suivants, le marché peut monter, s'effondrer ou piétiner, et le classement des
        deux méthodes en dépend entièrement. Dans une{" "}
        <a
          href="https://www.amf-france.org/sites/default/files/private/2020-08/stimuler-linvestissement-de-long-terme-en-actions.pdf"
          target="_blank"
          rel="noreferrer"
        >
          étude publiée en 2017
        </a>
        , l'Autorité des marchés financiers (AMF) présente l'investissement programmé comme un moyen
        de limiter le risque de commencer un placement en actions au mauvais moment. Elle parle bien
        de risque, et ne promet pas un capital final plus élevé.
      </p>
      <table>
        <thead>
          <tr>
            <th>Ce qui compte pour vous</th>
            <th>En une fois</th>
            <th>Par tranches</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Résultat attendu en moyenne</td>
            <td>Plus élevé si le placement rapporte plus que le support d'attente</td>
            <td>Plus faible, à hauteur du rendement manqué</td>
          </tr>
          <tr>
            <td>Baisse dans les premiers mois</td>
            <td>Subie sur la totalité de la part investie</td>
            <td>Subie en partie ; les tranches suivantes achètent moins cher</td>
          </tr>
          <tr>
            <td>Hausse dans les premiers mois</td>
            <td>Captée en totalité</td>
            <td>Captée en partie ; les tranches suivantes achètent plus cher</td>
          </tr>
          <tr>
            <td>Prix d'achat</td>
            <td>Celui d'un seul jour</td>
            <td>Une moyenne sur la période choisie</td>
          </tr>
          <tr>
            <td>Après la dernière tranche</td>
            <td>Exposition complète</td>
            <td>Exposition complète, identique</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le lissage s'achète comme une assurance : on accepte de gagner un peu moins en moyenne pour
        réduire l'effet d'un très mauvais point d'entrée. L'échange se défend quand la personne qui
        investit supporterait mal d'avoir perdu beaucoup en quelques semaines. Il n'a pas d'intérêt
        pour celle qui ne regarderait pas son relevé avant l'an prochain.
      </p>

      <h2>Quelle part du capital faut-il lisser ?</h2>
      <p>
        Seulement celle qui ira sur des supports dont la valeur fluctue. La répartition se décide
        donc avant le calendrier. La première question qu'on pose devant une somme de ce type est
        simple : à quoi servira chaque partie, et quand ?
      </p>
      <p>
        Retirez d'abord ce qui ne sera pas investi à long terme : la réserve pour les imprévus,
        l'impôt à venir sur la vente ou la succession s'il n'est pas déjà payé, les travaux ou
        l'achat prévus dans les trois ans. Ces montants restent disponibles et n'entrent pas dans le
        calcul. Ce qui reste se partage entre des supports qui n'ont pas la même réaction au temps.
      </p>
      <table>
        <thead>
          <tr>
            <th>Destination</th>
            <th>Lisser a-t-il un sens ?</th>
            <th>Pourquoi</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fonds en euros</td>
            <td>Non</td>
            <td>
              Le capital est garanti par l'assureur : il n'y a pas de mauvais jour d'entrée à
              redouter
            </td>
          </tr>
          <tr>
            <td>Fonds d'actions, ETF actions</td>
            <td>Oui, c'est le cas où la question se pose</td>
            <td>Les variations peuvent être fortes et rapides</td>
          </tr>
          <tr>
            <td>Fonds obligataires et diversifiés</td>
            <td>Selon leur niveau de risque</td>
            <td>
              Lisez l'indicateur de risque du document d'informations clés (DIC), noté de 1 à 7
            </td>
          </tr>
          <tr>
            <td>SCPI et autres supports immobiliers</td>
            <td>Peu</td>
            <td>
              Le prix de la part est fixé périodiquement, les frais d'entrée sont élevés et le délai
              de jouissance retarde les revenus : le choix du support et la durée de détention
              pèsent davantage que le jour d'achat
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Prenons un exemple pédagogique : 200 000 € issus d'une vente, dont 30 000 € gardés
        disponibles. Sur les 170 000 € à placer, la répartition retenue affecte 90 000 € au fonds en
        euros, 20 000 € à l'immobilier et 60 000 € à des fonds d'actions. La question du « tout d'un
        coup » porte sur 60 000 €, soit moins du tiers de la somme de départ. Une baisse
        hypothétique de 30 % sur les actions représenterait 18 000 € : c'est ce chiffre-là qu'il
        faut regarder en face, plutôt que les 200 000 €.
      </p>
      <p>
        Le montant total change les supports accessibles et les points de vigilance, que nous
        passons en revue dans{" "}
        <LienArticle slug="ou-placer-argent-facon-ethique-montant">
          nos repères par palier de capital
        </LienArticle>
        . L'immobilier suit ses propres règles de frais et de revente : ne le traitez pas comme un
        fonds qu'on achète en douze fois.
      </p>

      <h2>Où placer l'argent en attendant qu'il soit investi ?</h2>
      <p>
        Sur un support à faible fluctuation, de préférence dans l'enveloppe où il sera investi. En
        assurance vie, on verse en général la totalité sur le contrat, sur le fonds en euros ou sur
        un support monétaire, puis des arbitrages transfèrent une tranche à date fixe vers les
        unités de compte.
      </p>
      <table>
        <thead>
          <tr>
            <th>Lieu d'attente</th>
            <th>Ce qu'il rapporte</th>
            <th>Ce qu'il coûte ou risque</th>
            <th>Point à vérifier</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Compte courant</td>
            <td>Rien, sauf offre de la banque</td>
            <td>Exposition à une seule banque au-delà du plafond garanti</td>
            <td>Date d'arrivée des fonds et montant par établissement</td>
          </tr>
          <tr>
            <td>Livret A et LDDS</td>
            <td>Un taux réglementé, net d'impôt</td>
            <td>Plafonds vite atteints avec un gros capital</td>
            <td>Le taux en vigueur</td>
          </tr>
          <tr>
            <td>Fonds en euros du contrat</td>
            <td>Le taux servi par l'assureur, connu après la fin de l'année</td>
            <td>Frais de gestion ; prélèvements sociaux sur les intérêts</td>
            <td>
              Les sorties vers les unités de compte sont-elles libres ? Les intérêts sont-ils servis
              au prorata en cas de sortie en cours d'année ?
            </td>
          </tr>
          <tr>
            <td>Support monétaire en unité de compte</td>
            <td>Un rendement proche des taux à court terme, moins les frais</td>
            <td>Aucune garantie en capital ; la valeur de la part peut reculer</td>
            <td>Frais courants du fonds, ajoutés aux frais du contrat</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le Livret A est rémunéré à 1,7 % depuis le 1<sup>er</sup> août 2026 (
        <a
          href="https://www.service-public.gouv.fr/particuliers/actualites/A18000"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        ). Pour le fonds en euros et le support monétaire, seuls les documents de votre contrat
        comptent. Un support monétaire dont le rendement ne couvre pas les frais de gestion du
        contrat fait perdre un peu d'argent pendant l'attente. En assurance vie, une unité de compte
        garantit un nombre de parts et pas leur valeur (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        ) : cela vaut aussi pour le monétaire.
      </p>

      <h3>Une grosse somme sur un compte n'est garantie que jusqu'à un certain montant</h3>
      <p>
        La garantie des dépôts couvre 100 000 € par client et par établissement. Ce plafond est
        relevé de 500 000 € pendant les trois mois qui suivent l'encaissement de certaines sommes
        exceptionnelles : vente d'un bien d'habitation, succession, legs, donation, prestation
        compensatoire, indemnité de rupture du contrat de travail, notamment. Le{" "}
        <a
          href="https://www.garantiedesdepots.fr/fr/plaquette-explicative-la-protection-de-votre-argent-en-cas-de-defaillance-de-votre-etablissement"
          target="_blank"
          rel="noreferrer"
        >
          Fonds de garantie des dépôts et de résolution
        </a>{" "}
        en donne la liste. Une épargne accumulée au fil des ans n'y figure pas. Passé les trois
        mois, le plafond ordinaire s'applique de nouveau : c'est une date à noter dès l'arrivée des
        fonds.
      </p>
      <p>
        L'assurance vie ne relève pas de cette garantie. En cas de défaillance de l'assureur, le
        Fonds de garantie des assurances de personnes intervient dans la limite de 70 000 € de
        provisions par assuré et par assureur (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006821576"
          target="_blank"
          rel="noreferrer"
        >
          article R. 423-7 du Code des assurances
        </a>
        ). Pour un capital élevé, répartir entre deux assureurs se regarde.
      </p>

      <h2>Sur combien de mois lisser un capital ?</h2>
      <p>
        Nous conseillons 6 à 12 mois, en tranches mensuelles égales, la première investie tout de
        suite. Aucune durée n'est optimale en théorie ; celle-ci laisse le temps de traverser des
        mois différents sans repousser l'investissement à un horizon qui n'a plus de rapport avec la
        décision prise.
      </p>
      <p>
        La durée affichée trompe un peu. Avec des mensualités égales et une première tranche
        immédiate, un euro attend en moyenne la moitié de la période, moins un demi-mois.
      </p>
      <table>
        <thead>
          <tr>
            <th>Durée du lissage</th>
            <th>Attente moyenne d'un euro</th>
            <th>Part du capital non investie, en moyenne sur la période</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>6 mois</td>
            <td>2,5 mois</td>
            <td>Environ 42 %</td>
          </tr>
          <tr>
            <td>12 mois</td>
            <td>5,5 mois</td>
            <td>Environ 46 %</td>
          </tr>
          <tr>
            <td>24 mois</td>
            <td>11,5 mois</td>
            <td>Environ 48 %</td>
          </tr>
          <tr>
            <td>36 mois</td>
            <td>17,5 mois</td>
            <td>Environ 49 %</td>
          </tr>
        </tbody>
      </table>
      <p>
        Lisser sur trois ans revient à n'avoir en moyenne que la moitié de la somme investie pendant
        trois ans. Celui qui pense avoir choisi une allocation dynamique vit, sur toute cette
        période, avec une allocation bien plus prudente. Au-delà de 18 mois, à notre avis, on
        n'investit plus, on reporte : si un tel délai paraît nécessaire, la part d'actions prévue
        est sans doute trop élevée.
      </p>
      <p>
        La fréquence compte peu. Douze tranches mensuelles ou quatre tranches trimestrielles donnent
        des résultats voisins en principe ; le mensuel répartit les dates d'achat plus finement et
        coûte davantage seulement si chaque arbitrage est facturé avec un minimum forfaitaire. Deux
        variantes méritent d'être connues. On peut investir la moitié immédiatement et lisser le
        reste, ce qui divise à peu près par deux le coût comme la protection. On peut aussi écrire
        une règle d'accélération : si le support recule de 15 % sous son niveau de départ, la
        tranche suivante est doublée. Cette règle n'a de valeur qu'écrite avant le premier
        versement, et aucun seuil n'est meilleur qu'un autre par nature.
      </p>

      <h2>Que donnent les deux méthodes si le marché monte, chute ou stagne ?</h2>
      <p>
        Voici trois trajectoires fictives, construites pour montrer le mécanisme. Elles ne décrivent
        aucun marché ni aucune période passée, et leur fréquence d'apparition est inconnue.
      </p>
      <p>
        Les hypothèses : 120 000 € destinés à un support fluctuant ; un indice fictif partant de 100
        ; trois méthodes comparées au bout de douze mois (tout investir au départ, douze tranches de
        10 000 € au début de chaque mois, ou 60 000 € au départ puis douze tranches de 5 000 €, la
        première le même jour). Ni frais ni impôt. L'argent en attente ne rapporte rien, pour isoler
        l'effet du calendrier ; la correction à apporter figure sous le tableau. Les unités de
        compte comportent un risque de perte en capital, et les performances passées ne préjugent
        pas des performances futures.
      </p>
      <table>
        <thead>
          <tr>
            <th>Trajectoire de l'indice sur 12 mois</th>
            <th>En une fois</th>
            <th>En 12 tranches</th>
            <th>Moitié, puis 12 tranches</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Hausse régulière : de 100 à 112</td>
            <td>134 400 €</td>
            <td>127 530 €</td>
            <td>130 965 €</td>
          </tr>
          <tr>
            <td>Chute à 75 au sixième mois, puis remontée à 105</td>
            <td>126 000 €</td>
            <td>143 471 €</td>
            <td>134 736 €</td>
          </tr>
          <tr>
            <td>Oscillations entre 95 et 104, retour à 100</td>
            <td>120 000 €</td>
            <td>120 511 €</td>
            <td>120 256 €</td>
          </tr>
          <tr>
            <td>Point le plus bas du capital pendant la chute</td>
            <td>90 000 €</td>
            <td>110 553 €</td>
            <td>100 277 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le montant du capital inclut la part qui attend encore. Si cette part rapportait 2 % par an
        (hypothèse fictive), le lissage en douze fois gagnerait environ 1 100 € de plus dans chaque
        scénario, et la variante par moitié environ 550 €.
      </p>
      <p>
        Dans la hausse, attendre coûte 6 870 €. La personne qui a lissé a gagné de l'argent et a
        pourtant le sentiment d'en avoir perdu en comparant. Dans la chute suivie d'un rebond, elle
        finit 17 471 € devant, parce qu'elle a acheté à un prix moyen de 87,82 au lieu de 100. Ces
        deux écarts ne se comparent pas entre eux : la baisse choisie est plus profonde que la
        hausse n'est forte, et un autre tracé donnerait d'autres montants. La ligne du point bas est
        sans doute la plus utile. Voir 90 000 € là où l'on avait versé 120 000 € est l'épreuve que
        le lissage atténue, et celle au cours de laquelle des épargnants vendent.
      </p>
      <p>
        Le marché qui piétine départage à peine les méthodes. Quant à l'écart obtenu dans chaque
        cas, il reste le même en proportion après la dernière tranche : les trois portefeuilles
        détiennent ensuite le même support, en quantités différentes, et varient du même
        pourcentage. Le lissage a fixé un nombre de parts, et ne protège plus de rien à partir du
        treizième mois.
      </p>
      <p>
        Pour projeter votre propre somme sur dix ou vingt ans, avec vos frais et vos hypothèses, le{" "}
        <a href="/outils/simulateur">simulateur</a> donne des ordres de grandeur. Il raisonne avec
        un rendement régulier : il ne reproduit pas les à-coups de la première année, que le tableau
        ci-dessus sert à imaginer.
      </p>

      <h2>Les options automatiques des contrats sont-elles utiles ?</h2>
      <p>
        L'investissement progressif automatique l'est souvent, parce qu'il exécute le calendrier
        sans vous redemander votre avis chaque mois. Les trois autres options qu'on trouve à côté
        répondent à des questions différentes, et certaines travaillent les unes contre les autres.
        Toutes reposent sur des arbitrages, que le contrat peut facturer au forfait ou en
        pourcentage des sommes déplacées (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        ). Leur nom, leurs seuils et leur prix varient d'un assureur à l'autre.
      </p>
      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Ce qu'elle fait</th>
            <th>Sa limite</th>
            <th>À demander avant d'activer</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Investissement progressif</td>
            <td>
              Transfère à intervalle fixe une somme du fonds en euros ou du monétaire vers les
              supports choisis
            </td>
            <td>
              Liste de supports éligibles, montant minimal par échéance, parfois incompatibilité
              avec d'autres options
            </td>
            <td>Nombre d'échéances, date, supports acceptés, coût de chaque transfert</td>
          </tr>
          <tr>
            <td>Sécurisation des plus-values</td>
            <td>
              Quand un support gagne plus qu'un seuil choisi, transfère le gain vers un support
              prudent
            </td>
            <td>
              Réduit peu à peu la part d'actions dans un marché qui monte longtemps ; le gain
              transféré ne participe plus à la hausse
            </td>
            <td>Seuil, base de calcul de la plus-value, fréquence d'observation</td>
          </tr>
          <tr>
            <td>Limitation des moins-values</td>
            <td>Vend un support vers un support prudent quand il perd plus qu'un seuil</td>
            <td>
              Matérialise la perte ; le cours de vente est celui de l'exécution, qui peut être
              inférieur au seuil ; aucun rachat automatique au rebond
            </td>
            <td>Seuil, référence (prix moyen ou plus haut atteint), délai d'exécution</td>
          </tr>
          <tr>
            <td>Rééquilibrage automatique</td>
            <td>Ramène périodiquement chaque support à son poids de départ</td>
            <td>
              Vend ce qui a monté et achète ce qui a baissé, y compris quand la tendance continue
            </td>
            <td>Fréquence, écart minimal déclencheur, supports exclus</td>
          </tr>
        </tbody>
      </table>
      <p>
        La limitation des moins-values est celle dont nous nous méfions le plus pour un placement
        long. Sur la trajectoire en chute puis rebond, un seuil de 15 % aurait sorti le capital
        pendant la descente et l'aurait laissé de côté pendant la remontée. Associée à un
        investissement progressif, elle défait le mécanisme : une option achète à la baisse pendant
        que l'autre vend. Elle peut se justifier quand l'argent a une échéance proche, mais dans ce
        cas il vaut mieux commencer avec moins d'actions.
      </p>
      <p>
        Le rééquilibrage, lui, sert après le lissage : il entretient la répartition que vous avez
        décidée. La sécurisation des plus-values a du sens à l'approche d'une date de retrait. Avant
        d'en cocher une, demandez l'avenant qui la décrit et le tableau des frais, puis vérifiez que
        vos supports responsables y sont éligibles. En gestion pilotée, les arbitrages relèvent du
        mandataire : la question du calendrier d'entrée doit lui être posée, et nous comparons les
        deux modes dans{" "}
        <LienArticle slug="gestion-pilotee-ou-gestion-libre-assurance-vie-isr">
          gestion pilotée ou gestion libre
        </LienArticle>
        . Les frais d'arbitrage s'ajoutent aux autres postes détaillés dans{" "}
        <LienArticle slug="assurance-vie-isr-frais-reels-combien-ca-coute">
          le coût réel d'une assurance vie ISR
        </LienArticle>
        .
      </p>

      <h2>Le lissage a-t-il des conséquences fiscales ?</h2>
      <p>
        En assurance vie, les arbitrages n'en ont pas : sans rachat, les gains ne supportent pas
        d'impôt sur le revenu (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        ). Les prélèvements sociaux sont retenus chaque année sur les intérêts du fonds en euros, et
        seulement au rachat sur les unités de compte. L'ancienneté de huit ans, qui ouvre
        l'abattement annuel de 4 600 € (9 200 € pour un couple), se compte{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          selon l'âge du contrat
        </a>
        . Ouvrir et alimenter le contrat tôt fait donc courir ce délai, même si l'argent reste un an
        sur le fonds en euros avant d'être entièrement réparti.
      </p>
      <p>
        La nuance concerne la transmission. Le régime applicable au décès dépend de l'âge de
        l'assuré au jour de chaque versement : avant 70 ans, un abattement de 152 500 € par
        bénéficiaire ; après 70 ans, un abattement de 30 500 € sur les primes, partagé entre tous
        les contrats et bénéficiaires (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        ). À 69 ans, lisser par des versements successifs depuis votre compte peut faire passer une
        partie du capital dans le second régime. Verser la totalité avant l'anniversaire, puis
        lisser par arbitrages à l'intérieur du contrat, évite ce basculement.
      </p>
      <p>
        Sur un PEA, le plafond de versement est de 150 000 € et l'âge du plan se compte{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2385"
          target="_blank"
          rel="noreferrer"
        >
          à partir du premier versement
        </a>{" "}
        : on peut verser une petite somme pour prendre date, puis alimenter le plan selon son
        calendrier. Demandez à votre établissement si les espèces en attente sur le plan sont
        rémunérées. Sur un compte-titres, si l'attente se fait sur un fonds monétaire, chaque vente
        destinée à financer une tranche est une cession, imposable sur son éventuel gain. Le choix
        de l'enveloppe précède celui du calendrier ; voyez{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          quelle enveloppe pour investir de façon éthique
        </LienArticle>
        .
      </p>
      <p>
        Après la signature d'un contrat d'assurance vie, vous avez{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15268"
          target="_blank"
          rel="noreferrer"
        >
          30 jours pour renoncer
        </a>
        . Certains assureurs placent les fonds sur un support d'attente pendant ce délai : demandez
        ce qu'il en est, la date de la première tranche peut s'en trouver décalée.
      </p>

      <h2>Et si vous n'avez pas de capital de départ ?</h2>
      <p>
        La question ne se pose pas dans ces termes. Quelqu'un qui place une partie de son salaire
        chaque mois investit chaque somme dès qu'elle existe : rien n'attend. Ses achats se
        répartissent sur des années, à des prix variés, sans décision à reprendre. C'est le
        versement programmé, et{" "}
        <LienArticle slug="investir-ethique-petit-budget">
          notre article sur l'investissement éthique avec un petit budget
        </LienArticle>{" "}
        explique comment le mettre en place à partir de quelques dizaines d'euros.
      </p>
      <p>
        Les deux situations se combinent : un héritage investi en une fois ou lissé sur quelques
        mois, et un virement mensuel qui continue ensuite. Le second n'est pas une raison de garder
        le premier sur un compte courant.
      </p>

      <h2>Pourquoi hésite-t-on autant devant une grosse somme ?</h2>
      <p>
        Parce qu'une perte que l'on a provoquée en agissant pèse plus, dans la tête, qu'un gain
        manqué en attendant. La baisse s'affiche en euros sur un relevé. Le rendement non perçu
        pendant deux ans sur un compte ne s'affiche nulle part, et l'érosion par l'inflation non
        plus. Le regret anticipé pousse donc vers l'immobilité, qui est pourtant un placement comme
        un autre, avec un résultat que l'on subit.
      </p>
      <p>
        L'ancrage joue ensuite. On retient un niveau de l'indice vu quelques mois plus tôt et on
        attend d'y revenir ; si le marché monte, ce repère devient de plus en plus lointain. La
        lecture de l'actualité nourrit l'attente, car il existe à toute époque une élection, un
        conflit ou une réunion de banque centrale après laquelle on y verra plus clair. D'autres,
        après quelques années de hausse, font l'inverse et investissent tout sur le secteur dont
        tout le monde parle, sans avoir mesuré ce qu'une baisse leur ferait.
      </p>
      <p>
        L'origine de l'argent pèse aussi. Un capital hérité se manie avec la crainte de décevoir
        celui ou celle qui l'a constitué. Le produit de la vente d'une maison reste, pour son ancien
        propriétaire, une maison : en perdre 10 % paraît impensable, alors que la valeur de la
        maison variait sans que personne la lui affiche chaque jour. Se donner quelques semaines
        avant de décider est raisonnable après un deuil ou une vente. Il faut seulement écrire la
        date à laquelle ce répit prend fin, et surveiller entre-temps le plafond de garantie des
        dépôts.
      </p>

      <h2>Comment décider entre les deux méthodes ?</h2>
      <p>
        Avec trois informations : la date à laquelle vous aurez besoin de l'argent, la somme exposée
        aux fluctuations, et la perte en euros que vous verriez sans vendre. Pour la troisième,
        appliquez un choc hypothétique de 30 % à la part en actions et écrivez le résultat.
        L'hypothèse sert de test et ne borne pas la perte possible.
      </p>
      <table>
        <thead>
          <tr>
            <th>Votre situation</th>
            <th>Ce que nous ferions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Besoin de la somme dans moins de cinq ans</td>
            <td>
              Peu ou pas d'actions. Le fonds en euros et les supports disponibles se remplissent
              sans lissage
            </td>
          </tr>
          <tr>
            <td>Horizon long, actions sous le quart de la somme à placer, baisse test acceptée</td>
            <td>Tout investir d'un coup</td>
          </tr>
          <tr>
            <td>Horizon long, part d'actions élevée, baisse test acceptée</td>
            <td>Tout investir d'un coup, ou moitié tout de suite et le reste sur 6 mois</td>
          </tr>
          <tr>
            <td>Horizon long, baisse test inconfortable, premier investissement de cette taille</td>
            <td>Lisser la part en actions sur 12 mois</td>
          </tr>
          <tr>
            <td>La baisse test vous ferait vendre</td>
            <td>
              Réduire la part d'actions, puis lisser si besoin. Le calendrier seul ne règle rien
            </td>
          </tr>
          <tr>
            <td>Horizon de cinq à huit ans</td>
            <td>Part d'actions mesurée, lissage court (6 mois) ou aucun</td>
          </tr>
        </tbody>
      </table>
      <p>
        Une fois la ligne trouvée, la décision tient en quatre écritures, sur une feuille que vous
        datez : la réserve gardée disponible, la répartition cible entre supports, le calendrier
        avec le montant et la date de chaque tranche, et la seule circonstance qui autoriserait à le
        modifier. Un besoin d'argent nouveau en est une. Un titre de presse n'en est pas une.
      </p>
      <p>
        Le choix de la répartition cible demande plus de réflexion que celui du calendrier. Avant
        d'acheter des supports responsables, vérifiez aussi ce que contiennent les fonds et ce que
        leurs labels attestent : un calendrier prudent appliqué à un fonds mal choisi reste un
        mauvais achat.
      </p>

      <h2>Quelles erreurs éviter en investissant un capital ?</h2>
      <h3>Commencer le lissage sans avoir fixé sa fin</h3>
      <p>
        « J'investirai au fur et à mesure » laisse chaque tranche à la merci de l'humeur du mois.
        Programmez toutes les échéances le même jour, de préférence avec l'option automatique du
        contrat.
      </p>
      <h3>Suspendre quand le marché baisse</h3>
      <p>
        C'est le moment pour lequel le calendrier avait été prévu. La personne qui l'interrompt
        après trois tranches a acheté cher et renonce à acheter moins cher.
      </p>
      <h3>Lisser le fonds en euros</h3>
      <p>
        Verser douze fois sur un fonds à capital garanti, depuis un compte non rémunéré, fait perdre
        des intérêts sans réduire un risque de marché. La date de versement peut compter pour
        d'autres raisons (conditions du contrat, âge de 70 ans, garantie des dépôts), que l'on
        vérifie une fois.
      </p>
      <h3>Confondre lissage et diversification</h3>
      <p>
        Douze achats du même fonds thématique donnent un prix moyen sur un seul pari. Le calendrier
        répartit les dates ; la répartition entre supports, zones et classes d'actifs est un autre
        choix.
      </p>
      <h3>Oublier les frais</h3>
      <p>
        Des frais d'arbitrage sur chaque échéance, des frais sur versement sur chaque apport ou un
        support d'attente chargé peuvent coûter plus que la protection recherchée. Additionnez-les
        en euros sur toute la durée avant de signer.
      </p>
      <h3>Juger la méthode après coup</h3>
      <p>
        Au bout d'un an, l'une des deux aura fait mieux. Cela ne montre pas que l'autre était une
        mauvaise décision : au moment de choisir, la trajectoire n'était pas connue.
      </p>

      <h2>Vos questions sur l'investissement progressif d'un capital</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Fixez la date de la dernière tranche avant de verser la première</h2>
      <p>
        Les deux méthodes mènent au même portefeuille, à quelques mois d'écart. Un horizon long et
        une baisse que vous pouvez supporter plaident pour le versement immédiat ; une inquiétude
        qui vous bloque justifie un calendrier de 6 à 12 mois sur la seule part fluctuante. Vous
        pouvez choisir l'un ou l'autre sans avoir à prévoir le marché.
      </p>
      <p>
        L'attente sans terme est ce qui coûte : des rendements non perçus, des délais fiscaux qui ne
        courent pas, et une somme qui reste dans une seule banque au-delà de la durée de la garantie
        relevée. Commencez par écrire la répartition, puis projetez-la avec le{" "}
        <a href="/outils/simulateur">simulateur</a>. Si le support d'accueil n'est pas arrêté,{" "}
        <LienArticle slug="ou-placer-argent-facon-ethique-montant">
          les repères par montant
        </LienArticle>{" "}
        sont la lecture suivante.
      </p>
      <p>
        Notre cabinet, EXP Capital, accompagne ce type de décision ; vous pouvez{" "}
        <a href="/contact">échanger avec un conseiller</a>, le premier échange est offert et sans
        engagement. La démarche est décrite sur la page{" "}
        <a href="/cgp-investissement-responsable">accompagnement</a> et notre rémunération sur la
        page <a href="/tarifs">tarifs</a>.
      </p>
    </>
  );
}
