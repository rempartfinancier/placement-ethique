import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "plan-epargne-avenir-climat-peac-fonctionnement-limites",
  title: "Plan d'épargne avenir climat : un bon placement pour votre enfant ?",
  excerpt:
    "Exonéré d'impôt mais bloqué et non garanti, le PEAC convient à une épargne d'au moins cinq ans. Conditions, supports financés, frais et comparaison.",
  readingTime: "18 min",
  category: "Enveloppes",
  date: "2026-12-28",
  tags: ["PEAC", "épargne enfant", "transition écologique", "Greenfin", "Label ISR", "fiscalité"],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Jusqu'à quel âge peut-on ouvrir un plan d'épargne avenir climat ?",
      a: "Il faut avoir moins de 21 ans à l'ouverture et résider en France à titre habituel. Aucun âge minimum n'est fixé : un parent peut l'ouvrir pour un enfant mineur. Chaque personne ne peut détenir qu'un seul plan, qui est clôturé au 31 décembre de l'année de ses 30 ans.",
    },
    {
      q: "Peut-on retirer l'argent d'un PEAC à 18 ans ?",
      a: "Oui, à condition que le plan ait aussi été ouvert depuis plus de cinq ans. Un plan ouvert à 16 ans ne permet donc un retrait qu'après 21 ans. Avant 18 ans, le retrait n'est prévu qu'en cas d'invalidité du titulaire ou de décès d'un de ses parents.",
    },
    {
      q: "Le capital versé sur un PEAC est-il garanti ?",
      a: "Non. Service-public indique que le capital investi n'est pas garanti et que vous pouvez en perdre une partie. La sécurisation progressive de la gestion pilotée réduit l'ampleur d'une baisse à l'approche de l'échéance sans la supprimer.",
    },
    {
      q: "Les gains d'un PEAC sont-ils exonérés d'impôt ?",
      a: "Oui, d'impôt sur le revenu et de prélèvements sociaux, tant que les conditions du plan sont respectées. Le gain retiré doit tout de même figurer sur la déclaration de revenus, et il s'ajoute au revenu fiscal de référence. Une perte n'est pas déductible d'autres gains.",
    },
    {
      q: "Les grands-parents peuvent-ils ouvrir un PEAC pour leur petit-enfant ?",
      a: "La fiche de service-public prévoit l'ouverture pour un mineur par un de ses parents. Les grands-parents peuvent en revanche donner à l'enfant les sommes qui seront versées sur le plan, par présent d'usage ou par don déclaré.",
    },
    {
      q: "Un PEAC ne contient-il que des fonds verts ?",
      a: "Les titres éligibles doivent remplir des conditions précises : label Greenfin, label ISR complété d'exigences climatiques, ou obligations environnementales, notamment. Une part à faible risque est aussi prévue, et dans la version assurance elle peut comprendre des droits en euros auxquels les textes commentés par le BOFiP n'attachent aucun label. Demandez la liste des supports avant de signer.",
    },
    {
      q: "Peut-on transférer un PEAC dans un autre établissement ?",
      a: "Oui, vers un autre PEAC. Les frais sont plafonnés à 1 % des droits acquis, et aucun frais n'est dû lorsque le plan a plus de cinq ans et que son titulaire est majeur. Le nouveau plan doit respecter le profil d'investissement de l'ancien.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          Le plan d'épargne avenir climat (PEAC) est un bon choix pour une somme dont votre enfant
          n'aura besoin ni avant ses 18 ans ni avant cinq ans, si vous acceptez qu'elle puisse
          baisser. Les gains sont exonérés d'impôt sur le revenu et de prélèvements sociaux, et
          l'argent va vers des titres soumis à des critères liés à la transition écologique. Pour
          une dépense proche ou une épargne qui doit rester disponible, le livret A ou le livret
          jeune conviennent mieux.
        </p>
      </div>

      <p>
        Vous voulez mettre de côté pour un enfant ou un petit-enfant, sur dix ans ou davantage, et
        savoir ce que cet argent finance. Le livret A est sûr mais vous n'en choisissez pas
        l'emploi. L'assurance vie au nom de l'enfant laisse le choix des supports, à condition de
        les trier vous-même. Entre les deux, la loi a créé en 2023 un produit réservé aux moins de
        21 ans, avec des règles de sortie strictes.
      </p>

      <h2>Qu'est-ce que le plan d'épargne avenir climat ?</h2>
      <p>
        Le PEAC est un produit d'épargne à moyen et long terme créé par l'article 34 de la loi du 23
        octobre 2023 relative à l'industrie verte. Il est disponible depuis le 1er juillet 2024. Son
        objet, tel que le résume le{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/14542-PGP.html/identifiant%3DBOI-RPPM-RCM-40-70-20250410"
          target="_blank"
          rel="noreferrer"
        >
          Bulletin officiel des finances publiques
        </a>{" "}
        (BOFiP), est de permettre aux jeunes de se constituer un capital avant leur entrée dans la
        vie active tout en finançant la transition écologique. Son régime figure aux articles L.
        221-34-2 à L. 221-34-4 du code monétaire et financier.
      </p>
      <p>
        Il existe sous deux formes. Chez une banque ou une entreprise d'investissement, c'est un
        compte-titres associé à un compte en espèces. Chez un assureur, une mutuelle ou une
        institution de prévoyance, c'est un contrat de capitalisation en unités de compte. La
        différence compte à deux endroits, la sécurisation de l'épargne et les frais, sur lesquels
        nous revenons plus bas.
      </p>
      <p>
        Le produit reste peu répandu. Le 25 novembre 2026,{" "}
        <a
          href="https://www.senat.fr/seances/s202611/s20261125/s20261125_mono.html"
          target="_blank"
          rel="noreferrer"
        >
          au Sénat
        </a>
        , la rapporteure générale de la commission des finances a indiqué que le nombre de plans
        souscrits était passé de 5 000 à 20 000, et un amendement visant à supprimer le dispositif a
        été rejeté le même jour. La même intervention évoquait les réticences des banques : vérifiez
        que votre établissement le propose.
      </p>

      <h3>Qui peut l'ouvrir, et pour qui ?</h3>
      <p>
        Le titulaire doit avoir moins de 21 ans à l'ouverture et résider en France. Il n'y a pas
        d'âge minimum : un parent peut ouvrir le plan pour un enfant mineur, comme le précise{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F38201"
          target="_blank"
          rel="noreferrer"
        >
          la fiche de service-public
        </a>
        . Une personne ne peut avoir qu'un plan, et un plan n'a qu'un titulaire : il en faut un par
        enfant.
      </p>
      <p>
        La date d'ouverture retenue est celle du premier versement, qui peut être postérieure à la
        signature du contrat. Elle fait partir le délai de blocage de cinq ans. Si vous signez sans
        verser, rien ne court.
      </p>

      <h2>Quand l'argent est-il disponible, et que se passe-t-il à 18 ans ?</h2>
      <p>
        Les versements se font en argent, sans rythme ni minimum légal (l'établissement peut en
        fixer au contrat), dans la limite de 22 950 € cumulés depuis l'ouverture. Les gains ne
        comptent pas dans ce plafond. Le montant est le même que le plafond de dépôt du{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2365"
          target="_blank"
          rel="noreferrer"
        >
          livret A
        </a>
        , mais les deux se cumulent.
      </p>
      <p>
        Pour retirer, il faut réunir deux conditions : un plan ouvert depuis plus de cinq ans et un
        titulaire d'au moins 18 ans. L'âge du premier versement décide donc de la date à laquelle
        l'argent se libère.
      </p>
      <table>
        <thead>
          <tr>
            <th>Âge au premier versement</th>
            <th>Retrait possible à partir de</th>
            <th>Durée minimale de blocage</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>3 ans</td>
            <td>18 ans</td>
            <td>15 ans</td>
          </tr>
          <tr>
            <td>10 ans</td>
            <td>18 ans</td>
            <td>8 ans</td>
          </tr>
          <tr>
            <td>15 ans</td>
            <td>un peu après 20 ans</td>
            <td>plus de 5 ans</td>
          </tr>
          <tr>
            <td>20 ans</td>
            <td>un peu après 25 ans</td>
            <td>plus de 5 ans</td>
          </tr>
        </tbody>
      </table>

      <h3>Les deux cas de sortie avant 18 ans</h3>
      <p>
        Jusqu'aux 18 ans du titulaire, les sommes ne peuvent être retirées, même en partie, qu'en
        cas d'invalidité du titulaire ou de décès de l'un de ses parents. Avant 16 ans, l'opération
        demande l'autorisation du représentant légal. Entre 16 et 18 ans, le jeune peut agir seul,
        sauf opposition de ce représentant. Il faut remettre au gestionnaire une attestation avant
        le retrait.
      </p>
      <p>
        Un divorce, un déménagement, des études à l'étranger ou un coup dur financier ne figurent
        pas parmi les motifs. Ne versez que de l'argent dont la famille peut se passer. Le décès du
        titulaire avant 30 ans entraîne par ailleurs la clôture du plan, et ses héritiers récupèrent
        l'épargne.
      </p>

      <h3>À la majorité, puis jusqu'à 30 ans</h3>
      <p>
        Le plan ne se ferme pas à 18 ans. Il est au nom de votre enfant, qui en devient maître à sa
        majorité et peut, une fois les cinq ans écoulés, retirer tout ou partie sans avoir à
        justifier l'usage. Un retrait partiel ne clôture pas le plan, mais il met fin aux versements
        : après ce premier retrait, plus un euro ne peut y entrer. Un jeune majeur qui prélève 500 €
        pour son permis perd la possibilité d'alimenter son plan.
      </p>
      <p>
        La limite d'âge de 21 ans vaut pour l'ouverture ; la doctrine fiscale ne mentionne pas
        d'autre limite d'âge aux versements. La clôture est automatique au 31 décembre de l'année
        des 30 ans, et le produit du rachat est placé sur un compte au nom du titulaire. À
        l'ouverture, vous pouvez choisir une date d'échéance plus proche, modifiable à tout moment.
      </p>

      <h3>Changer d'établissement</h3>
      <p>
        Le plan se transfère vers un autre PEAC en conservant sa date d'ouverture et ses conditions
        de retrait. Les frais de transfert sont plafonnés à 1 % des droits acquis. Ils disparaissent
        lorsque le plan a plus de cinq ans et que le titulaire a au moins 18 ans.
      </p>

      <h2>Les gains du PEAC sont-ils imposés à la sortie ?</h2>
      <p>
        Non, ni à l'impôt sur le revenu ni aux prélèvements sociaux, tant que les conditions
        d'ouverture et de fonctionnement sont respectées. En cas de manquement, le plan est clôturé
        et le gain exonéré à tort devient imposable. Sur un compte-titres, les plus-values subissent
        en 2026 un{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F21618"
          target="_blank"
          rel="noreferrer"
        >
          prélèvement forfaitaire de 31,4 %
        </a>{" "}
        (12,8 % d'impôt et 18,6 % de prélèvements sociaux).
      </p>
      <p>Trois détails échappent souvent aux familles.</p>
      <ul>
        <li>
          Le gain retiré se déclare, même exonéré, sur la déclaration complémentaire n° 2042 C. Si
          l'enfant est rattaché à votre foyer, c'est à vous de le porter sur la vôtre.
        </li>
        <li>
          Ce gain est ajouté au revenu fiscal de référence, qui sert de critère à diverses aides et
          à certaines dispenses fiscales.
        </li>
        <li>
          Une perte constatée à la sortie ne s'impute sur aucun gain. Sur un compte-titres, une
          moins-value peut au contraire se déduire de plus-values.
        </li>
      </ul>
      <p>
        Lors d'un retrait partiel, seule la part de gain contenue dans la somme retirée est comptée.
        Sur un plan de 10 000 € alimenté par 8 000 €, un retrait de 2 500 € correspond à 2 000 € de
        versements et 500 € de gain.
      </p>

      <h2>Que finance un plan d'épargne avenir climat ?</h2>
      <p>
        La loi réserve les versements à des titres qui contribuent au financement de la transition
        écologique, complétés par des instruments à faible risque. Les émetteurs doivent avoir leur
        siège dans l'Union européenne ou l'Espace économique européen, et les fonds doivent
        eux-mêmes investir dans des titres d'émetteurs de cette zone. Beaucoup de fonds ISR
        internationaux ne répondent pas à ce critère.
      </p>
      <p>
        Les titres éligibles comprennent des fonds d'investissement de plusieurs catégories (dont
        les fonds européens d'investissement à long terme, dits ELTIF), des obligations d'États
        européens à dimension environnementale et des obligations conformes au règlement européen
        sur les obligations vertes. Pour les fonds, le{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/14542-PGP.html/identifiant%3DBOI-RPPM-RCM-40-70-20250410"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP
        </a>{" "}
        détaille deux portes d'entrée.
      </p>
      <p>
        La première est le label Greenfin, avec des documents précontractuels annonçant que le fonds
        a pour objectif prépondérant l'investissement durable dans des activités qui contribuent à
        des objectifs climatiques.
      </p>
      <p>
        La seconde est le label ISR, et il ne suffit pas à lui seul. Les deux indicateurs de
        durabilité choisis par le fonds doivent porter sur le climat. Le fonds doit en plus investir
        au moins la moitié de son actif net dans des secteurs à fort impact climatique, en évaluant
        les plans de transition des entreprises, ou s'engager à respecter les exigences des indices
        européens « Accord de Paris ». Un fonds qui affiche le label ISR n'est donc pas
        automatiquement éligible au PEAC.
      </p>

      <h3>Ce que ces labels garantissent, et ce qu'ils laissent ouvert</h3>
      <p>
        Un label atteste qu'un fonds respecte un cahier des charges contrôlé par un organisme tiers.
        Il ne promet aucun rendement, ne protège pas contre une baisse et ne garantit pas que chaque
        ligne du portefeuille correspondra à l'idée que vous vous faites de l'écologie. Investir 50
        % dans des secteurs à fort impact climatique signifie précisément détenir des entreprises
        industrielles ou énergétiques dont l'empreinte est lourde, avec le pari qu'elles se
        transforment.
      </p>
      <p>
        Les deux référentiels diffèrent nettement. Notre article{" "}
        <LienArticle slug="label-greenfin-vs-label-isr">
          Label Greenfin et Label ISR, les différences
        </LienArticle>{" "}
        compare leurs exclusions, et{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ce que garantit le Label ISR
        </LienArticle>{" "}
        détaille les limites du second. La liste des dix premières positions du fonds, dans son
        rapport périodique, reste la meilleure façon de savoir ce que l'argent de votre enfant
        détient.
      </p>

      <h3>La gestion pilotée sécurise deux ans avant l'échéance</h3>
      <p>
        Sauf décision contraire et expresse du titulaire, les versements suivent une allocation qui
        réduit progressivement le risque. C'est la règle de l'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048244370"
          target="_blank"
          rel="noreferrer"
        >
          article L. 221-34-3
        </a>
        . L'
        <a
          href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049723819"
          target="_blank"
          rel="noreferrer"
        >
          arrêté du 15 juin 2024
        </a>{" "}
        impose qu'à partir de deux ans avant la date de liquidation envisagée, au moins 70 % de
        l'encours soit placé en actifs à faible risque. Service-public présente la même règle comme
        un maximum de 30 % d'actifs à risque élevé.
      </p>
      <p>
        Tout dépend de la date que vous indiquez. Pour un capital destiné aux études, une échéance
        fixée aux 18 ans déclenche la sécurisation vers 16 ans. Si la date reste calée sur les 30
        ans, le plan peut être encore largement exposé aux marchés le jour où votre enfant en a
        besoin. Demandez quelle date figure au contrat, et corrigez-la quand le projet se précise.
      </p>
      <p>
        En gestion libre, vous choisissez les supports et faites vous-même les arbitrages, sans
        sécurisation automatique. Nous la réservons à quelqu'un qui s'engage à revoir le plan au
        moins une fois par an.
      </p>

      <h3>La part prudente n'est pas forcément verte</h3>
      <p>
        Dans la version assurance, les versements peuvent aussi aller sur des droits en euros ou sur
        des parts de provision de diversification pour réduire le risque. Les conditions de label
        décrites par le BOFiP visent les titres, elles ne visent pas ces droits. Un fonds en euros
        finance l'actif général de l'assureur, dont vous ne choisissez pas la composition. Si ce que
        finance l'épargne motive votre choix, demandez de quoi sera faite la poche prudente, qui
        peut représenter la plus grande part du plan en fin de parcours.
      </p>

      <h2>Peut-on perdre de l'argent avec un PEAC ?</h2>
      <p>
        Oui. Le capital n'est pas garanti, et le blocage empêche de sortir au moment de votre choix
        avant 18 ans. Sur une base illustrative de 10 000 €, une chute de 30 % des marchés fait
        perdre 3 000 € à un plan entièrement investi en actifs risqués. Si 30 % seulement y sont
        exposés et que le reste reste stable, la perte tombe à 900 €. Le reste peut aussi baisser :
        les obligations perdent de la valeur quand les taux montent.
      </p>
      <p>
        À moins de huit ans de l'échéance, nous limiterions nettement la part en actifs risqués. Si
        le besoin tombe dans moins de cinq ans, un livret fait mieux le travail. Le niveau de risque
        de chaque support se lit sur son document d'informations clés, sur une échelle de 1 à 7 que
        nous expliquons dans{" "}
        <LienArticle slug="risque-unites-de-compte-indicateur-sri-perte-en-capital">
          risque des unités de compte et indicateur SRI
        </LienArticle>
        . Au sens de l'arrêté, un actif à faible risque est noté 1 ou 2.
      </p>

      <h3>Les frais à demander avant de signer</h3>
      <p>
        L'établissement doit vous remettre avant la signature, pour chaque actif, la performance
        avant et après frais, les frais prélevés et les commissions qu'il percevra, puis actualiser
        ces informations chaque année. La fiche de service-public ne mentionne de plafond que pour
        les frais de transfert. Comparez donc les offres sur le total annuel : frais du plan ou du
        contrat, frais courants des fonds, frais d'entrée, coût de la gestion pilotée. Un point de
        frais en plus chaque année se voit sur dix ans, d'autant plus que la part prudente rapporte
        peu.
      </p>

      <h2>PEAC, livret A, livret jeune, assurance vie ou compte-titres ?</h2>
      <table>
        <thead>
          <tr>
            <th>Critère</th>
            <th>PEAC</th>
            <th>Livret A</th>
            <th>Livret jeune</th>
            <th>Assurance vie du mineur</th>
            <th>Compte-titres</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Âge</td>
            <td>Ouverture avant 21 ans</td>
            <td>Aucune condition</td>
            <td>De 12 à 25 ans</td>
            <td>Dès la naissance</td>
            <td>Selon l'établissement pour un mineur</td>
          </tr>
          <tr>
            <td>Plafond des versements</td>
            <td>22 950 €</td>
            <td>22 950 €</td>
            <td>1 600 €</td>
            <td>Aucun plafond légal</td>
            <td>Aucun plafond légal</td>
          </tr>
          <tr>
            <td>Disponibilité</td>
            <td>Après 18 ans et 5 ans de plan</td>
            <td>À tout moment</td>
            <td>À tout moment, avec accord parental avant 16 ans</td>
            <td>Rachat possible à tout moment</td>
            <td>À tout moment</td>
          </tr>
          <tr>
            <td>Capital garanti</td>
            <td>Non</td>
            <td>Oui</td>
            <td>Oui</td>
            <td>Sur le fonds en euros seulement</td>
            <td>Non</td>
          </tr>
          <tr>
            <td>Fiscalité des gains</td>
            <td>Exonération totale</td>
            <td>Exonération totale</td>
            <td>Exonération totale</td>
            <td>17,2 % de prélèvements sociaux, impôt au rachat avec abattement après 8 ans</td>
            <td>31,4 % de prélèvement forfaitaire, ou barème sur option</td>
          </tr>
          <tr>
            <td>Choix de ce qui est financé</td>
            <td>Parmi les titres éligibles liés à la transition</td>
            <td>Aucun</td>
            <td>Aucun</td>
            <td>Large, selon le contrat</td>
            <td>Le plus large</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le livret A rapporte 1,7 % depuis le 1er août 2026. Le{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2904"
          target="_blank"
          rel="noreferrer"
        >
          livret jeune
        </a>{" "}
        ne peut pas rapporter moins, et certaines banques offrent davantage : entre 12 et 25 ans,
        comparez son taux avant d'alimenter le livret A. Si votre réticence envers le livret A porte
        sur son emploi, notre article sur{" "}
        <LienArticle slug="livrets-epargne-solidaire-alternative-livret-a">
          les livrets et l'épargne solidaire
        </LienArticle>{" "}
        présente des options à capital plus sûr que le PEAC.
      </p>
      <p>
        Face à l'assurance vie, le PEAC gagne sur l'impôt et perd sur la souplesse. Le contrat
        d'assurance vie permet de racheter avant 18 ans, de dépasser 22 950 € et de choisir des
        supports hors d'Europe. Les gains y supportent les prélèvements sociaux de 17,2 %, et{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          après huit ans
        </a>{" "}
        un abattement annuel de 4 600 € sur les gains retirés efface l'impôt sur le revenu tant
        qu'ils restent sous ce montant. Les modalités d'ouverture et le pacte adjoint sont traités
        dans{" "}
        <LienArticle slug="assurance-vie-enfants-transmettre-valeurs">
          l'assurance vie au nom d'un enfant mineur
        </LienArticle>
        . Le compte-titres, lui, n'a d'intérêt ici que pour des titres que ni le PEAC ni le contrat
        n'acceptent.
      </p>

      <h2>Combien donnent 100 € par mois pendant dix ans ?</h2>
      <p>
        Prenons un exemple pédagogique : un plan ouvert aux 8 ans de l'enfant, 100 € versés au début
        de chaque mois jusqu'à ses 18 ans, soit 12 000 € au total. Les rendements annuels sont des
        hypothèses, constants et nets de tous frais, ce qu'aucun marché ne fait. Pour l'assurance
        vie et le compte-titres, nous supposons le même rendement et un impôt prélevé une seule fois
        à la sortie, avec des gains sous l'abattement de l'assurance vie.
      </p>
      <table>
        <thead>
          <tr>
            <th>Hypothèse de rendement net</th>
            <th>PEAC à 18 ans</th>
            <th>Assurance vie après prélèvements</th>
            <th>Compte-titres après impôt</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>−1 % par an</td>
            <td>11 412 €</td>
            <td>11 412 €</td>
            <td>11 412 €</td>
          </tr>
          <tr>
            <td>0 % par an</td>
            <td>12 000 €</td>
            <td>12 000 €</td>
            <td>12 000 €</td>
          </tr>
          <tr>
            <td>2 % par an</td>
            <td>13 282 €</td>
            <td>13 061 €</td>
            <td>12 879 €</td>
          </tr>
          <tr>
            <td>4 % par an</td>
            <td>14 718 €</td>
            <td>14 250 €</td>
            <td>13 864 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        À titre de repère, les mêmes versements sur un livret A dont le taux resterait à 1,7 %
        pendant dix ans donneraient environ 13 080 €, avec le capital garanti. Ce taux change au fil
        du temps, le calcul sert seulement à situer les ordres de grandeur.
      </p>
      <p>
        L'exonération rapporte quelques centaines d'euros sur cet horizon : 468 € de plus qu'en
        assurance vie et 854 € de plus qu'en compte-titres avec 4 % par an. Un écart de frais entre
        deux offres ou une mauvaise année à la fin pèsent autant. Une baisse de 30 % juste avant la
        sortie ramènerait les 14 718 € à environ 10 300 € sur un plan resté entièrement exposé,
        moins que les sommes versées. Ces montants sont des illustrations : les performances passées
        ne préjugent pas des performances futures, et le capital peut être perdu en partie. Vous
        pouvez refaire le calcul avec vos montants sur notre{" "}
        <a href="/outils/simulateur">simulateur de projection</a>.
      </p>

      <h2>Qui a intérêt à ouvrir un PEAC ?</h2>
      <p>
        Il convient à une famille qui dispose déjà d'une épargne de précaution, qui veut orienter un
        capital vers la transition écologique en Europe et qui vise une date précise après la
        majorité, à cinq ans au moins et de préférence à huit ou dix. Il intéresse aussi un jeune de
        18 à 20 ans qui épargne pour un projet situé après ses 25 ans et ne veut pas payer d'impôt
        sur les gains.
      </p>
      <p>
        Nous le déconseillons dans quatre cas : la somme peut servir avant la majorité (scolarité,
        orthodontie, séjour linguistique) ; la famille ne supporterait pas de voir le solde baisser
        ; le montant à placer dépasse largement le plafond et vous préférez un seul contrat ; vous
        voulez garder la maîtrise de l'argent après les 18 ans de l'enfant. Dans ce dernier cas,
        épargnez à votre propre nom.
      </p>

      <h3>Les questions à poser avant d'ouvrir</h3>
      <ol>
        <li>Quels fonds composent le plan, avec quel label et quelles dix premières positions ?</li>
        <li>De quoi est faite la part à faible risque, et quel est son label s'il y en a un ?</li>
        <li>Quelle date d'échéance sera inscrite au contrat, et comment la modifier ?</li>
        <li>Combien coûtent au total, chaque année, le plan, les fonds et le pilotage ?</li>
        <li>Quels versements minimaux sont exigés, et peut-on les suspendre sans frais ?</li>
        <li>Que faut-il fournir en cas de transfert ou de sortie anticipée ?</li>
      </ol>

      <h2>Parents : qui décide pour l'argent d'un enfant mineur ?</h2>
      <p>
        Les parents qui exercent l'autorité parentale sont{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F3132"
          target="_blank"
          rel="noreferrer"
        >
          administrateurs légaux
        </a>{" "}
        des biens de leur enfant et les gèrent ensemble lorsque l'autorité est conjointe. Ils ont
        aussi la jouissance légale de ces biens, c'est-à-dire le droit d'en percevoir les revenus,
        jusqu'aux 16 ans de l'enfant. L'argent reste celui de l'enfant et doit être géré dans son
        intérêt. L'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031322948"
          target="_blank"
          rel="noreferrer"
        >
          article 387-1 du code civil
        </a>{" "}
        soumet certains actes à l'autorisation préalable du juge des tutelles, dont des opérations
        sur titres financiers qui engagent le patrimoine du mineur de façon importante. Avant de
        placer un héritage ou une indemnité sur un produit bloqué et non garanti, interrogez le
        notaire ou la banque sur ce point.
      </p>
      <p>
        Celui qui donne peut fixer des conditions. Une donation peut confier la gestion des biens à
        un tiers, qui les administre à la place des parents (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031345303"
          target="_blank"
          rel="noreferrer"
        >
          article 384
        </a>
        ), ou exclure la jouissance légale des parents. Ces clauses s'écrivent au moment du don. Un
        grand-parent qui veut que son argent finance un PEAC peut le stipuler dans un écrit
        accompagnant le versement, que nous conseillons de faire relire par un notaire dès que la
        somme devient importante.
      </p>

      <h3>Alimenter le plan par un cadeau ou une donation</h3>
      <p>
        Une somme offerte pour un anniversaire, Noël ou un examen, proportionnée aux revenus et au
        patrimoine du donateur, est un présent d'usage et{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F36656"
          target="_blank"
          rel="noreferrer"
        >
          ne se déclare pas
        </a>
        . Au-delà, le don se déclare et profite d'un{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F14203"
          target="_blank"
          rel="noreferrer"
        >
          abattement renouvelable tous les quinze ans
        </a>{" "}
        : 100 000 € par parent et par enfant, 31 865 € par grand-parent et par petit-enfant. Le
        plafond du PEAC tient largement dans ces montants. Des virements mensuels réguliers d'un
        montant élevé ne sont pas forcément des présents d'usage : au moindre doute, déclarez. La
        place de ces dons dans une transmission plus large est traitée dans{" "}
        <LienArticle slug="donation-transmission-coherence-valeurs">
          donation et transmission selon ses valeurs
        </LienArticle>
        .
      </p>

      <h2>Vos questions sur le plan d'épargne avenir climat</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Choisir la date avant de choisir le plan</h2>
      <p>
        Commencez par écrire à quoi servira l'argent et quand. Une dépense avant 18 ans va sur un
        livret. Un projet à dix ans, avec la possibilité de voir le solde reculer en route, peut
        aller sur un PEAC dont la date d'échéance correspond au projet. Les deux se complètent très
        bien, et rien n'oblige à remplir le plan.
      </p>
      <p>
        Attendre a surtout un effet sur le calendrier : un plan ouvert à 16 ans reste fermé jusqu'à
        21 ans passés. Avant de signer quoi que ce soit, comparez avec{" "}
        <LienArticle slug="assurance-vie-enfants-transmettre-valeurs">
          le contrat d'assurance vie au nom de l'enfant
        </LienArticle>
        , qui reste la solution la plus souple, et avec le{" "}
        <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a> si vous hésitez entre
        plusieurs cadres fiscaux.
      </p>
      <p>
        Si vous voulez en parler, vous pouvez{" "}
        <a href="/cgp-investissement-responsable">échanger avec un conseiller du cabinet</a> lors
        d'un premier échange offert, pour obtenir des pistes sur la répartition entre livrets,
        assurance vie et PEAC.
      </p>
    </>
  );
}
