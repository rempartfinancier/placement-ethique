import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "financement-participatif-energies-renouvelables-risques-fiscalite",
  title: "Prêter à un parc solaire ou éolien par une plateforme : risques et fiscalité",
  excerpt:
    "Un prêt à un parc solaire ou éolien finance un projet identifiable, sans garantie du capital ni revente organisée. Ce qu'il faut lire avant de prêter.",
  readingTime: "19 min",
  category: "Fondamentaux",
  date: "2026-12-28",
  tags: [
    "financement participatif",
    "énergies renouvelables",
    "crowdlending",
    "obligations",
    "risques",
    "fiscalité",
    "PEA-PME",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Le capital prêté à un projet d'énergie renouvelable est-il garanti ?",
      a: "Non. Ni l'État, ni la plateforme, ni la garantie des dépôts bancaires ne remboursent un prêt ou une obligation si l'emprunteur fait défaut. L'agrément de la plateforme encadre son activité et l'information qu'elle vous donne ; il ne porte pas sur la solidité du projet. Vous pouvez perdre tout ou partie de la somme.",
    },
    {
      q: "Puis-je récupérer mon argent avant l'échéance ?",
      a: "En règle générale, non. Une plateforme peut ouvrir un tableau d'affichage où les investisseurs signalent leur intérêt pour acheter ou céder des titres, mais rien ne garantit qu'un acheteur se présente, ni à quel prix. Prêtez une somme dont vous pouvez vous passer jusqu'à l'échéance, et quelques années au-delà en cas de retard.",
    },
    {
      q: "Comment sont imposés les intérêts ?",
      a: "Pour les revenus de 2026, les intérêts supportent en principe le prélèvement forfaitaire unique de 31,4 %, soit 12,8 % d'impôt sur le revenu et 18,6 % de prélèvements sociaux. Vous pouvez opter pour le barème progressif, option qui vaut alors pour l'ensemble de vos revenus et gains mobiliers de l'année. Les taux peuvent changer pendant la durée de votre prêt.",
    },
    {
      q: "Une perte est-elle déductible de mes impôts ?",
      a: "Partiellement et sous conditions. Pour les prêts participatifs visés par l'article 125-00 A du code général des impôts, la perte en capital s'impute sur les intérêts d'autres prêts de même nature, dans la limite de 8 000 € par an, l'année où la créance devient irrécouvrable ou les cinq suivantes. La doctrine que nous avons lue ne dit pas si un prêt à une société conclu via une plateforme au statut européen en bénéficie, et ce régime ne vise pas les obligations. Demandez la réponse par écrit avant d'investir.",
    },
    {
      q: "Peut-on loger ces investissements dans un PEA ou un PEA-PME ?",
      a: "Un prêt n'est pas un titre et n'entre dans aucun des deux plans. Les obligations à taux fixe et les titres participatifs proposés par un prestataire de services de financement participatif sont éligibles au PEA-PME, pas au PEA classique, qui accueille en revanche des actions non cotées. L'éligibilité de l'émetteur et la possibilité pour votre teneur de compte d'inscrire le titre se vérifient avant de souscrire.",
    },
    {
      q: "Que signifie un taux bonifié pour les riverains ?",
      a: "Le porteur de projet accepte de payer davantage aux habitants proches du site. Il y gagne un soutien local, et certains appels d'offres publics valorisent le financement apporté par des habitants ou des collectivités. Le bonus améliore le taux sans rien changer au risque de défaut.",
    },
    {
      q: "Comment vérifier qu'une plateforme est autorisée ?",
      a: "Une plateforme qui propose des prêts rémunérés à des entreprises ou des titres doit être agréée comme prestataire de services de financement participatif. Les prestataires agréés en France figurent sur la liste de l'AMF, et ceux agréés dans l'Union européenne sur le registre de l'ESMA. Vérifiez la dénomination exacte et l'adresse du site, puis consultez les listes noires de l'AMF.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>Un prêt de ce type peut se défendre pour une petite part d'épargne.</strong> Il
          finance un projet que vous pouvez identifier, à un taux écrit au contrat. En échange, vous
          portez le risque qu'une entreprise, souvent petite et endettée, ne vous rembourse pas,
          sans garantie et sans revente organisée. Un taux de 6 ou 7 % rémunère ce risque. Avant de
          signer, cherchez qui emprunte, qui sera remboursé avant vous et avec quel argent le
          capital doit revenir à l'échéance.
        </p>
      </div>

      <p>
        Un parc photovoltaïque à vingt kilomètres de chez vous, ou une chaufferie au bois pour un
        quartier : l'offre montre ce que votre argent doit construire, ce qu'un fonds de plusieurs
        centaines de lignes fait rarement. Elle annonce 6 ou 7 % par an sur quatre ou cinq ans,
        alors que votre livret rapporte nettement moins. La question qui vient ensuite est saine :
        pourquoi ce porteur de projet paie-t-il si cher un argent que sa banque pourrait lui prêter
        ?
      </p>
      <p>
        La réponse tient souvent à la place de cet argent dans le montage. La banque prête à des
        projets avancés, contre des sûretés, et se fait rembourser en priorité. Les particuliers
        apportent fréquemment la somme qui manque avant ou à côté du crédit : les études, l'apport
        exigé par le prêteur, une partie des travaux. Cette somme est la plus exposée.
      </p>

      <h2>Qu'achète-t-on quand on finance un parc solaire par une plateforme ?</h2>
      <p>
        Une créance ou une part de société, selon le contrat. Le mot « investir » recouvre quatre
        objets qui n'ont ni le même rang ni la même sortie.
      </p>
      <table>
        <thead>
          <tr>
            <th>Instrument</th>
            <th>Ce que vous détenez</th>
            <th>Ce que vous recevez</th>
            <th>Si l'affaire tourne mal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Prêt</td>
            <td>Une créance née d'un contrat de prêt</td>
            <td>Des intérêts, puis le capital selon l'échéancier</td>
            <td>Vous êtes créancier, au rang prévu par le contrat</td>
          </tr>
          <tr>
            <td>Obligation simple</td>
            <td>Un titre de dette émis par la société</td>
            <td>Un coupon, puis le remboursement à l'échéance</td>
            <td>Vous êtes créancier, au rang prévu par le contrat d'émission</td>
          </tr>
          <tr>
            <td>Obligation convertible</td>
            <td>Une dette qui peut devenir une action</td>
            <td>Un coupon, puis le capital ou des actions</td>
            <td>Après conversion, vous êtes actionnaire et passez après tous les créanciers</td>
          </tr>
          <tr>
            <td>Action</td>
            <td>Une part du capital</td>
            <td>Des dividendes éventuels, un prix de revente incertain</td>
            <td>Vous êtes servi en dernier</td>
          </tr>
        </tbody>
      </table>
      <p>
        L'
        <a
          href="https://www.amf-france.org/fr/espace-epargnants/comprendre-les-produits-financiers/financement-participatif-crowdfunding/investir-le-crowdfunding-par-souscription-de-titres"
          target="_blank"
          rel="noreferrer"
        >
          Autorité des marchés financiers (AMF)
        </a>{" "}
        rappelle que les actions proposées sont très souvent non cotées, donc difficiles à revendre,
        et que les obligations convertibles ou les actions de préférence ont des caractéristiques
        qui peuvent modifier fortement le risque et vos droits.
      </p>

      <h3>À qui va l'argent : la société de projet ou la holding du développeur</h3>
      <p>
        La société de projet ne possède qu'un actif, le parc ou la chaufferie. Ses recettes viennent
        de la vente de l'électricité ou de la chaleur, et ses comptes sont lisibles. Si le parc
        n'obtient pas ses autorisations ou produit moins que prévu, elle n'a rien d'autre pour vous
        payer. La banque qui finance la construction y prend en général les premières sûretés.
      </p>
      <p>
        La holding du développeur porte plusieurs projets à des stades différents. Un échec isolé
        peut être absorbé par les autres. En contrepartie, vous prêtez à l'entreprise entière, avec
        ses frais de structure et ses autres dettes, et votre argent peut servir à un projet que
        l'annonce ne montre pas. Comme la holding n'est rémunérée que par ce que ses filiales lui
        remontent, vous passez alors derrière les banques de chacune d'elles.
      </p>

      <h2>Que protège la réglementation du financement participatif ?</h2>
      <p>
        Elle protège votre information et votre consentement. Votre capital reste exposé. Depuis
        novembre 2021, les prêts rémunérés aux entreprises et les offres de titres passent par un
        statut européen, celui de prestataire de services de financement participatif (PSFP), créé
        par le{" "}
        <a
          href="https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=CELEX:32020R1503"
          target="_blank"
          rel="noreferrer"
        >
          règlement (UE) 2020/1503
        </a>
        . La période de transition des anciennes plateformes a pris fin en novembre 2023. Un porteur
        de projet peut lever au plus 5 millions d'euros sur douze mois par ce canal, selon le{" "}
        <a
          href="https://www.amf-france.org/fr/actualites-publications/actualites/publication-du-reglement-europeen-relatif-au-financement-participatif-dates-cles-et-grandes-lignes"
          target="_blank"
          rel="noreferrer"
        >
          résumé publié par l'AMF
        </a>
        .
      </p>
      <p>
        Si vous n'êtes pas un investisseur averti au sens du règlement, ce qui est le cas de la
        plupart des particuliers, la plateforme doit vous faire passer un test de connaissances et
        une simulation de votre capacité à supporter des pertes. Quand vous engagez sur une offre
        plus que le plus élevé de ces deux montants, 1 000 € ou 5 % de votre patrimoine net,
        l'article 21 lui impose de vous adresser un avertissement, de recueillir votre consentement
        exprès et de s'assurer que vous comprenez le risque. Ce seuil déclenche des formalités : il
        ne vous interdit pas d'investir davantage.
      </p>
      <p>
        Vous disposez aussi d'un délai de réflexion de quatre jours calendaires, qui court à partir
        de votre offre d'investissement ou de votre manifestation d'intérêt. Pendant ce délai, vous
        pouvez vous rétracter sans motif et sans pénalité (article 22 du même règlement).
      </p>
      <p>
        Chaque offre est accompagnée d'une fiche d'informations clés sur l'investissement, de six
        pages au plus, au contenu normalisé. L'AMF précise que ce document ne fait l'objet d'aucune
        revue préalable par les autorités. Il est établi à partir des informations du porteur de
        projet, et sa présence sur le site ne signifie pas que quelqu'un d'indépendant a validé les
        prévisions de production.
      </p>

      <h3>Ce qui ne vous couvre pas</h3>
      <p>
        Un prêt à une société n'est pas un dépôt. La{" "}
        <a href="https://www.garantiedesdepots.fr/" target="_blank" rel="noreferrer">
          garantie des dépôts
        </a>
        , jusqu'à 100 000 € par client et par établissement, vise les comptes et les livrets
        bancaires. Le{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2024-07/depliant_finance_participative_2024.pdf"
          target="_blank"
          rel="noreferrer"
        >
          dépliant de l'AMF sur la finance participative
        </a>{" "}
        le dit pour les prêts comme pour les titres : le capital n'est pas garanti. Une plateforme
        agréée peut proposer un projet qui échouera.
      </p>
      <p>
        L'agrément se contrôle sur la liste de l'AMF ou sur le registre de l'Autorité européenne des
        marchés financiers (ESMA). Regardez aussi les frais : ce même dépliant rapporte, d'après un
        baromètre professionnel de 2023, des frais de 3,5 % à 7,9 % en moyenne du montant prêté ou
        investi, supportés pour partie par les contributeurs et pour partie par les porteurs de
        projet.
      </p>

      <h2>Quels sont les risques d'un prêt à un projet d'énergie renouvelable ?</h2>
      <p>
        Nous les classons par le poids qu'ils peuvent avoir sur votre capital. Cet ordre est notre
        lecture ; il change d'un montage à l'autre.
      </p>

      <h3>1. Le défaut du porteur de projet</h3>
      <p>
        Un développeur dépense pendant des années avant d'encaisser : études, autorisations,
        raccordement au réseau, travaux. Un recours contre un permis, un devis de raccordement qui
        double ou un refinancement qui n'arrive pas peuvent le mettre en procédure collective. Les
        créanciers sans sûreté récupèrent alors peu, parfois rien, et au bout de plusieurs années.
        L'intérêt de la technologie pour le climat n'entre pas dans ce calcul.
      </p>

      <h3>2. La subordination à la dette bancaire</h3>
      <p>
        Une créance subordonnée n'est remboursée qu'après les créances prioritaires. Les contrats de
        crédit des parcs prévoient souvent que la société ne peut rien verser aux prêteurs
        subordonnés, y compris leurs intérêts, tant que certains ratios ne sont pas respectés. Vous
        pouvez donc subir une suspension de paiement alors que le parc tourne. Cherchez dans les
        documents les mots « subordonné », « junior » ou « convention de subordination ».
      </p>

      <h3>3. Le retard de mise en service</h3>
      <p>
        Tant que l'installation ne produit pas, elle ne gagne rien. Un retard de douze ou dix-huit
        mois reporte les intérêts ou le capital, et de nombreux contrats autorisent l'emprunteur à
        proroger l'échéance de sa seule initiative. Lisez cette clause : durée maximale de la
        prorogation, taux appliqué pendant ce temps, nombre de fois où elle peut jouer. Un prêt
        annoncé sur quatre ans peut en durer six.
      </p>

      <h3>4. L'absence de marché secondaire</h3>
      <p>
        Il n'existe pas de cotation. La plateforme peut tenir un tableau d'affichage pour signaler
        les offres de cession, mais personne n'est obligé de racheter votre créance. Un achat
        immobilier ou une perte d'emploi ne changent pas l'échéance.
      </p>

      <h3>5. La concentration</h3>
      <p>
        Une ligne de 5 000 € sur un seul projet réunit un emprunteur, un site, une technologie et un
        calendrier. Répartir réduit l'effet d'un accident isolé. La répartition a une limite : dix
        projets du même développeur restent un seul risque, et dix centrales solaires dépendent des
        mêmes règles de soutien.
      </p>

      <h2>Comment lire une offre avant de prêter ?</h2>
      <p>
        Commencez par la fiche d'informations clés et le contrat, avant la page de présentation. Six
        points décident de la qualité d'une offre. S'il en manque un, la question se pose par écrit
        à la plateforme.
      </p>
      <table>
        <thead>
          <tr>
            <th>Point à trouver</th>
            <th>Réponse rassurante</th>
            <th>Signal de prudence</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Qui emprunte</td>
            <td>Raison sociale, numéro SIREN, organigramme, comptes publiés</td>
            <td>Société créée récemment, sans actif, présentée sous le nom du groupe</td>
          </tr>
          <tr>
            <td>Rang de la créance</td>
            <td>Montant et rang des autres dettes indiqués en euros</td>
            <td>Subordination mentionnée sans chiffre sur la dette qui passe devant</td>
          </tr>
          <tr>
            <td>Garanties</td>
            <td>Sûreté nommée, bénéficiaire et rang précisés</td>
            <td>Garantie donnée par une société du même groupe, sans comptes à l'appui</td>
          </tr>
          <tr>
            <td>Usage des fonds</td>
            <td>Budget par poste, projet désigné, plan de financement bouclé</td>
            <td>« Développement du portefeuille » ou « besoins généraux »</td>
          </tr>
          <tr>
            <td>Expérience du développeur</td>
            <td>Installations déjà en service, levées passées remboursées à la date prévue</td>
            <td>Projets « en développement » sans aucune mise en service</td>
          </tr>
          <tr>
            <td>Vente de l'énergie</td>
            <td>Contrat de soutien obtenu ou contrat de vente signé, avec sa durée</td>
            <td>Recettes fondées sur une hypothèse de prix de marché</td>
          </tr>
        </tbody>
      </table>

      <h3>Tarif d'achat, complément de rémunération ou contrat privé</h3>
      <p>
        Avec l'obligation d'achat, un acheteur désigné paie l'électricité à un tarif fixé à la
        signature. Avec le complément de rémunération, le producteur vend lui-même son électricité
        et reçoit, ou reverse, l'écart entre un tarif de référence et un prix de marché de
        référence. La Cour des comptes, dans son{" "}
        <a
          href="https://www.vie-publique.fr/files/rapport/pdf/302488.pdf"
          target="_blank"
          rel="noreferrer"
        >
          rapport de mars 2026 sur le soutien aux énergies renouvelables
        </a>
        , indique que ces contrats durent généralement vingt ans et laissent au producteur l'aléa
        sur les volumes produits. Le traitement des heures à prix négatifs, qui se sont multipliées,
        dépend du contrat.
      </p>
      <p>
        Un contrat de vente de gré à gré, conclu avec une entreprise cliente, vaut ce que vaut ce
        client. Demandez son nom ou au moins sa notation, la durée du contrat et la part de la
        production qu'il couvre. Pour une chaufferie, les mêmes questions portent sur les clients
        raccordés à la chaleur et sur l'approvisionnement en combustible.
      </p>
      <p>
        Comparez enfin la durée du prêt à celle du contrat de vente. Un parc amorti sur vingt ans ne
        rembourse pas en quatre ans avec ses seules recettes. Le capital versé à l'échéance vient
        alors d'un refinancement bancaire, d'une vente du parc ou d'une nouvelle levée de fonds, et
        le document doit dire laquelle. C'est la première question que nous poserions devant un prêt
        remboursable en une fois.
      </p>

      <h3>Ce que valent les arguments verts de l'annonce</h3>
      <p>
        Le nom « vert » d'une offre ne dit rien de sa solidité, et les tonnes de CO2 « évitées »
        dépendent d'une hypothèse de calcul qu'il faut trouver. Les réflexes décrits dans{" "}
        <LienArticle slug="reperer-greenwashing-fonds-vert-methode">
          notre méthode pour repérer le greenwashing d'un fonds
        </LienArticle>{" "}
        s'appliquent : remonter de l'affirmation au document, puis au chiffre vérifiable.
      </p>

      <h2>Comment sont imposés les intérêts et les pertes ?</h2>
      <p>
        Les intérêts et les coupons perçus en 2026 supportent en principe un prélèvement de 31,4 % :
        12,8 % d'impôt sur le revenu et 18,6 % de{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2329"
          target="_blank"
          rel="noreferrer"
        >
          prélèvements sociaux
        </a>
        . Sur 100 € d'intérêts, il reste 68,60 €. Vous pouvez{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2613"
          target="_blank"
          rel="noreferrer"
        >
          opter pour le barème progressif
        </a>{" "}
        de l'impôt sur le revenu, choix qui s'applique alors à l'ensemble de vos revenus et gains
        mobiliers de l'année et qui devient intéressant surtout quand votre taux marginal est
        inférieur à 12,8 %.
      </p>
      <p>
        La part d'impôt est prélevée lors du versement, comme un acompte. Vous pouvez demander à en
        être dispensé si votre revenu fiscal de référence de l'avant-dernière année est inférieur à
        25 000 € pour une personne seule ou 50 000 € pour un couple soumis à imposition commune (
        <a
          href="https://bofip.impots.gouv.fr/doctrine/pgp/3774-PGP"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP, prélèvement forfaitaire non libératoire
        </a>
        ). La dispense ne supprime pas l'impôt, qui reste calculé sur votre déclaration.
      </p>

      <h3>Quand un prêt n'est pas remboursé</h3>
      <p>
        L'article 125-00 A du code général des impôts permet d'imputer la perte en capital d'un prêt
        participatif sur les intérêts d'autres prêts participatifs. La{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/962-PGP" target="_blank" rel="noreferrer">
          doctrine fiscale
        </a>{" "}
        fixe le plafond à 8 000 € de pertes par an et ouvre l'imputation l'année où la créance
        devient définitivement irrécouvrable ou les cinq suivantes. Seul le capital perdu compte,
        après les sommes récupérées par une garantie. L'avantage porte sur l'impôt sur le revenu,
        les prélèvements sociaux restant calculés sur les intérêts bruts.
      </p>
      <p>
        Cette doctrine, datée de 2023, définit les prêts concernés par renvoi aux textes français
        applicables avant la généralisation du statut européen. Elle ne dit pas si un prêt à une
        société conclu aujourd'hui par un PSFP entre dans le régime. Demandez à la plateforme de
        l'écrire et de préciser quels documents elle vous remettra en cas de défaut.
      </p>

      <h3>Obligations et actions : des règles moins favorables</h3>
      <p>
        Le régime des prêts ne vise pas les obligations : ne comptez pas déduire de vos coupons le
        capital perdu sur une obligation sans avoir fait confirmer ce point. Pour des actions, la
        perte liée à leur annulation n'est{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/2841-PGP" target="_blank" rel="noreferrer">
          déductible que dans des cas définis
        </a>
        , notamment dans le cadre d'une procédure collective. Elle s'impute sur des gains de même
        nature, l'année même ou les dix suivantes, jamais sur vos salaires.
      </p>

      <h3>PEA et PEA-PME : ce qui peut y entrer</h3>
      <p>
        Un prêt n'entre ni dans un PEA ni dans un PEA-PME. Les obligations à taux fixe et les titres
        participatifs offerts par un prestataire de financement participatif sont éligibles au
        PEA-PME, comme certaines obligations convertibles ou remboursables en actions et les
        actions, sous des conditions qui portent sur la taille de l'émetteur (
        <a
          href="https://bofip.impots.gouv.fr/bofip/9878-PGP.html/identifiant=BOI-RPPM-RCM-40-55-20261026"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP, PEA-PME
        </a>
        ). Le{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/1556-PGP" target="_blank" rel="noreferrer">
          PEA classique
        </a>{" "}
        accueille des actions non cotées, mais pas ces obligations. Le plafond est de 225 000 € de
        versements pour l'ensemble des deux plans, et l'exonération des revenus de titres non cotés
        est limitée chaque année à 10 % de leur montant.
      </p>
      <p>
        Vérifiez avant de souscrire que votre banque accepte d'inscrire ce titre précis : certains
        établissements refusent le non-coté ou facturent des frais qui absorbent l'avantage sur une
        petite ligne. Une perte subie dans un plan se traite selon les règles du plan, différentes
        de celles d'un compte ordinaire.
      </p>

      <h2>Pourquoi certains projets offrent-ils un bonus aux riverains ?</h2>
      <p>
        Parce que le porteur de projet y trouve son compte. Des habitants qui ont prêté au parc ont
        une raison de le soutenir, et des appels d'offres publics de soutien à l'électricité
        renouvelable ont valorisé la participation d'au moins vingt personnes physiques ou de
        collectivités locales, avec un malus sur le tarif en cas d'engagement non tenu. Une{" "}
        <a
          href="https://www.assemblee-nationale.fr/dyn/16/questions/QANR5L16QE6085"
          target="_blank"
          rel="noreferrer"
        >
          réponse ministérielle de novembre 2023
        </a>{" "}
        décrit ce mécanisme, dont la forme varie d'un appel d'offres à l'autre.
      </p>
      <p>
        Le bonus est donc un gain pour vous si vous y avez droit, sur le même emprunteur et avec le
        même risque que les autres prêteurs. La proximité aide à suivre le chantier, à entendre
        parler d'un recours ou d'un retard. Elle pousse aussi à prêter plus qu'on ne le ferait à un
        inconnu, au même endroit où l'on a déjà son logement et parfois son emploi.
      </p>

      <h2>Quelle place lui donner dans un patrimoine ?</h2>
      <p>
        Une petite place, après l'épargne de précaution et avec de l'argent sans affectation avant
        l'échéance. L'AMF écrit que ce type d'investissement ne doit représenter qu'une petite
        partie de votre épargne. À notre avis, le seuil de 5 % du patrimoine net, que le règlement
        utilise pour déclencher ses avertissements sur une offre, est un bon plafond à garder pour
        l'ensemble de vos lignes réunies.
      </p>
      <p>
        À l'intérieur de cette enveloppe, visez au moins cinq à dix projets, avec des montants
        proches. Variez les développeurs avant de varier les régions, mêlez des installations déjà
        en service à des chantiers, et étalez les échéances. Si votre budget ne permet qu'une ligne
        de quelques centaines d'euros, considérez-la comme un soutien à un projet local dont le
        remboursement est espéré, sans rôle dans votre épargne.
      </p>

      <h2>Un exemple chiffré avec un défaut</h2>
      <p>
        <em>
          Hypothèses illustratives, sans valeur de prévision : cinq prêts de 1 000 € à cinq
          emprunteurs différents, durée de cinq ans, taux contractuel de 6 % par an, intérêts versés
          chaque année, capital remboursé à la fin. Prélèvements de 31,4 % maintenus constants,
          aucuns frais pour le prêteur, aucune imputation fiscale des pertes. En cas de défaut,
          l'emprunteur paie les deux premières annuités puis plus rien, et 30 % du capital sont
          récupérés la cinquième année.
        </em>
      </p>
      <p>
        Un prêt sain rapporte 300 € d'intérêts bruts, soit 205,80 € après prélèvements. Un prêt en
        défaut verse 120 € d'intérêts, soit 82,32 € nets, puis rend 300 € sur les 1 000 € prêtés. Il
        fait perdre 617,68 €.
      </p>
      <table>
        <thead>
          <tr>
            <th>Scénario sur 5 000 € prêtés</th>
            <th>Total récupéré après prélèvements</th>
            <th>Résultat sur cinq ans</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Les cinq prêts sont remboursés</td>
            <td>6 029,00 €</td>
            <td>Gain de 1 029,00 €</td>
          </tr>
          <tr>
            <td>Un défaut sur cinq</td>
            <td>5 205,52 €</td>
            <td>Gain de 205,52 €</td>
          </tr>
          <tr>
            <td>Deux défauts sur cinq</td>
            <td>4 382,04 €</td>
            <td>Perte de 617,96 €</td>
          </tr>
          <tr>
            <td>Les 5 000 € sur un seul projet, qui fait défaut</td>
            <td>1 911,60 €</td>
            <td>Perte de 3 088,40 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Un seul défaut sur cinq efface les quatre cinquièmes du gain attendu au contrat. Si un prêt
        était perdu en totalité, sans intérêt ni récupération, il faudrait presque cinq prêts sains
        de même montant pour le compenser. Dans le cas d'un défaut, et si l'imputation de l'article
        125-00 A s'appliquait avec assez d'intérêts de même nature pour l'absorber, l'économie
        d'impôt serait au plus de 89,60 € (12,8 % des 700 € perdus). Le capital reste exposé à une
        perte totale, et les performances passées d'une plateforme ne préjugent pas des
        remboursements futurs.
      </p>

      <h2>Prêt en direct ou fonds en assurance vie : que choisir ?</h2>
      <p>
        Le prêt convient à qui veut désigner le projet et accepte de l'analyser seul. Le fonds
        convient à qui veut répartir sur de nombreux actifs en déléguant la sélection. Nous
        distribuons des contrats d'assurance vie, ce que vous devez savoir en lisant ce tableau.
      </p>
      <table>
        <thead>
          <tr>
            <th>Critère</th>
            <th>Prêt ou obligation par plateforme</th>
            <th>Fonds d'infrastructures en unités de compte</th>
            <th>Fonds labellisé Greenfin en unités de compte</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ce que vous financez</td>
            <td>Un emprunteur et un projet désignés</td>
            <td>Des participations ou des dettes dans plusieurs actifs</td>
            <td>Le plus souvent des titres d'entreprises ou des obligations, selon le fonds</td>
          </tr>
          <tr>
            <td>Diversification</td>
            <td>Celle que vous construisez ligne par ligne</td>
            <td>Plusieurs actifs, parfois peu nombreux : lire l'inventaire</td>
            <td>Généralement large</td>
          </tr>
          <tr>
            <td>Revenu</td>
            <td>Taux fixé au contrat, dû seulement si l'emprunteur paie</td>
            <td>Variable</td>
            <td>Variable</td>
          </tr>
          <tr>
            <td>Sortie</td>
            <td>À l'échéance, sauf acheteur trouvé</td>
            <td>Selon les conditions du support, souvent restrictives pour le non-coté</td>
            <td>Rachat du contrat, sous réserve des conditions du support</td>
          </tr>
          <tr>
            <td>Capital</td>
            <td>Non garanti</td>
            <td>Non garanti</td>
            <td>Non garanti</td>
          </tr>
          <tr>
            <td>Frais</td>
            <td>Frais de plateforme éventuels</td>
            <td>Frais du fonds et du contrat, souvent élevés</td>
            <td>Frais du fonds et du contrat</td>
          </tr>
          <tr>
            <td>Fiscalité</td>
            <td>Intérêts imposés chaque année</td>
            <td>Celle de l'assurance vie, au rachat</td>
            <td>Celle de l'assurance vie, au rachat</td>
          </tr>
        </tbody>
      </table>
      <p>
        En assurance vie, les gains ne sont imposés qu'au rachat. Après huit ans, un abattement
        annuel de 4 600 € pour une personne seule ou 9 200 € pour un couple s'applique à l'impôt sur
        le revenu, et les prélèvements sociaux sont en principe de 17,2 % (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        ). Pour ce que le label exige d'un fonds, voir{" "}
        <LienArticle slug="label-greenfin-vs-label-isr">
          la comparaison entre Greenfin et ISR
        </LienArticle>
        . Une obligation verte cotée obéit à une autre logique, exposée dans{" "}
        <LienArticle slug="obligations-vertes-vs-obligations-classiques">
          obligations vertes et obligations classiques
        </LienArticle>
        . La part non cotée d'un contrat, avec ses règles de rachat, fait l'objet de{" "}
        <LienArticle slug="non-cote-capital-investissement-impact-assurance-vie-per">
          notre article sur le non coté à impact
        </LienArticle>
        .
      </p>

      <h2>Un prêt participatif finance-t-il davantage la transition qu'un fonds ?</h2>
      <p>
        Parfois. L'additionnalité désigne ce qui n'aurait pas eu lieu sans votre argent. Elle est
        plausible quand la levée comble un besoin que ni la banque ni le développeur ne couvraient,
        au stade des études ou pour l'apport d'un petit projet. Elle est faible quand le parc est
        déjà construit et financé, et que votre prêt remplace un argent que le développeur récupère
        pour autre chose, ou quand le montant avait surtout pour but de satisfaire un critère de
        participation locale.
      </p>
      <p>
        Un fonds qui achète des actions cotées sur le marché n'apporte pas non plus d'argent neuf à
        l'entreprise ; un fonds qui souscrit à des émissions ou finance des actifs non cotés peut le
        faire. La différence se lit donc dans l'usage des fonds, offre par offre. Le prêt vous donne
        une meilleure visibilité sur le projet, ce qui ne prouve pas un effet plus grand sur les
        émissions.
      </p>

      <h2>Quelles questions poser avant de prêter ?</h2>
      <ol>
        <li>Quelle société signe, et que possède-t-elle aujourd'hui ?</li>
        <li>Quelles dettes passent avant la mienne, et pour quels montants ?</li>
        <li>Les autorisations sont-elles obtenues et purgées de tout recours ?</li>
        <li>Le raccordement au réseau est-il chiffré et daté ?</li>
        <li>Avec quel argent le capital sera-t-il remboursé à l'échéance ?</li>
        <li>L'échéance peut-elle être prorogée, de combien, à quel taux ?</li>
        <li>Combien de levées ce porteur a-t-il remboursées, et combien sont en retard ?</li>
        <li>Que fait la plateforme en cas de défaut, et qui paie le recouvrement ?</li>
        <li>Quels documents fiscaux me seront remis, y compris en cas de perte ?</li>
      </ol>
      <p>
        Une réponse écrite et datée vaut mieux qu'un échange en visioconférence. Si la plateforme ne
        peut pas répondre aux questions 2 et 5, nous ne prêterions pas. Les autres limites de
        l'investissement de conviction sont passées en revue dans{" "}
        <LienArticle slug="pieges-inconvenients-investissement-ethique">
          les pièges et inconvénients de l'investissement éthique
        </LienArticle>
        .
      </p>

      <h2>Vos questions sur le financement participatif des énergies renouvelables</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Prêter à un projet que vous comprenez, pour une somme que vous pouvez perdre</h2>
      <p>
        Un prêt à un parc ou à une chaufferie peut avoir sa place dans une épargne responsable quand
        l'emprunteur est identifié, le rang de la créance connu et la source du remboursement
        écrite. Le taux affiché ne vaut que si l'emprunteur paie. Se fier à l'image du projet expose
        à découvrir ces points le jour du premier retard.
      </p>
      <p>
        Avant votre prochaine offre, téléchargez la fiche d'informations clés et le contrat, puis
        passez les neuf questions ci-dessus. Pour replacer cette ligne dans l'ensemble de votre
        épargne, le <a href="/outils/diagnostic">diagnostic en ligne</a> donne des pistes, et vous
        pouvez <a href="/contact">échanger avec un conseiller</a> lors d'un premier rendez-vous
        offert.
      </p>
      <p>
        <em>
          Cet article est informatif. Un prêt, une obligation ou une action de société non cotée
          comporte un risque de perte en capital et d'immobilisation prolongée ; les performances
          passées ne préjugent pas des performances futures. Les règles et les taux cités sont ceux
          que nous avons consultés le 28 décembre 2026 et peuvent évoluer.
        </em>
      </p>
    </>
  );
}
