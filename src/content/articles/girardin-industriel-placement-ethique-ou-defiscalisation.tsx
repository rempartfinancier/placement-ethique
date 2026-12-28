import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "girardin-industriel-placement-ethique-ou-defiscalisation",
  title: "Girardin industriel : éthique ou défiscalisation ?",
  excerpt:
    "Le Girardin industriel est d'abord une défiscalisation : apport perdu, réduction d'impôt l'année suivante. Ce qu'il finance, ce que vous risquez.",
  readingTime: "12 min",
  category: "Fiscalité",
  date: "2026-12-26",
  tags: ["Girardin industriel", "défiscalisation", "outre-mer", "impôt sur le revenu", "risques"],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Le Girardin industriel est-il un placement ?",
      a: "Non, au sens courant du mot. Vous ne détenez aucun capital qui vous sera rendu et vous ne percevez ni intérêt ni loyer. Le gain éventuel est l'écart entre la réduction d'impôt obtenue et la somme apportée.",
    },
    {
      q: "Quand la réduction d'impôt arrive-t-elle ?",
      a: "Elle se rattache à l'année où le matériel est mis en service ou livré à l'exploitant. Pour un matériel mis en service en 2026, elle figure sur l'impôt calculé en 2027, après votre déclaration de printemps. Votre prélèvement à la source continue entre-temps.",
    },
    {
      q: "Que se passe-t-il si mon impôt est inférieur à la réduction ?",
      a: "Le solde se reporte sur les cinq années suivantes. Ce qui n'a pas été utilisé à la fin de cette période est perdu pour un contribuable non professionnel, sans remboursement.",
    },
    {
      q: "Peut-on perdre plus que son apport ?",
      a: "Oui, dans certains cas. Une reprise totale vous fait rendre l'avantage et laisse votre apport perdu, soit une perte égale à l'apport, avant d'éventuels intérêts de retard. Si l'opération passe par une société en nom collectif, ses associés répondent en plus indéfiniment et solidairement des dettes de la société, et la somme peut alors dépasser l'apport.",
    },
    {
      q: "Le Girardin compte-t-il dans le plafond des niches fiscales ?",
      a: "Oui, pour une partie seulement. En location avec 66 % de rétrocession, 34 % de la réduction sont retenus dans le plafond de 18 000 €. Avec 56 % de rétrocession, la part retenue est de 44 %.",
    },
    {
      q: "Puis-je encore réduire mon impôt 2026 fin décembre ?",
      a: "Seulement si le matériel est mis en service ou livré à l'exploitant au plus tard le 31 décembre 2026. Une signature en fin d'année ne suffit pas : demandez la preuve de la livraison, ou considérez que l'opération portera sur 2027.",
    },
    {
      q: "Un Girardin peut-il entrer dans une démarche d'investissement responsable ?",
      a: "Il peut y figurer comme une dépense fiscale orientée vers des entreprises d'outre-mer. La loi trie les activités par secteur et n'impose aucun label environnemental ou social à l'ensemble des opérations. Si votre critère est l'effet sur l'environnement, il faut examiner le matériel financé, opération par opération.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          Le Girardin industriel est d'abord une défiscalisation. Vous versez une somme que vous ne
          reverrez pas et vous obtenez, au titre de l'année où le matériel financé entre en service,
          une réduction d'impôt un peu supérieure. L'argent sert bien à équiper des entreprises
          d'outre-mer, mais la loi ne demande aucun résultat environnemental ou social mesuré. Si la
          réduction est reprise, vous perdez davantage que ce que vous espériez gagner.
        </p>
      </div>

      <p>
        La proposition arrive en novembre ou en décembre : versez 5 000 €, payez 5 600 € d'impôt en
        moins. Ces montants sont un exemple, mais le raisonnement présenté est toujours celui-là, et
        il s'accompagne souvent d'un argument moral sur le soutien aux économies ultramarines. Avant
        de signer, vous voulez savoir où va votre argent et ce qui peut mal tourner.
      </p>

      <h2>Comment fonctionne le Girardin industriel (article 199 undecies B) ?</h2>
      <p>
        L'article 199 undecies B du code général des impôts accorde une réduction d'impôt sur le
        revenu aux contribuables domiciliés en France qui financent des investissements productifs{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1459-PGP.html/identifiant=BOI-BIC-RICI-20-10-10-10-20240703"
          target="_blank"
          rel="noreferrer"
        >
          neufs en outre-mer
        </a>
        . Dans la forme proposée aux particuliers, vous n'exploitez rien vous-même. Vous devenez
        associé d'une société de portage, souvent une société en nom collectif, qui achète du
        matériel et le loue à une entreprise locale pendant au moins cinq ans (ou sa durée
        d'utilisation si elle est plus courte). Au terme de la location, l'exploitant rachète le
        matériel.
      </p>
      <p>
        La loi vous oblige à partager l'avantage fiscal avec l'exploitant, sous forme de loyers et
        de prix de rachat réduits. Cette rétrocession est d'au{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1459-PGP.html/identifiant=BOI-BIC-RICI-20-10-10-10-20240703"
          target="_blank"
          rel="noreferrer"
        >
          moins 66 % de la réduction d'impôt
        </a>
        , ramenée à 56 % quand le programme reste sous 300 000 € par exploitant. Votre apport
        finance la remise consentie à l'entreprise et les frais du montage. Il est versé à fonds
        perdus.
      </p>
      <p>
        La réduction se calcule sur le prix du matériel, et non sur votre apport. Pour un schéma
        locatif avec 66 % de rétrocession, le taux de droit commun est de{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/10185-PGP.html/identifiant=BOI-BAREME-000020-20250702"
          target="_blank"
          rel="noreferrer"
        >
          45,3 % du montant éligible
        </a>{" "}
        (44,12 % avec 56 %), avec des taux plus élevés pour certains territoires et pour les
        énergies renouvelables. Ces pourcentages ne disent rien de votre gain. Celui-ci dépend
        uniquement de l'écart entre la part de réduction qui vous est attribuée et votre apport.
      </p>
      <p>
        Elle porte sur l'année au cours de laquelle le matériel est{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/9310-PGP.html/identifiant=BOI-BIC-RICI-20-10-20-30-20240703"
          target="_blank"
          rel="noreferrer"
        >
          mis en service
        </a>
        , et vous en voyez l'effet l'année suivante, après votre déclaration. Elle s'impute sur
        l'impôt au barème progressif seulement : l'impôt à taux proportionnel, comme celui qui
        frappe vos dividendes au prélèvement forfaitaire,{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/9313-PGP.html/identifiant=BOI-BIC-RICI-20-10-20-40-20240703"
          target="_blank"
          rel="noreferrer"
        >
          n'est pas réduit
        </a>
        .
      </p>

      <h2>Qu'est-ce que votre argent finance outre-mer ?</h2>
      <p>
        Du matériel neuf utilisé par une entreprise : engins de chantier, machines, véhicules
        utilitaires, équipements de production d'énergie, selon les opérations. Dans les
        départements d'outre-mer, l'exploitant doit avoir réalisé un chiffre d'affaires{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1459-PGP.html/identifiant=BOI-BIC-RICI-20-10-10-10-20240703"
          target="_blank"
          rel="noreferrer"
        >
          inférieur à 10 millions d'euros
        </a>
        . Plusieurs secteurs sont{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1434-PGP.html/identifiant=BOI-BIC-RICI-20-10-10-40-20240703"
          target="_blank"
          rel="noreferrer"
        >
          écartés par la loi
        </a>
        , parmi lesquels le conseil, l'enseignement, la santé et l'action sociale, la banque et
        l'assurance, ou les activités immobilières, sous réserve d'exceptions prévues par le texte.
      </p>
      <p>
        L'aide est donc triée par secteur, territoire et taille d'entreprise. Une tractopelle
        financée en Guyane et une installation solaire financée à La Réunion relèvent du même
        dispositif.
      </p>

      <h2>Le Girardin industriel peut-il être qualifié de placement éthique ?</h2>
      <p>
        La réponse dépend de ce que vous mettez derrière le mot « éthique », et les deux lectures se
        défendent.
      </p>
      <h3>La lecture favorable</h3>
      <p>
        Les entreprises ultramarines manquent souvent de fonds propres, ce qui freine leur accès au
        crédit. Un{" "}
        <a
          href="https://www.senat.fr/rap/r12-628/r12-628_mono.html"
          target="_blank"
          rel="noreferrer"
        >
          rapport du Sénat de 2013
        </a>{" "}
        voit dans ces aides un moyen de drainer l'épargne vers les économies locales, rapide à
        mobiliser pour les petits projets qui ne passent pas par un agrément. Dans cette lecture,
        une machine arrive chez un artisan qui l'aurait attendue ou n'aurait pas pu la payer au prix
        du marché, et la remise obligatoire allège ses charges pendant cinq ans.
      </p>
      <h3>La lecture critique</h3>
      <p>
        L'apport n'a rien d'un don. L'État renonce à une somme supérieure à ce que vous versez, et
        une partie de cette dépense publique ne parvient pas à l'entreprise. Prenons l'exemple
        d'ouverture : la collectivité renonce à 5 600 € ; avec 66 % de rétrocession, l'exploitant en
        reçoit au moins 3 696 € ; vous gagnez 600 € ; le reste, 1 304 € au plus, couvre le montage
        et les intermédiaires. Ce calcul simplifié suppose que tout votre apport sert à la remise et
        aux frais.
      </p>
      <p>
        Le même rapport du Sénat cite l'Inspection générale des finances, qui jugeait la
        défiscalisation par des investisseurs extérieurs « structurellement inefficiente » parce
        qu'elle rémunère un tiers investisseur et un intermédiaire. Les sénateurs jugeaient la
        critique recevable mais à relativiser. Ces travaux datent de 2013, avant plusieurs
        changements des taux de rétrocession. Ajoutez que l'éligibilité ne vaut ni évaluation
        d'impact ni label : un matériel thermique peut y avoir droit.
      </p>
      <h3>Notre avis</h3>
      <p>
        Nous ne rangeons pas le Girardin industriel dans l'épargne éthique au sens où nous
        l'entendons pour un fonds ou une SCPI. C'est une opération fiscale qui peut avoir une
        utilité économique locale. Vous pouvez la choisir pour cette utilité, à condition de
        demander quel matériel est financé, chez quel type d'exploitant et sur quel territoire, et
        de renoncer à l'opération si la réponse est vague. Notre article sur les{" "}
        <LienArticle slug="dispositifs-fiscaux-demarche-ethique">
          dispositifs fiscaux compatibles avec une démarche éthique
        </LienArticle>{" "}
        le compare à l'éco-PTZ et au Denormandie, si vous cherchez une autre voie.
      </p>

      <h2>Comment le Girardin s'impute-t-il sur le plafond des niches fiscales ?</h2>
      <p>
        La plupart des avantages fiscaux sont plafonnés ensemble à 10 000 € par an. Les
        investissements outre-mer relèvent d'un plafond porté à{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F31179"
          target="_blank"
          rel="noreferrer"
        >
          18 000 €
        </a>
        . Le calcul se fait en{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/7322-PGP.html/identifiant=BOI-IR-LIQ-20-20-10-30-20150618"
          target="_blank"
          rel="noreferrer"
        >
          deux temps
        </a>
        . Vos autres avantages (emploi à domicile, garde d'enfants, etc.) sont d'abord limités à 10
        000 €. On y ajoute ensuite la part outre-mer, et le total ne doit pas dépasser 18 000 €.
      </p>
      <p>
        En schéma locatif, seule la part que vous ne rétrocédez pas compte : 34 % de la réduction
        avec une rétrocession de 66 %, 44 % avec une rétrocession de 56 %. Une réduction de 5 600 €
        consomme ainsi 1 904 € de plafond dans le premier cas.
      </p>
      <table>
        <thead>
          <tr>
            <th>Vos autres avantages fiscaux dans l'année</th>
            <th>Réduction Girardin possible à 66 % de rétrocession</th>
            <th>À 56 % de rétrocession</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Aucun</td>
            <td>Environ 52 900 €</td>
            <td>Environ 40 900 €</td>
          </tr>
          <tr>
            <td>10 000 € (plafond général atteint)</td>
            <td>Environ 23 500 €</td>
            <td>Environ 18 100 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        <em>
          Calcul du cabinet à partir des plafonds et des parts retenues ci-dessus, hors autres
          limites propres à l'outre-mer et hors reports d'années antérieures. Un dépassement du
          plafond global est perdu.
        </em>
      </p>
      <p>
        Le plafond est rarement ce qui limite un foyer qui paie quelques milliers d'euros d'impôt.
        C'est le montant de l'impôt lui-même qu'il faut regarder en premier.
      </p>

      <h2>Quels sont les risques d'un Girardin industriel ?</h2>
      <h3>La reprise de la réduction</h3>
      <p>
        Si les conditions cessent d'être respectées dans les cinq ans qui suivent la mise à
        disposition du matériel, la réduction est{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1441-PGP.html/identifiant=BOI-BIC-RICI-20-10-20-50-20240703"
          target="_blank"
          rel="noreferrer"
        >
          reprise
        </a>{" "}
        au titre de l'année de l'événement. Quand l'exploitant cesse son activité, la reprise est
        limitée aux trois quarts de la réduction. Elle est écartée si le matériel est reloué à une
        nouvelle entreprise qui s'engage à le maintenir dans la même activité jusqu'au terme des
        cinq ans.
      </p>
      <p>
        La cession de vos parts avant cinq ans entraîne aussi la reprise. En cas de décès du
        contribuable ou de son conjoint, l'administration admet de ne pas reprendre ce qui a déjà
        été imputé. L'impôt dû à la suite d'une reprise ne peut pas être effacé par un nouveau
        Girardin la même année.
      </p>
      <h3>Plein droit ou agrément</h3>
      <p>
        Pour un investisseur qui ne participe pas à l'exploitation, un programme de plus de 250 000
        € exige un{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1441-PGP.html/identifiant=BOI-BIC-RICI-20-10-20-50-20240703"
          target="_blank"
          rel="noreferrer"
        >
          agrément préalable
        </a>{" "}
        du ministre chargé du budget. Certains secteurs sensibles, comme les transports, sont soumis
        à des règles d'agrément plus strictes. Sous le seuil, l'opération est dite de plein droit :
        personne dans l'administration ne l'a examinée avant votre signature, et le contrôle vient
        après. Un agrément vérifie l'éligibilité d'un projet sans garantir que l'exploitant survivra
        cinq ans.
      </p>
      <h3>La défaillance de l'exploitant ou du monteur</h3>
      <p>
        Une petite entreprise peut déposer le bilan, et le matériel peut disparaître ou ne jamais
        être livré. Le choix du monteur pèse alors lourd, puisque c'est lui qui sélectionne les
        exploitants et recherche un repreneur. Par ailleurs, les associés d'une société en nom
        collectif répondent{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/2895-PGP.html" target="_blank" rel="noreferrer">
          indéfiniment et solidairement
        </a>{" "}
        de ses dettes. Demandez comment les statuts, les contrats et les assurances vous protègent,
        sachant qu'aucune clause des statuts ne supprime cette responsabilité envers les créanciers.
      </p>
      <h3>Les garanties proposées</h3>
      <p>
        L'intermédiaire qui monte ces opérations doit figurer sur un{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/13674-PGP.html/identifiant=BOI-BIC-DECLA-30-70-50-20240703"
          target="_blank"
          rel="noreferrer"
        >
          registre public tenu par le préfet
        </a>{" "}
        ou le représentant de l'État, présenter une assurance de responsabilité civile
        professionnelle couvrant les risques du montage, faire certifier ses comptes et signer une
        charte de déontologie. L'inscription vaut trois ans. Vérifiez-la avant tout le reste.
      </p>
      <p>
        Les monteurs ajoutent souvent une mutualisation entre plusieurs exploitants, un suivi des
        entreprises pendant la location et une garantie contractuelle couvrant le risque de reprise.
        Ces protections valent ce que valent leurs exclusions, leur plafond et la solidité de celui
        qui les accorde. Lisez le contrat de garantie lui-même, et non sa présentation commerciale.
      </p>

      <h2>Combien coûte un Girardin, et que risquez-vous en euros ?</h2>
      <p>
        La commission de montage est intégrée à l'opération : vous ne la réglez pas en plus de
        l'apport. Notre <a href="/tarifs">page tarifs</a> indique une commission d'environ 6 %,
        toutes parties incluses. Demandez à tout intermédiaire le montant en euros et la base sur
        laquelle il est calculé. Pour comparer avec les autres modes de rémunération, voyez{" "}
        <LienArticle slug="frais-conseiller-gestion-patrimoine-independant">
          ce que coûte un conseiller en gestion de patrimoine
        </LienArticle>
        .
      </p>
      <p>
        Voici un cas pédagogique. Hypothèses : apport de 5 000 € versé en 2026, matériel mis en
        service la même année, réduction attribuée de 5 600 € (soit un gain de 12 %, choisi pour
        l'illustration et sans valeur d'offre), schéma locatif à 66 % de rétrocession, plafond des
        niches non atteint, aucune pénalité ni intérêt de retard en cas de reprise.
      </p>
      <table>
        <thead>
          <tr>
            <th>Scénario</th>
            <th>Ce que vous versez</th>
            <th>Ce que vous récupérez, net de reprise</th>
            <th>Résultat</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Opération menée à son terme, impôt suffisant</td>
            <td>5 000 €</td>
            <td>5 600 € d'impôt en moins</td>
            <td>+600 €</td>
          </tr>
          <tr>
            <td>Exploitant en cessation, pas de repreneur, reprise des trois quarts</td>
            <td>5 000 €</td>
            <td>5 600 € moins 4 200 €</td>
            <td>−3 600 €</td>
          </tr>
          <tr>
            <td>Condition non respectée, reprise totale</td>
            <td>5 000 €</td>
            <td>0 €</td>
            <td>−5 000 €</td>
          </tr>
          <tr>
            <td>Impôt au barème de 3 000 € en 2026, puis nul pendant cinq ans</td>
            <td>5 000 €</td>
            <td>3 000 €</td>
            <td>−2 000 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        <em>
          Illustration pédagogique, hors frais supplémentaires. L'apport est perdu dans tous les cas
          et l'avantage fiscal n'est pas garanti. Les opérations passées d'un monteur ne préjugent
          pas des suivantes.
        </em>
      </p>
      <p>
        Il faut plus de huit opérations réussies à 600 € pour effacer une seule reprise totale de 5
        000 €. Ce rapport change avec le gain proposé, mais il reste très défavorable : un gain
        affiché nettement supérieur à ceux des autres offres doit vous faire demander ce qui
        l'explique.
      </p>

      <h2>Quel est le calendrier d'une souscription Girardin ?</h2>
      <ol>
        <li>
          Estimez votre impôt au barème de l'année à partir du dernier avis, corrigé des changements
          connus (prime, départ à la retraite, naissance). Listez vos autres avantages fiscaux.
        </li>
        <li>
          Demandez le dossier : inscription du monteur au registre, attestation d'assurance, liste
          des matériels et des exploitants, taux de rétrocession, régime (plein droit ou agrément),
          contrat de garantie, statuts de la société.
        </li>
        <li>Signez et versez l'apport après lecture, jamais le jour de la présentation.</li>
        <li>
          Obtenez la preuve de la mise en service ou de la livraison, avec sa date : elle fixe
          l'année de la réduction.
        </li>
        <li>
          Au printemps suivant, déclarez la réduction sur le formulaire complémentaire des
          investissements outre-mer (2042-IOM) avec les éléments remis par le monteur.
        </li>
        <li>
          Pendant cinq ans, conservez vos parts et les pièces, et demandez des nouvelles des
          exploitants chaque année.
        </li>
      </ol>
      <p>
        À la fin décembre 2026, il reste quelques jours pour l'impôt 2026, et seulement pour un
        matériel livré au plus tard le 31. Une opération signée maintenant avec une livraison en
        2027 réduira l'impôt 2027, que vous connaissez moins bien. Vérifiez aussi la loi de finances
        pour 2027 avant de vous engager, car elle peut modifier les règles décrites ici.
      </p>

      <h2>Pour qui le Girardin industriel est-il inadapté ?</h2>
      <p>
        Nous le déconseillons quand l'impôt au barème est faible, ou quand il risque de le devenir :
        retraite proche, activité indépendante aux revenus irréguliers, congé sans solde, départ
        prévu de France. Le report sur cinq ans amortit une année creuse sans sauver une baisse
        durable.
      </p>
      <p>
        Il ne convient pas non plus si les 5 000 € de notre exemple constituent votre épargne de
        précaution, si une demande de remboursement d'impôt de plusieurs milliers d'euros vous
        mettrait en difficulté, ou si vous n'êtes pas prêt à suivre un dossier pendant cinq ans. Et
        si vous cherchez un effet environnemental mesurable, votre épargne financière est un
        meilleur point de départ : notre{" "}
        <LienArticle slug="investissement-ethique-guide-complet-2026">
          guide de l'investissement éthique
        </LienArticle>{" "}
        explique par où la regarder.
      </p>

      <h2>Vos questions sur le Girardin industriel</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Décider avant de signer</h2>
      <p>
        Le Girardin industriel se justifie pour un foyer dont l'impôt au barème couvre la réduction,
        qui peut perdre son apport et supporter une reprise, et qui a lu la liste des exploitants et
        le contrat de garantie. Si l'un de ces points manque, renoncer coûte peu : vous payez
        l'impôt prévu et vous gardez vos 5 000 €. Attendre le mois de décembre réduit en revanche le
        temps de lecture du dossier, et c'est au printemps qu'il vaut mieux préparer l'année
        suivante.
      </p>
      <p>
        Si vous avez une proposition en main, vous pouvez{" "}
        <a href="/cgp-investissement-responsable">échanger avec un conseiller du cabinet</a> lors
        d'un premier échange offert et sans engagement, pour obtenir des pistes sur les pièces à
        réclamer au monteur.
      </p>
      <p>
        <em>
          Article d'information, règles vérifiées le 26 décembre 2026 sur les sources liées, qui
          peuvent évoluer. Le Girardin industriel comporte un risque de perte de l'apport et de
          reprise de l'avantage fiscal.
        </em>
      </p>
    </>
  );
}
