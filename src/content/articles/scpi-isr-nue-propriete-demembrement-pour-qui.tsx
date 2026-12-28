import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "scpi-isr-nue-propriete-demembrement-pour-qui",
  title: "SCPI ISR en nue-propriété : pour qui, à quel prix ?",
  excerpt:
    "Acheter des parts de SCPI ISR en nue-propriété convient à un foyer fortement imposé capable d'attendre le terme. Prix, impôts, risques et cas chiffré.",
  readingTime: "13 min",
  category: "Enveloppes",
  date: "2026-12-26",
  tags: ["SCPI", "nue-propriété", "démembrement", "label ISR", "fiscalité", "IFI", "retraite"],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Touche-t-on des revenus en achetant des parts de SCPI en nue-propriété ?",
      a: "Non. Les revenus distribués reviennent à l'usufruitier pendant toute la durée convenue. Vous commencez à les percevoir quand le démembrement prend fin et que vous devenez plein propriétaire. Ils sont alors imposés comme des revenus fonciers.",
    },
    {
      q: "Les parts en nue-propriété comptent-elles dans l'IFI ?",
      a: "En principe non : l'article 968 du code général des impôts fait déclarer la pleine propriété par l'usufruitier. Le résultat diffère dans les cas de démembrement visés par ce même article, ou si vous contrôlez la société qui détient l'usufruit, dont la valeur se retrouve alors dans vos titres.",
    },
    {
      q: "Peut-on déduire les intérêts d'un crédit pris pour acheter la nue-propriété ?",
      a: "Pour des parts de SCPI, non. La doctrine fiscale refuse la déduction des intérêts d'un emprunt personnel qui finance la nue-propriété de parts d'une société détenant des immeubles loués, y compris sur vos autres revenus fonciers. La dette n'est pas non plus déductible de l'IFI.",
    },
    {
      q: "Que se passe-t-il au terme du démembrement ?",
      a: "L'usufruit s'éteint par l'arrivée du terme et vous devenez plein propriétaire sans rien racheter. L'article 1133 du code général des impôts prévoit que cette réunion ne donne lieu à aucun impôt ni taxe. Vous pouvez ensuite conserver les parts et percevoir les revenus, ou demander à les vendre aux conditions de la SCPI.",
    },
    {
      q: "Peut-on revendre la nue-propriété avant le terme ?",
      a: "La cession reste possible en droit, mais il faut trouver un acheteur pour un droit qui ne rapporte rien avant plusieurs années, à un prix que personne ne garantit. Partez du principe que l'argent est immobilisé jusqu'au terme.",
    },
    {
      q: "Que deviennent les parts en cas de décès du nu-propriétaire ?",
      a: "La nue-propriété entre dans la succession et le démembrement se poursuit jusqu'à la date prévue. Les héritiers ne perçoivent aucun revenu avant cette date, alors que les droits de succession sont dus sans attendre. Prévoyez des liquidités par ailleurs.",
    },
    {
      q: "Peut-on acheter une nue-propriété de SCPI dans une assurance vie ?",
      a: "Non. La nue-propriété s'achète en direct, à votre nom. Dans une assurance vie, les parts de SCPI sont des unités de compte détenues par l'assureur en pleine propriété.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          Acheter des parts de SCPI ISR en nue-propriété se justifie si vous êtes imposé à 30 % ou
          plus, si vous n'avez pas besoin de revenus et si vous pouvez laisser la somme jusqu'au
          terme choisi, souvent de cinq à quinze ans. Vous payez la part moins cher, vous ne touchez
          rien pendant cette période, puis vous en devenez plein propriétaire. Le prix dépend d'une
          clé de répartition fixée pour chaque SCPI et chaque durée. La valeur des parts à l'arrivée
          n'est pas garantie et la revente avant le terme est très incertaine.
        </p>
      </div>

      <p>
        Vous êtes à dix ou quinze ans de la retraite, vos revenus sont déjà fortement imposés, et un
        loyer de plus sur votre avis d'imposition ne vous intéresse pas. On vous a parlé de
        démembrement. L'idée est séduisante : une décote à l'entrée, aucun impôt pendant des années,
        des revenus qui arrivent au moment où votre activité s'arrête. Elle tient debout à certaines
        conditions, qui portent sur la durée, sur le prix demandé et sur ce que vous ferez si vous
        avez besoin de l'argent avant l'heure.
      </p>

      <h2>Comment fonctionne le démembrement de parts de SCPI ?</h2>
      <p>
        La pleine propriété d'une part se découpe en deux droits. L'usufruit donne les revenus. La
        nue-propriété donne le droit de récupérer la pleine propriété quand l'usufruit s'éteint.
        Dans un démembrement temporaire, les deux acheteurs s'engagent pour une durée fixée à la
        souscription : vous achetez la nue-propriété, un autre investisseur achète l'usufruit, par
        exemple une société qui place sa trésorerie. L'un ne va pas sans l'autre, et c'est à la
        société de gestion, ou au distributeur qu'elle mandate, de trouver la contrepartie.
      </p>
      <p>
        L'AMF, qui a contrôlé la commercialisation de ces montages, relève que les{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2024-03/synthese-spot-scpi-en-demembrement-fr_0.pdf"
          target="_blank"
          rel="noreferrer"
        >
          durées vont de 3 à 20 ans, avec une moyenne de 8 ans
        </a>{" "}
        chez les établissements qu'elle a examinés. Quand l'usufruitier est une personne morale, la
        durée ne peut pas dépasser trente ans, en application de{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/10233-PGP.html/identifiant=BOI-IR-BASE-10-10-30-20170406"
          target="_blank"
          rel="noreferrer"
        >
          l'article 619 du code civil
        </a>
        .
      </p>
      <p>
        Au terme, la reconstitution de la pleine propriété est automatique. Vous n'avez rien à
        racheter ni à payer, et{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006179798"
          target="_blank"
          rel="noreferrer"
        >
          l'article 1133 du code général des impôts
        </a>{" "}
        écarte tout impôt sur cette réunion lorsqu'elle résulte de l'arrivée du terme. Vous détenez
        alors le même nombre de parts, qui commencent à vous verser des revenus.
      </p>

      <h2>D'où vient la décote, et qui la fixe ?</h2>
      <p>
        La décote est la contrepartie des revenus que vous abandonnez. Si une part vaut 200 € en
        pleine propriété et que la nue-propriété sur dix ans est proposée à 65 %, vous la payez 130
        € et l'usufruitier paie les 70 € restants. Ces chiffres sont des hypothèses. Le pourcentage
        réel s'appelle la clé de répartition : il est arrêté pour chaque SCPI et chaque durée, en
        principe à partir d'une valorisation économique des revenus attendus. Plus la durée est
        longue, plus la nue-propriété est bon marché.
      </p>
      <p>
        Il ne faut pas confondre cette clé avec le barème fiscal de{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/10233-PGP.html/identifiant=BOI-IR-BASE-10-10-30-20170406"
          target="_blank"
          rel="noreferrer"
        >
          l'article 669 du code général des impôts
        </a>
        . Ce barème sert à calculer des impôts, lors d'une donation par exemple. Pour un usufruit à
        durée fixe, il retient 23 % de la valeur de la pleine propriété par période de dix ans, sans
        fraction : un usufruit de cinq ans et un usufruit de dix ans y valent tous deux 23 %. Le
        prix que la SCPI vous propose peut s'en écarter largement, et c'est lui que vous payez.
      </p>
      <p>
        La première question à poser est donc : quels revenus annuels justifient cette clé ? Divisez
        la décote par le nombre d'années et rapportez le résultat à la valeur de la part. Avec 35 %
        sur dix ans, l'ordre de grandeur est de 3,5 points par an, à comparer avec ce que la même
        part vous laisserait après impôt en pleine propriété. Ce calcul rapide ignore le calendrier
        des versements, mais il suffit à repérer une clé qui avantage nettement l'usufruitier.
      </p>
      <p>
        Les frais de souscription sont en principe partagés entre nu-propriétaire et usufruitier
        selon la même clé. L'AMF a reproché à des distributeurs de présenter les coûts comme pour un
        achat en pleine propriété. Exigez un chiffrage propre à votre part du démembrement,
        rémunération du vendeur comprise.
      </p>

      <h2>Quels impôts paie un nu-propriétaire de parts de SCPI ?</h2>
      <h3>Pendant le démembrement : pas de revenus imposables</h3>
      <p>
        L'usufruitier perçoit le résultat courant de la SCPI et en supporte l'impôt.{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/3134-PGP.html/identifiant=BOI-BIC-CHAMP-70-20-10-20-20120912"
          target="_blank"
          rel="noreferrer"
        >
          L'article 8 du code général des impôts
        </a>{" "}
        précise que le nu-propriétaire n'est pas imposé sur ce résultat. En l'absence de convention
        contraire, il peut en revanche être imposé sur les profits exceptionnels, comme la
        plus-value dégagée par la vente d'un immeuble. Demandez comment les statuts et la convention
        de démembrement répartissent ces gains, et qui encaisse l'argent.
      </p>
      <p>
        Le crédit est le point qui surprend. Les intérêts d'un emprunt personnel pris pour acheter
        la nue-propriété de parts{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/5808-PGP.html/identifiant=BOI-RFPI-BASE-20-80-20170901"
          target="_blank"
          rel="noreferrer"
        >
          ne sont pas déductibles des revenus fonciers
        </a>
        , même de ceux que vous tirez d'autres biens. Si un schéma financier qu'on vous présente
        compte sur cette déduction, il est faux.
      </p>
      <h3>L'impôt sur la fortune immobilière</h3>
      <p>
        L'article 968 du code général des impôts pose que le bien démembré est déclaré pour sa
        valeur en pleine propriété{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/11310-PGP.html/identifiant=BOI-PAT-IFI-20-20-30-10-20180608"
          target="_blank"
          rel="noreferrer"
        >
          par l'usufruitier
        </a>
        . Pour une nue-propriété de SCPI achetée dans ces conditions, vous n'avez donc rien à
        déclarer. Le texte prévoit des exceptions, notamment certains usufruits issus d'une
        succession ou d'une vente avec réserve d'usufruit, et l'administration peut écarter les
        montages destinés à éluder l'impôt. Si vous envisagez que votre propre société achète
        l'usufruit, la valeur de cet usufruit entrera dans celle de vos titres, et le montage
        demande un examen juridique séparé. La dette contractée pour acheter une nue-propriété qui
        n'est pas imposable{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/11364-PGP.html/identifiant=BOI-PAT-IFI-20-40-10-20240605"
          target="_blank"
          rel="noreferrer"
        >
          ne se déduit pas non plus de l'IFI
        </a>
        .
      </p>
      <h3>La plus-value si vous revendez après le terme</h3>
      <p>
        La vente de parts de SCPI relève des{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/6307-PGP.html/identifiant=BOI-RFPI-SPI-10-20-20160706"
          target="_blank"
          rel="noreferrer"
        >
          plus-values immobilières
        </a>
        . On pourrait croire que la décote devient un gain taxable, puisque vous n'avez payé que la
        nue-propriété et que l'usufruit vous est revenu gratuitement. Pour les plus-values
        immobilières,{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/309-PGP.html/identifiant=BOI-RFPI-PVI-20-10-20-10-20120912"
          target="_blank"
          rel="noreferrer"
        >
          l'administration admet
        </a>{" "}
        que le prix d'acquisition retenu soit la valeur de la pleine propriété au jour où vous avez
        acquis la nue-propriété. Faites confirmer par écrit que cette tolérance s'applique à la SCPI
        visée, car le prix d'acquisition de parts de société connaît aussi des corrections propres.
      </p>
      <p>
        Sur une plus-value restante, l'impôt est de 19 % et les prélèvements sociaux de 17,2 %, avec
        des abattements selon la durée qui mènent à une{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10864"
          target="_blank"
          rel="noreferrer"
        >
          exonération après 22 ans pour l'impôt et 30 ans pour les prélèvements sociaux
        </a>
        . Après réunion des deux droits, la durée de détention court depuis la première acquisition,
        donc depuis votre achat de la nue-propriété. Une surtaxe s'ajoute au-delà de 50 000 € de
        plus-value imposable.
      </p>

      <h2>Pleine propriété, nue-propriété ou assurance vie : laquelle choisir ?</h2>
      <p>
        La nue-propriété convient à qui veut reporter ses revenus à une date connue. La pleine
        propriété sert qui veut un complément de revenus tout de suite. L'assurance vie garde une
        porte de sortie et une fiscalité différée, au prix des frais du contrat.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Pleine propriété en direct</th>
            <th>Nue-propriété en direct</th>
            <th>SCPI en assurance vie</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Prix d'entrée</td>
            <td>Prix de la part</td>
            <td>Fraction du prix, selon la clé et la durée</td>
            <td>Valeur de l'unité de compte</td>
          </tr>
          <tr>
            <td>Revenus</td>
            <td>Versés à l'associé</td>
            <td>Aucun jusqu'au terme</td>
            <td>Réinvestis dans le contrat, parfois en partie seulement</td>
          </tr>
          <tr>
            <td>Impôt pendant la détention</td>
            <td>Barème et 17,2 % de prélèvements sociaux chaque année</td>
            <td>Rien sur le résultat courant</td>
            <td>Rien tant qu'il n'y a pas de rachat</td>
          </tr>
          <tr>
            <td>IFI</td>
            <td>Fraction immobilière imposable</td>
            <td>En principe déclarée par l'usufruitier</td>
            <td>Fraction immobilière imposable</td>
          </tr>
          <tr>
            <td>Sortie avant la date prévue</td>
            <td>Retrait ou vente des parts, sans délai garanti</td>
            <td>Cession d'un droit sans revenu, très incertaine</td>
            <td>Rachat, aux conditions du contrat</td>
          </tr>
          <tr>
            <td>Frais propres</td>
            <td>Ceux de la SCPI</td>
            <td>Ceux de la SCPI, partagés selon la clé</td>
            <td>Ceux de la SCPI et du contrat</td>
          </tr>
        </tbody>
      </table>
      <p>
        En assurance vie, les gains retirés après huit ans bénéficient d'un abattement annuel de 4
        600 € pour une personne seule et de 9 200 € pour un couple, puis sont imposés à{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          7,5 % ou 12,8 %
        </a>{" "}
        selon les cas, avec les prélèvements sociaux en plus. Les unités de compte immobilières
        restent dans{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/11314-PGP.html/identifiant%3DBOI-PAT-IFI-20-20-30-30-20180608"
          target="_blank"
          rel="noreferrer"
        >
          l'assiette de l'IFI
        </a>
        . Les enveloppes sont comparées plus en détail dans le{" "}
        <LienArticle slug="guide-achat-scpi-isr">guide d'achat des SCPI ISR</LienArticle>, et notre{" "}
        <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a> donne un premier ordre
        de grandeur.
      </p>

      <h2>Cas chiffré : 65 000 € placés pour dix ans</h2>
      <p>
        L'exemple est pédagogique et ne décrit aucune SCPI. Vous disposez de 65 000 €. La part vaut
        200 € en pleine propriété et la commission de souscription est de 10 %, comprise dans le
        prix, de sorte que la valeur de retrait est de 180 € quand le prix ne bouge pas. En
        nue-propriété à 65 %, vous obtenez 500 parts, soit 100 000 € de valeur en pleine propriété.
        En pleine propriété, vous en obtenez 325. Nous supposons pour cette dernière une
        distribution de 5 % par an, constante, imposée comme revenu foncier avec 17,2 % de
        prélèvements sociaux.
      </p>
      <table>
        <thead>
          <tr>
            <th>Au bout de 10 ans, prix de part inchangé</th>
            <th>Capital à la valeur de retrait</th>
            <th>Revenus nets cumulés</th>
            <th>Total</th>
            <th>Rendement annuel net</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Nue-propriété</td>
            <td>90 000 €</td>
            <td>0 €</td>
            <td>90 000 €</td>
            <td>environ 3,3 %</td>
          </tr>
          <tr>
            <td>Pleine propriété, tranche à 11 %</td>
            <td>58 500 €</td>
            <td>environ 23 300 €</td>
            <td>environ 81 800 €</td>
            <td>environ 2,7 %</td>
          </tr>
          <tr>
            <td>Pleine propriété, tranche à 30 %</td>
            <td>58 500 €</td>
            <td>environ 17 200 €</td>
            <td>environ 75 700 €</td>
            <td>environ 1,7 %</td>
          </tr>
          <tr>
            <td>Pleine propriété, tranche à 41 %</td>
            <td>58 500 €</td>
            <td>environ 13 600 €</td>
            <td>environ 72 100 €</td>
            <td>environ 1,1 %</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le rendement annuel est le taux qui égalise la mise aux sommes reçues, aux dates où elles
        sont reçues. Le calcul suppose que la tolérance sur la plus-value s'applique, ignore la part
        déductible de la CSG et le délai de jouissance. Il ne promet aucun résultat : les
        performances passées ne préjugent pas des performances futures et le capital peut être perdu
        en partie.
      </p>
      <p>Changez maintenant deux hypothèses, le prix de la part à l'arrivée et la clé.</p>
      <table>
        <thead>
          <tr>
            <th>Nue-propriété, valeur à 10 ans</th>
            <th>Prix de part en baisse de 10 %</th>
            <th>Prix inchangé</th>
            <th>Prix en hausse de 10 %</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Clé à 65 %</td>
            <td>81 000 € (2,2 % par an)</td>
            <td>90 000 € (3,3 % par an)</td>
            <td>99 000 € (4,3 % par an)</td>
          </tr>
          <tr>
            <td>Clé à 75 %</td>
            <td>70 200 € (0,8 % par an)</td>
            <td>78 000 € (1,8 % par an)</td>
            <td>85 800 € (2,8 % par an)</td>
          </tr>
        </tbody>
      </table>
      <p>
        Avec une clé à 75 %, la nue-propriété fait à peu près jeu égal avec la pleine propriété pour
        une tranche à 30 % (1,8 % contre 1,7 %), et fait moins bien qu'elle à 11 %. Une clé dix
        points plus chère efface presque tout l'avantage fiscal. Refaites le tableau avec la clé
        qu'on vous propose, et lisez pour la pleine propriété notre{" "}
        <LienArticle slug="scpi-isr-rendement-net-reel-apres-frais-et-impots">
          calcul du rendement net d'une SCPI ISR après frais et impôts
        </LienArticle>
        , qui détaille la méthode.
      </p>

      <h2>Quels sont les risques d'une nue-propriété de SCPI ?</h2>
      <p>
        Vous ne recevez rien pendant toute la durée. Si vos revenus chutent, si vous divorcez ou si
        vous devez aider un proche, ces parts ne paieront aucune dépense.
      </p>
      <p>
        La liquidité, déjà limitée pour une SCPI, l'est davantage en démembrement. Pour les parts en
        général, la{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000027810952"
          target="_blank"
          rel="noreferrer"
        >
          loi prévoit un registre des ordres
        </a>{" "}
        et des mesures quand les demandes restent en attente, mais aucun délai de rachat garanti.
        Une nue-propriété isolée intéresse encore moins d'acheteurs.
      </p>
      <p>
        La valeur de la part au terme est inconnue. Vous entrez à un prix fixé aujourd'hui et vous
        constaterez dans dix ans celui des immeubles. La décote amortit une baisse, comme le montre
        le tableau, sans l'exclure : une chute de prix plus forte que la marge obtenue à l'entrée
        vous fait perdre de l'argent.
      </p>
      <p>
        La durée elle-même est un risque. Une SCPI peut changer de stratégie, de société de gestion
        ou de label en dix ou quinze ans, et vous n'aurez pas la sortie pour réagir. Regardez qui
        est l'usufruitier et ce que la convention prévoit s'il est mis en liquidation.
      </p>
      <p>
        Choisissez enfin le terme en fonction de votre départ à la retraite. Un démembrement qui
        s'achève trois ans avant ajoute des revenus fonciers à un salaire encore imposé au taux
        fort. À l'inverse, un terme trop lointain vous prive de revenus au moment où vous en aurez
        besoin. La retraite ne fait pas toujours baisser la tranche : estimez vos pensions et vos
        autres loyers avant de tabler dessus.
      </p>

      <h2>Qu'ajoute le label ISR à une nue-propriété, et qu'est-ce qu'il n'ajoute pas ?</h2>
      <p>
        Le label ISR immobilier atteste que la société de gestion note les immeubles sur des
        critères environnementaux, sociaux et de gouvernance, suit des plans d'amélioration et se
        soumet à un audit. Son référentiel immobilier a été révisé par un{" "}
        <a
          href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055150388"
          target="_blank"
          rel="noreferrer"
        >
          arrêté du 25 novembre 2026
        </a>
        , applicable à partir du 1ᵉʳ janvier 2027. La labellisation fonctionne par cycles de trois
        ans.
      </p>
      <p>
        Pour un nu-propriétaire, ce cycle compte : un démembrement de dix ans en traverse plusieurs,
        et le label peut ne pas être renouvelé en cours de route. Vous ne pourriez pas sortir pour
        autant. Demandez sous quelle version du référentiel la SCPI est labellisée et la date de son
        prochain audit.
      </p>
      <p>
        Le label ne fixe ni la clé de répartition ni le prix de la part, et ne garantit pas de
        pouvoir revendre. Il ne dit rien non plus de la valeur de vos parts au terme. Une SCPI
        labellisée dont les immeubles exigent de lourds travaux peut voir ses revenus baisser, ce
        qui pèse d'abord sur l'usufruitier, puis sur vous au moment de récupérer la pleine
        propriété. La lecture du rapport extra-financier est expliquée dans{" "}
        <LienArticle slug="scpi-isr-vs-scpi-classique">SCPI ISR ou SCPI classique</LienArticle>.
      </p>

      <h2>Pour qui la nue-propriété de SCPI est-elle une mauvaise idée ?</h2>
      <p>Nous la déconseillons dans les situations suivantes.</p>
      <ul>
        <li>Vous n'avez pas d'épargne disponible à côté, de quoi couvrir un accident de revenu.</li>
        <li>Un projet daté (achat, études, création d'entreprise) tombe avant le terme.</li>
        <li>
          Vous êtes imposé à 11 % ou pas du tout : la décote doit alors remplacer des revenus que
          vous auriez gardés presque entiers, et la comparaison se renverse vite.
        </li>
        <li>Votre patrimoine est déjà surtout immobilier.</li>
        <li>Le montage repose sur un crédit dont vous comptiez déduire les intérêts.</li>
        <li>Vous voulez pouvoir changer d'avis sur la SCPI, sur le secteur ou sur le label.</li>
      </ul>
      <p>
        L'âge compte aussi. À un âge avancé, un terme long expose vos héritiers à payer des droits
        sur des parts qui ne rapportent encore rien.
      </p>

      <h2>Comment vérifier une offre avant de signer ?</h2>
      <ol>
        <li>
          Fixez le terme à partir de votre date de départ envisagée, avant de regarder les SCPI.
        </li>
        <li>
          Demandez la clé de répartition pour cette durée et l'hypothèse de revenus qui la justifie.
        </li>
        <li>
          Lisez la convention de démembrement : répartition des profits exceptionnels, sort des
          parts en cas de défaillance de l'usufruitier, conditions de cession.
        </li>
        <li>
          Obtenez le détail écrit des frais et de la rémunération du vendeur pour la nue-propriété
          et pour l'usufruit. Un vendeur qui se porte aussi usufruitier a un intérêt à signaler.
        </li>
        <li>
          Examinez la SCPI comme en pleine propriété : occupation, endettement, parts en attente de
          retrait, évolution du prix, rapport extra-financier.
        </li>
      </ol>
      <p>
        L'offre figure dans le document d'informations clés et la note d'information. Vérifiez aussi
        l'immatriculation de votre interlocuteur sur orias.fr.
      </p>

      <h2>Vos questions sur la nue-propriété de SCPI ISR</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Décider : le terme d'abord, la clé ensuite</h2>
      <p>
        Si la somme peut attendre le terme, que vous êtes imposé à 30 % ou plus et que la clé tient
        la comparaison avec vos revenus nets en pleine propriété, la nue-propriété fait ce qu'on lui
        demande. Elle transforme des revenus que vous ne voulez pas aujourd'hui en parts complètes à
        une date choisie. Signer sans ce calcul peut vous laisser dix ans avec un placement
        invendable et un avantage nul.
      </p>
      <p>
        Pour situer cette poche à côté de votre PER et de votre assurance vie, lisez{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          quelle enveloppe pour investir responsable
        </LienArticle>
        , qui aide à répartir entre argent bloqué et argent disponible. La façon dont nous sommes
        rémunérés sur les SCPI figure sur la page <a href="/tarifs">tarifs</a>.
      </p>
      <p>
        EXP Capital (ORIAS n° 25005915) accompagne les épargnants sur{" "}
        <a href="/cgp-investissement-responsable">l'investissement responsable</a>. Vous pouvez
        échanger avec un conseiller, avec la clé de répartition et la durée qu'on vous propose : le
        premier échange est offert et sans engagement.
      </p>
      <p>
        <em>
          Article informatif. Les parts de SCPI présentent un risque de perte en capital et de
          liquidité, et leurs revenus ne sont pas garantis. Les règles fiscales citées sont celles
          consultées le 26 décembre 2026 et peuvent changer.
        </em>
      </p>
    </>
  );
}
