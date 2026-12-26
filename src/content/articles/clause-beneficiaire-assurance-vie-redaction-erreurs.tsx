import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "clause-beneficiaire-assurance-vie-redaction-erreurs",
  title: "Clause bénéficiaire d’assurance vie : rédiger sans erreur",
  excerpt:
    "Clause bénéficiaire d’assurance vie : désignez vos proches par rang, avec des parts et la représentation. Formulations à risque et exemples à valider.",
  readingTime: "20 min",
  category: "Transmission",
  date: "2026-12-26",
  tags: ["assurance vie", "clause bénéficiaire", "succession", "transmission", "démembrement"],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Peut-on modifier sa clause bénéficiaire à tout moment ?",
      a: "Oui, jusqu’au décès, tant que le bénéficiaire désigné n’a pas accepté dans les formes prévues par la loi. La modification passe par un avenant ou par un testament, sans que l’assureur puisse s’y opposer. Si l’assuré est une autre personne que le souscripteur, son accord est également nécessaire.",
    },
    {
      q: "Que signifie « mon conjoint » dans une clause après un divorce ?",
      a: "Le mot désigne la personne mariée avec vous au jour du décès. Après un divorce sans remariage, personne ne remplit ce rang et le capital va au rang suivant. Après un remariage, il revient au nouvel époux. Un partenaire de PACS ou un concubin n’est en principe pas un conjoint.",
    },
    {
      q: "Que devient le capital si le bénéficiaire meurt avant moi ?",
      a: "Sa désignation tombe, sauf mention contraire dans la clause. La part passe alors aux bénéficiaires que la clause prévoit à sa place (représentation ou rang suivant). S’il n’y en a aucun, le capital rejoint votre succession.",
    },
    {
      q: "Faut-il nommer ses enfants ou écrire « mes enfants » ?",
      a: "La formule « mes enfants, nés ou à naître, vivants ou représentés » couvre une naissance future et le décès d’un enfant qui laisse lui-même des enfants. Une liste de prénoms oublie l’enfant né après la signature. Vous pouvez nommer vos enfants si vous voulez en avantager ou en écarter un, dans la limite des droits des héritiers réservataires.",
    },
    {
      q: "Un bénéficiaire peut-il bloquer mon contrat ?",
      a: "Oui, s’il a accepté sa désignation avec votre accord. Vous ne pouvez alors plus changer le bénéficiaire, ni effectuer un rachat ou demander une avance sans son consentement. L’acceptation n’est pas possible sans votre accord tant que vous êtes en vie.",
    },
    {
      q: "Comment savoir si je suis bénéficiaire d’un contrat d’un proche décédé ?",
      a: "Interrogez l’Agira, gratuitement, en joignant l’acte de décès. Si l’assureur connaît le décès depuis plus de dix ans, les sommes ont été transférées à la Caisse des dépôts et se recherchent sur Ciclade.",
    },
    {
      q: "La clause bénéficiaire permet-elle de déshériter un enfant ?",
      a: "Le capital versé à un bénéficiaire désigné échappe en principe aux règles de la réserve héréditaire. Cette règle cesse si les primes versées étaient manifestement exagérées au regard de vos moyens, et les héritiers peuvent saisir le juge.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          Une clause bénéficiaire solide désigne des personnes identifiables, classées par rang (« à
          défaut »), avec leurs parts et le sort de la part de celui qui mourrait avant vous. Les
          erreurs les plus lourdes consistent à laisser la clause standard alors que vous vivez avec
          une personne sans être marié, à écrire un nom sans dire qui prend sa suite, et à ne plus
          relire le texte après un mariage, une séparation ou une naissance. Tant que personne n’a
          accepté le bénéfice du contrat, vous pouvez le réécrire.
        </p>
      </div>

      <p>
        Vous avez ouvert votre contrat il y a quelques années, une case précochée proposait « mon
        conjoint, à défaut mes enfants, à défaut mes héritiers », et vous avez signé. Depuis, vous
        vous êtes peut-être pacsé, séparé, remarié, ou vous élevez les enfants d’une autre union. La
        clause, elle, n’a pas bougé, et c’est elle que l’assureur lira.
      </p>
      <p>
        La clause bénéficiaire est la partie du contrat qui désigne les personnes appelées à
        recevoir le capital à votre décès. Elle figure au bulletin d’adhésion ou dans un avenant.
        Voici comment la lire, ce qui la fragilise et comment la refaire.
      </p>

      <h2>À quoi sert la clause bénéficiaire d’une assurance vie ?</h2>
      <p>
        Elle dit à l’assureur qui payer, et elle sort ce capital de votre succession. L’
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006793004"
          target="_blank"
          rel="noreferrer"
        >
          article L. 132-12 du Code des assurances
        </a>{" "}
        prévoit que le capital stipulé payable au décès à un bénéficiaire déterminé, ou à ses
        héritiers, ne fait pas partie de la succession de l’assuré. Le bénéficiaire est réputé y
        avoir eu seul droit depuis le jour du contrat.
      </p>
      <p>
        Le partage entre héritiers ne porte donc pas sur ces sommes, et la personne désignée peut
        n’avoir aucun lien de parenté avec vous. L’
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018154217"
          target="_blank"
          rel="noreferrer"
        >
          article L. 132-8
        </a>{" "}
        fixe la façon de désigner : un bénéficiaire doit être suffisamment défini pour être
        identifié au moment du décès, sans que son nom soit obligatoire. Sont admis, par exemple,
        les enfants nés ou à naître, ou les héritiers de l’assuré ou d’un bénéficiaire mort avant
        lui.
      </p>
      <p>
        Quand personne n’est identifiable, l’article L. 132-11 fait retomber le capital dans la
        succession. Le régime fiscal propre à l’assurance vie est alors perdu, et les sommes suivent
        les règles du Code civil ou de votre testament, comme le rappelle{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22395"
          target="_blank"
          rel="noreferrer"
        >
          la fiche de Service-Public sur les cas de non-versement
        </a>
        .
      </p>
      <p>
        La fiscalité au décès dépend surtout de votre âge lors des versements. Pour les primes
        versées avant 70 ans, chaque bénéficiaire dispose d’un abattement de 152 500 €, puis d’un
        prélèvement de 20 % jusqu’à 700 000 € taxables et de 31,25 % au-delà (
        <a
          href="https://bofip.impots.gouv.fr/bofip/1335-PGP.html/identifiant=BOI-TCAS-AUT-60-20230330"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP, article 990 I du CGI
        </a>
        ). Pour les primes versées après 70 ans, les droits de succession s’appliquent à la fraction
        qui dépasse 30 500 €, abattement partagé entre tous les bénéficiaires, et les produits de
        ces primes restent exonérés (
        <a
          href="https://bofip.impots.gouv.fr/bofip/3456-PGP.html/identifiant=BOI-ENR-DMTG-10-10-20-20-20230330"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP, article 757 B
        </a>
        ). Le conjoint survivant et le partenaire de PACS sont exonérés dans les deux cas. Les plans
        d’épargne retraite suivent des règles d’âge différentes, détaillées dans notre article sur{" "}
        <LienArticle slug="per-protection-familiale">
          la protection familiale par le PER
        </LienArticle>
        , dont la clause se rédige avec les mêmes précautions.
      </p>

      <h2>Que dit la clause standard, et quand pose-t-elle problème ?</h2>
      <p>
        Sa forme la plus répandue est « mon conjoint, à défaut mes enfants vivants ou représentés,
        par parts égales, à défaut mes héritiers » (formulation proche citée par{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15268"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public
        </a>
        ). Elle convient à un couple marié, avec des enfants communs, qui veut que le survivant
        reçoive tout. Chaque « à défaut » ouvre un rang : les enfants ne touchent rien tant qu’un
        conjoint existe et accepte le capital.
      </p>
      <p>
        Avant de la garder, lisez le texte exact de votre contrat. Les rédactions varient d’un
        assureur à l’autre, et l’absence de « nés ou à naître » ou de « représentés » change le
        résultat.
      </p>

      <h3>Concubinage</h3>
      <p>
        Le concubin n’est pas un conjoint. Avec la clause standard, le capital passe à vos enfants,
        ou à défaut à vos héritiers : vos parents, vos frères et sœurs selon le cas. La personne
        avec qui vous vivez ne reçoit rien et n’a par ailleurs{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1270"
          target="_blank"
          rel="noreferrer"
        >
          aucun droit dans votre succession
        </a>
        . Si elle doit recevoir quelque chose, nommez-la avec son état civil complet.
      </p>

      <h3>PACS</h3>
      <p>
        Le partenaire pacsé est exonéré au décès, mais le mot « conjoint » ne le désigne en principe
        pas. Beaucoup de souscripteurs confondent l’exonération fiscale et la désignation. Écrivez «
        mon partenaire de PACS » suivi de son identité, ou « mon conjoint ou partenaire de PACS » si
        vous envisagez un mariage.
      </p>

      <h3>Famille recomposée</h3>
      <p>
        La clause standard donne tout au conjoint actuel. Vos enfants d’une première union
        n’héritent pas ensuite de ce capital au décès de leur beau-parent, sauf disposition de sa
        part en leur faveur. Il faut choisir : partager en pleine propriété entre le conjoint et les
        enfants, ou démembrer la clause. L’expression « mes enfants » vise les vôtres. Les enfants
        de votre conjoint doivent être nommés si vous voulez les gratifier, et leur fiscalité après
        70 ans sera celle d’un tiers sans lien de parenté.
      </p>

      <h3>Absence d’enfant</h3>
      <p>
        Pour une personne mariée sans enfant, la clause verse tout au conjoint, puis aux héritiers.
        Pour un célibataire sans enfant, seul le dernier rang s’applique. Le capital va alors à des
        parents parfois éloignés, dans les proportions de la loi ou du testament. Si vous pensez à
        un neveu, à une amie ou à une association, la clause standard ne le fera pas pour vous.
      </p>

      <h3>Bénéficiaire mort avant vous</h3>
      <p>
        L’
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000020195081"
          target="_blank"
          rel="noreferrer"
        >
          article L. 132-9
        </a>{" "}
        présume que la désignation d’une personne à titre gratuit est faite à condition qu’elle soit
        en vie au jour où le capital devient exigible, sauf si la clause dit le contraire. Si vous
        avez écrit « mes enfants Paul et Léa, par parts égales » et que Paul meurt avant vous en
        laissant deux enfants, ces petits-enfants n’ont pas de droit propre : la Cour de cassation a
        déjà jugé qu’à défaut de clause de représentation, la part profite aux autres bénéficiaires
        du même rang (
        <a
          href="https://www.legifrance.gouv.fr/juri/id/JURITEXT000027552949/"
          target="_blank"
          rel="noreferrer"
        >
          2e chambre civile, 13 juin 2013, n° 12-20.518
        </a>
        ). Selon la rédaction, les juges peuvent aussi déduire une représentation de la volonté
        exprimée. L’écrire évite ce débat.
      </p>
      <p>
        Le cas inverse existe aussi. Un bénéficiaire qui vous survit mais meurt avant d’avoir
        accepté transmet en principe son droit à ses propres héritiers, en l’absence de bénéficiaire
        de rang suivant (
        <a
          href="https://bofip.impots.gouv.fr/bofip/3456-PGP.html/identifiant=BOI-ENR-DMTG-10-10-20-20-20230330"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP, § 240
        </a>
        ). Ces héritiers ne sont pas forcément ceux que vous auriez choisis.
      </p>

      <table>
        <thead>
          <tr>
            <th>Situation familiale</th>
            <th>Risque de la clause standard</th>
            <th>Point à faire préciser</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Mariés, enfants communs</td>
            <td>Les enfants ne reçoivent rien au premier décès</td>
            <td>Représentation, part éventuelle des enfants, démembrement</td>
          </tr>
          <tr>
            <td>Concubins</td>
            <td>Le concubin est écarté</td>
            <td>Désignation nominative et rang subsidiaire</td>
          </tr>
          <tr>
            <td>Pacsés</td>
            <td>« Conjoint » ne vise pas le partenaire</td>
            <td>Mention expresse du partenaire et sort de la clause après dissolution</td>
          </tr>
          <tr>
            <td>Famille recomposée</td>
            <td>Les enfants d’une première union peuvent ne jamais recevoir le capital</td>
            <td>Parts en pleine propriété ou démembrement, enfants du conjoint nommés</td>
          </tr>
          <tr>
            <td>Divorcés ou en cours de séparation</td>
            <td>Tant que le mariage dure, l’époux reste « conjoint »</td>
            <td>Réécriture dès la séparation, sans attendre le jugement</td>
          </tr>
          <tr>
            <td>Célibataire sans enfant</td>
            <td>Seul le rang « héritiers » joue</td>
            <td>Bénéficiaires nommés, parts, organisme éventuel</td>
          </tr>
          <tr>
            <td>Un enfant en situation de handicap</td>
            <td>Versement d’un capital sans encadrement</td>
            <td>Mode de gestion des fonds, avis d’un notaire</td>
          </tr>
          <tr>
            <td>Enfants mineurs</td>
            <td>Capital géré par le parent survivant</td>
            <td>Tiers administrateur, conditions d’emploi</td>
          </tr>
        </tbody>
      </table>

      <h2>Quelles formulations de clause bénéficiaire sont à risque ?</h2>

      <h3>Un nom seul</h3>
      <p>
        « Marie Martin » ne suffit pas. L’assureur doit retrouver la personne, parfois des décennies
        plus tard, et la distinguer de ses homonymes. Service-Public recommande le nom d’usage et le
        nom de naissance, les prénoms, l’adresse et, si possible, la date et le lieu de naissance.
        Ajoutez la qualité (« ma nièce ») : elle aide à comprendre votre intention.
      </p>

      <h3>Un nom et une qualité qui peuvent se contredire</h3>
      <p>
        « Mon épouse, Madame Anne Durand » désigne deux choses à la fois. Après un divorce, Anne
        Durand n’est plus votre épouse mais reste nommée, et le litige porte sur ce que vous
        vouliez. Choisissez l’un des deux critères, ou écrivez la condition : « Madame Anne Durand,
        à condition qu’elle soit mon épouse au jour de mon décès et qu’aucune procédure de divorce
        ne soit engagée ».
      </p>

      <h3>« Mon conjoint » pendant une séparation</h3>
      <p>
        Après le divorce, l’ex-époux n’est plus le conjoint et la formule ne le vise plus. Pendant
        la procédure, en revanche, il l’est encore. Un décès à ce moment lui attribue le capital
        avec la clause standard. La clause se réécrit dès la séparation.
      </p>

      <h3>Aucun bénéficiaire subsidiaire</h3>
      <p>
        Une clause à un seul rang (« mon conjoint ») tombe si ce conjoint meurt avant vous ou avec
        vous, ou s’il renonce. Le capital rejoint alors la succession. Terminez toujours par « à
        défaut mes héritiers », après les rangs que vous avez choisis.
      </p>

      <h3>Pas de représentation</h3>
      <p>
        La représentation permet aux enfants d’un bénéficiaire de recevoir sa part à sa place. Elle
        doit être écrite, et vous pouvez la prévoir pour deux événements : le prédécès et la
        renonciation. La seconde laisse à un enfant déjà installé la possibilité de laisser le
        capital à ses propres enfants (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22395"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public
        </a>
        ). Côté impôt, la représentation civile ne reporte pas sur les petits-enfants le lien de
        parenté de leur auteur : les droits dus au titre de l’article 757 B se calculent selon le
        lien réel entre celui qui reçoit et l’assuré (
        <a
          href="https://bofip.impots.gouv.fr/bofip/3456-PGP.html/identifiant=BOI-ENR-DMTG-10-10-20-20-20230330"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP, § 240
        </a>
        ).
      </p>

      <h3>« Mes héritiers » employé comme désignation principale</h3>
      <p>
        L’article L. 132-8 attribue alors le capital en proportion des parts héréditaires, et les
        héritiers le conservent même s’ils renoncent à la succession. La Cour de cassation l’a
        appliqué à une clause standard (
        <a
          href="https://www.legifrance.gouv.fr/juri/id/JURITEXT000036218673"
          target="_blank"
          rel="noreferrer"
        >
          14 décembre 2017, n° 16-27.206
        </a>
        ). La qualité d’héritier se détermine au décès, avec votre testament, et des discussions
        naissent sur la place d’un légataire. Si vous voulez qu’un légataire en profite, nommez-le
        dans la clause.
      </p>

      <h2>Désignation par qualité ou nominative : laquelle choisir ?</h2>
      <p>
        La qualité (« mon conjoint », « mes enfants ») suit les changements de la famille. Le nom
        fige une personne. Nous conseillons la qualité pour les proches dont vous voulez que la
        liste évolue, et le nom pour tous ceux que la loi ne décrit pas : concubin, ami, filleul,
        enfant du conjoint.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Par qualité</th>
            <th>Nominative</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Naissance ou mariage ultérieur</td>
            <td>Pris en compte automatiquement</td>
            <td>Ignoré tant que la clause n’est pas réécrite</td>
          </tr>
          <tr>
            <td>Versement au décès</td>
            <td>L’assureur demande en général un acte de notoriété</td>
            <td>Plus direct si l’état civil et l’adresse sont à jour</td>
          </tr>
          <tr>
            <td>Personne hors famille</td>
            <td>Impossible à viser</td>
            <td>Seule solution</td>
          </tr>
          <tr>
            <td>Point faible</td>
            <td>Le titulaire de la qualité peut changer sans que vous l’ayez voulu</td>
            <td>La personne peut mourir, déménager ou sortir de votre vie</td>
          </tr>
        </tbody>
      </table>
      <p>
        L’acte de notoriété est un document établi par un notaire qui identifie les héritiers. Avec
        « mes enfants », l’assureur en a besoin pour savoir combien ils sont avant de répartir.
      </p>

      <h3>Répartir le capital en parts</h3>
      <p>
        Exprimez les parts en pourcentages ou en fractions, avec un total de 100 %. Un montant fixe
        (« 50 000 € à ma filleule, le solde à mes enfants ») vieillit mal : après des rachats ou une
        baisse des unités de compte, le premier servi peut absorber presque tout. Si vous y tenez,
        ajoutez un plafond en pourcentage.
      </p>
      <p>
        Dites ce que devient chaque part si son titulaire manque : à ses enfants, aux autres
        bénéficiaires du même rang, ou à une personne désignée. Sans cette phrase, la clause laisse
        la question à l’interprétation.
      </p>

      <h3>Désigner une association ou une fondation</h3>
      <p>
        Une association ou une fondation peut être bénéficiaire, seule ou pour une part. Donnez sa
        dénomination exacte, son siège et son numéro d’identification, vérifiez auprès d’elle
        qu’elle peut recevoir ces sommes et avec quel traitement fiscal, et prévoyez un remplaçant
        si elle fusionne ou disparaît. Notre article sur la{" "}
        <LienArticle slug="transmettre-patrimoine-engage-fonds-partage">
          transmission d’un patrimoine engagé
        </LienArticle>{" "}
        compare la clause et le legs pour cet usage.
      </p>

      <h2>Comment fonctionne une clause bénéficiaire démembrée ?</h2>
      <p>
        Elle attribue l’usufruit du capital à une personne, le plus souvent le conjoint, et la
        nue-propriété à d’autres, le plus souvent les enfants. L’usufruitier peut utiliser les
        sommes. Comme il s’agit d’argent, qui se consomme, il devient quasi-usufruitier : il dispose
        librement du capital, et les nus-propriétaires détiennent une créance de restitution du même
        montant, payable à son décès sur sa succession.
      </p>
      <p>
        Le conjoint garde donc la disposition des fonds et les enfants conservent un droit écrit. Ce
        droit ne vaut que ce que la succession de l’usufruitier permettra de payer. S’il a tout
        dépensé, la créance ne trouvera rien à prendre. La clause peut imposer un remploi sur un
        support identifié ou des garanties, au prix d’une liberté réduite pour le conjoint.
      </p>
      <p>
        La créance de restitution se déduit de l’actif de l’usufruitier à son décès. La loi de
        finances pour 2024 a interdit cette déduction pour certains quasi-usufruits sur des sommes
        d’argent (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048777677"
          target="_blank"
          rel="noreferrer"
        >
          article 774 bis du CGI
        </a>
        ), et l’administration précise que ce texte ne vise pas l’usufruit reçu comme bénéficiaire
        d’une assurance vie (
        <a
          href="https://bofip.impots.gouv.fr/bofip/3340-PGP.html/identifiant=BOI-ENR-DMTG-10-40-20-20-20240926"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP, § 275
        </a>
        ). Il faudra tout de même prouver la dette et son montant. Demandez au notaire quel écrit
        établir au premier décès (convention de quasi-usufruit) et comment lui donner date certaine.
      </p>

      <h3>Qui paie l’impôt, sur un exemple</h3>
      <p>
        Hypothèse illustrative : un capital de 400 000 € issu de primes toutes versées avant 70 ans,
        un conjoint usufruitier âgé de 65 ans, deux enfants nus-propriétaires, aucun autre contrat.
        À cet âge, le{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/2323-PGP.html/identifiant=BOI-ENR-DMTG-10-40-10-50-20131223"
          target="_blank"
          rel="noreferrer"
        >
          barème de l’article 669 du CGI
        </a>{" "}
        évalue l’usufruit à 40 % et la nue-propriété à 60 %. L’abattement de 152 500 € se partage
        dans les mêmes proportions, pour chaque couple usufruitier et nu-propriétaire.
      </p>
      <table>
        <thead>
          <tr>
            <th>Répartition choisie</th>
            <th>Part taxable de chaque enfant</th>
            <th>Prélèvement total dû au premier décès</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Tout au conjoint en pleine propriété</td>
            <td>Les enfants ne reçoivent rien</td>
            <td>0 €</td>
          </tr>
          <tr>
            <td>Clause démembrée</td>
            <td>120 000 € moins 91 500 €, soit 28 500 €</td>
            <td>11 400 €</td>
          </tr>
          <tr>
            <td>Moitié à chaque enfant en pleine propriété</td>
            <td>200 000 € moins 152 500 €, soit 47 500 €</td>
            <td>19 000 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le calcul est simplifié et ne tient pas compte des prélèvements sociaux. La fraction
        d’abattement attribuée au conjoint, exonéré, ne profite pas aux enfants. En échange, les
        enfants détiennent au second décès une créance de 400 000 €, si les fonds existent encore.
        Les règles de partage de l’abattement figurent au{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1335-PGP.html/identifiant=BOI-TCAS-AUT-60-20230330"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP
        </a>
        . La clause démembrée se justifie quand le capital est important et que le conjoint et les
        enfants s’entendent. Pour un capital modeste, des parts en pleine propriété sont plus
        simples à vivre.
      </p>

      <h2>Mineur, testament, notaire : comment sécuriser la désignation ?</h2>

      <h3>Un bénéficiaire mineur</h3>
      <p>
        Un enfant peut être bénéficiaire. Les fonds sont alors gérés par ses représentants légaux,
        dans les conditions des{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070721/LEGISCTA000006136220/"
          target="_blank"
          rel="noreferrer"
        >
          articles 382 et suivants du Code civil
        </a>
        , avec l’autorisation du juge pour certains actes. Après une séparation, cela peut mettre le
        capital entre les mains de votre ancien conjoint.
      </p>
      <p>
        Le Code civil permet qu’un bien donné ou légué à un mineur soit administré par un tiers
        désigné. Des clauses reprennent ce mécanisme pour l’assurance vie, avec le nom du tiers, un
        remplaçant, ses pouvoirs et l’âge auquel les fonds sont remis. Sa transposition à un capital
        décès doit être validée par un notaire avant de figurer au contrat. Pour ouvrir un contrat
        au nom de l’enfant de votre vivant, voyez notre article sur{" "}
        <LienArticle slug="assurance-vie-enfants-transmettre-valeurs">
          l’assurance vie des enfants
        </LienArticle>
        , qui traite une autre question que la désignation.
      </p>

      <h3>La désignation par testament</h3>
      <p>
        La clause peut renvoyer à un testament, ou un testament postérieur peut la remplacer.{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2386"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public
        </a>{" "}
        conseille d’y rappeler les références du contrat, d’écrire que vous révoquez la clause
        antérieure, d’identifier les nouveaux bénéficiaires et de fixer la répartition. L’intérêt
        est la discrétion : les noms ne sont connus qu’après le décès.
      </p>
      <p>
        Le risque est que l’assureur paie l’ancien bénéficiaire faute de connaître le testament.
        S’il l’a fait de bonne foi, vous n’avez plus de recours contre lui. Informez-le que le
        testament existe, sans avoir à en révéler le contenu, et laissez dans la clause un rang de
        secours au cas où le document serait introuvable ou annulé.
      </p>
      <p>
        Un testament olographe s’écrit entièrement à la main. Confié à un notaire, il peut être
        inscrit au{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F770"
          target="_blank"
          rel="noreferrer"
        >
          fichier central des dispositions de dernières volontés
        </a>
        , ce qui permet d’en retrouver la trace. Des frais de garde et d’inscription peuvent
        s’appliquer. Une « clause déposée chez un notaire » fonctionne de la même façon : le contrat
        mentionne alors l’étude, par exemple « selon les dispositions testamentaires déposées chez
        Maître X, à défaut mes héritiers ».
      </p>

      <h3>Un souscripteur protégé</h3>
      <p>
        En curatelle, la modification de la clause demande l’assistance du curateur. En tutelle,
        elle demande l’autorisation du juge (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2386"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public
        </a>
        ). Une clause mal tenue chez un parent âgé se corrige donc beaucoup plus difficilement après
        l’ouverture d’une mesure de protection.
      </p>

      <h2>Quels effets a l’acceptation du bénéficiaire ?</h2>
      <p>
        Elle fige la désignation. L’article L. 132-9 rend la stipulation irrévocable dès que le
        bénéficiaire l’accepte dans les formes prévues. Tant que vous êtes en vie, il faut votre
        accord : soit un avenant signé par vous, le bénéficiaire et l’assureur, soit un écrit signé
        de vous deux puis notifié à l’assureur. L’acceptation n’est possible que 30 jours au moins
        après que l’assureur vous a informé de la conclusion du contrat (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15268"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public
        </a>
        ).
      </p>
      <p>
        Ensuite, vous ne pouvez plus changer le bénéficiaire, et les rachats comme les avances
        exigent son consentement. Pour les acceptations antérieures au 19 décembre 2007, le droit de
        rachat peut subsister, sauf renonciation claire de votre part (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public
        </a>
        ). Après le décès, l’acceptation est libre.
      </p>
      <p>
        N’acceptez de signer une acceptation que si vous voulez rendre ces sommes indisponibles, par
        exemple pour garantir un engagement précis envers une personne. Un bénéficiaire n’a pas
        besoin d’avoir accepté, ni même de connaître le contrat, pour recevoir le capital.
      </p>

      <h2>La clause peut-elle léser les héritiers réservataires ?</h2>
      <p>
        En principe non, au sens juridique : le capital échappe au rapport à la succession et à la
        réduction pour atteinte à la réserve. La réserve est la part que la loi garantit aux enfants
        : la moitié du patrimoine avec un enfant, les deux tiers avec deux, les trois quarts avec
        trois ou plus. Sans enfant, le conjoint marié a une réserve d’un quart (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F606"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public
        </a>
        ).
      </p>
      <p>
        L’
        <a
          href="https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006073984/LEGISCTA000006157304/"
          target="_blank"
          rel="noreferrer"
        >
          article L. 132-13
        </a>{" "}
        pose la limite : les primes manifestement exagérées eu égard aux facultés du souscripteur
        redeviennent soumises à ces règles. La loi ne fixe aucun pourcentage. Les juges apprécient
        au moment de chaque versement, selon l’âge, la situation patrimoniale et familiale et
        l’utilité de l’opération pour le souscripteur (
        <a
          href="https://www.legifrance.gouv.fr/juri/id/JURITEXT000007052499"
          target="_blank"
          rel="noreferrer"
        >
          chambre mixte, 23 novembre 2004
        </a>
        ). Une{" "}
        <a
          href="https://www.senat.fr/questions/base/2020/qSEQ200415361.html"
          target="_blank"
          rel="noreferrer"
        >
          réponse du ministère de la Justice au Sénat
        </a>{" "}
        rappelle que le seul dépassement de la quotité disponible n’a pas suffi à caractériser
        l’exagération, et qu’un contrat peut aussi être requalifié en donation lorsque le
        souscripteur s’est dépouillé de façon irrévocable.
      </p>
      <p>
        Un versement de la majeure partie du patrimoine à un âge avancé, au profit d’un seul enfant
        ou d’un tiers, est la configuration qui se plaide. Gardez la trace de vos revenus, de votre
        patrimoine et de vos raisons au moment des gros versements. Pour organiser l’ensemble, notre
        article sur la{" "}
        <LienArticle slug="donation-transmission-coherence-valeurs">
          donation et la transmission
        </LienArticle>{" "}
        replace l’assurance vie à côté des autres outils.
      </p>

      <h2>Comment modifier sa clause bénéficiaire ?</h2>
      <p>Par un avenant demandé à l’assureur, ou par testament. Nous procédons en cinq temps.</p>
      <ol>
        <li>
          Retrouvez la clause en vigueur. Elle est au bulletin d’adhésion ou dans le dernier avenant
          ; à défaut, demandez-en copie à l’assureur.
        </li>
        <li>
          Écrivez en français courant ce que vous voulez : qui, dans quel ordre, avec quelles parts,
          et que faire si chacun manque.
        </li>
        <li>
          Traduisez ce texte en clause. Au-delà du schéma simple (démembrement, mineur, famille
          recomposée, gros capital), faites-la relire par un notaire.
        </li>
        <li>
          Envoyez à l’assureur une demande datée et signée, avec les références du contrat,
          l’identité complète des bénéficiaires et la répartition.
        </li>
        <li>
          Conservez l’avenant ou l’accusé de réception, et relisez le texte enregistré mot à mot.
        </li>
      </ol>
      <p>
        Recommencez pour chaque contrat. Un ancien contrat oublié garde son ancienne clause, et un
        avenant sur l’un ne modifie pas les autres. L’assureur vous informe chaque année de la
        situation financière du contrat ; la vérification de la clause reste à votre charge. À la
        souscription d’un nouveau contrat, l’ordre des formalités est décrit dans notre guide des{" "}
        <LienArticle slug="souscrire-assurance-vie-isr-etapes-documents-delais">
          étapes pour souscrire une assurance vie ISR
        </LienArticle>
        .
      </p>

      <h3>Exemples de rédaction à faire valider</h3>
      <p>
        Ces exemples illustrent une structure. Ils ne sont pas des modèles prêts à signer : faites
        valider votre texte par votre assureur ou votre notaire.
      </p>
      <p>Couple marié avec enfants, avec représentation :</p>
      <blockquote>
        Mon conjoint non séparé de corps et contre lequel aucune procédure de divorce n’est engagée
        ; à défaut, mes enfants, nés ou à naître, vivants ou représentés par suite de prédécès ou de
        renonciation, par parts égales ; à défaut, mes héritiers.
      </blockquote>
      <p>Couple pacsé ou en concubinage :</p>
      <blockquote>
        Madame ou Monsieur [prénoms, nom de naissance, date et lieu de naissance, adresse], mon
        partenaire de PACS ou concubin au jour de mon décès ; à défaut, mes enfants, nés ou à
        naître, vivants ou représentés, par parts égales ; à défaut, mes héritiers.
      </blockquote>
      <p>Partage en famille recomposée :</p>
      <blockquote>
        Mon conjoint pour [x] % ; mes enfants, nés ou à naître, vivants ou représentés, pour [y] %
        par parts égales entre eux. La part d’un rang qui ferait défaut accroît celle de l’autre. À
        défaut des deux, mes héritiers.
      </blockquote>
      <p>Démembrement :</p>
      <blockquote>
        Mon conjoint pour l’usufruit ; mes enfants, nés ou à naître, vivants ou représentés, pour la
        nue-propriété par parts égales. L’usufruit porte sur une somme d’argent et s’exercera sous
        la forme d’un quasi-usufruit, à charge de restitution au décès de l’usufruitier. Si mon
        conjoint est prédécédé ou renonce, mes enfants reçoivent le capital en pleine propriété ; à
        défaut, mes héritiers.
      </blockquote>
      <p>Célibataire sans enfant :</p>
      <blockquote>
        [Identité complète] pour [x] % ; [identité complète] pour [y] %. La part de celui qui ferait
        défaut revient à l’autre. À défaut des deux, mes héritiers.
      </blockquote>

      <h2>Quand faut-il relire sa clause bénéficiaire ?</h2>
      <p>
        Après chaque changement de famille ou de patrimoine, et sinon à date fixe, une fois par an,
        avec le relevé de l’assureur. Voici les événements qui imposent une relecture :
      </p>
      <ul>
        <li>mariage, conclusion ou dissolution d’un PACS, début ou fin d’une vie commune ;</li>
        <li>séparation de fait et ouverture d’une procédure de divorce ;</li>
        <li>naissance, adoption, arrivée des enfants d’un nouveau conjoint ;</li>
        <li>décès, maladie grave ou handicap d’un bénéficiaire ;</li>
        <li>majorité d’un enfant, naissance d’un petit-enfant ;</li>
        <li>donation, héritage, vente d’une entreprise ou d’un bien important ;</li>
        <li>
          approche de vos 70 ans, puisque la fiscalité des nouveaux versements change et que la
          répartition entre contrats peut être revue ;
        </li>
        <li>apparition de signes de perte d’autonomie.</li>
      </ul>

      <h3>Et si le contrat n’est jamais réclamé ?</h3>
      <p>
        L’assureur doit vérifier chaque année, dans le répertoire national d’identification des
        personnes physiques, si ses assurés sont décédés, puis rechercher les bénéficiaires. Toute
        personne qui pense être désignée peut interroger gratuitement l’
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15269"
          target="_blank"
          rel="noreferrer"
        >
          Agira
        </a>{" "}
        avec l’acte de décès. L’Agira informe les assureurs sous 15 jours, et celui qui détient un
        contrat à votre profit a un mois pour vous prévenir. Il doit ensuite payer dans le mois qui
        suit la réception des pièces complètes, faute de quoi des intérêts majorés courent.
      </p>
      <p>
        Dix ans après avoir eu connaissance du décès, l’assureur transfère les sommes non réclamées
        à la Caisse des dépôts. Elles se recherchent alors sur{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F35045"
          target="_blank"
          rel="noreferrer"
        >
          Ciclade
        </a>{" "}
        pendant 20 ans à compter du transfert, avant de revenir à l’État. Le notaire chargé de la
        succession peut aussi, à la demande écrite des héritiers, consulter Ficovie, le fichier des
        contrats tenu par l’administration fiscale. Côté{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15337"
          target="_blank"
          rel="noreferrer"
        >
          prescription
        </a>
        , le bénéficiaire a dix ans à compter du décès, ou du jour où il l’apprend s’il prouve
        l’avoir ignoré, sans pouvoir dépasser 30 ans après le décès.
      </p>
      <p>
        Vous pouvez éviter cette recherche à vos proches : une clause avec des identités complètes,
        et une note rangée avec vos papiers qui liste les assureurs et les numéros de contrat.
      </p>

      <h2>Vos questions sur la clause bénéficiaire</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Relire la clause cette semaine</h2>
      <p>
        Sortez le texte de chaque contrat et vérifiez quatre points : les personnes visées sont bien
        celles d’aujourd’hui, chaque rang a un remplaçant, les parts font 100 %, la représentation
        est écrite là où vous la voulez. Une clause laissée en l’état peut écarter la personne avec
        qui vous vivez ou renvoyer le capital dans la succession, et plus personne ne pourra la
        corriger après vous.
      </p>
      <p>
        Si vos fonds sont aussi un choix de convictions, la suite logique est de regarder qui en
        héritera et comment, avec notre article sur la{" "}
        <LienArticle slug="transmettre-patrimoine-engage-fonds-partage">
          transmission d’un patrimoine engagé
        </LienArticle>
        . Vous pouvez aussi{" "}
        <a href="/cgp-investissement-responsable">
          échanger avec un conseiller en gestion de patrimoine spécialisé en investissement
          responsable
        </a>{" "}
        : le premier échange est offert et sans engagement, et la rédaction d’une clause complexe se
        valide ensuite avec votre notaire.
      </p>
    </>
  );
}
