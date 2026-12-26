import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "vente-entreprise-placer-produit-de-cession-facon-responsable",
  title: "Vente d'entreprise : placer le capital de façon responsable",
  excerpt:
    "Après la vente de votre entreprise : impôt à mettre de côté, réserve, horizons, enveloppes et garanties, puis vos critères responsables, dans cet ordre.",
  readingTime: "13 min",
  category: "Conseil",
  date: "2026-12-26",
  tags: [
    "cession d'entreprise",
    "produit de cession",
    "apport-cession",
    "assurance vie",
    "contrat de capitalisation",
    "ISR",
    "dirigeant",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Quand faut-il payer l'impôt sur la plus-value de cession de son entreprise ?",
      a: "Pour des titres vendus en direct par un particulier, la plus-value se déclare l'année qui suit la vente et le solde se paie après réception de l'avis. Si vous relevez de la contribution différentielle sur les hauts revenus, un acompte est dû dès la première quinzaine de décembre de l'année de la vente. Si c'est une société qui a vendu, l'impôt suit le calendrier de cette société.",
    },
    {
      q: "Mon argent est-il garanti s'il reste sur mon compte courant après la vente ?",
      a: "La garantie des dépôts couvre 100 000 € par déposant et par banque. Le relèvement temporaire jusqu'à 500 000 € vise notamment la vente d'un logement, une succession, une donation ou un capital de retraite. La vente de titres d'une entreprise n'apparaît pas dans la liste. Au-delà de 100 000 €, répartissez entre plusieurs établissements en attendant de placer.",
    },
    {
      q: "Peut-on faire un apport-cession après avoir vendu ?",
      a: "Non. Le report d'imposition porte sur la plus-value constatée lors de l'apport des titres à une société que vous contrôlez. Une fois les titres vendus en direct, il n'y a plus de titres à apporter et la plus-value est imposable au titre de l'année de la vente.",
    },
    {
      q: "Faut-il choisir une assurance vie ou un contrat de capitalisation après une cession ?",
      a: "Si l'argent est à vous et que vous pensez à la transmission par décès, l'assurance vie passe en premier, surtout avant 70 ans. Si l'argent est resté dans une holding, l'assurance vie est fermée à la société et le contrat de capitalisation devient l'enveloppe à étudier. Si vous envisagez de donner le contrat de votre vivant, le contrat de capitalisation le permet en conservant sa date d'ouverture.",
    },
    {
      q: "Combien de temps puis-je attendre avant de placer le produit de la vente ?",
      a: "Autant qu'il vous en faut pour chiffrer l'impôt, la réserve et vos projets, souvent quelques mois. L'échéance la plus contraignante concerne l'argent logé dans une holding sous apport-cession : quand le remploi est exigé, au moins 70 % du produit doit être réinvesti dans les trois ans suivant la vente, dans des activités ou des fonds éligibles.",
    },
    {
      q: "Peut-on investir tout le produit d'une cession de façon responsable ?",
      a: "Oui pour la partie financière, à condition d'accepter que la preuve change selon le support : label, rapport du fonds, politique écrite d'un fonds dédié. La réserve sur livrets et comptes à terme offre peu de visibilité sur ce qu'elle finance, hors produits solidaires. Écrivez vos exclusions avant de demander des propositions.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          Placez le produit de la vente dans cet ordre : isolez l'impôt à payer, gardez une réserve
          disponible, répartissez le reste selon la date à laquelle chaque projet aura besoin de
          l'argent, puis choisissez les enveloppes et, dans chacune, des supports conformes à vos
          exclusions. Pour le long terme, l'assurance vie convient à un capital détenu en direct et
          le contrat de capitalisation à un capital resté en holding. Si vous n'avez pas encore
          signé, faites d'abord étudier l'apport-cession et l'abattement de départ à la retraite :
          après la vente, il est trop tard pour l'un et parfois pour l'autre.
        </p>
      </div>

      <p>
        Le virement est arrivé, ou la date de signature approche. Votre banque propose déjà un
        rendez-vous, et plusieurs centaines de milliers d'euros vont rester sur un compte courant
        pendant que vous cherchez quoi en faire. Vous voulez aussi garder un droit de regard sur ce
        que ce capital finance. La fiscalité et la sécurité passent avant le choix des fonds, parce
        qu'elles fixent la somme réellement disponible et la durée pendant laquelle vous pouvez
        l'immobiliser.
      </p>

      <h2>Que faut-il décider avant de signer la vente de son entreprise ?</h2>
      <p>
        Trois sujets se traitent avant l'acte, avec votre avocat ou votre notaire et votre
        expert-comptable. Le choix d'un montage leur revient.
      </p>

      <h3>L'apport-cession (article 150-0 B ter du CGI)</h3>
      <p>
        Vous apportez vos titres à une société que vous contrôlez, généralement une holding, et
        celle-ci les vend. L'impôt sur la plus-value constatée à l'apport est mis en report : il
        reste dû et devient exigible si certains événements surviennent, par exemple la vente des
        titres de la holding. Lorsque la holding vend les titres apportés moins de trois ans après
        l'apport, le report ne se maintient que si elle réinvestit au moins 70 % du produit de la
        vente, dans les trois ans, dans des activités éligibles, puis conserve ces investissements
        cinq ans. Au-delà de trois ans entre l'apport et la vente, cette obligation de remploi ne
        joue pas. Le détail figure dans la{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/12039-PGP.html/identifiant=BOI-RPPM-PVBMI-30-10-60-20-20260827"
          target="_blank"
          rel="noreferrer"
        >
          doctrine fiscale à jour
        </a>
        .
      </p>
      <p>
        La{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/15099-PGP.html/ACTU-2026-00099"
          target="_blank"
          rel="noreferrer"
        >
          loi de finances pour 2026
        </a>{" "}
        a durci ces règles pour les ventes réalisées à compter du 21 février 2026 : le seuil est
        passé de 60 à 70 %, le délai de deux à trois ans, et la liste des activités admises s'est
        resserrée. La gestion d'un patrimoine financier ou immobilier en est exclue. La part soumise
        au remploi ne peut donc aller ni sur un contrat de capitalisation ni en SCPI. Certains fonds
        de capital-investissement (FCPR, FPCI, sociétés de libre partenariat, sociétés de
        capital-risque) sont admis sous conditions.
      </p>
      <p>
        Le budget 2027 ajoute des cas d'imposition en cas de donation des titres, pour les apports
        réalisés à compter du 1er janvier 2027, selon{" "}
        <a href="https://www.senat.fr/leg/pjl26-283.html" target="_blank" rel="noreferrer">
          le texte examiné en nouvelle lecture
        </a>
        . Le Parlement l'a adopté le 18 décembre 2026 et le{" "}
        <a
          href="https://www.senat.fr/dossier-legislatif/pjlf2027.html"
          target="_blank"
          rel="noreferrer"
        >
          Conseil constitutionnel en a été saisi
        </a>
        . Au 26 décembre, vérifiez la version promulguée avant tout acte.
      </p>

      <h3>L'abattement de 500 000 € pour départ à la retraite</h3>
      <p>
        Un dirigeant de PME qui vend pour partir à la retraite peut retrancher 500 000 € de sa
        plus-value avant l'impôt sur le revenu, pour les cessions réalisées{" "}
        <a
          href="https://entreprendre.service-public.gouv.fr/actualites/A18120"
          target="_blank"
          rel="noreferrer"
        >
          jusqu'au 31 décembre 2031
        </a>
        . Il faut notamment céder la totalité de sa participation ou plus de 50 % des droits de
        vote, avoir dirigé la société et en avoir détenu au moins 25 % pendant les cinq années
        précédentes, cesser toute fonction et faire valoir ses droits à la retraite dans les deux
        ans avant ou après la vente. Les prélèvements sociaux restent calculés sur la plus-value
        entière. La date de liquidation de votre retraite se vérifie avant la signature et se
        surveille après.
      </p>

      <h3>La donation de titres avant la vente</h3>
      <p>
        Pour des titres reçus par donation, la plus-value se calcule à partir de{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/3621-PGP.html" target="_blank" rel="noreferrer">
          la valeur retenue pour les droits de donation
        </a>
        . Donner une partie des titres avant de vendre change donc l'assiette imposable sur cette
        partie. La donation doit être réelle, antérieure à la vente et vous dessaisir de l'argent :
        si vous comptez en profiter vous-même, écartez l'idée.
      </p>

      <h2>Combien mettre de côté pour l'impôt sur la plus-value ?</h2>
      <p>
        Pour une vente en direct, la plus-value supporte en principe 31,4 % en 2026 :{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F21618"
          target="_blank"
          rel="noreferrer"
        >
          12,8 % d'impôt sur le revenu et 18,6 % de prélèvements sociaux
        </a>
        , avec une option possible pour le barème progressif. S'y ajoutent, au-delà d'un certain
        niveau de revenus, la{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F31130"
          target="_blank"
          rel="noreferrer"
        >
          contribution exceptionnelle sur les hauts revenus
        </a>{" "}
        (3 % ou 4 % selon la tranche et la situation de famille) et la{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/15095-PGP.html"
          target="_blank"
          rel="noreferrer"
        >
          contribution différentielle sur les hauts revenus
        </a>
        , qui vise les revenus de référence supérieurs à 250 000 € pour une personne seule et 500
        000 € pour un couple, avec un plancher d'imposition de 20 %. Son calcul traite à part les
        revenus exceptionnels : faites-le faire.
      </p>
      <p>
        Exemple pédagogique : des titres achetés 100 000 € et vendus 900 000 €, soit 800 000 € de
        plus-value, sans autre abattement ni option pour le barème, hors contributions sur les hauts
        revenus.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poste</th>
            <th>Sans abattement retraite</th>
            <th>Avec l'abattement de 500 000 €</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Impôt sur le revenu à 12,8 %</td>
            <td>102 400 €</td>
            <td>38 400 €</td>
          </tr>
          <tr>
            <td>Prélèvements sociaux à 18,6 %</td>
            <td>148 800 €</td>
            <td>148 800 €</td>
          </tr>
          <tr>
            <td>
              <strong>À provisionner au minimum</strong>
            </td>
            <td>
              <strong>251 200 €</strong>
            </td>
            <td>
              <strong>187 200 €</strong>
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        L'acompte de contribution différentielle se verse{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/15094-PGP.html"
          target="_blank"
          rel="noreferrer"
        >
          entre le 1er et le 15 décembre
        </a>{" "}
        de l'année des revenus, à hauteur de 95 % du montant estimé, avec une majoration de 20 % en
        cas de retard ou d'insuffisance marquée. Si vous avez vendu en 2026 sans rien verser, voyez
        le sujet avec votre expert-comptable sans attendre la déclaration.
      </p>
      <p>
        La somme provisionnée ne s'investit pas sur les marchés. Elle va sur des comptes à terme ou
        des livrets dont vous connaissez la date de disponibilité. Ajoutez-y ce que l'acte de vente
        peut vous réclamer au titre de la garantie d'actif et de passif. Un complément de prix
        futur, à l'inverse, ne se compte pas avant d'être encaissé.
      </p>

      <h2>Dans quel ordre placer le produit de cession ?</h2>
      <p>
        Après l'impôt vient la réserve disponible. Un ancien dirigeant n'a plus de salaire ni de
        dividendes réguliers, parfois pas encore de pension. Comptez vos dépenses sur la période qui
        vous sépare d'un nouveau revenu, plus les imprévus, et gardez cette somme hors de tout
        support qui peut baisser.
      </p>
      <p>
        Attention à la banque unique.{" "}
        <a
          href="https://www.garantiedesdepots.fr/sites/default/files/2026-10/07-FGDR-Plaquette_Explicative-2025_FR_WEB_0.pdf"
          target="_blank"
          rel="noreferrer"
        >
          La garantie des dépôts couvre 100 000 € par client et par établissement
        </a>
        . Le relèvement temporaire à 500 000 € pendant trois mois est réservé à des{" "}
        <a
          href="https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000031399069"
          target="_blank"
          rel="noreferrer"
        >
          origines précises
        </a>
        , comme la vente d'un logement ou une succession. La vente d'une entreprise n'y figure pas.
      </p>
      <p>
        Le reste se découpe par projet, avec une date en face de chaque montant : achat d'une
        résidence dans deux ans, création d'une nouvelle activité, complément de revenu pendant la
        retraite, transmission. Ce qui sert avant trois ans reste sur des supports à capital
        garanti. Au-delà de huit ans, des unités de compte se justifient, avec un risque de perte en
        capital. Un fonds responsable n'y échappe pas.
      </p>
      <p>
        Pour la part longue, des versements étalés réduisent le risque d'entrer juste avant une
        baisse.
      </p>

      <h2>Quelles enveloppes pour un gros capital après une cession ?</h2>
      <h3>L'assurance vie</h3>
      <p>
        Elle reste disponible par rachat, et seuls les gains compris dans le rachat sont imposés.{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          Après huit ans
        </a>
        , les gains profitent d'un abattement annuel de 4 600 € (9 200 € pour un couple) et d'un
        taux de 7,5 % sur la fraction correspondant à 150 000 € de primes, puis 12,8 %, avec 17,2 %
        de prélèvements sociaux. Au décès, les primes versées avant 70 ans ouvrent un abattement de
        152 500 € par bénéficiaire, puis un prélèvement de 20 % jusqu'à 700 000 € et de 31,25 %
        au-delà. Après 70 ans, l'abattement tombe à 30 500 € au total sur les primes, qui supportent
        ensuite les droits de succession. Un cédant de 68 ans a donc intérêt à regarder son
        calendrier. Le budget 2027 en attente de promulgation ajoute des conditions au régime, sur
        la forme des primes versées depuis le 1er octobre 2026 et la nature des actifs : faites
        confirmer que le contrat proposé les respecte. Pour choisir, voyez notre{" "}
        <LienArticle slug="guide-achat-assurance-vie-isr">
          guide d'achat de l'assurance vie ISR
        </LienArticle>
        , qui détaille la grille de lecture d'un contrat.
      </p>

      <h3>Le contrat de capitalisation</h3>
      <p>
        Il offre des supports proches, sans clause bénéficiaire : à votre décès, il entre dans la
        succession. Il peut en revanche être donné, et le bénéficiaire{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/9312-PGP.html/identifiant=BOI-RPPM-RCM-30-10-20-20-20220630"
          target="_blank"
          rel="noreferrer"
        >
          conserve la date d'ouverture d'origine
        </a>
        . Certaines sociétés peuvent le souscrire, selon les règles d'acceptation de chaque
        assureur. Une société à l'impôt sur les sociétés est alors imposée{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006304080"
          target="_blank"
          rel="noreferrer"
        >
          chaque année sur un produit calculé
        </a>
        , même sans rachat. Dans une holding sous apport-cession, il ne concerne que la part libre
        de l'obligation de remploi.
      </p>

      <h3>L'assurance vie luxembourgeoise</h3>
      <p>
        Elle mérite un devis si vous voulez faire écrire vos propres exclusions dans un fonds dédié,
        si vous comptez vivre hors de France ou si vous voulez un autre régime de protection que le
        régime français. La fiscalité d'un résident français ne change pas. Les seuils, les frais et
        les limites de la protection sont traités dans notre{" "}
        <LienArticle slug="guide-achat-assurance-vie-luxembourgeoise-responsable">
          guide d'achat du contrat luxembourgeois responsable
        </LienArticle>
        .
      </p>

      <h3>Le PER</h3>
      <p>
        Il a un intérêt limité l'année d'une cession. Le plafond de déduction dépend des revenus
        professionnels, et la plus-value n'en fait pas partie. L'argent est bloqué jusqu'à la
        retraite hors cas prévus par la loi, et les versements faits à partir de 70 ans{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/1117-PGP.html" target="_blank" rel="noreferrer">
          ne sont plus déductibles depuis 2026
        </a>
        . Regardez-le si vous avez encore des revenus imposés dans les tranches hautes, avec notre{" "}
        <LienArticle slug="guide-achat-per-isr">guide d'achat du PER ISR</LienArticle> pour comparer
        les gammes.
      </p>

      <h3>Les SCPI</h3>
      <p>
        Elles apportent des revenus potentiels issus de l'immobilier, sans gestion directe. Les
        frais d'entrée sont élevés, le capital et les loyers ne sont pas garantis, et la revente
        dépend de l'existence d'un acheteur :{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2023-12/2023_investir_dans_une_scpi.pdf"
          target="_blank"
          rel="noreferrer"
        >
          l'AMF recommande de raisonner sur le long terme
        </a>
        . N'y mettez que de l'argent sans date d'utilisation proche. Notre{" "}
        <LienArticle slug="guide-achat-scpi-isr">guide d'achat des SCPI ISR</LienArticle> explique
        ce que le label immobilier permet de vérifier.
      </p>

      <h3>Selon votre situation, quelle enveloppe regarder ?</h3>
      <table>
        <thead>
          <tr>
            <th>Montant ou situation</th>
            <th>Question à se poser</th>
            <th>Enveloppe à regarder</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Impôt non encore payé</td>
            <td>À quelle date dois-je le verser ?</td>
            <td>Comptes à terme et livrets, répartis entre banques</td>
          </tr>
          <tr>
            <td>Projet daté à moins de trois ans</td>
            <td>Puis-je supporter une baisse juste avant ?</td>
            <td>Comptes à terme, fonds en euros après lecture des conditions de rachat</td>
          </tr>
          <tr>
            <td>Capital en direct, horizon de huit ans et plus, moins de 70 ans</td>
            <td>Qui doit recevoir l'argent à mon décès ?</td>
            <td>Assurance vie, en un ou plusieurs contrats</td>
          </tr>
          <tr>
            <td>Argent resté dans la holding</td>
            <td>Quelle part est soumise au remploi ?</td>
            <td>Fonds éligibles pour cette part, contrat de capitalisation pour le solde</td>
          </tr>
          <tr>
            <td>Donation envisagée de votre vivant</td>
            <td>Qu'est-ce que je donne, et quand ?</td>
            <td>Contrat de capitalisation</td>
          </tr>
          <tr>
            <td>
              Plusieurs centaines de milliers d'euros, exclusions précises ou départ à l'étranger
            </td>
            <td>Les fonds du marché respectent-ils mes critères ?</td>
            <td>Assurance vie luxembourgeoise, après deux devis comparés</td>
          </tr>
          <tr>
            <td>Besoin de revenus, sans date de sortie</td>
            <td>Puis-je attendre des années pour revendre ?</td>
            <td>SCPI pour une partie seulement</td>
          </tr>
        </tbody>
      </table>
      <p>
        Pour des repères par palier en dehors du contexte d'une cession, lisez{" "}
        <LienArticle slug="ou-placer-argent-facon-ethique-montant">
          où placer un capital de façon éthique selon son montant
        </LienArticle>
        . Si la somme vient d'une succession ou d'une donation, les questions diffèrent et sont
        traitées dans{" "}
        <LienArticle slug="heritage-donation-investir-valeurs">
          l'article sur le capital reçu en héritage
        </LienArticle>
        . Notre <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a> donne aussi
        des pistes à partir de votre horizon.
      </p>

      <h2>Comment répartir entre assureurs au-delà de 70 000 € ?</h2>
      <p>
        En cas de défaillance d'un assureur de personnes, le fonds de garantie (FGAP) couvre{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006821576"
          target="_blank"
          rel="noreferrer"
        >
          jusqu'à 70 000 € de provisions par assuré
        </a>{" "}
        auprès de cet assureur. La garantie bancaire ne s'applique pas à l'assurance vie ni au
        contrat de capitalisation. Deux contrats chez le même assureur partagent le même plafond, y
        compris s'ils sont vendus sous deux marques différentes : demandez le nom de la compagnie
        qui porte chacun.
      </p>
      <p>
        Avec 600 000 € à placer, rester sous le plafond partout supposerait au moins neuf assureurs.
        Peu de gens suivent neuf contrats correctement. Deux à quatre compagnies solides, choisies
        aussi pour leurs gammes différentes, donnent une répartition praticable ; une partie du
        capital reste alors au-dessus du plafond, et vous devez le savoir. La garantie ne compense
        jamais la baisse d'une unité de compte.
      </p>

      <h2>Qu'est-ce que l'ISR change avec un capital de cette taille ?</h2>
      <p>
        La loi impose à un contrat en unités de compte un{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049720147"
          target="_blank"
          rel="noreferrer"
        >
          minimum de supports labellisés et solidaires
        </a>
        . Un minimum ne permet pas de diversifier 300 000 €. Demandez la liste complète et comptez,
        pour chaque grande classe d'actifs (actions, obligations, immobilier), les supports qui
        passent vos exclusions. Une gamme qui n'offre qu'un fonds obligataire acceptable vous
        obligera à concentrer une grosse somme sur un seul gérant. Le label se vérifie fonds par
        fonds, comme l'explique{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          notre analyse du Label ISR
        </LienArticle>
        .
      </p>
      <p>
        Les montants élevés ouvrent aussi le non coté : capital-investissement, dette privée,
        infrastructures, soit en direct, soit dans certains contrats dont{" "}
        <a
          href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049891396"
          target="_blank"
          rel="noreferrer"
        >
          l'univers a été élargi en 2024
        </a>
        . Un fonds non coté peut financer des projets identifiables. Il immobilise aussi l'argent
        plusieurs années, se valorise rarement, coûte souvent plus cher et peut perdre tout ou
        partie du capital. Pour le remploi d'un apport-cession, l'éligibilité fiscale d'un fonds ne
        dit rien de ses critères extra-financiers : demandez les deux documents séparément.
      </p>
      <p>
        Avant le premier rendez-vous, écrivez une page avec vos exclusions, ce que vous souhaitez
        financer et la preuve que vous attendez chaque année. Elle servira aussi à remplir le{" "}
        <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
          questionnaire de préférences de durabilité
        </LienArticle>{" "}
        sans vous en remettre à des cases cochées à la hâte.
      </p>

      <h2>Quelles erreurs voit-on le plus souvent après une cession ?</h2>
      <ul>
        <li>Investir la somme brute, puis vendre en baisse pour payer l'impôt.</li>
        <li>Laisser le tout sur un seul compte pendant des mois, au-delà de la garantie.</li>
        <li>Signer en quelques jours un contrat unique parce que la banque détenait les fonds.</li>

        <li>Bloquer en non coté ou en SCPI l'argent qui devait financer le train de vie.</li>
        <li>Oublier le délai de remploi dans la holding et choisir un fonds dans l'urgence.</li>
        <li>Garder la clause bénéficiaire standard sans la relire.</li>
        <li>Accepter un fonds « durable » sur son nom, sans label ni rapport.</li>
      </ul>
      <p>
        Les frais se jouent aussi à cette échelle : un écart de 0,5 point par an sur 500 000 €
        représente 2 500 € la première année. Demandez la rémunération de votre interlocuteur par
        écrit. La nôtre est publiée sur <a href="/tarifs">la page tarifs</a>.
      </p>

      <h2>Vos questions sur le placement d'un produit de cession</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Commencez par le tableau des dates et des montants</h2>
      <p>
        Une feuille suffit pour démarrer : l'impôt et sa date, la réserve, chaque projet avec son
        échéance, puis ce qui reste pour le long terme. Ce reste se place sans précipitation, dans
        des enveloppes choisies pour son propriétaire (vous ou votre société) et sur des supports
        qui passent vos critères. Tant que rien n'est décidé, la somme reste sur un compte courant,
        peu rémunérée et couverte en partie seulement.
      </p>
      <p>
        Nous sommes deux conseillers au sein d'EXP Capital. Vous pouvez{" "}
        <a href="/cgp-investissement-responsable">échanger avec l'un de nous</a> avec cette feuille
        et vos exclusions ; le premier échange est offert et sans engagement. Sur le montage de la
        vente elle-même, nous vous renverrons vers votre avocat ou votre notaire.
      </p>
      <p>
        <em>
          Règles et taux vérifiés au 26 décembre 2026, susceptibles d'évoluer avec la promulgation
          du budget 2027. Les supports en unités de compte, en parts de SCPI et le non coté
          présentent un risque de perte en capital ; les performances passées ne préjugent pas des
          performances futures.
        </em>
      </p>
    </>
  );
}
