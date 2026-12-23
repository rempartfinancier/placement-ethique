import type { ArticleMeta } from "../article-types";
import { LienArticle } from "./lien";
import { FaqArticle } from "./faq";

export const meta: ArticleMeta = {
  slug: "fonds-etf-isr-lire-un-dic-frais-courants-cas-20-ans",
  title:
    "Fonds ISR ou ETF ISR : lire un DIC en cinq minutes, et ce que 1,5 point de frais coûte sur 20 ans",
  excerpt:
    "Comment lire le document d'informations clés d'un fonds ou d'un ETF ISR, repérer les noms trompeurs et les indices ESG, et mesurer en euros l'effet des frais courants sur 20 ans.",
  readingTime: "16 min",
  category: "Enveloppes",
  date: "2026-12-22",
  tags: ["fonds ISR", "ETF ISR", "DIC", "frais courants", "SFDR", "ESMA", "greenwashing"],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Qu'est-ce que le DIC d'un fonds ?",
      a: "Le document d'informations clés (DIC) est un document réglementaire standardisé de quelques pages qui présente l'objectif du fonds, son indicateur de risque, ses coûts, sa durée de détention recommandée et des scénarios de performance. Il doit être remis avant la souscription. Les informations sur la durabilité sont à chercher en complément dans le prospectus et les documents précontractuels SFDR.",
    },
    {
      q: "Un ETF ISR est-il toujours moins cher qu'un fonds ISR actif ?",
      a: "Les frais courants d'un ETF sont en général nettement inférieurs, mais cela ne vaut pas pour tous : les ETF thématiques ou sur indices spécialisés peuvent coûter plus cher. Vérifiez aussi les frais propres aux ETF dans votre enveloppe, par exemple des frais d'arbitrage ou de transaction facturés par le contrat.",
    },
    {
      q: "Un nom de fonds avec « durable » ou « ESG » garantit-il quelque chose ?",
      a: "Depuis les orientations de l'ESMA sur les noms de fonds, les fonds utilisant des termes liés à l'ESG ou à la durabilité doivent investir au moins 80 % de leurs actifs en cohérence avec leur caractéristique ESG ou leur objectif, avec des exclusions supplémentaires pour certains termes. Les dates d'application et le détail sont à vérifier sur le site de l'ESMA.",
    },
    {
      q: "Que signifie « Paris-aligned » pour un ETF ?",
      a: "Il s'agit d'un indice de référence européen compatible avec l'Accord de Paris, qui applique des exclusions renforcées, notamment sur les énergies fossiles, et une trajectoire de réduction d'intensité carbone. Cette appellation concerne l'indice, et la réplication de l'ETF peut s'en écarter légèrement. Vérifiez le prospectus.",
    },
    {
      q: "Un fonds peut-il perdre son label ISR ?",
      a: "Oui. Le label est attribué pour une durée limitée et fait l'objet de contrôles de suivi. Un fonds peut le perdre, ou ne pas le renouveler. Vérifiez la mention dans la liste officielle du Label ISR avant la souscription, puis chaque année.",
    },
    {
      q: "Comment sont imposés les fonds et ETF ISR ?",
      a: "Cela dépend de l'enveloppe : assurance vie, PER, PEA ou compte-titres. Sur un compte-titres, les gains relèvent du prélèvement forfaitaire unique, de 31,4 % depuis 2026 (12,8 % d'impôt et 18,6 % de prélèvements sociaux). En assurance vie, la fiscalité est celle du contrat. En PEA, les règles dépendent de l'ancienneté du plan. Les règles évoluent : vérifiez-les avant d'agir.",
    },
    {
      q: "Faut-il privilégier un fonds Article 9 ?",
      a: "Pas systématiquement. La classification est déclarée par la société de gestion, ne vaut pas label et le cadre européen est en cours de réforme. Un fonds Article 8 peut être plus transparent qu'un fonds Article 9. Lisez les exclusions, la méthode et les principaux titres en portefeuille.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> avant de choisir entre un fonds ISR actif et un ETF ISR,
          lisez le document d'informations clés (DIC) en cinq minutes : objectif, indicateur de
          risque, coûts, durée recommandée, puis vérifiez le label et l'indice. Pour 50 000 €
          investis pendant 20 ans, à rendement brut identique de 5 % par an, un écart de frais
          annuels d'environ 1,5 point (2,5 % contre 0,95 % tout compris) produit environ 28 700 € de
          différence avant impôt. L'ETF n'est pas toujours moins cher, et un fonds actif peut
          justifier ses frais : ce qui compte, c'est de savoir ce que l'on paie. Les fonds et ETF
          présentent un risque de perte en capital.
        </p>
      </div>

      <p>
        Vous avez trois fonds et deux ETF « ISR » sur votre écran. Tous portent un label ou une
        étoile, tous affichent une classification Article 8, tous promettent de l'impact. Le seul
        document qui vous permette de les comparer sans filtre commercial est le document
        d'informations clés. Rares sont ceux qui le lisent, et c'est précisément pour cela qu'il
        vaut la peine de savoir le faire.
      </p>
      <p>
        Un fonds d'investissement est un panier de titres géré par une société de gestion. Il est
        dit « actif » quand un gérant choisit les titres, et « indiciel » quand il réplique un
        indice. Un ETF (<em>exchange traded fund</em>) est un fonds indiciel coté, négociable en
        continu en bourse. L'ISR est une façon de sélectionner les entreprises selon des critères
        environnementaux, sociaux et de gouvernance.
      </p>
      <p>
        Nous ne recommandons aucun produit nommé. Cet article vous donne trois outils : une lecture
        du DIC, un guide des pièges de nommage et d'indice, et un cas chiffré qui montre le poids
        des frais. Les étapes d'achat se trouvent dans{" "}
        <LienArticle slug="guide-achat-fonds-etf-isr">
          notre guide d'achat des fonds et ETF ISR
        </LienArticle>
        , et le choix de fond entre les deux familles dans{" "}
        <LienArticle slug="etf-isr-ou-fonds-isr-actif-lequel-choisir">
          ETF ISR ou fonds ISR actif
        </LienArticle>
        .
      </p>

      <h2>Comment lire un DIC en cinq minutes</h2>
      <p>
        Le DIC suit un format européen standardisé. Il tient en quelques pages et se lit dans cet
        ordre.
      </p>
      <table>
        <thead>
          <tr>
            <th>Rubrique</th>
            <th>Ce qu'elle dit</th>
            <th>Ce qu'elle ne dit pas</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Objectif et politique d'investissement</td>
            <td>Univers, indice de référence éventuel, style de gestion</td>
            <td>Le détail de la méthode ESG : voir le prospectus</td>
          </tr>
          <tr>
            <td>Indicateur de risque (de 1 à 7)</td>
            <td>Un niveau de risque synthétique sur la base de la volatilité passée</td>
            <td>Le risque de perte permanente, ni le risque de liquidité de certains actifs</td>
          </tr>
          <tr>
            <td>Durée de détention recommandée</td>
            <td>L'horizon sur lequel le fonds est conçu pour fonctionner</td>
            <td>Que vous pourrez toujours sortir au prix souhaité avant ce terme</td>
          </tr>
          <tr>
            <td>Scénarios de performance</td>
            <td>Des projections illustratives, défavorable à favorable</td>
            <td>Une prévision : ce sont des simulations, pas des promesses</td>
          </tr>
          <tr>
            <td>Coûts</td>
            <td>Frais d'entrée, de sortie, frais courants, coûts de transaction</td>
            <td>Les frais du contrat ou du compte dans lequel vous détenez le fonds</td>
          </tr>
        </tbody>
      </table>
      <p>
        Trois lignes méritent un arrêt systématique. D'abord les frais courants, exprimés en
        pourcentage annuel de l'encours, et à ne jamais confondre avec les frais d'entrée. Ensuite
        les coûts de transaction, souvent ignorés, qui peuvent compter pour un fonds au portefeuille
        très renouvelé. Enfin l'indicateur de risque : un fonds « responsable » classé 6 sur 7 n'est
        pas moins risqué qu'un fonds classique du même niveau.
      </p>
      <p>
        Le DIC ne contient pas l'information de durabilité. Pour elle, cherchez le prospectus et les
        informations précontractuelles prévues par le règlement européen SFDR : part minimale
        d'investissements durables, exclusions, indicateurs pris en compte. Pour les repères sur les
        labels, voyez{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ce que garantit le Label ISR
        </LienArticle>{" "}
        et{" "}
        <LienArticle slug="label-greenfin-vs-label-isr">
          la comparaison Greenfin et Label ISR
        </LienArticle>
        .
      </p>

      <h2>Cas chiffré : 1,5 point de frais sur 20 ans</h2>
      <p>
        Hypothèses. Vous investissez 50 000 € en une fois, dans un contrat ou un compte où les coûts
        se cumulent. Les deux options réalisent le même rendement brut, 5 % par an, sans écart de
        suivi ni de performance relative : cette hypothèse d'école, ni prévision ni promesse, isole
        l'effet des frais.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poste</th>
            <th>Fonds ISR actif</th>
            <th>ETF ISR</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frais courants du support</td>
            <td>1,8 %</td>
            <td>0,25 %</td>
          </tr>
          <tr>
            <td>Frais du contrat ou du compte</td>
            <td>0,7 %</td>
            <td>0,7 %</td>
          </tr>
          <tr>
            <td>Total annuel</td>
            <td>2,5 %</td>
            <td>0,95 %</td>
          </tr>
          <tr>
            <td>Rendement net annuel</td>
            <td>2,5 %</td>
            <td>4,05 %</td>
          </tr>
          <tr>
            <td>
              <strong>Capital à 20 ans, avant impôt</strong>
            </td>
            <td>
              <strong>≈ 81 900 €</strong>
            </td>
            <td>
              <strong>≈ 110 600 €</strong>
            </td>
          </tr>
          <tr>
            <td>Écart</td>
            <td colSpan={2}>≈ 28 700 € en faveur de l'ETF, à rendement brut égal</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le piège serait de conclure « l'ETF gagne toujours ». L'hypothèse de rendement brut égal est
        précisément ce que personne ne peut garantir. Un fonds actif qui battrait son indice
        d'environ 1,5 point par an avant frais, pendant 20 ans, compenserait son surcoût, mais rien
        ne permet de savoir à l'avance quel gérant y parviendra. À l'inverse, un ETF peut présenter
        un écart de suivi par rapport à son indice, un indice ESG peut sous-performer sur certaines
        périodes, et un portefeuille d'ETF thématiques est loin d'un marché large. Le calcul établit
        ce que l'on paie, pas ce que l'on gagnera.
      </p>
      <p>
        La conclusion pratique : si vous achetez un fonds actif, soyez capable de dire ce que le
        gérant fait de différent d'un indice et pourquoi vous pensez qu'il le fait mieux. Si vous
        achetez un ETF, vérifiez l'indice, la méthode de réplication et les frais propres à votre
        enveloppe. Notre{" "}
        <LienArticle slug="etf-isr-debutants">article sur les ETF ISR pour débutants</LienArticle>{" "}
        détaille les mécanismes de base.
      </p>

      <h2>Les pièges de nommage et d'indice</h2>
      <h3>Le nom qui promet plus que le portefeuille</h3>
      <p>
        Le nom d'un fonds est un argument de vente. Les orientations de l'ESMA sur l'utilisation de
        termes ESG ou de durabilité dans les noms de fonds imposent, pour les fonds qui utilisent de
        tels termes, un seuil minimal de 80 % de l'actif en cohérence avec la caractéristique
        annoncée, et des exclusions supplémentaires pour certaines expressions (celles de la famille
        « durable » notamment). Les dates d'application, différentes pour les fonds nouveaux et
        existants, et le détail des exclusions sont à vérifier sur le site de l'ESMA. Notre article
        sur{" "}
        <LienArticle slug="sfdr-refonte-et-regles-esma-noms-de-fonds-ce-qui-change">
          la refonte de SFDR et les règles de l'ESMA sur les noms de fonds
        </LienArticle>{" "}
        décrit le cadre. Gardez en tête qu'un seuil de 80 % laisse jusqu'à 20 % de l'actif hors de
        la stratégie annoncée, sous réserve des exclusions.
      </p>
      <h3>L'indice « ESG » qui ressemble beaucoup à l'indice classique</h3>
      <p>
        Beaucoup d'ETF ISR répliquent un indice dérivé d'un indice large dont on retire des
        entreprises controversées. Le résultat est souvent proche de l'indice d'origine : même
        grandes valeurs, mêmes pondérations sectorielles, quelques ajustements. Ce n'est pas un
        défaut en soi, mais cela signifie que l'effet sur ce que votre épargne finance est modeste.
        Comparez la liste des dix premières lignes de l'ETF à celle de l'indice large : si elles
        sont presque identiques, le produit est une version légèrement filtrée du marché.
      </p>
      <p>
        Les indices européens de référence climat (les gammes « alignés sur l'Accord de Paris » et «
        transition climatique ») appliquent des exclusions plus strictes, mais elles ne sont pas
        identiques à celles du Label ISR. Il n'y a donc pas de hiérarchie simple entre ces signaux :
        vérifiez ce que chacun exclut réellement.
      </p>
      <h3>Le label confondu avec la performance ou la pureté</h3>
      <p>
        Le Label ISR atteste d'une méthode de sélection auditée ; il n'est pas une promesse de
        performance ni de pureté. La{" "}
        <a
          href="https://www.lelabelisr.fr/comment-investir/fonds-labellises/"
          target="_blank"
          rel="noreferrer"
        >
          liste officielle des fonds labellisés ISR
        </a>{" "}
        fait foi : un fonds peut y entrer et en sortir, et la mention commerciale ne suffit pas.
        Pour distinguer les approches, lisez{" "}
        <LienArticle slug="isr-esg-impact-investing-differences">
          les différences entre ISR, ESG et investissement à impact
        </LienArticle>
        .
      </p>
      <h3>L'Article 9 pris pour un sommet de vertu</h3>
      <p>
        Les classifications SFDR sont déclaratives. Le 19 novembre 2026, le Conseil et le Parlement
        européens ont trouvé un accord provisoire pour remplacer les Articles 8 et 9 par trois
        catégories de produits ; le texte doit encore être adopté formellement et s'appliquera deux
        ans après sa publication. D'ici là, utilisez la classification comme un point de départ, et
        consultez{" "}
        <LienArticle slug="sfdr-article-8-ou-9-ce-que-ca-garantit">
          ce que garantissent vraiment les Articles 8 et 9
        </LienArticle>
        .
      </p>
      <h3>Le greenwashing par le vocabulaire</h3>
      <p>
        « Engagé » ou « positif » n'ont pas de définition légale. « Impact » et « transition » sont
        encadrés par les orientations de l'ESMA lorsqu'ils figurent dans le nom d'un fonds, mais pas
        lorsqu'ils apparaissent dans une brochure ou dans le nom d'un contrat. Voyez comment les
        repérer dans{" "}
        <LienArticle slug="reperer-greenwashing-fonds-vert-methode">
          notre méthode pour repérer le greenwashing d'un fonds vert
        </LienArticle>
        . La question d'une stratégie d'exclusion contre une stratégie d'engagement actionnarial est
        traitée dans{" "}
        <LienArticle slug="engagement-actionnarial-vs-exclusion">
          engagement actionnarial ou exclusion
        </LienArticle>
        .
      </p>

      <h2>Où détenir fonds et ETF ISR, et avec quelle fiscalité ?</h2>
      <ul>
        <li>
          <strong>En assurance vie.</strong> Les gains sont taxés au rachat, selon l'ancienneté du
          contrat, avec les avantages décrits sur service-public.gouv.fr. Les ETF y sont parfois
          accessibles avec des frais propres : vérifiez-les.
        </li>
        <li>
          <strong>En PER.</strong> Avantage fiscal à l'entrée, blocage jusqu'à la retraite : voyez{" "}
          <LienArticle slug="guide-achat-per-isr">le guide du PER ISR</LienArticle>.
        </li>
        <li>
          <strong>En PEA.</strong> Enveloppe réservée aux actions européennes et aux fonds qui les
          détiennent à hauteur de 75 % ; la fiscalité dépend de l'ancienneté du plan (cinq ans pour
          le seuil habituel). Les prélèvements sociaux applicables sont à vérifier à chaque retrait.
        </li>
        <li>
          <strong>En compte-titres.</strong> Prélèvement forfaitaire unique sur les gains, de 31,4 %
          depuis 2026 (12,8 % d'impôt et 18,6 % de prélèvements sociaux), sans limite de versement.
        </li>
      </ul>
      <p>
        Le choix de l'enveloppe pèse autant que celui du support. Voyez{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          quelle enveloppe pour un investissement éthique
        </LienArticle>{" "}
        et{" "}
        <LienArticle slug="passer-epargne-isr-fiscalite-par-enveloppe">
          la fiscalité par enveloppe
        </LienArticle>
        .
      </p>

      <h2>Combien de fonds, et lesquels ?</h2>
      <p>
        Une erreur courante est de multiplier les lignes pour « diversifier ». Trois ou quatre
        supports bien choisis peuvent suffire : un fonds ou un ETF actions monde, un support
        obligataire, une poche de sécurité, et éventuellement une poche thématique de taille
        limitée. Au-delà, vous multipliez les frais et les recoupements sans gagner en
        diversification. Pour un petit budget, consultez{" "}
        <LienArticle slug="investir-ethique-petit-budget">
          investir de façon éthique avec un petit budget
        </LienArticle>
        .
      </p>

      <h2>Les risques propres aux fonds et ETF ISR</h2>
      <ul>
        <li>
          <strong>Perte en capital.</strong> Aucun fonds n'est garanti, qu'il soit responsable ou
          non.
        </li>
        <li>
          <strong>Biais sectoriels.</strong> Un filtre ESG peut sous-pondérer ou sur-pondérer
          certains secteurs, ce qui modifie le profil de risque par rapport à l'indice large.
        </li>
        <li>
          <strong>Risque d'indice et de réplication.</strong> Un ETF suit son indice avec un écart ;
          un indice ESG peut changer de méthode.
        </li>
        <li>
          <strong>Risque de label et de classification.</strong> Un fonds peut perdre son label ou
          être reclassé.
        </li>
        <li>
          <strong>Risque de liquidité.</strong> Les ETF sont négociables en bourse, mais l'écart
          entre prix d'achat et de vente peut s'élargir en période de tension.
        </li>
      </ul>

      <h2>Votre grille avant d'acheter</h2>
      <ol>
        <li>J'ai lu le DIC : objectif, indicateur de risque, durée recommandée, coûts.</li>
        <li>J'ai relevé les frais courants et les frais propres à mon enveloppe.</li>
        <li>J'ai vérifié le label dans la liste officielle, et la date de dernière mise à jour.</li>
        <li>J'ai comparé les dix premières lignes à celles de l'indice large.</li>
        <li>J'ai lu les exclusions et les informations précontractuelles SFDR.</li>
        <li>
          Je sais dans quelle enveloppe je détiens le support et ce que cela change fiscalement.
        </li>
      </ol>

      <h2>Exemple de construction : trois lignes, une logique</h2>
      <p>
        Pour illustrer sans recommander de produit, voici une construction type pour un épargnant à
        horizon long, avec une exigence responsable moyenne. Elle est donnée à titre pédagogique,
        non comme conseil personnalisé : la répartition dépend de votre situation, de votre
        tolérance au risque et de votre horizon, et un conseil adapté suppose d'étudier votre
        patrimoine.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poche</th>
            <th>Rôle</th>
            <th>Support type</th>
            <th>Point de vigilance</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Cœur actions</td>
            <td>Croissance de long terme</td>
            <td>ETF ou fonds actions monde, labellisé ou indice ESG</td>
            <td>Proximité avec l'indice large, frais, écart de suivi</td>
          </tr>
          <tr>
            <td>Obligataire</td>
            <td>Stabilisation</td>
            <td>Fonds obligataire ISR ou obligations vertes</td>
            <td>Sensibilité aux taux ; voir les obligations vertes</td>
          </tr>
          <tr>
            <td>Sécurité</td>
            <td>Disponibilité, amortisseur</td>
            <td>Fonds en euros, monétaire, livret</td>
            <td>Contenu rarement labellisé</td>
          </tr>
        </tbody>
      </table>
      <p>
        Cette structure limite le nombre de lignes, donc les frais et les recoupements, et laisse la
        possibilité d'ajouter une poche thématique de taille mesurée. Les obligations vertes suivent
        leurs propres règles, détaillées dans{" "}
        <LienArticle slug="obligations-vertes-vs-obligations-classiques">
          obligations vertes ou obligations classiques
        </LienArticle>
        . Les performances passées de chaque famille ne préjugent pas des performances futures, et
        l'étude comparée des résultats ISR et non ISR est discutée dans{" "}
        <LienArticle slug="investir-ethique-performance-chiffres">
          investir de façon éthique : que disent les chiffres de performance
        </LienArticle>
        .
      </p>

      <h2>Vos questions sur les fonds et ETF ISR</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Ce que vous payez se lit, ce que vous gagnerez ne se lit pas</h2>
      <p>
        Retenons trois choses. Le DIC est le seul document comparable d'un fonds à l'autre :
        lisez-le avant la brochure. Les frais sont la seule variable certaine, et 1,5 point par an
        représente plusieurs dizaines de milliers d'euros sur 20 ans. Les labels, classifications et
        noms sont des signaux utiles, jamais des garanties.
      </p>
      <p>
        Ne pas lire, c'est payer à l'aveugle un coût qui ne figurera sur aucune facture. La
        prochaine étape : sélectionnez deux supports, ouvrez leurs DIC et remplissez la grille
        ci-dessus, puis reprenez les étapes de{" "}
        <LienArticle slug="guide-achat-fonds-etf-isr">notre guide d'achat</LienArticle>.
      </p>
      <p>
        EXP Capital, mandataire d'intermédiaire d'assurance immatriculé à l'Orias sous le n°
        25005915, peut relire une sélection de supports à partir de vos documents : vous pouvez{" "}
        <a href="/contact">prendre rendez-vous</a> ; les conditions d'intervention figurent sur la
        page <a href="/tarifs">tarifs</a>.
      </p>
    </>
  );
}
