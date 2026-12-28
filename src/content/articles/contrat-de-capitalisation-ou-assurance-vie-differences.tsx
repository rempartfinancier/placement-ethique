import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "contrat-de-capitalisation-ou-assurance-vie-differences",
  title: "Contrat de capitalisation ou assurance vie : différences",
  excerpt:
    "L'assurance vie transmet hors succession à un bénéficiaire. Le contrat de capitalisation se donne ou s'hérite en gardant son ancienneté fiscale.",
  readingTime: "22 min",
  category: "Enveloppes",
  date: "2026-12-26",
  tags: [
    "contrat de capitalisation",
    "assurance vie",
    "donation",
    "succession",
    "démembrement",
    "transmission",
    "IFI",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Peut-on désigner un bénéficiaire sur un contrat de capitalisation ?",
      a: "Non. Il n'y a pas d'assuré, donc pas de capital versé à son décès et pas de clause bénéficiaire. Le contrat appartient à son titulaire comme un autre bien : il passe à ses héritiers selon la loi ou selon son testament, et peut être donné de son vivant.",
    },
    {
      q: "Que devient un contrat de capitalisation au décès de son titulaire ?",
      a: "Il ne se dénoue pas. Il entre dans la succession pour sa valeur au jour du décès, les droits de succession sont calculés selon le lien de parenté, et les héritiers peuvent le conserver. La date de souscription d'origine reste celle qui compte pour l'impôt sur les rachats.",
    },
    {
      q: "Peut-on transformer son assurance vie en contrat de capitalisation ?",
      a: "Il n'existe pas de passerelle qui conserve l'ancienneté. Il faut racheter l'assurance vie, payer l'impôt sur les gains et les prélèvements sociaux, puis souscrire un contrat neuf dont le délai de huit ans repart de zéro. Après 70 ans, ce détour fait aussi perdre le régime des primes versées avant cet âge.",
    },
    {
      q: "La donation d'un contrat de capitalisation efface-t-elle les plus-values ?",
      a: "Pour l'impôt sur le revenu, la doctrine fiscale retient comme prix d'acquisition du bénéficiaire la valeur ayant servi au calcul des droits de donation (BOI-RPPM-RCM-20-10-20-50, paragraphe 225). Après une donation en pleine propriété, les gains antérieurs ne sont donc plus imposés à l'impôt sur le revenu chez lui. Après une donation en nue-propriété, la base à retenir reste discutée.",
    },
    {
      q: "Le contrat de capitalisation entre-t-il dans l'IFI ?",
      a: "Seulement pour la fraction de sa valeur de rachat qui correspond à des actifs immobiliers imposables logés dans des unités de compte (article 972 du CGI). Le fonds en euros et les unités de compte sans immobilier taxable n'y entrent pas. La règle est la même pour l'assurance vie rachetable.",
    },
    {
      q: "Y a-t-il un âge limite pour souscrire ou donner un contrat de capitalisation ?",
      a: "La loi fiscale ne pénalise pas les versements faits après 70 ans sur un contrat de capitalisation, puisque le seuil de 70 ans ne concerne que l'assurance vie. L'âge compte en revanche pour une donation en nue-propriété : plus le donateur est âgé, plus la part taxée est élevée. Certains assureurs fixent leurs propres limites d'âge à la souscription.",
    },
    {
      q: "Les fonds ISR disponibles sont-ils différents entre les deux contrats ?",
      a: "En droit, les unités de compte répondent aux mêmes règles du code des assurances, et les assureurs proposent souvent la même gamme dans les deux versions d'un contrat. Vérifiez la liste des supports de la version que vous signez, car des différences existent d'un contrat à l'autre.",
    },
    {
      q: "Peut-on détenir à la fois une assurance vie et un contrat de capitalisation ?",
      a: "Oui, et c'est souvent l'usage le plus utile. L'assurance vie porte le capital destiné à un bénéficiaire désigné, le contrat de capitalisation celui que vous comptez donner ou laisser dans la succession. L'abattement annuel sur les gains et le seuil de 150 000 euros de primes s'apprécient en revanche sur l'ensemble de vos contrats.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          Les deux contrats placent votre argent sur les mêmes types de supports et taxent les
          rachats de la même façon. L'écart porte sur la transmission. L'assurance vie verse un
          capital à la personne de votre choix, en dehors de la succession, avec un régime fiscal
          propre. Le contrat de capitalisation n'a ni assuré ni bénéficiaire : il entre dans votre
          succession, mais vous pouvez le donner de votre vivant, et celui qui le reçoit garde son
          ancienneté. Pour transmettre au décès, prenez d'abord l'assurance vie, surtout avant 70
          ans. Pour donner maintenant un placement qui continue de travailler, ou pour placer après
          avoir utilisé les abattements de l'assurance vie, le contrat de capitalisation devient
          intéressant.
        </p>
      </div>

      <p>
        On vous l'a présenté comme une « assurance vie sans assuré ». La formule est exacte mais
        elle laisse de côté les conséquences : presque tout ce qui fait la réputation de l'assurance
        vie en matière de succession tient à l'existence d'un assuré. Vous avez peut-être 68 ou 75
        ans, un patrimoine financier déjà constitué, un contrat d'assurance vie bien rempli, et
        l'envie d'aider un enfant sans vous dépouiller. Ou bien vous préparez une donation et vous
        cherchez quoi donner.
      </p>
      <p>
        Un contrat de capitalisation est un placement souscrit auprès d'un assureur : vous versez
        une ou plusieurs primes, l'épargne capitalise, et vous récupérez la valeur du contrat par un
        rachat ou à son échéance. L'administration fiscale le range avec les « bons ou contrats de
        capitalisation » et traite l'assurance vie comme un placement de même nature (
        <a
          href="https://bofip.impots.gouv.fr/bofip/2279-PGP.html/identifiant=BOI-RPPM-RCM-10-10-80-20220630"
          target="_blank"
          rel="noreferrer"
        >
          BOI-RPPM-RCM-10-10-80
        </a>
        ). Cette parenté explique la ressemblance des deux produits tant que vous êtes vivant et que
        vous ne donnez rien.
      </p>

      <h2>Qu'ont en commun le contrat de capitalisation et l'assurance vie ?</h2>

      <h3>Les supports : fonds en euros et unités de compte</h3>
      <p>
        Dans les deux cas, vous répartissez votre épargne entre un fonds en euros, dont le capital
        est garanti par l'assureur, et des unités de compte : fonds d'actions, d'obligations, ETF,
        parts de SCPI ou de sociétés civiles immobilières. Les unités de compte sont celles de
        l'article L. 131-1 du code des assurances pour les deux enveloppes. Leur valeur monte et
        baisse, et vous pouvez perdre une partie du capital. Les arbitrages à l'intérieur du contrat
        ne déclenchent pas d'impôt sur le revenu, puisque rien ne sort.
      </p>
      <p>
        En cas de défaillance de l'assureur, les deux relèvent du fonds de garantie des assurances
        de personnes, avec un plafond de 70 000 € par personne et par assureur selon le{" "}
        <a
          href="https://www.economie.gouv.fr/facileco/garantie-des-depots-et-des-titres"
          target="_blank"
          rel="noreferrer"
        >
          ministère de l'Économie
        </a>
        . Cette garantie ne couvre pas les baisses de marché.
      </p>

      <h3>La fiscalité des rachats</h3>
      <p>
        Vous n'êtes imposé que sur la part de gain contenue dans ce que vous retirez. Si votre
        contrat vaut 300 000 € dont 200 000 € de primes, un rachat de 30 000 € contient 10 000 € de
        gain et 20 000 € de capital qui vous revient. Pour les primes versées depuis le 27 septembre
        2017, l'impôt sur le revenu est de 12,8 %, ou de 7,5 % après huit ans pour la part des gains
        attachée à 150 000 € de primes, avec possibilité d'opter pour le barème (
        <a
          href="https://bofip.impots.gouv.fr/bofip/11224-PGP.html/identifiant=BOI-RPPM-RCM-20-15-20210621"
          target="_blank"
          rel="noreferrer"
        >
          BOI-RPPM-RCM-20-15
        </a>
        ). Après huit ans, un abattement annuel de 4 600 € de gains (9 200 € pour un couple soumis à
        imposition commune) réduit l'impôt sur le revenu. Les prélèvements sociaux restent dus :
        17,2 % sur l'assurance vie selon{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2329"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public
        </a>
        , et la{" "}
        <a
          href="https://www.impots.gouv.fr/sites/default/files/formulaires/2778-sd/2026/2778-sd_5388.pdf"
          target="_blank"
          rel="noreferrer"
        >
          notice 2778-SD de 2026
        </a>{" "}
        maintient le même taux pour les contrats de capitalisation, alors que le taux général est
        passé à 18,6 %.
      </p>
      <p>
        Le seuil de 150 000 € et l'abattement annuel s'apprécient sur tous vos contrats d'assurance
        vie et de capitalisation réunis. Ouvrir la seconde enveloppe n'en crée pas un deuxième.
        L'ancienneté, elle, se compte contrat par contrat, à partir de sa date de souscription.
      </p>

      <h3>Les frais</h3>
      <p>
        La structure est la même : frais sur versement, frais de gestion annuels du contrat, frais
        propres à chaque unité de compte, parfois des frais d'arbitrage. Les frais annuels
        s'additionnent, contrat et supports, et pèsent d'autant plus que vous gardez le placement
        longtemps. Notre grille et notre rémunération sont publiées sur la page{" "}
        <a href="/tarifs">tarifs</a>. Le{" "}
        <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a> met en regard
        l'assurance vie, le PER et le compte-titres ; il ne traite pas le contrat de capitalisation
        à part, mais sa colonne assurance vie donne une idée de l'effet des frais et de l'impôt sur
        les rachats. Il ne dit rien de la transmission d'un contrat de capitalisation.
      </p>
      <p>
        Sur les conditions précises de deux contrats du marché, dont l'un existe aussi en version
        capitalisation, voyez{" "}
        <LienArticle slug="avis-patrimoine-vie-plus-uaf-life-version-absolue">
          notre avis détaillé sur les contrats que nous distribuons
        </LienArticle>
        , qui passe leurs documents en revue ligne par ligne.
      </p>

      <h2>Quelles sont les différences entre les deux contrats ?</h2>

      <h3>Pas d'assuré, pas de clause bénéficiaire</h3>
      <p>
        Une assurance vie repose sur la vie d'une personne. À son décès, l'assureur verse le capital
        au bénéficiaire désigné, et l'article L. 132-12 du code des assurances exclut cette somme de
        la succession de l'assuré (
        <a
          href="https://bofip.impots.gouv.fr/bofip/3456-PGP.html/identifiant=BOI-ENR-DMTG-10-10-20-20-20230330"
          target="_blank"
          rel="noreferrer"
        >
          BOI-ENR-DMTG-10-10-20-20
        </a>
        ). Vous pouvez désigner un neveu, une amie, un partenaire non pacsé, une association.
      </p>
      <p>
        Le contrat de capitalisation ne prévoit rien de tel. Il a un titulaire. Si vous voulez
        qu'une personne précise le reçoive, il faut le lui donner ou le lui léguer par testament,
        dans les limites de la réserve des héritiers, et elle paiera les droits correspondant à son
        lien avec vous. Pour un concubin ou un ami, le barème entre personnes non parentes (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F35794"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public
        </a>
        ) rend ce chemin très coûteux.
      </p>

      <h3>Au décès : le contrat continue</h3>
      <p>
        Le décès du titulaire ne met pas fin au contrat de capitalisation. Sa valeur au jour du
        décès figure à l'actif de la succession, avec les comptes et les titres. Les héritiers le
        reçoivent tel qu'il est et peuvent le conserver, le racheter en totalité ou en partie.
        L'administration précise que pour un contrat acquis par succession ou par donation, le point
        de départ de la durée « demeure la date de la souscription du bon ou contrat » (
        <a
          href="https://bofip.impots.gouv.fr/bofip/9312-PGP.html/identifiant=BOI-RPPM-RCM-30-10-20-20-20220630"
          target="_blank"
          rel="noreferrer"
        >
          BOI-RPPM-RCM-30-10-20-20
        </a>
        ). Un contrat ouvert il y a douze ans par un parent donne donc à l'enfant, dès le lendemain,
        l'accès au régime des plus de huit ans.
      </p>
      <p>
        Il faut ajouter à cela la question de l'impôt sur les gains. Quand le contrat a été reçu
        gratuitement, le prix d'acquisition retenu pour les rachats futurs est « la valeur vénale
        retenue pour le calcul des droits de mutation à titre gratuit » (
        <a
          href="https://bofip.impots.gouv.fr/bofip/3951-PGP.html/identifiant=BOI-RPPM-RCM-20-10-20-50-20220630"
          target="_blank"
          rel="noreferrer"
        >
          BOI-RPPM-RCM-20-10-20-50, § 225
        </a>
        ). Les gains accumulés du vivant du défunt ou du donateur ne sont donc plus soumis à l'impôt
        sur le revenu chez celui qui reçoit : ils ont été compris dans l'assiette des droits. Le
        texte cité porte sur l'impôt sur le revenu. Pour les prélèvements sociaux, faites confirmer
        par écrit à l'assureur la base qu'il appliquera après la transmission.
      </p>
      <p>
        Deux points pratiques se posent quand plusieurs enfants héritent. Le contrat est d'abord en
        indivision jusqu'au partage, et il faut demander à l'assureur ce qu'il accepte : attribution
        à un seul héritier, rachat partiel pour payer les autres, ou rien avant l'accord de tous.
        Ensuite, les droits sont calculés sur la valeur au jour du décès. Si les unités de compte
        baissent avant que les héritiers aient pu agir, l'impôt, lui, ne baisse pas.
      </p>

      <h3>De son vivant : la donation est possible</h3>
      <p>
        Une assurance vie ne se donne pas : le souscripteur qui veut transmettre maintenant doit
        racheter, payer l'impôt sur les gains, puis donner les espèces. Le contrat de capitalisation
        change de mains. L'administration relève que l'acquisition d'un contrat par succession ou
        donation « ne concerne en pratique que les bons ou contrats de capitalisation ». La donation
        se prépare chez le notaire, la forme authentique étant le principe posé par{" "}
        <a
          href="https://www.assemblee-nationale.fr/dyn/13/questions/QANR5L13QE15876"
          target="_blank"
          rel="noreferrer"
        >
          l'article 931 du code civil
        </a>
        , et l'assureur doit enregistrer le nouveau titulaire. Avant de fixer un rendez-vous,
        demandez-lui s'il accepte le transfert, en démembrement en particulier, et quelles pièces il
        exige : tous les contrats ne s'y prêtent pas avec la même facilité.
      </p>

      <h2>Que coûte la donation d'un contrat de capitalisation ?</h2>
      <p>
        La donation d'un contrat supporte les droits de donation ordinaires, sur sa valeur au jour
        de l'acte. Entre un parent et un enfant, chacun dispose d'un abattement de 100 000 €,
        utilisable en une ou plusieurs fois par période de quinze ans, puis le barème progressif
        s'applique, de 5 % à 45 % (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F14203"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public, droits de donation
        </a>
        ). Une personne qui a déjà donné 100 000 € à son fils il y a cinq ans repart donc dans le
        barème dès le premier euro du contrat. Les abattements, le rappel des quinze ans et l'ordre
        des décisions sont développés dans{" "}
        <LienArticle slug="donation-transmission-coherence-valeurs">
          notre article sur la donation et la cohérence avec vos valeurs
        </LienArticle>
        , utile si vous comparez ce que vous pourriez donner : argent, titres ou contrat.
      </p>

      <h3>Donner la nue-propriété et garder l'usufruit</h3>
      <p>
        Vous pouvez donner seulement la nue-propriété et conserver l'usufruit. Les droits portent
        alors sur la nue-propriété, dont la valeur suit le barème de l'article 669 du CGI, selon
        l'âge de l'usufruitier au jour de la donation (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F934"
          target="_blank"
          rel="noreferrer"
        >
          barème sur Service-Public
        </a>
        ).
      </p>
      <table>
        <thead>
          <tr>
            <th>Âge du donateur</th>
            <th>Usufruit conservé</th>
            <th>Part taxée (nue-propriété)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>61 à 70 ans</td>
            <td>40 %</td>
            <td>60 %</td>
          </tr>
          <tr>
            <td>71 à 80 ans</td>
            <td>30 %</td>
            <td>70 %</td>
          </tr>
          <tr>
            <td>81 à 90 ans</td>
            <td>20 %</td>
            <td>80 %</td>
          </tr>
          <tr>
            <td>91 ans et plus</td>
            <td>10 %</td>
            <td>90 %</td>
          </tr>
        </tbody>
      </table>
      <p>
        À la mort de l'usufruitier, le nu-propriétaire devient plein propriétaire sans droits
        supplémentaires (article 1133 du CGI). Reste à savoir ce que l'usufruitier touche entre
        temps. Un contrat de capitalisation ne distribue aucun revenu : pour en tirer de l'argent,
        il faut racheter, et le rachat entame le capital sur lequel le nu-propriétaire a des droits.
        La convention de démembrement doit donc dire qui peut demander un rachat, avec quelles
        signatures, ce que devient la somme retirée et qui paie l'impôt. Un acte muet sur ces points
        prépare un désaccord entre le parent qui pensait garder la main et l'enfant qui pensait
        avoir reçu un capital intact.
      </p>

      <h3>Le piège du quasi-usufruit après un rachat</h3>
      <p>
        Si la somme rachetée revient à l'usufruitier, à charge pour lui de la restituer au
        nu-propriétaire à son décès, on parle de quasi-usufruit. Depuis la loi de finances pour
        2024, l'article 774 bis du CGI refuse en principe de déduire de la succession la dette de
        restitution d'une somme d'argent dont le défunt s'était réservé l'usufruit. L'administration
        cite expressément le rachat d'un contrat de capitalisation parmi les opérations visées (
        <a
          href="https://bofip.impots.gouv.fr/bofip/3340-PGP.html/identifiant=BOI-ENR-DMTG-10-40-20-20-20240926"
          target="_blank"
          rel="noreferrer"
        >
          BOI-ENR-DMTG-10-40-20-20
        </a>
        ). Le nu-propriétaire paie alors des droits sur cette somme comme s'il en héritait.
      </p>
      <p>
        Le même texte laisse deux portes. La dette contractée sur le produit d'une vente ou d'un
        rachat reste déductible s'il est justifié qu'elle ne poursuit pas un but principalement
        fiscal, et le temps écoulé depuis la donation plaide en ce sens. Et si l'usufruit est
        reporté sur un autre contrat de capitalisation au lieu de revenir en espèces, ce report ne
        crée pas de dette visée par l'article. Décidez de ce réemploi dans la convention, avant le
        premier rachat.
      </p>

      <h3>La base d'imposition du nu-propriétaire reste discutée</h3>
      <p>
        Prenons un contrat alimenté de 80 et valant 100 quand un parent de 52 ans donne la
        nue-propriété, taxée sur 50. Des années plus tard, l'enfant devenu plein propriétaire le
        rachète pour 150. Faut-il retenir 50, 100 ou la valeur au jour du décès comme prix
        d'acquisition ? Cet exemple vient d'une{" "}
        <a
          href="https://www.senat.fr/questions/base/2026/qSEQ260107190.html"
          target="_blank"
          rel="noreferrer"
        >
          question écrite au Sénat publiée le 1er janvier 2026
        </a>
        , qui relève que les assureurs calculent de plusieurs façons. À la date de cet article, la
        page du Sénat ne montre pas de réponse. Avec une lecture littérale du paragraphe 225, seule
        la valeur de la nue-propriété taxée serait retenue, et les droits de donation économisés se
        paieraient en partie en impôt au rachat. Demandez à l'assureur sa méthode avant de signer et
        conservez l'acte de donation.
      </p>

      <h3>Quatre vérifications avant l'acte</h3>
      <ol>
        <li>
          L'assureur : accepte-t-il la donation de ce contrat, en pleine propriété ou démembrée, et
          quelle base fiscale enregistrera-t-il ?
        </li>
        <li>
          Vos besoins : de quel revenu ou capital aurez-vous besoin, y compris en cas de dépendance,
          sans compter sur ce contrat ?
        </li>
        <li>
          La convention : rachats, réemploi, pouvoirs d'arbitrage entre supports, sort de l'impôt.
        </li>
        <li>
          La famille : ce que reçoit chacun des enfants, à faire examiner par le notaire si la
          donation n'est pas égale.
        </li>
      </ol>

      <h2>Droits de succession ou fiscalité propre de l'assurance vie ?</h2>
      <p>
        Le contrat de capitalisation suit le droit commun. Sa valeur s'ajoute au reste de la
        succession, l'abattement de 100 000 € par enfant s'applique une fois pour l'ensemble, puis
        le barème. L'époux survivant et le partenaire de Pacs héritier sont exonérés de droits de
        succession (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F35794"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public
        </a>
        ).
      </p>
      <p>
        L'assurance vie a son propre régime, qui dépend de l'âge de l'assuré au moment des
        versements. Pour les primes versées avant 70 ans, chaque bénéficiaire reçoit jusqu'à 152 500
        € sans prélèvement, puis paie 20 % jusqu'à 700 000 € de part taxable et 31,25 % au-delà
        (article 990 I du CGI,{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1335-PGP.html/identifiant=BOI-TCAS-AUT-60-20230330"
          target="_blank"
          rel="noreferrer"
        >
          BOI-TCAS-AUT-60
        </a>
        ). Ces 152 500 € ne consomment pas l'abattement de 100 000 € sur le reste de l'héritage.
      </p>
      <p>
        Pour les primes versées après 70 ans, les droits de succession s'appliquent à la fraction
        des primes qui dépasse 30 500 €, tous contrats et bénéficiaires confondus, et les gains
        produits par le contrat échappent à ces droits (article 757 B du CGI). Cette exonération des
        gains n'a pas d'équivalent dans le contrat de capitalisation. Des prélèvements sociaux
        peuvent en revanche être dus au décès sur les gains d'une assurance vie.
      </p>

      <h3>Ce que la loi de finances pour 2027 change, et pour qui</h3>
      <p>
        Le projet de loi de finances pour 2027 a été{" "}
        <a
          href="https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire.pdf"
          target="_blank"
          rel="noreferrer"
        >
          adopté en lecture définitive le 18 décembre 2026
        </a>
        . Au 26 décembre, il n'est pas promulgué et le Conseil constitutionnel en est saisi. Son
        article 6 encadre les unités de compte sur mesure (fonds dédiés) et, pour les contrats
        souscrits hors de France, subordonne certains avantages à de nouvelles conditions, avec des
        effets sur les articles 125-0 A et 757 B du CGI. Il ne modifie pas les règles de donation et
        de succession décrites ici. L'abaissement de l'abattement de 152 500 € voté au Sénat a été
        supprimé dans le texte adopté. Si vous détenez ou envisagez un fonds dédié ou un contrat
        luxembourgeois, attendez le texte publié au Journal officiel et faites-le relire.
      </p>

      <h2>Contrat de capitalisation et assurance vie : le tableau comparatif</h2>
      <table>
        <thead>
          <tr>
            <th>Point de comparaison</th>
            <th>Assurance vie</th>
            <th>Contrat de capitalisation</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Assuré</td>
            <td>Oui, une personne physique</td>
            <td>Aucun</td>
          </tr>
          <tr>
            <td>Bénéficiaire désigné</td>
            <td>Oui, librement rédigé</td>
            <td>Non : héritage, testament ou donation</td>
          </tr>
          <tr>
            <td>Supports</td>
            <td>Fonds en euros et unités de compte</td>
            <td>Fonds en euros et unités de compte</td>
          </tr>
          <tr>
            <td>Impôt sur les rachats</td>
            <td>Gains seuls, régime après 8 ans</td>
            <td>Identique, abattement et seuil communs</td>
          </tr>
          <tr>
            <td>Au décès du titulaire assuré</td>
            <td>Le contrat se dénoue, capital versé au bénéficiaire</td>
            <td>Le contrat continue chez les héritiers</td>
          </tr>
          <tr>
            <td>Succession</td>
            <td>Hors succession civile</td>
            <td>Dans la succession, pour sa valeur au décès</td>
          </tr>
          <tr>
            <td>Fiscalité de la transmission</td>
            <td>990 I avant 70 ans, 757 B après</td>
            <td>Droits de succession ou de donation de droit commun</td>
          </tr>
          <tr>
            <td>Donation du contrat</td>
            <td>Impossible</td>
            <td>Possible, en pleine ou en nue-propriété, sous réserve de l'assureur</td>
          </tr>
          <tr>
            <td>Ancienneté fiscale après transmission</td>
            <td>S'éteint avec le dénouement</td>
            <td>Conservée par le bénéficiaire</td>
          </tr>
          <tr>
            <td>IFI</td>
            <td>Part immobilière taxable des unités de compte</td>
            <td>Même règle</td>
          </tr>
          <tr>
            <td>Personne morale souscriptrice</td>
            <td>Ne peut pas être l'assuré</td>
            <td>Possible selon l'assureur</td>
          </tr>
        </tbody>
      </table>

      <h2>Un cas chiffré : 300 000 €, un parent de 72 ans, un enfant</h2>
      <p>
        Hypothèse illustrative. Une mère veuve de 72 ans a un enfant unique, à qui elle n'a encore
        rien donné. La somme étudiée a été alimentée de 200 000 € de primes et vaut 300 000 €. Nous
        figeons cette valeur pour isoler les règles de transmission, et nous supposons que
        l'abattement de 100 000 € n'est pas utilisé par d'autres biens. Les chiffres ne comprennent
        ni frais de notaire, ni prélèvements sociaux, ni frais de contrat. Les deux lignes
        d'assurance vie reprennent les mêmes primes et les mêmes gains au jour du décès, comme si le
        contrat avait été ouvert à l'époque correspondante.
      </p>
      <table>
        <thead>
          <tr>
            <th>Scénario</th>
            <th>Base taxée</th>
            <th>Droits à payer</th>
            <th>Abattement de 100 000 € consommé</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Capitalisation donnée en pleine propriété aujourd'hui</td>
            <td>200 000 € après abattement</td>
            <td>38 194 €</td>
            <td>Oui</td>
          </tr>
          <tr>
            <td>Capitalisation donnée en nue-propriété aujourd'hui (70 %)</td>
            <td>110 000 € après abattement</td>
            <td>20 194 €</td>
            <td>Oui</td>
          </tr>
          <tr>
            <td>Capitalisation gardée jusqu'au décès</td>
            <td>200 000 € après abattement</td>
            <td>38 194 €</td>
            <td>Oui</td>
          </tr>
          <tr>
            <td>Assurance vie, primes versées avant 70 ans</td>
            <td>147 500 € au-delà de 152 500 €</td>
            <td>29 500 €</td>
            <td>Non</td>
          </tr>
          <tr>
            <td>Assurance vie, primes versées après 70 ans</td>
            <td>69 500 € (200 000 − 30 500 − 100 000)</td>
            <td>12 094 €</td>
            <td>Oui</td>
          </tr>
        </tbody>
      </table>
      <p>
        La dernière ligne surprend souvent. Avec des primes versées après 70 ans et 100 000 € de
        gains, l'assurance vie donne ici le montant de droits le plus faible, parce que les gains
        sortent de l'assiette. Sans gains au décès, l'écart avec le contrat de capitalisation se
        réduirait à l'effet des 30 500 €.
      </p>
      <p>
        La donation en nue-propriété économise 18 000 € de droits par rapport à la donation en
        pleine propriété, contre la conservation de l'usufruit et l'incertitude sur la base au
        rachat décrite plus haut. La donation en pleine propriété coûte autant que la succession
        dans ce calcul figé. Son intérêt apparaît quand la valeur progresse : les droits sont
        calculés sur 300 000 € une fois pour toutes, et les gains postérieurs appartiennent à
        l'enfant. Et si la mère vit encore quinze ans, l'abattement se reconstitue pour une nouvelle
        transmission. Une baisse des marchés jouerait en sens inverse, avec des droits payés sur une
        valeur que l'enfant n'a plus. Les unités de compte comportent un risque de perte en capital,
        et les performances passées ne préjugent pas des performances futures.
      </p>
      <p>
        Côté impôt au rachat, après la donation en pleine propriété ou la succession, l'enfant part
        d'un prix d'acquisition de 300 000 €. S'il rachète tout à 330 000 €, l'impôt sur le revenu
        porte sur 30 000 €. Après la donation en nue-propriété, si seuls 210 000 € étaient retenus,
        la base monterait à 120 000 €.
      </p>

      <h2>Dans quels cas choisir le contrat de capitalisation ?</h2>

      <h3>Après 70 ans</h3>
      <p>
        Les nouveaux versements en assurance vie ne bénéficient plus que de l'abattement global de
        30 500 € sur les primes, mais leurs gains restent hors droits de succession. Le contrat de
        capitalisation n'a ni cet abattement ni cette exonération des gains. Si vous placez pour
        transmettre au décès, l'assurance vie garde l'avantage dans la plupart des cas, comme le
        montre le calcul ci-dessus. Le contrat de capitalisation l'emporte quand vous comptez donner
        de votre vivant, parce qu'il permet de transmettre la nue-propriété à une valeur arrêtée
        aujourd'hui. La part taxée passant de 70 à 80 % à partir de 81 ans, la décision se prend de
        préférence avant cet anniversaire.
      </p>

      <h3>Pour donner à un enfant sans vendre</h3>
      <p>
        Vous détenez depuis longtemps un contrat de capitalisation avec des gains importants. Le
        donner évite le rachat préalable et son impôt, l'enfant reçoit l'ancienneté et les mêmes
        supports, et la donation arrête la valeur taxable. Pour un contrat à souscrire aujourd'hui,
        le raisonnement tient aussi : souscrire puis donner la nue-propriété quelques mois plus tard
        est un montage à préparer avec le notaire, qui vérifiera qu'il ne repose pas sur un motif
        principalement fiscal. Si l'enfant est mineur ou si l'objectif est de lui ouvrir un
        placement à son nom, lisez plutôt{" "}
        <LienArticle slug="assurance-vie-enfants-transmettre-valeurs">
          notre article sur l'assurance vie ouverte aux enfants
        </LienArticle>
        , qui traite de ce cas.
      </p>

      <h3>En complément d'une assurance vie déjà bien dotée</h3>
      <p>
        Une fois les 152 500 € de chaque bénéficiaire atteints, l'argent ajouté à l'assurance vie
        avant 70 ans est prélevé à 20 %. Laissé dans la succession, le même argent profite de
        l'abattement de 100 000 € et des premières tranches à 5, 10 et 15 % s'ils sont encore libres
        ; au-delà de 15 932 € taxables, la ligne directe est à 20 % jusqu'à 552 324 €, puis monte.
        Le contrat de capitalisation sert alors à garder ces sommes dans la succession avec une
        fiscalité de rachat favorable de votre vivant. Il n'ajoute pas d'abattement : un
        compte-titres ou un PEA consommeraient le même.
      </p>

      <h3>Pour un couple, selon le régime matrimonial</h3>
      <p>
        Sous la communauté réduite aux acquêts, tout bien est présumé commun, et l'épargne issue des
        revenus l'est (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F835"
          target="_blank"
          rel="noreferrer"
        >
          Service-Public
        </a>
        ). Un contrat de capitalisation alimenté avec cet argent est donc commun, quel que soit le
        nom inscrit. Au premier décès, la moitié de sa valeur entre dans la succession du défunt.
        Pour le donner, l'accord des deux époux est requis (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006439555"
          target="_blank"
          rel="noreferrer"
        >
          article 1422 du code civil
        </a>
        ). Attention à une différence peu connue : la tolérance fiscale qui écarte de la succession
        du premier époux la valeur d'une assurance vie non dénouée, souscrite avec des fonds communs
        par le survivant, est écrite pour l'assurance vie (BOI-ENR-DMTG-10-10-20-20). Elle ne
        s'étend pas au contrat de capitalisation.
      </p>
      <p>
        En séparation de biens, chacun gère les siens : un contrat alimenté avec vos fonds propres
        reste à vous, et vos enfants d'une précédente union le trouveront dans votre succession. Si
        vous voulez protéger votre conjoint, l'exonération de droits joue pour les deux enveloppes.
        La différence est civile : la clause bénéficiaire de l'assurance vie attribue le capital au
        conjoint hors succession, alors que le contrat de capitalisation se partage selon la loi,
        votre testament et les droits des enfants. La co-souscription à deux mérite un examen avec
        le notaire, car ses effets au premier décès dépendent du régime et de la rédaction.
      </p>

      <h3>Et quand est-ce un mauvais choix ?</h3>
      <p>
        Vous voulez transmettre à quelqu'un qui n'est ni votre enfant ni votre conjoint. Un
        concubin, un filleul ou une amie paieraient des droits au barème des personnes les plus
        éloignées, là où l'assurance vie leur ouvre 152 500 € d'abattement pour les primes versées
        avant 70 ans.
      </p>
      <p>
        Vous n'avez pas encore utilisé les abattements de l'assurance vie et vous avez moins de 70
        ans. Commencer par le contrat de capitalisation revient à laisser de côté un avantage qui
        disparaît avec l'âge.
      </p>
      <p>
        Vos héritiers auront besoin d'argent tout de suite. Le capital d'une assurance vie va à son
        bénéficiaire sans attendre le partage ; le contrat de capitalisation suit le règlement de la
        succession, et une famille en désaccord peut le bloquer longtemps.
      </p>
      <p>
        Vous comptez dépenser cette épargne dans les prochaines années, sans projet de donation. Les
        deux contrats se valent alors pour les rachats, et l'assurance vie conserve son régime au
        décès pour ce qui n'aura pas été dépensé. De même, si le seul but est de donner tout de
        suite une somme que l'enfant utilisera pour un achat, un don d'argent est plus simple qu'un
        contrat à transférer puis à racheter.
      </p>

      <h2>IFI, sociétés et supports responsables</h2>

      <h3>Que déclare-t-on à l'impôt sur la fortune immobilière ?</h3>
      <p>
        L'article 972 du CGI vise ensemble l'assurance vie rachetable et le contrat de
        capitalisation : vous déclarez la fraction de la valeur de rachat qui représente des actifs
        immobiliers imposables logés dans les unités de compte (
        <a
          href="https://bofip.impots.gouv.fr/bofip/11314-PGP.html/identifiant=BOI-PAT-IFI-20-20-30-30-20180608"
          target="_blank"
          rel="noreferrer"
        >
          BOI-PAT-IFI-20-20-30-30
        </a>
        ). Le fonds en euros n'entre pas dans le calcul. Des seuils de détention écartent certains
        fonds peu exposés à l'immobilier et les foncières cotées. Demandez chaque année à l'assureur
        le montant imposable au 1er janvier. En cas de démembrement d'un contrat contenant de la
        pierre papier, faites préciser par le notaire qui, de l'usufruitier ou du nu-propriétaire,
        le déclare.
      </p>

      <h3>Qui peut souscrire un contrat de capitalisation ?</h3>
      <p>
        Les particuliers, et certaines personnes morales : une société ne peut pas être l'assuré
        d'une assurance vie, mais elle peut détenir un contrat de capitalisation. Chaque assureur
        fixe les structures qu'il accepte et les supports qu'il leur ouvre. Pour une société soumise
        à l'impôt sur les sociétés, la fiscalité diffère nettement, avec en principe une imposition
        étalée chaque année sur un produit calculé, même sans rachat, au titre des{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/2009-PGP.html/identifiant=BOI-BIC-PDSTK-10-20-60-10-20120912"
          target="_blank"
          rel="noreferrer"
        >
          primes de remboursement
        </a>
        . Ce cas demande l'expert-comptable de la société avant la souscription.
      </p>

      <h3>Les supports responsables changent-ils d'une enveloppe à l'autre ?</h3>
      <p>
        Un fonds labellisé ISR ou Greenfin est le même fonds, qu'il soit logé dans une assurance vie
        ou dans un contrat de capitalisation. Ce qui varie est la liste que propose chaque contrat,
        à lire dans son annexe des supports. Pour juger un contrat sur ce terrain, la méthode de{" "}
        <LienArticle slug="guide-achat-assurance-vie-isr">
          notre guide d'achat de l'assurance vie ISR
        </LienArticle>{" "}
        s'applique telle quelle à la version capitalisation. Si vous hésitez encore avec le PER, le
        PEA ou le compte-titres,{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          la comparaison des enveloppes
        </LienArticle>{" "}
        les départage selon l'horizon et la disponibilité. Un contrat donné à un enfant mérite en
        outre une conversation sur les supports : le nouveau titulaire arbitrera seul après une
        donation en pleine propriété, tandis qu'après une donation en nue-propriété la convention
        dit qui décide.
      </p>

      <h2>Vos questions sur le contrat de capitalisation et l'assurance vie</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Partir de la personne qui recevra, puis de la date</h2>
      <p>
        Écrivez d'abord qui doit recevoir quoi, et si c'est au décès ou maintenant. Un bénéficiaire
        désigné au décès oriente vers l'assurance vie, une transmission de votre vivant vers le
        contrat de capitalisation, et beaucoup de patrimoines ont intérêt aux deux. Le temps compte
        dans les deux sens : le seuil de 70 ans pour l'assurance vie, le barème de l'usufruit et le
        délai de quinze ans pour la donation évoluent avec chaque anniversaire.
      </p>
      <p>
        La suite logique est de lire les clauses de vos contrats actuels et de demander à chaque
        assureur sa position sur la donation. Notre page{" "}
        <a href="/cgp-investissement-responsable">
          conseil en gestion de patrimoine et investissement responsable
        </a>{" "}
        explique comment nous travaillons, et un premier échange, offert et sans engagement, permet
        de poser vos chiffres avant d'aller chez le notaire.
      </p>
    </>
  );
}
