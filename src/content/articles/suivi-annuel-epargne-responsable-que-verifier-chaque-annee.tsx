import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "suivi-annuel-epargne-responsable-que-verifier-chaque-annee",
  title: "Épargne responsable : que vérifier chaque année ?",
  excerpt:
    "Labels, stratégie des fonds, frais, répartition, clause bénéficiaire, plafond PER : la relecture annuelle d'une épargne responsable, et où vérifier.",
  readingTime: "22 min",
  category: "Conseil",
  date: "2026-12-26",
  tags: [
    "suivi annuel",
    "épargne responsable",
    "Label ISR",
    "assurance vie",
    "relevé annuel",
    "rééquilibrage",
    "PER",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Mon assureur doit-il me prévenir si un support perd son label ?",
      a: "La liste des informations annuelles prévue à l'article L132-22 du Code des assurances, telle que nous l'avons consultée, ne mentionne pas les labels. Certains assureurs signalent le changement, mais ne comptez pas dessus : vérifiez chaque support sur la liste officielle du label, une fois par an, avec son code ISIN.",
    },
    {
      q: "Un fonds qui perd son Label ISR est-il vendu automatiquement ?",
      a: "Non. Le support reste dans votre contrat et continue d'être valorisé. Le retrait d'un label ne fait pas disparaître le fonds. Un remplacement intervient si l'unité de compte elle-même disparaît, selon les modalités que le contrat doit prévoir (article R131-1 du Code des assurances).",
    },
    {
      q: "Arbitrer vers un autre support déclenche-t-il un impôt ?",
      a: "Dans une assurance vie, l'impôt sur le revenu porte sur les gains retirés par un rachat. Un arbitrage entre deux supports du même contrat ne sort aucun argent. Le contrat peut en revanche prélever des frais d'arbitrage, à lire dans les conditions générales ou le barème en vigueur.",
    },
    {
      q: "À quel moment de l'année faire cette relecture ?",
      a: "Quand vous recevez le relevé annuel, qui donne la situation au 31 décembre. Si vous versez sur un PER et comptez déduire, ajoutez un passage à l'automne : un versement doit être encaissé avant le 31 décembre pour compter au titre de l'année, et les gestionnaires fixent souvent une date limite plus précoce.",
    },
    {
      q: "Combien de temps prend une relecture complète ?",
      a: "À notre estimation, entre une et deux heures pour un contrat de cinq à huit supports quand les documents sont sous la main. La première est la plus longue, parce qu'il faut retrouver les codes ISIN et ouvrir un tableau de suivi. Les années suivantes, on compare avec la précédente.",
    },
    {
      q: "Faut-il changer de support dès que la performance déçoit ?",
      a: "Une année ne permet pas de juger un fonds. Comparez sa performance à celle de sa catégorie ou de l'indice de référence indiqué dans ses documents, sur plusieurs années, frais compris. Les performances passées ne préjugent pas des performances futures et les unités de compte comportent un risque de perte en capital.",
    },
    {
      q: "Mon conseiller est-il obligé de revoir mon contrat tous les ans ?",
      a: "La loi ne fixe pas de revue annuelle générale. Elle impose une actualisation après une période sans opération, de quatre ans, ou de deux ans lorsqu'un service de recommandation personnalisée est fourni, et un nouveau devoir de conseil lors d'une opération importante. Une fréquence annuelle relève de ce qui vous a été annoncé à la souscription : relisez vos documents.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> une fois par an, vérifiez pour chaque support qu'il figure
          encore sur la liste officielle de son label, que son nom, sa classification et sa
          stratégie n'ont pas changé, et ce qu'il vous a coûté. Regardez ensuite de combien votre
          répartition s'est écartée de celle que vous aviez choisie, si votre clause bénéficiaire
          désigne toujours les bonnes personnes et, pour un PER, le plafond de versement encore
          disponible. La loi n'impose à personne de faire ce contrôle complet à votre place chaque
          année.
        </p>
      </div>

      <p>
        Vous avez souscrit il y a un an, deux ans, parfois davantage. Vous aviez choisi des supports
        labellisés, lu quelques fiches, signé, puis classé le dossier. Depuis, le relevé arrive,
        vous regardez le montant total et vous le rangez. Rien ne vous dit si le fonds acheté pour
        son label le porte encore, ni si sa gestion ressemble à ce qu'on vous avait présenté.
      </p>
      <p>
        Une épargne responsable repose sur deux choses qui vivent chacune leur vie : le placement
        lui-même, avec son risque et ses frais, et la promesse environnementale ou sociale attachée
        au support. La première se lit sur le relevé. La seconde n'y figure à peu près pas, et c'est
        elle qui demande d'aller chercher l'information ailleurs.
      </p>

      <h2>Pourquoi une épargne responsable se relit-elle chaque année ?</h2>
      <p>
        Parce que les critères sur lesquels vous l'avez choisie peuvent changer sans que vous ayez
        rien fait. Un fonds en euros ou un fonds d'actions ordinaire peut évoluer aussi, mais vous
        ne l'aviez pas retenu pour un engagement précis. Ici, cinq choses peuvent bouger entre deux
        relevés.
      </p>
      <p>
        Le label d'abord. Pour le Label ISR, la certification suit un cycle de trois ans avec des
        audits de suivi, et le{" "}
        <a
          href="https://www.tresor.economie.gouv.fr/Articles/aafc6489-7b7b-46fe-b97c-790afb2ffba0/files/b9b1b2b2-8b1b-48d1-9e9e-1cf3b2630e78"
          target="_blank"
          rel="noreferrer"
        >
          plan de contrôle publié par la direction générale du Trésor
        </a>{" "}
        prévoit le retrait quand une non-conformité majeure n'est pas levée dans les trois mois. Une
        société de gestion peut aussi renoncer au label ou ne pas le renouveler. Pour Greenfin, dont
        le nom officiel est « France finance verte », le{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074220/LEGISCTA000031594268/"
          target="_blank"
          rel="noreferrer"
        >
          Code de l'environnement
        </a>{" "}
        permet également à l'organisme certificateur de suspendre ou de retirer la labellisation.
      </p>
      <p>
        Le référentiel ensuite. Un label peut garder son nom et changer d'exigences : des fonds en
        sortent alors, d'autres y entrent, et ceux qui restent modifient parfois leur portefeuille.
        Le Label ISR l'a fait pour les fonds investis en titres en 2024 et 2025, et une nouvelle
        version du volet immobilier s'applique en 2027.
      </p>
      <p>
        Viennent le nom et la classification du fonds, que la réglementation européenne fait
        évoluer, puis la stratégie, qu'une société de gestion peut réécrire. Enfin, le support peut
        disparaître : fusion, liquidation, retrait de la gamme du contrat.
      </p>
      <p>
        Dans une assurance vie, le porteur des parts d'un fonds est l'assureur. Les courriers qu'une
        société de gestion adresse à ses porteurs pour annoncer une modification lui sont destinés,
        et vous ne les recevrez pas forcément. C'est la raison pratique pour laquelle attendre une
        alerte est un mauvais calcul.
      </p>

      <h2>Que contient le relevé annuel de l'assureur, et comment le lire ?</h2>
      <p>
        L'{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048252743"
          target="_blank"
          rel="noreferrer"
        >
          article L132-22 du Code des assurances
        </a>{" "}
        oblige l'assureur à vous communiquer chaque année un ensemble d'informations. Vous devez y
        trouver notamment la valeur de rachat (ce que vous toucheriez en retirant tout, avant
        impôt), les capitaux garantis, la prime et l'échéance du contrat. Pour les unités de compte,
        ces parts de fonds dont la valeur varie, s'ajoutent leur valeur, leur évolution depuis la
        souscription, les frais prélevés par l'assureur au titre de chacune et les frais supportés
        par le support. Depuis le 1er janvier 2022, l'information annuelle indique aussi comment la
        politique d'investissement de l'assureur tient compte des critères environnementaux, sociaux
        et de gouvernance (ESG).
      </p>
      <p>
        Le même article prévoit, pour les contrats en unités de compte, une mise à disposition au
        moins trimestrielle sur support durable. Votre espace client contient donc probablement des
        relevés intermédiaires, utiles pour savoir à quelle date un support est entré ou sorti.
      </p>
      <h3>L'ordre dans lequel nous le lisons</h3>
      <p>
        Le total est la ligne qu'on regarde en premier et celle qui apprend le moins, puisqu'il
        mélange vos versements, vos retraits et la performance. Commencez par reconstituer celle-ci
        : valeur au 31 décembre, moins valeur au 31 décembre précédent, moins les versements de
        l'année, plus les retraits. Le résultat est ce que le contrat a gagné ou perdu.
      </p>
      <p>
        Passez ensuite à la liste des supports et recopiez pour chacun quatre données dans un
        tableur : nom exact, code ISIN (l'identifiant à douze caractères, présent sur le relevé ou
        sur le document d'informations clés), montant, poids en pourcentage du total. Ajoutez une
        colonne pour le label constaté et une pour la date de vérification. Ce fichier d'une page
        sert d'année en année : un nom qui change alors que l'ISIN reste le même signale un fonds
        rebaptisé, et un ISIN qui change signale un autre support.
      </p>
      <p>
        Regardez enfin les mouvements que vous n'avez pas demandés. Une ligne nouvelle, une ligne
        disparue ou un nombre de parts en baisse s'expliquent souvent par une fusion de fonds, un
        remplacement ou le prélèvement des frais de gestion, généralement opéré en retirant des
        parts. Demandez l'explication par écrit quand elle n'est pas jointe.
      </p>
      <p>
        Le relevé ne dit pas ce que détiennent vos fonds. Pour remonter jusqu'aux entreprises et aux
        États financés, y compris par le fonds en euros, la méthode est décrite dans notre article{" "}
        <LienArticle slug="que-finance-votre-assurance-vie-comment-le-savoir">
          Que finance votre assurance vie, et comment le savoir
        </LienArticle>
        . Il n'est pas nécessaire de refaire cette enquête complète chaque année, sauf pour les
        supports dont quelque chose a changé.
      </p>

      <h2>Comment vérifier qu'un support a toujours son label ?</h2>
      <p>
        En cherchant le fonds sur la liste publiée par le label lui-même. La brochure de
        souscription, la fiche du distributeur et la liste des supports de l'assureur peuvent avoir
        plusieurs mois de retard.
      </p>
      <table>
        <thead>
          <tr>
            <th>Label</th>
            <th>Où chercher la liste</th>
            <th>Ce que vous comparez</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Label ISR</td>
            <td>
              <a
                href="https://www.lelabelisr.fr/comment-investir/fonds-labellises/"
                target="_blank"
                rel="noreferrer"
              >
                lelabelisr.fr, rubrique des fonds labellisés
              </a>
            </td>
            <td>Code ISIN ou nom exact du fonds et de la société de gestion</td>
          </tr>
          <tr>
            <td>Greenfin</td>
            <td>
              <a
                href="https://www.ecologie.gouv.fr/label-greenfin"
                target="_blank"
                rel="noreferrer"
              >
                page du label Greenfin sur ecologie.gouv.fr
              </a>
            </td>
            <td>Nom du fonds et de la société de gestion</td>
          </tr>
          <tr>
            <td>Finansol</td>
            <td>
              <a href="https://www.finance-fair.org/" target="_blank" rel="noreferrer">
                site de l'association FAIR, qui porte le label
              </a>
            </td>
            <td>Nom du produit d'épargne solidaire et de l'établissement</td>
          </tr>
        </tbody>
      </table>
      <p>
        Trois précautions évitent les fausses bonnes nouvelles. Un label s'attache à un fonds
        déterminé : deux fonds d'une même gamme aux noms voisins n'ont pas forcément le même statut.
        La présence se constate à une date, que vous notez, avec au besoin une capture d'écran. Et
        l'absence d'un fonds mérite une seconde recherche, par le nom puis par la société de
        gestion, avant de conclure au retrait.
      </p>
      <p>
        Pour savoir ce que chacun de ces labels promet et laisse de côté, notre{" "}
        <a href="/outils/decodeur-label">décodeur de labels</a> donne la fiche de lecture, et notre
        article sur{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          la garantie du Label ISR
        </LienArticle>{" "}
        détaille ses exclusions.
      </p>

      <h3>Qu'est-ce qui a changé dans le Label ISR ?</h3>
      <p>
        Pour les fonds d'actions et d'obligations, la réforme en vigueur depuis 2024 a introduit des
        exclusions et des exigences sur les plans de transition climatique des entreprises.{" "}
        <a
          href="https://www.economie.gouv.fr/economie-verte/financer-la-transition-ecologique"
          target="_blank"
          rel="noreferrer"
        >
          economie.gouv.fr
        </a>{" "}
        indique un premier palier au 1er janvier 2026 : 15 % du portefeuille investi dans les
        secteurs à fort impact climatique doit disposer d'un plan de transition aligné avec l'accord
        de Paris, puis 35 % dans les trois ans. Un fonds qui affiche toujours le label en 2026 est
        censé avoir franchi ce premier palier, et ses documents doivent permettre de le voir.
      </p>
      <p>
        Pour les fonds immobiliers, dont les SCPI et les OPCI, le référentiel a été révisé par un{" "}
        <a
          href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055150388"
          target="_blank"
          rel="noreferrer"
        >
          arrêté du 25 novembre 2026
        </a>
        . La nouvelle version{" "}
        <a
          href="https://www.tresor.economie.gouv.fr/Articles/c3189323-a607-4c6a-b755-cb34d2961a5b/files/774790a4-c4be-4bb2-81e0-1203e568aae5"
          target="_blank"
          rel="noreferrer"
        >
          s'applique à partir du 1er janvier 2027
        </a>
        . Les fonds déjà labellisés bénéficient d'une{" "}
        <a
          href="https://www.tresor.economie.gouv.fr/Articles/c3189323-a607-4c6a-b755-cb34d2961a5b/files/7b84c5d3-d0b6-47b2-96ca-1621d58d2cab"
          target="_blank"
          rel="noreferrer"
        >
          période de transition jusqu'au 1er janvier 2028
        </a>
        , après laquelle tout audit de suivi ou de renouvellement se fait sur la nouvelle version.
        Le texte ajoute une exigence de décarbonation qui monte par paliers : 15 % des actifs
        analysés à partir de 2028, 25 % en 2029, plus de 35 % à partir de 2030, avec une application
        aux fonds existants à leur premier renouvellement après la transition.
      </p>
      <p>
        Si vous détenez une SCPI labellisée, la relecture de 2027 est donc l'occasion de lire ce que
        la société de gestion annonce : passage au nouveau référentiel, travaux prévus, ou abandon
        du label.
      </p>

      <h2>Le fonds a-t-il changé de nom, de classification ou de stratégie ?</h2>
      <p>
        Comparez le document d'informations clés (DIC) de cette année avec celui que vous avez reçu
        à la souscription. Gardez l'ancien : sans lui, la comparaison repose sur votre mémoire. Le
        DIC porte sa date et décrit en quelques pages l'objectif du fonds, son indicateur de risque
        et ses coûts.
      </p>
      <p>
        Un changement de nom est le plus visible. Les orientations de l'autorité européenne des
        marchés financiers sur les noms de fonds imposent des conditions à l'emploi de termes comme
        « ESG » ou « durable », et des fonds ont préféré retirer le mot. La classification SFDR
        (Article 6, 8 ou 9, selon l'ambition de durabilité que la société de gestion déclare) peut
        elle aussi être révisée, et le règlement qui la définit est en cours de réforme. Notre
        article sur{" "}
        <LienArticle slug="sfdr-refonte-et-regles-esma-noms-de-fonds-ce-qui-change">
          la refonte du SFDR et les règles sur les noms de fonds
        </LienArticle>{" "}
        décrit les deux mécanismes et l'état de la procédure au 28 septembre 2026. Elle a avancé
        depuis : vérifiez où elle en est avant d'en tirer une décision.
      </p>
      <p>
        La stratégie demande plus d'attention. Cherchez quatre modifications : l'objectif de gestion
        a-t-il été reformulé, l'indice de référence a-t-il changé, des exclusions ont-elles été
        ajoutées ou retirées, la part minimale d'investissements durables annoncée dans l'annexe de
        durabilité du prospectus a-t-elle baissé ? L'indicateur de risque qui monte d'un cran
        indique pour sa part que le profil financier a bougé.
      </p>
      <p>
        Quand une société de gestion modifie la stratégie d'un fonds français, la procédure de
        l'Autorité des marchés financiers peut imposer d'informer les porteurs et, dans certains
        cas, de leur laisser sortir sans frais, comme le détaille son{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2023-12/instruction_doc-2011-19_et_annexes_compilees_mu.pdf"
          target="_blank"
          rel="noreferrer"
        >
          instruction DOC-2011-19
        </a>
        . Dans un contrat d'assurance, demandez à l'assureur s'il a reçu une telle notification sur
        vos supports au cours de l'année.
      </p>

      <h2>Combien votre contrat a-t-il coûté cette année ?</h2>
      <p>
        Additionnez deux étages. Le premier est celui du contrat : frais sur les versements, frais
        de gestion annuels, frais d'arbitrage, éventuels frais de gestion pilotée. Le second est
        celui des supports : chaque fonds prélève ses propres frais directement sur sa valeur, si
        bien qu'aucune ligne de débit n'apparaît chez vous.{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>{" "}
        rappelle les catégories de frais qu'un assureur peut facturer.
      </p>
      <p>
        La pièce la plus utile est le tableau par unité de compte que l'assureur publie sur son site
        chaque année et laisse en ligne au moins cinq ans. Prévu à l'{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049875077"
          target="_blank"
          rel="noreferrer"
        >
          article A522-1 du Code des assurances
        </a>
        , il met sur une même ligne la performance brute du support, ses frais de gestion, sa
        performance nette, les frais du contrat, la performance finale, les frais totaux et la part
        de ces frais reversée au titre des rétrocessions, c'est-à-dire la commission que la société
        de gestion rend au distributeur.
      </p>
      <p>
        Voici un exemple pédagogique, avec des taux supposés que vous remplacerez par les vôtres. Il
        ignore la variation de la valeur au cours de l'année.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poche</th>
            <th>Encours moyen</th>
            <th>Frais du contrat (hypothèse)</th>
            <th>Frais du fonds (hypothèse)</th>
            <th>Coût de l'année</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fonds d'actions labellisé</td>
            <td>15 000 €</td>
            <td>0,80 %</td>
            <td>1,70 %</td>
            <td>375 €</td>
          </tr>
          <tr>
            <td>Fonds obligataire labellisé</td>
            <td>10 000 €</td>
            <td>0,80 %</td>
            <td>0,90 %</td>
            <td>170 €</td>
          </tr>
          <tr>
            <td>Total des unités de compte</td>
            <td>25 000 €</td>
            <td>200 €</td>
            <td>345 €</td>
            <td>545 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Dans cet exemple, les frais des fonds pèsent plus lourd que ceux du contrat, alors que ce
        sont les seconds qu'on négocie et qu'on retient. Le fonds en euros a son propre prélèvement,
        déduit avant l'annonce du rendement. Notez le coût total dans votre tableur : d'une année
        sur l'autre, une hausse se voit immédiatement. Pour ce qui nous concerne, notre rémunération
        est publiée sur la <a href="/tarifs">page tarifs</a>, et la question « combien touchez-vous
        sur ce support ? » se pose à n'importe quel intermédiaire.
      </p>

      <h2>Faut-il rééquilibrer quand la répartition a dérivé ?</h2>
      <p>
        Oui quand l'écart change le risque que vous portez. Après une bonne année des actions, leur
        poids augmente tout seul ; après une baisse, il recule. Au bout de quelques années, un
        contrat souscrit avec un profil prudent peut se comporter comme un contrat équilibré.
      </p>
      <p>
        Prenons 50 000 € répartis à l'origine en 50 % de fonds en euros, 30 % d'actions et 20 %
        d'obligations, et supposons une année à +2,5 %, +15 % et +2 %. Ces rendements sont des
        hypothèses choisies pour le calcul, sans valeur de prévision.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poche</th>
            <th>Départ</th>
            <th>Après un an</th>
            <th>Poids constaté</th>
            <th>Arbitrage pour revenir à la cible</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fonds en euros</td>
            <td>25 000 €</td>
            <td>25 625 €</td>
            <td>48,3 %</td>
            <td>+ 912,50 €</td>
          </tr>
          <tr>
            <td>Actions</td>
            <td>15 000 €</td>
            <td>17 250 €</td>
            <td>32,5 %</td>
            <td>- 1 327,50 €</td>
          </tr>
          <tr>
            <td>Obligations</td>
            <td>10 000 €</td>
            <td>10 200 €</td>
            <td>19,2 %</td>
            <td>+ 415 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        L'écart le plus fort est ici de 2,5 points. Nous n'arbitrerions pas. Notre repère est un
        écart d'environ 5 points sur une poche risquée : en dessous, les frais et le temps passé
        rapportent peu ; au-delà, la répartition ne ressemble plus à celle que vous aviez décidée.
        C'est une règle de travail, sans base légale.
      </p>
      <p>
        Trois manières de revenir à la cible existent. Diriger les prochains versements vers la
        poche en retard ne coûte rien de plus que les frais de versement habituels. Un arbitrage est
        immédiat, avec les frais prévus au contrat ; l'impôt sur le revenu d'une assurance vie
        frappe les gains{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          retirés par un rachat
        </a>
        , et un arbitrage interne ne retire rien. Certains contrats proposent enfin un arbitrage
        automatique, à lire avant de l'activer : seuil, fréquence, frais et supports concernés.
        Vérifiez aussi les limites aux entrées sur le fonds en euros.
      </p>
      <p>
        En gestion pilotée, le gestionnaire ajuste la répartition selon le profil convenu. Contrôlez
        alors que ce profil correspond encore à votre horizon et que les supports qu'il choisit
        respectent toujours l'engagement responsable annoncé. La construction d'une allocation est
        un sujet en soi ; l'exercice annuel se limite à comparer le réel à la cible.
      </p>

      <h2>Qu'est-ce qui a changé dans votre vie et dans vos plafonds ?</h2>
      <h3>La clause bénéficiaire</h3>
      <p>
        Relisez qui est désigné, surtout après un mariage, un pacs, une séparation, une naissance ou
        un décès. La clause standard est souvent laissée telle quelle depuis la signature.{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2386"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>{" "}
        indique qu'elle se modifie à tout moment, par avenant ou par testament, tant que le
        bénéficiaire désigné ne l'a pas acceptée avec votre accord. La rédaction d'une clause
        particulière se prépare avec un professionnel, au besoin un notaire.
      </p>
      <h3>Vos projets</h3>
      <p>
        Un achat immobilier avancé à deux ans, une cessation d'activité ou un héritage modifient
        l'horizon, donc la part de risque acceptable. Vos exigences extra-financières peuvent avoir
        évolué elles aussi : un secteur que vous acceptiez et que vous voulez désormais écarter
        suffit à rouvrir le choix d'un support. Écrivez-le et datez-le.
      </p>
      <h3>Le plafond du PER</h3>
      <p>
        Pour les versements volontaires déduits en 2026, le plafond d'un salarié est égal à 10 % de
        ses revenus d'activité de 2025 nets de frais professionnels, dans la limite de 38 448 €, ou
        à 4 710 € si ce montant est plus élevé, après déduction de certaines cotisations et de
        certains abondements d'entreprise (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          fiche PER de service-public.gouv.fr
        </a>
        ). Les indépendants suivent un calcul différent. Le chiffre qui vaut pour vous est inscrit
        sur votre avis d'impôt.
      </p>
      <p>
        La même fiche signale deux changements à intégrer dans la relecture. La part non utilisée du
        plafond de 2026 et des années suivantes pourra servir pendant cinq ans, contre trois pour
        les plafonds de 2024 et 2025, utilisables jusqu'en 2027 et 2028. Depuis le 1er janvier 2026,
        les versements faits après 70 ans restent possibles mais ne sont plus déductibles. Sur votre
        avis, repérez les reliquats les plus anciens : ils sont les premiers à disparaître. La
        doctrine fiscale précise leur{" "}
        <a
          href="https://bofip.impots.gouv.fr/doctrine/pgp/1124-PGP"
          target="_blank"
          rel="noreferrer"
        >
          ordre d'utilisation
        </a>
        .
      </p>
      <p>
        Verser avant le 31 décembre n'a d'intérêt que si la déduction vous sert, c'est-à-dire si
        votre tranche d'imposition aujourd'hui dépasse celle que vous attendez à la sortie, et si
        vous acceptez que l'argent soit bloqué hors cas de déblocage prévus. Relisez aussi le relevé
        du PER : le gestionnaire doit donner chaque année l'évolution du compte, la performance des
        investissements, les frais prélevés et les conditions de transfert. Si vous n'avez rien
        choisi, l'épargne suit une gestion à horizon qui réduit le risque à l'approche de la
        retraite, et la date de départ retenue mérite un coup d'œil.
      </p>

      <h2>Que vous doit votre intermédiaire après la souscription ?</h2>
      <p>
        L'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048252377"
          target="_blank"
          rel="noreferrer"
        >
          article L522-5 du Code des assurances
        </a>{" "}
        encadre le conseil sur les contrats d'assurance vie et de capitalisation qu'il vise. Avant
        la souscription, l'assureur ou l'intermédiaire recueille votre situation financière, vos
        objectifs, y compris vos préférences en matière de durabilité, et conseille un contrat
        adapté en motivant ce conseil. Depuis le 24 octobre 2024, ce devoir se prolonge dans la
        durée, dans deux situations.
      </p>
      <p>
        La première est l'absence d'opération pendant une durée fixée par{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049729141"
          target="_blank"
          rel="noreferrer"
        >
          l'article A522-2
        </a>{" "}
        : quatre ans, ou deux ans lorsqu'un service de recommandation personnalisée est fourni. Les
        contrats qui ne connaissent que des opérations programmées sont concernés. Les informations
        sont alors actualisées et, si le contrat n'est plus adapté, vous en êtes informé sur un
        support durable. L'obligation tombe si vous refusez ou ne répondez pas, ce qui est une bonne
        raison d'ouvrir ces questionnaires.
      </p>
      <p>
        La seconde est une opération susceptible d'affecter le contrat de façon significative. En
        dessous de 100 000 € d'encours, un versement, un rachat ou un arbitrage l'est à partir de 2
        500 € et 20 % de l'encours, les deux conditions réunies ; à partir de 100 000 €, les seuils
        passent à 30 000 € et 25 %. Certaines unités de compte particulières visées par le même
        arrêté déclenchent aussi ce devoir.
      </p>
      <p>
        Deux conséquences pratiques. Un contrat de 50 000 € sur lequel vous versez chaque mois, sans
        service de recommandation, peut rester quatre ans sans que la loi impose à quiconque de
        reprendre contact. Et les textes que nous citons ne rangent pas la perte d'un label parmi
        les déclencheurs. Si une évaluation périodique de l'adéquation vous a été annoncée à la
        souscription, l'article L522-5 prévoit en revanche qu'elle comporte une déclaration mise à
        jour : réclamez-la.
      </p>
      <p>
        Demandez par écrit à votre intermédiaire ce qu'il suit, à quelle fréquence, et s'il signale
        les changements de label et de stratégie. La réponse vaut pour tout cabinet, le nôtre
        compris. Notre article sur le{" "}
        <LienArticle slug="bilan-patrimonial-investissement-ethique-rendez-vous">
          déroulé d'un bilan patrimonial
        </LienArticle>{" "}
        donne les questions à poser au départ, dont celle du suivi.
      </p>

      <h2>Quelle liste de contrôle suivre chaque année ?</h2>
      <p>
        Les durées sont nos estimations pour un contrat de quelques supports dont les documents sont
        déjà rassemblés.
      </p>
      <table>
        <thead>
          <tr>
            <th>À vérifier</th>
            <th>Où</th>
            <th>Temps nécessaire</th>
            <th>Que faire si ça a changé</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Performance de l'année, hors versements et retraits</td>
            <td>Relevé annuel</td>
            <td>10 min</td>
            <td>Comparer chaque support à son indice sur plusieurs années</td>
          </tr>
          <tr>
            <td>Label de chaque support</td>
            <td>Listes officielles</td>
            <td>5 min par support</td>
            <td>Chercher la cause avant d'arbitrer (voir plus bas)</td>
          </tr>
          <tr>
            <td>Nom, classification, stratégie, risque</td>
            <td>DIC de l'année, annexe de durabilité</td>
            <td>10 min par support</td>
            <td>Demander à l'assureur la notification reçue</td>
          </tr>
          <tr>
            <td>Supports ajoutés, supprimés ou fusionnés</td>
            <td>Relevé, courriers, espace client</td>
            <td>5 min</td>
            <td>Exiger l'explication écrite et l'avenant</td>
          </tr>
          <tr>
            <td>Frais totaux</td>
            <td>Relevé et tableau annuel publié par l'assureur</td>
            <td>15 min</td>
            <td>Comparer avec un support équivalent de la gamme</td>
          </tr>
          <tr>
            <td>Répartition face à la cible</td>
            <td>Votre tableur</td>
            <td>5 min</td>
            <td>Réorienter les versements ou arbitrer</td>
          </tr>
          <tr>
            <td>Clause bénéficiaire</td>
            <td>Bulletin d'adhésion ou dernier avenant</td>
            <td>5 min</td>
            <td>Avenant ou testament, et accusé de réception</td>
          </tr>
          <tr>
            <td>Plafond et versements PER</td>
            <td>Avis d'impôt, relevé du PER</td>
            <td>10 min</td>
            <td>Ajuster le versement avant le 31 décembre</td>
          </tr>
          <tr>
            <td>Horizon, projets, exigences extra-financières</td>
            <td>Votre note de l'an dernier</td>
            <td>10 min</td>
            <td>Revoir la cible et, si besoin, les supports</td>
          </tr>
        </tbody>
      </table>
      <p>
        Gardez le résultat sur une page datée. Si un de vos documents manque, notre{" "}
        <a href="/guide">diagnostic de contrat ISR</a> (PDF gratuit) propose la liste des pièces à
        réunir et un modèle d'email pour les demander à l'assureur.
      </p>

      <h2>Que faire quand un support perd son label ?</h2>
      <p>
        Rien dans l'urgence. Le retrait d'un label ne modifie ni la valeur de vos parts ni leur
        liquidité du jour au lendemain. Il vous enlève une vérification faite par un tiers, et il
        faut savoir pourquoi.
      </p>
      <p>
        Écrivez à l'assureur ou à la société de gestion pour obtenir la date de sortie et sa raison.
        Les cas ne se valent pas. Un renoncement parce que le fonds refuse de nouvelles exclusions
        dit que sa gestion diverge du référentiel. Un non-renouvellement motivé par le coût de la
        certification, avec une politique d'investissement inchangée dans les documents, pose un
        problème différent. Un retrait après contrôle appelle des explications précises. Une fusion
        avec un autre fonds revient à changer de support, et le fonds absorbant se vérifie comme un
        nouveau.
      </p>
      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Elle convient quand</th>
            <th>Ce qu'elle coûte</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Conserver et surveiller</td>
            <td>
              La stratégie publiée et les exclusions sont intactes et répondent à vos exigences
            </td>
            <td>La vérification indépendante du label, à remplacer par la vôtre</td>
          </tr>
          <tr>
            <td>Ne plus verser dessus</td>
            <td>Vous voulez voir un exercice de plus avant de trancher</td>
            <td>L'encours déjà investi reste exposé à la nouvelle gestion</td>
          </tr>
          <tr>
            <td>Arbitrer vers un support labellisé comparable</td>
            <td>Le label était votre critère, ou la stratégie s'est affaiblie</td>
            <td>Frais d'arbitrage éventuels, écart de marché pendant l'opération</td>
          </tr>
          <tr>
            <td>Transférer ou ouvrir un autre contrat</td>
            <td>La gamme n'offre plus de support satisfaisant</td>
            <td>Nouveaux frais ; règles de transfert propres à chaque enveloppe</td>
          </tr>
          <tr>
            <td>Racheter</td>
            <td>Vous avez besoin de l'argent pour une autre raison</td>
            <td>Imposition des gains retirés et perte de l'exposition</td>
          </tr>
        </tbody>
      </table>
      <p>
        La gamme offre en principe une solution de repli.{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>{" "}
        rappelle que l'assureur doit proposer au moins une unité de compte labellisée ISR, une
        labellisée Greenfin et une solidaire. Le remplaçant peut toutefois différer en risque, en
        zone géographique ou en frais : comparez ces trois points avant le label. Si le support
        disparaît, les modalités de remplacement par une unité de même nature doivent figurer au
        contrat (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049917238"
          target="_blank"
          rel="noreferrer"
        >
          article R131-1
        </a>
        ).
      </p>
      <p>
        Notre avis, que je signe : si vous aviez retenu ce fonds pour son label et que la société de
        gestion y a renoncé sans s'engager par écrit sur des exclusions au moins équivalentes,
        arbitrez à l'intérieur du contrat vers un support labellisé de même classe d'actifs. Nous
        déconseillons de racheter pour ce seul motif. Quand la raison est crédible et la stratégie
        inchangée, cessez les versements, fixez-vous une date de revue à six mois et décidez alors.
      </p>

      <h2>Vos questions sur le suivi d'une épargne responsable</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Une page datée par an suffit à suivre vos supports</h2>
      <p>
        La relecture tient en une soirée : le relevé, les listes des labels, les DIC, les frais, la
        répartition, la clause, le plafond. La plupart des années, vous constaterez que rien
        n'appelle de décision, et vous aurez la trace qui permettra de repérer le changement l'année
        suivante.
      </p>
      <p>
        Sans elle, un support peut avoir quitté son label depuis longtemps quand vous l'apprenez, la
        répartition porter un risque que vous n'aviez pas choisi et un capital revenir à une
        personne que vous ne désigneriez plus. Commencez par le tableur des supports avec leurs
        codes ISIN, puis vérifiez les labels avec le{" "}
        <a href="/outils/decodeur-label">décodeur de labels</a> à côté. Si un fonds pose question,
        la{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          lecture des exclusions du Label ISR
        </LienArticle>{" "}
        indique ce que vous pouviez en attendre.
      </p>
      <p>
        Vous pouvez aussi faire cette relecture avec nous et{" "}
        <a href="/cgp-investissement-responsable">échanger avec un conseiller</a>, relevés en main.
        Le premier échange est offert et sans engagement.
      </p>
    </>
  );
}
