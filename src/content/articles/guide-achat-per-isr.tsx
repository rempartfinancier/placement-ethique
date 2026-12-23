import type { ArticleMeta } from "../article-types";
import { LienArticle } from "./lien";
import { FaqArticle } from "./faq";

export const meta: ArticleMeta = {
  slug: "guide-achat-per-isr",
  title: "PER ISR : le guide d'achat pour choisir et souscrire",
  excerpt:
    "Comment choisir un PER investi en supports ISR, lequel convient à quel profil, ce qui le distingue des autres PER, ses alternatives, son coût réel et les étapes de souscription.",
  readingTime: "27 min",
  category: "Enveloppes",
  date: "2026-12-22",
  tags: ["PER", "ISR", "guide d'achat", "retraite", "frais", "souscription", "labels"],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Quel est le meilleur PER ISR en 2026 ?",
      a: "Il n'existe pas de meilleur PER ISR valable pour tout le monde. Le contrat qui vous convient dépend de votre tranche d'imposition, du temps qui vous sépare de la retraite, du mode de gestion que vous voulez (pilotée ou libre) et de votre exigence sur les supports. Trois points départagent le plus souvent deux contrats : la part réellement labellisée de la gestion pilotée, le cumul des frais et la profondeur de la gamme responsable.",
    },
    {
      q: "Un PER ISR rapporte-t-il moins qu'un PER classique ?",
      a: "Personne ne peut le promettre dans un sens ou dans l'autre. Les études disponibles se contredisent selon la période, l'indice et la méthode retenus. Le rendement d'un PER dépend surtout de la répartition entre actions, obligations et fonds en euros, de la durée de placement et des frais. Les unités de compte présentent un risque de perte en capital, qu'elles soient labellisées ou non.",
    },
    {
      q: "Combien coûte un PER ISR ?",
      a: "Trois niveaux de frais se cumulent : les frais sur versements, les frais annuels de gestion du contrat et les frais courants de chaque support, auxquels s'ajoutent parfois des frais de gestion pilotée, d'arbitrage et de rente. Aucun barème légal ne les plafonne, hormis les frais de transfert. Le total annuel se lit dans le tableau standardisé des frais que chaque distributeur doit publier pour son contrat.",
    },
    {
      q: "Peut-on ouvrir un PER ISR si l'on est peu imposé ?",
      a: "C'est possible, mais rarement le premier choix. L'économie d'impôt est proportionnelle à votre tranche marginale : elle est faible à 11 % et nulle si vous n'êtes pas imposable, alors que l'épargne reste bloquée jusqu'à la retraite. Une assurance vie investie en supports labellisés, ou un PEA, répond souvent mieux à cette situation.",
    },
    {
      q: "Peut-on récupérer son argent avant la retraite ?",
      a: "Seulement dans les cas prévus par la loi : achat de la résidence principale (hors sommes issues de versements obligatoires), décès du conjoint ou du partenaire de Pacs, invalidité, surendettement, fin des droits au chômage, liquidation judiciaire d'une activité non salariée. En dehors de ces cas, l'épargne est indisponible jusqu'à la liquidation de la retraite ou l'âge légal.",
    },
    {
      q: "Combien de temps faut-il pour ouvrir un PER ?",
      a: "La souscription elle-même prend de quelques minutes en ligne à un ou deux rendez-vous avec un conseiller. Comptez ensuite de quelques jours à quelques semaines pour l'enregistrement du contrat et du premier versement, selon le gestionnaire. Pour qu'un versement soit déductible des revenus d'une année, il doit être effectivement pris en compte avant le 31 décembre : vérifiez la date limite annoncée par le gestionnaire.",
    },
    {
      q: "Peut-on changer d'avis après avoir souscrit ?",
      a: "Pour un PER souscrit sous forme de contrat d'assurance, vous disposez d'un délai de renonciation de 30 jours calendaires à compter du moment où vous êtes informé de la conclusion du contrat. Passé ce délai, vous ne pouvez plus annuler, mais vous pouvez transférer le plan vers un autre gestionnaire, avec des frais plafonnés à 1 % et nuls après cinq ans.",
    },
    {
      q: "Peut-on avoir plusieurs PER ?",
      a: "Oui. Rien n'interdit de détenir plusieurs PER individuels, ni de cumuler un PER d'entreprise et un PER individuel. Le plafond de déduction fiscale, lui, est commun à tous vos plans : il ne se multiplie pas avec le nombre de contrats.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> un « PER ISR » n'est pas une catégorie officielle. C'est un
          plan d'épargne retraite ordinaire dont les supports sont, en tout ou partie, labellisés
          (Label ISR, Greenfin, Finansol) ou classés Article 8 ou 9 au sens du règlement européen
          SFDR. Le bon contrat se choisit dans cet ordre : d'abord vérifier que le PER est la bonne
          enveloppe pour vous (tranche d'imposition, horizon, épargne de précaution), ensuite
          mesurer ce que contient réellement la gestion pilotée, puis additionner les frais, enfin
          regarder la sortie et le transfert. Il n'existe pas de meilleur PER ISR dans l'absolu,
          seulement un contrat adapté à un profil. Comptez trois niveaux de frais cumulés, un délai
          de renonciation de 30 jours pour un PER d'assurance, et une épargne bloquée jusqu'à la
          retraite hors cas légaux. Les unités de compte présentent un risque de perte en capital.
        </p>
      </div>

      <p>
        Vous êtes décidé à ouvrir un PER, ou presque. Vous avez compris l'avantage fiscal, vous
        savez que l'argent sera bloqué longtemps, et vous tenez à ce que cette épargne ne finance
        pas n'importe quoi pendant vingt ou trente ans. Il vous reste à signer, et c'est là que le
        doute s'installe : chaque établissement affiche un « PER responsable », les brochures se
        ressemblent, les frais sont présentés de dix façons différentes, et personne ne vous dit
        clairement lequel prendre ni comment s'y prendre.
      </p>
      <p>
        Cette hésitation est fondée. Un PER est le produit d'épargne sur lequel une erreur coûte le
        plus cher, parce qu'on ne peut pas en sortir avant la retraite. On peut seulement le
        transférer. Un mauvais contrat, ce sont des frais prélevés pendant des décennies et des
        entreprises financées sans que vous les ayez choisies.
      </p>
      <p>
        Rappelons de quoi il s'agit. Le plan d'épargne retraite (PER), créé par la loi Pacte de
        2019, est une enveloppe de long terme : les versements volontaires sont déductibles du
        revenu imposable dans la limite d'un plafond, l'épargne est bloquée jusqu'à la retraite sauf
        exceptions, et la sortie se fait en capital, en rente ou en combinant les deux, comme le
        détaille{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        . L'investissement socialement responsable (ISR) désigne, lui, une façon de sélectionner les
        entreprises et les États financés en tenant compte de critères environnementaux, sociaux et
        de gouvernance (ESG). Un « PER ISR » est la rencontre des deux : une enveloppe fiscale
        remplie de supports responsables.
      </p>
      <p>
        Ce guide suit le chemin d'une décision d'achat : comment choisir, quel contrat pour quel
        profil, ce qui distingue un PER ISR des autres PER, quelles sont les alternatives, puis ce
        que proposent les acteurs du marché, à quel coût et comment souscrire. Les sept critères de
        comparaison sont détaillés un à un dans{" "}
        <LienArticle slug="quel-per-choisir-investir-ethique-criteres">
          notre article sur les critères de choix d'un PER éthique
        </LienArticle>{" "}
        ; nous les reprenons ici sous l'angle de la décision, sans les redévelopper.
      </p>

      <h2>Qu'est-ce qu'un PER ISR, et que garantit vraiment cette appellation ?</h2>
      <p>
        Rien, à elle seule. Aucun texte ne définit le « PER ISR », le « PER éthique » ou le « PER
        responsable ». Les labels publics se décernent à des <em>fonds</em>, jamais à des contrats :
        la{" "}
        <a
          href="https://www.lelabelisr.fr/comment-investir/fonds-labellises/"
          target="_blank"
          rel="noreferrer"
        >
          liste officielle des fonds labellisés ISR
        </a>{" "}
        est publique, et c'est elle qui fait foi. Un établissement peut donc appeler « PER
        responsable » un contrat qui référence trois fonds labellisés au milieu de deux cents
        supports classiques. Ce n'est pas illégal. C'est simplement peu informatif.
      </p>
      <p>
        Autre point souvent ignoré : l'obligation faite aux contrats d'assurance vie multisupports
        de référencer au moins une unité de compte labellisée ISR, une verte et une solidaire ne
        s'applique pas, en l'état des textes que nous avons consultés, aux contrats liés à la
        cessation d'activité professionnelle, catégorie dont relèvent les PER d'assurance. Pour les
        PER, l'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044563706"
          target="_blank"
          rel="noreferrer"
        >
          article L224-3 du Code monétaire et financier
        </a>{" "}
        n'impose un fonds solidaire et un fonds labellisé qu'aux PER d'entreprise. Pour un PER
        individuel, la présence de supports labellisés relève donc du choix commercial du
        gestionnaire. Elle se vérifie contrat par contrat.
      </p>
      <p>
        Un PER peut être responsable par plusieurs voies, qui n'ont pas la même portée. Le tableau
        ci-dessous indique ce que chaque repère vous apprend et ce qu'il laisse dans l'ombre.
      </p>
      <table>
        <thead>
          <tr>
            <th>Repère affiché sur un support</th>
            <th>Nature</th>
            <th>Ce qu'il vous apprend</th>
            <th>Ce qu'il ne dit pas</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Label ISR</strong>
            </td>
            <td>Label public français, attribué après audit par un organisme tiers</td>
            <td>
              Une méthode de sélection ESG documentée. Depuis la réforme entrée en vigueur en 2024,
              des exclusions touchant notamment le charbon et les nouveaux projets d'hydrocarbures
            </td>
            <td>
              Que le fonds ne détient que des entreprises « vertes » : il reste généraliste et peut
              détenir des sociétés que vous n'auriez pas choisies
            </td>
          </tr>
          <tr>
            <td>
              <strong>Label Greenfin</strong>
            </td>
            <td>Label public, centré sur la transition énergétique et écologique</td>
            <td>Une part minimale d'activités vertes et des exclusions sectorielles strictes</td>
            <td>La qualité sociale ou de gouvernance, qui n'est pas son objet premier</td>
          </tr>
          <tr>
            <td>
              <strong>Label Finansol</strong>
            </td>
            <td>Label privé de la finance solidaire</td>
            <td>Qu'une fraction de l'encours finance des entreprises de l'économie solidaire</td>
            <td>Ce que finance le reste du fonds, souvent investi de façon classique ou ISR</td>
          </tr>
          <tr>
            <td>
              <strong>Article 8 ou Article 9 (SFDR)</strong>
            </td>
            <td>Classification européenne déclarée par la société de gestion</td>
            <td>Le niveau d'ambition revendiqué et les informations que le fonds doit publier</td>
            <td>
              Une vérification externe : ce n'est pas un label, et le cadre est en cours de refonte
            </td>
          </tr>
          <tr>
            <td>
              <strong>Fonds en euros</strong>
            </td>
            <td>Support à capital garanti par l'assureur, investi dans son actif général</td>
            <td>Ce que l'assureur publie sur sa politique d'investissement</td>
            <td>La composition ligne à ligne : vous ne la choisissez pas</td>
          </tr>
        </tbody>
      </table>
      <p>
        Pour aller plus loin sur chacun de ces repères, trois lectures complètent ce tableau :{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ce que le Label ISR garantit vraiment
        </LienArticle>{" "}
        si la gestion pilotée que l'on vous propose repose sur des fonds labellisés ISR,{" "}
        <LienArticle slug="label-greenfin-vs-label-isr">
          la comparaison entre Greenfin et Label ISR
        </LienArticle>{" "}
        si le climat est votre priorité, et{" "}
        <LienArticle slug="sfdr-article-8-ou-9-ce-que-ca-garantit">
          la portée réelle des Articles 8 et 9
        </LienArticle>{" "}
        si la brochure met surtout en avant cette classification.
      </p>
      <p>
        Un débat traverse tous ces repères, et il est honnête de le signaler avant d'acheter. Pour
        une partie des épargnants et des associations, un fonds responsable doit d'abord exclure :
        ne pas détenir certains secteurs est la seule cohérence lisible. Pour d'autres, rester
        actionnaire et peser sur les décisions par le vote et le dialogue change davantage les
        pratiques que de vendre ses titres à un investisseur moins regardant. Les deux lectures se
        défendent, et aucune étude ne tranche définitivement. Ce qui compte pour votre achat, c'est
        de savoir laquelle vous préférez, puis de vérifier que les fonds du contrat la pratiquent
        réellement.
      </p>

      <h2>Comment choisir un PER ISR ?</h2>
      <p>
        En procédant dans l'ordre. La plupart des déceptions viennent d'un contrat choisi sur un
        seul argument, la déduction fiscale ou le logo d'un label, sans avoir vérifié le reste. Cinq
        étapes suffisent, de la plus éliminatoire à la plus fine.
      </p>

      <h3>Étape 1 : vérifier que le PER est la bonne enveloppe pour vous</h3>
      <p>
        Avant de comparer des contrats, trois conditions doivent être réunies. Vous êtes imposé dans
        une tranche où la déduction a un effet sensible, en pratique 30 % et au-delà. Vous disposez
        par ailleurs d'une épargne de précaution et vous n'aurez pas besoin de cette somme avant la
        retraite, sauf pour acheter votre résidence principale. Vous avez moins de 70 ans : depuis
        le 1er janvier 2026, les versements effectués à partir de cet âge ne sont plus déductibles,
        selon{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/actualites/A18841"
          target="_blank"
          rel="noreferrer"
        >
          la présentation de la loi de finances pour 2026 par service-public.gouv.fr
        </a>
        . Si l'une de ces conditions manque, lisez d'abord la section consacrée aux alternatives.
      </p>
      <p>
        Le tableau suivant donne l'économie d'impôt immédiate pour un versement de 3 000 €. Il
        s'agit d'un calcul purement arithmétique, qui suppose que le versement tient dans votre
        plafond et ne vous fait pas changer de tranche.
      </p>
      <table>
        <thead>
          <tr>
            <th>Tranche marginale d'imposition</th>
            <th>Économie d'impôt pour 3 000 € versés</th>
            <th>Effort d'épargne réel</th>
            <th>Lecture</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>0 %</td>
            <td>0 €</td>
            <td>3 000 €</td>
            <td>Aucun intérêt fiscal, épargne bloquée</td>
          </tr>
          <tr>
            <td>11 %</td>
            <td>330 €</td>
            <td>2 670 €</td>
            <td>Avantage mince au regard du blocage</td>
          </tr>
          <tr>
            <td>30 %</td>
            <td>900 €</td>
            <td>2 100 €</td>
            <td>Le PER commence à se justifier</td>
          </tr>
          <tr>
            <td>41 %</td>
            <td>1 230 €</td>
            <td>1 770 €</td>
            <td>Avantage net si la tranche baisse à la retraite</td>
          </tr>
          <tr>
            <td>45 %</td>
            <td>1 350 €</td>
            <td>1 650 €</td>
            <td>Même raisonnement, à plafond souvent saturé</td>
          </tr>
        </tbody>
      </table>
      <p>
        Gardez en tête que cette économie est un report d'impôt et non une exonération. À la sortie
        en capital, la part correspondant aux versements déduits est imposée au barème de l'impôt
        sur le revenu, et les gains supportent le prélèvement forfaitaire unique, soit 31,4 % depuis
        le 1er janvier 2026 (12,8 % d'impôt et 18,6 % de prélèvements sociaux). Le PER est gagnant
        fiscalement si votre tranche à la retraite est inférieure à celle d'aujourd'hui. Le calcul
        complet, plafonds compris, figure dans{" "}
        <LienArticle slug="per-ethique-optimiser-retraite">
          notre article sur l'optimisation d'un PER éthique
        </LienArticle>
        , à lire si vous hésitez sur le montant à verser.
      </p>

      <h3>Étape 2 : choisir la forme du plan</h3>
      <p>
        Le PER individuel existe sous deux formes. Le PER d'assurance, de loin le plus répandu,
        donne accès à un fonds en euros et à des unités de compte, et permet de désigner des
        bénéficiaires en cas de décès. Le PER compte-titres, ouvert auprès d'une banque ou d'un
        gestionnaire d'actifs, ne comporte pas de fonds en euros et entre dans la succession. Si
        votre entreprise propose un PER collectif avec abondement, commencez par lui : l'abondement
        de l'employeur est un gain qu'aucun contrat individuel ne reproduit. La section sur les
        différences revient sur ces formes en détail.
      </p>

      <h3>Étape 3 : mesurer le contenu responsable, en commençant par la gestion pilotée</h3>
      <p>
        C'est l'étape qui sépare un PER ISR d'un PER simplement décoré. La gestion pilotée à horizon
        est le mode de gestion par défaut du PER : si vous ne précisez rien, c'est elle qui investit
        votre épargne, avec le profil « équilibré horizon retraite ». Demandez la composition exacte
        de la grille pour votre profil et votre horizon, et calculez la part des fonds labellisés ou
        classés Article 9. Trois situations se rencontrent : une grille entièrement composée de
        fonds labellisés, une grille « à dominante » responsable dont le pourcentage n'est pas
        toujours publié, et une grille classique dans un contrat qui propose par ailleurs des fonds
        ISR en gestion libre.
      </p>
      <p>
        Deux vérifications complètent ce calcul. La première porte sur la sécurisation : à mesure
        que la retraite approche, la gestion pilotée déplace l'épargne vers des supports moins
        risqués, fonds en euros, obligataire ou monétaire, qui ne sont pas toujours labellisés. Un
        PER responsable à 35 ans peut ne plus l'être à 60. La seconde porte sur la poche d'actifs
        non cotés que l'
        <a
          href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049880444"
          target="_blank"
          rel="noreferrer"
        >
          arrêté du 1er juillet 2024
        </a>{" "}
        impose dans les grilles de gestion pilotée depuis le 24 octobre 2024 : demandez quels fonds
        la composent et quelle information extra-financière ils publient.
      </p>
      <p>
        En gestion libre, comptez les fonds labellisés et regardez s'ils couvrent plusieurs classes
        d'actifs : actions de différentes zones, obligations, monétaire, éventuellement immobilier.
        Une gamme de cinq fonds d'actions européennes labellisés ne permet pas de construire un
        portefeuille équilibré, encore moins de le sécuriser à l'approche de la retraite.
      </p>

      <h3>Étape 4 : additionner les frais</h3>
      <p>
        Sur vingt-cinq ans, un point de frais annuels en plus ou en moins pèse davantage que la
        plupart des écarts de performance entre fonds. Les frais d'un PER se cumulent sur trois
        niveaux, détaillés dans la section sur le coût réel. Retenez dès maintenant la règle
        pratique : ne comparez jamais deux contrats sur un seul chiffre. Un contrat sans frais
        d'entrée peut loger des supports chers, et une gestion pilotée peut ajouter sa propre
        couche.
      </p>

      <h3>Étape 5 : regarder la sortie avant d'entrer</h3>
      <p>
        Trois points se lisent dans la notice avant la signature. Les frais et le délai de
        transfert, d'abord : la loi plafonne les frais à 1 % de l'épargne et les supprime après cinq
        ans, mais certains contrats sont plus rapides et plus clairs que d'autres. Les options de
        sortie, ensuite : capital en une fois, capital fractionné, rente, et à quels frais sur les
        arrérages. La clause bénéficiaire, enfin, pour un PER d'assurance. Le choix entre capital et
        rente n'est pas à faire à la souscription, mais il est utile de savoir ce que le contrat
        autorise ; notre article{" "}
        <LienArticle slug="retraite-capital-ou-rente-per-ethique">
          sortie en capital ou en rente
        </LienArticle>{" "}
        en donne la fiscalité 2026.
      </p>

      <h3>La liste de contrôle avant de signer</h3>
      <ul>
        <li>
          Ma tranche marginale d'imposition est d'au moins 30 %, ou j'ai une raison précise de
          choisir le PER malgré tout.
        </li>
        <li>J'ai relevé mon plafond disponible sur mon dernier avis d'imposition.</li>
        <li>Je conserve une épargne de précaution disponible en dehors du plan.</li>
        <li>
          J'ai obtenu la grille de gestion pilotée de mon profil et calculé sa part labellisée.
        </li>
        <li>Je sais vers quels supports mon épargne sera sécurisée à l'approche de la retraite.</li>
        <li>
          J'ai additionné frais sur versements, frais de gestion du contrat, frais des supports et
          frais de mandat.
        </li>
        <li>J'ai lu les conditions de transfert et de sortie.</li>
        <li>J'ai rédigé ma clause bénéficiaire, ou vérifié la clause type.</li>
        <li>
          J'ai exprimé par écrit mes préférences de durabilité dans le questionnaire de
          l'intermédiaire.
        </li>
      </ul>

      <h3>Les pièges les plus fréquents à l'achat</h3>
      <p>
        Le premier est de choisir sur la seule déduction fiscale : l'avantage est le même quel que
        soit le contrat, elle ne peut donc jamais les départager. Le deuxième est de se fier au nom
        du contrat ou du profil de gestion : « durable », « responsable » ou « climat » ne sont pas
        des labels. Les orientations de l'Autorité européenne des marchés financiers encadrent
        désormais les noms des fonds, pas ceux des contrats ni des profils. Le troisième est
        d'oublier le fonds en euros, qui pèse de plus en plus lourd dans le plan à mesure que la
        retraite approche. Le quatrième est de verser en fin d'année dans la précipitation pour
        obtenir la déduction, sur un contrat que l'on n'a pas lu. Le dernier est de souscrire sans
        avoir comparé au moins deux contrats ligne à ligne. Notre méthode pour{" "}
        <LienArticle slug="reperer-greenwashing-fonds-vert-methode">
          repérer un fonds « vert » de façade
        </LienArticle>{" "}
        s'applique telle quelle aux supports d'un PER.
      </p>

      <h2>Quel est le meilleur PER ISR ?</h2>
      <p>
        Il n'y en a pas un, et tout classement qui prétend le contraire doit être lu avec prudence.
        Trois raisons à cela. Les contrats évoluent chaque année : gamme, frais, grilles. Un
        classement dépend entièrement du poids donné à chaque critère, et ce poids n'est pas le même
        pour un cadre de 35 ans et pour un indépendant de 58 ans. Enfin, beaucoup de palmarès
        publiés en ligne sont financés par les commissions que versent les contrats classés, ce qui
        ne les rend pas faux, mais mérite d'être su. Nous sommes nous-mêmes un cabinet qui distribue
        des contrats : nous ne publions donc pas de palmarès, et nous vous donnons la méthode pour
        établir le vôtre.
      </p>
      <p>
        Le « meilleur » PER ISR est celui qui obtient la meilleure note sur les critères qui
        comptent pour vous. Nous en retenons sept, par ordre d'importance décroissante dans la
        plupart des situations.
      </p>
      <ol>
        <li>
          <strong>La part responsable de la gestion effectivement appliquée</strong>, pilotée ou
          libre, mesurée sur la grille et non sur la brochure.
        </li>
        <li>
          <strong>Le total des frais annuels</strong>, contrat et supports confondus, auquel
          s'ajoutent les frais sur versements.
        </li>
        <li>
          <strong>La profondeur de la gamme labellisée</strong> : nombre de fonds, classes d'actifs
          couvertes, présence de fonds indiciels à bas coût.
        </li>
        <li>
          <strong>La qualité de la phase de sécurisation</strong> : supports utilisés, politique du
          fonds en euros.
        </li>
        <li>
          <strong>Les conditions de sortie</strong> : options de rente, frais sur arrérages,
          fractionnement du capital.
        </li>
        <li>
          <strong>La transparence</strong> : documents accessibles avant la souscription, reporting
          annuel, réponses obtenues à vos questions.
        </li>
        <li>
          <strong>La solidité et le service</strong> du gestionnaire : délais de traitement, outils
          de suivi, interlocuteur.
        </li>
      </ol>
      <p>
        Une méthode simple pour établir votre propre classement : notez chaque contrat de 1 à 5 sur
        chacun de ces critères, doublez la note des deux critères qui comptent le plus pour vous,
        puis additionnez. L'exercice prend une heure par contrat une fois les documents réunis. Il a
        surtout une vertu : il vous oblige à obtenir ces documents, et la facilité avec laquelle un
        gestionnaire vous les remet est déjà une indication.
      </p>
      <p>
        Le tableau suivant traduit ces critères en priorités pour six profils courants. Ce sont des
        situations types, données à titre d'illustration, et non une recommandation personnalisée.
      </p>
      <table>
        <thead>
          <tr>
            <th>Profil type</th>
            <th>Ce qui doit primer dans le choix</th>
            <th>Ce qui compte moins</th>
            <th>Point de vigilance</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Salarié de 30 à 40 ans, tranche à 30 %</strong>, qui veut une solution simple
            </td>
            <td>Gestion pilotée dont la grille labellisée est publiée ; frais annuels bas</td>
            <td>Options de rente, encore lointaines</td>
            <td>Versements réguliers : les frais sur versements pèsent chaque mois</td>
          </tr>
          <tr>
            <td>
              <strong>Cadre ou indépendant, tranche à 41 % ou 45 %</strong>, versements élevés
            </td>
            <td>Gamme large en gestion libre, fonds indiciels ISR, frais dégressifs</td>
            <td>Versement minimum</td>
            <td>Utilisation du plafond et des reports ; imposition à la sortie</td>
          </tr>
          <tr>
            <td>
              <strong>Épargnant dont le climat est la priorité</strong>
            </td>
            <td>
              Présence de fonds Greenfin ou Article 9, politique d'exclusion des énergies fossiles
            </td>
            <td>Nombre total de supports</td>
            <td>Concentration sectorielle et volatilité plus fortes</td>
          </tr>
          <tr>
            <td>
              <strong>Épargnant sensible au volet social et solidaire</strong>
            </td>
            <td>Fonds solidaires labellisés Finansol, fonds à thématique sociale</td>
            <td>Performance relative à un indice</td>
            <td>Offre plus rare en PER individuel qu'en PER d'entreprise</td>
          </tr>
          <tr>
            <td>
              <strong>Actif de 55 ans et plus</strong>
            </td>
            <td>Supports de sécurisation, fonds en euros, options et frais de sortie</td>
            <td>Largeur de la gamme actions</td>
            <td>Horizon court : la déduction doit compenser les frais d'entrée</td>
          </tr>
          <tr>
            <td>
              <strong>Salarié disposant d'un PER collectif abondé</strong>
            </td>
            <td>Saturer d'abord l'abondement, puis compléter par un PER individuel choisi</td>
            <td>Le regroupement immédiat des plans</td>
            <td>Gamme du plan d'entreprise imposée par l'employeur</td>
          </tr>
        </tbody>
      </table>
      <p>
        Un mot sur la performance, puisque la question est toujours posée. Aucun élément solide ne
        permet d'affirmer qu'un PER investi en supports ISR rapportera plus, ou moins, qu'un PER
        classique : les études se contredisent selon la période et la méthode, comme nous le
        montrons dans{" "}
        <LienArticle slug="investir-ethique-performance-chiffres">
          notre analyse des chiffres de performance de l'investissement éthique
        </LienArticle>
        . Ce qui est certain, en revanche, c'est l'effet des frais et celui de la répartition entre
        actions et supports sécurisés. Les performances passées ne préjugent pas des performances
        futures.
      </p>

      <h2>
        Quelle est la différence entre un PER ISR, un PER classique et les autres formes de PER ?
      </h2>
      <p>
        Sur le plan juridique et fiscal, il n'y en a aucune entre un PER ISR et un PER classique :
        mêmes plafonds, même blocage, même fiscalité à la sortie, mêmes règles en cas de décès. La
        différence tient uniquement à ce que le plan finance et, par conséquent, à son profil de
        risque et à ses frais.
      </p>
      <table>
        <thead>
          <tr>
            <th>Point comparé</th>
            <th>PER classique</th>
            <th>PER proposant quelques fonds ISR</th>
            <th>PER construit autour de supports responsables</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Fiscalité, plafonds, blocage</strong>
            </td>
            <td>Identiques</td>
            <td>Identiques</td>
            <td>Identiques</td>
          </tr>
          <tr>
            <td>
              <strong>Gestion pilotée par défaut</strong>
            </td>
            <td>Fonds classiques</td>
            <td>Le plus souvent classique ; l'ISR est réservé à la gestion libre</td>
            <td>Grille composée en majorité ou en totalité de fonds labellisés</td>
          </tr>
          <tr>
            <td>
              <strong>Effort demandé à l'épargnant</strong>
            </td>
            <td>Aucun</td>
            <td>Choisir soi-même ses fonds et suivre sa répartition</td>
            <td>Vérifier la grille une fois, puis chaque année</td>
          </tr>
          <tr>
            <td>
              <strong>Univers d'investissement</strong>
            </td>
            <td>Le plus large</td>
            <td>Large</td>
            <td>Plus restreint : certains secteurs sont exclus</td>
          </tr>
          <tr>
            <td>
              <strong>Frais des supports</strong>
            </td>
            <td>Variables</td>
            <td>Variables</td>
            <td>
              Variables : un fonds labellisé n'est pas plus cher par nature, mais les fonds
              thématiques gérés activement le sont souvent
            </td>
          </tr>
          <tr>
            <td>
              <strong>Information extra-financière</strong>
            </td>
            <td>Minimale</td>
            <td>Par fonds</td>
            <td>Par fonds, parfois consolidée au niveau du contrat</td>
          </tr>
        </tbody>
      </table>
      <p>
        La différence entre les <em>formes</em> de PER est, elle, bien réelle. Elle détermine la
        gamme accessible, la protection de vos proches et la liberté de choix.
      </p>
      <table>
        <thead>
          <tr>
            <th>Point comparé</th>
            <th>PER individuel d'assurance</th>
            <th>PER individuel compte-titres</th>
            <th>PER d'entreprise collectif</th>
            <th>Anciens contrats (PERP, Madelin)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Qui choisit le contrat</strong>
            </td>
            <td>Vous</td>
            <td>Vous</td>
            <td>Votre employeur</td>
            <td>Fermés à la souscription depuis le 1er octobre 2020</td>
          </tr>
          <tr>
            <td>
              <strong>Supports</strong>
            </td>
            <td>Fonds en euros et unités de compte</td>
            <td>Titres et fonds, sans fonds en euros</td>
            <td>Fonds d'épargne salariale, dont un fonds solidaire et un fonds labellisé</td>
            <td>Selon le contrat, gamme souvent ancienne</td>
          </tr>
          <tr>
            <td>
              <strong>Offre responsable</strong>
            </td>
            <td>Très variable, à vérifier</td>
            <td>Très variable, à vérifier</td>
            <td>Un socle minimal prévu par la loi</td>
            <td>Souvent limitée</td>
          </tr>
          <tr>
            <td>
              <strong>Versements de l'employeur</strong>
            </td>
            <td>Non</td>
            <td>Non</td>
            <td>Abondement, intéressement, participation</td>
            <td>Non</td>
          </tr>
          <tr>
            <td>
              <strong>En cas de décès</strong>
            </td>
            <td>Capital versé aux bénéficiaires désignés, régime de l'assurance</td>
            <td>Entre dans la succession</td>
            <td>Selon la forme du plan</td>
            <td>Selon le contrat</td>
          </tr>
          <tr>
            <td>
              <strong>Sortie en capital</strong>
            </td>
            <td>Possible</td>
            <td>Possible</td>
            <td>Possible</td>
            <td>Limitée ; un transfert vers un PER l'ouvre</td>
          </tr>
          <tr>
            <td>
              <strong>Renonciation après signature</strong>
            </td>
            <td>30 jours calendaires</td>
            <td>Pas de délai équivalent hors démarchage ou vente à distance, à vérifier</td>
            <td>Sans objet</td>
            <td>Sans objet</td>
          </tr>
        </tbody>
      </table>
      <p>
        Si vous disposez d'un plan d'entreprise, notre article sur{" "}
        <LienArticle slug="epargne-salariale-solidaire-isr-pee-per-collectif">
          l'épargne salariale ISR et solidaire
        </LienArticle>{" "}
        explique comment lire la gamme choisie par votre employeur avant d'ouvrir un plan
        individuel. Et si la protection de votre conjoint ou de vos enfants pèse dans votre
        décision, la différence entre PER d'assurance et PER compte-titres est développée dans{" "}
        <LienArticle slug="per-protection-familiale">PER et décès</LienArticle>.
      </p>
      <p>
        Reste la distinction entre gestion pilotée et gestion libre, qui n'est pas une différence de
        produit mais de réglage : le même contrat propose en général les deux. La gestion pilotée
        vous décharge des décisions et sécurise automatiquement l'épargne, au prix d'un contrôle
        faible sur le contenu. La gestion libre vous donne la main sur chaque support, à condition
        d'y consacrer un point sérieux par an et de sécuriser vous-même le plan à l'approche de la
        retraite.
      </p>
      <p>
        Un cas particulier mérite une ligne : vous détenez déjà un PERP, un contrat Madelin ou un
        PER ouvert il y a quelques années, et sa gamme responsable est pauvre. Vous n'avez pas à
        choisir entre le garder et repartir de zéro. Le transfert vers un PER mieux fourni est prévu
        par la loi, et il n'entraîne pas d'imposition au moment où il est réalisé. Avant de le
        demander, vérifiez toutefois si l'ancien contrat comporte un avantage que le nouveau ne
        reprendrait pas, par exemple un taux garanti ou une table de mortalité figée pour le calcul
        de la rente.
      </p>

      <h2>Quelles sont les alternatives au PER ISR ?</h2>
      <p>
        Le PER n'est qu'une des enveloppes capables de porter une épargne responsable de long terme.
        Selon votre situation, une autre peut mieux convenir, seule ou en complément.
      </p>
      <table>
        <thead>
          <tr>
            <th>Alternative</th>
            <th>Ses atouts face au PER</th>
            <th>Ses limites</th>
            <th>À envisager si</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Assurance vie en supports ISR</strong>
            </td>
            <td>
              Épargne disponible à tout moment ; socle légal d'unités de compte labellisées ;
              prélèvements sociaux restés à 17,2 % sur les gains
            </td>
            <td>Aucune déduction des versements</td>
            <td>Vous êtes peu imposé, ou vous pouvez avoir besoin de l'argent avant la retraite</td>
          </tr>
          <tr>
            <td>
              <strong>PEA en ETF ou fonds ISR</strong>
            </td>
            <td>Frais souvent bas ; gains exonérés d'impôt sur le revenu après cinq ans</td>
            <td>
              Plafond de versements ; actions européennes pour l'essentiel ; pas de fonds en euros
            </td>
            <td>Vous acceptez le risque actions et gérez vous-même</td>
          </tr>
          <tr>
            <td>
              <strong>PER d'entreprise et PEE</strong>
            </td>
            <td>Abondement de l'employeur ; frais de tenue de compte pris en charge</td>
            <td>Gamme imposée ; dépend de votre entreprise</td>
            <td>Votre employeur abonde vos versements</td>
          </tr>
          <tr>
            <td>
              <strong>Compte-titres ordinaire</strong>
            </td>
            <td>Univers le plus large, aucune contrainte de blocage</td>
            <td>Fiscalité la moins favorable</td>
            <td>Vous visez des titres ou fonds introuvables ailleurs</td>
          </tr>
          <tr>
            <td>
              <strong>SCPI labellisées ISR</strong>
            </td>
            <td>Revenus immobiliers potentiels, sans gestion locative</td>
            <td>
              Frais de souscription élevés, liquidité non garantie, risque de perte en capital
            </td>
            <td>Vous cherchez une diversification immobilière de long terme</td>
          </tr>
          <tr>
            <td>
              <strong>Livrets et produits solidaires</strong>
            </td>
            <td>Capital disponible, utilité sociale directe</td>
            <td>Rendement modeste ; ils ne suffisent pas à préparer une retraite</td>
            <td>Vous constituez d'abord votre épargne de précaution</td>
          </tr>
        </tbody>
      </table>
      <p>
        Pour situer ces enveloppes les unes par rapport aux autres,{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          notre comparatif des enveloppes éthiques
        </LienArticle>{" "}
        donne la vue d'ensemble, et{" "}
        <LienArticle slug="per-vs-assurance-vie-isr">
          le face-à-face entre PER et assurance vie ISR
        </LienArticle>{" "}
        traite l'hésitation la plus courante. Beaucoup d'épargnants finissent par détenir les deux :
        l'assurance vie pour la souplesse, le PER pour la part d'épargne qu'ils sont certains de ne
        pas toucher avant la retraite.
      </p>

      <h3>Dans quels cas vaut-il mieux ne pas souscrire de PER ?</h3>
      <ul>
        <li>
          <strong>Vous êtes non imposable ou dans la tranche à 11 %.</strong> L'avantage d'entrée
          est faible ou nul, et vous risquez d'être imposé à la sortie dans une tranche égale ou
          supérieure.
        </li>
        <li>
          <strong>Vous n'avez pas d'épargne de précaution.</strong> Bloquer votre seule épargne est
          une source de difficultés au premier imprévu.
        </li>
        <li>
          <strong>Vous avez un projet à moyen terme</strong> autre que l'achat de votre résidence
          principale : création d'entreprise, études des enfants, travaux.
        </li>
        <li>
          <strong>Vous avez 70 ans ou plus.</strong> Les nouveaux versements ne sont plus
          déductibles depuis 2026.
        </li>
        <li>
          <strong>Vous prévoyez des revenus plus élevés à la retraite qu'aujourd'hui</strong>, par
          exemple en début de carrière ou en année de faibles revenus.
        </li>
        <li>
          <strong>La transmission est votre objectif principal.</strong> L'assurance vie obéit à des
          règles souvent plus favorables lorsque les versements sont faits avant 70 ans.
        </li>
      </ul>

      <h2>Quelles sont les offres du marché, et qui les distribue ?</h2>
      <p>
        Cinq familles d'acteurs proposent des PER donnant accès à des supports responsables. Aucune
        n'est meilleure par nature : chacune a une logique économique qu'il vaut mieux connaître
        avant de pousser la porte.
      </p>
      <table>
        <thead>
          <tr>
            <th>Type d'acteur</th>
            <th>Ce que vous y trouvez en général</th>
            <th>Avantages</th>
            <th>Limites</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Banques et réseaux d'assureurs</strong>
            </td>
            <td>Un contrat maison, une gamme centrée sur les fonds du groupe</td>
            <td>Proximité, interlocuteur connu, tout au même endroit</td>
            <td>Gamme souvent étroite, frais sur versements fréquents, peu de comparaison</td>
          </tr>
          <tr>
            <td>
              <strong>Mutuelles et acteurs de l'économie sociale</strong>
            </td>
            <td>
              Contrats à gouvernance mutualiste, parfois construits autour de fonds labellisés
            </td>
            <td>Cohérence d'ensemble, politique d'investissement souvent documentée</td>
            <td>Gamme parfois réduite, outils en ligne inégaux</td>
          </tr>
          <tr>
            <td>
              <strong>Courtiers en ligne et jeunes sociétés spécialisées</strong>
            </td>
            <td>Souscription à distance, gestion pilotée thématique, fonds indiciels</td>
            <td>Frais sur versements souvent nuls, grilles fréquemment publiées</td>
            <td>Peu ou pas de conseil individualisé ; frais de mandat à additionner</td>
          </tr>
          <tr>
            <td>
              <strong>Conseillers en gestion de patrimoine et courtiers</strong>
            </td>
            <td>
              Plusieurs contrats de plusieurs assureurs, gamme large, gestion libre conseillée
            </td>
            <td>Comparaison entre contrats, prise en compte de l'ensemble du patrimoine</td>
            <td>Rémunération à faire préciser : honoraires, commissions ou les deux</td>
          </tr>
          <tr>
            <td>
              <strong>Gestionnaires d'épargne salariale</strong>
            </td>
            <td>PER d'entreprise, accessibles par votre employeur</td>
            <td>Abondement, frais pris en charge pendant que vous êtes salarié</td>
            <td>Vous ne choisissez ni le gestionnaire ni la gamme</td>
          </tr>
        </tbody>
      </table>
      <p>
        Nous ne citons volontairement aucun contrat dans ce guide : les gammes et les tarifs
        changent plus vite qu'un article, et un nom sans vérification datée ne vous protégerait de
        rien. Les documents à demander, eux, ne changent pas. Quel que soit l'acteur, posez la
        question de sa rémunération : la réglementation l'oblige à vous répondre, et notre article
        sur{" "}
        <LienArticle slug="frais-conseiller-gestion-patrimoine-independant">
          le coût d'un conseiller en gestion de patrimoine
        </LienArticle>{" "}
        vous aide à lire sa réponse.
      </p>

      <h2>Combien coûte réellement un PER ISR ?</h2>
      <p>
        Aucun barème légal ne plafonne les frais d'un PER, à l'exception des frais de transfert.
        Depuis 2022, en revanche, les distributeurs doivent publier pour chaque contrat un tableau
        standardisé qui récapitule les frais par catégorie de supports. C'est le document à
        rechercher en premier sur le site du gestionnaire : il permet de comparer deux contrats sur
        la même base.
      </p>
      <table>
        <thead>
          <tr>
            <th>Nature des frais</th>
            <th>Quand sont-ils prélevés ?</th>
            <th>Ordre de grandeur couramment rencontré</th>
            <th>Où les lire</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Frais sur versements</strong>
            </td>
            <td>À chaque versement</td>
            <td>De 0 % à quelques pour cent, souvent négociables</td>
            <td>Notice, tableau standardisé</td>
          </tr>
          <tr>
            <td>
              <strong>Frais de gestion du contrat</strong>
            </td>
            <td>Chaque année, sur l'encours</td>
            <td>Autour de 0,5 % à 1 % sur les unités de compte ; taux propre au fonds en euros</td>
            <td>Notice, tableau standardisé</td>
          </tr>
          <tr>
            <td>
              <strong>Frais courants des supports</strong>
            </td>
            <td>Chaque année, dans la valeur de la part</td>
            <td>
              De quelques dixièmes de point pour un fonds indiciel à 2 % ou davantage pour un fonds
              actif ou non coté
            </td>
            <td>Document d'informations clés de chaque fonds</td>
          </tr>
          <tr>
            <td>
              <strong>Frais de gestion pilotée</strong>
            </td>
            <td>Chaque année, selon le contrat</td>
            <td>De 0 à quelques dixièmes de point</td>
            <td>Notice, convention de mandat</td>
          </tr>
          <tr>
            <td>
              <strong>Frais d'arbitrage</strong>
            </td>
            <td>À chaque changement de support en gestion libre</td>
            <td>Gratuits ou forfaitaires selon les contrats</td>
            <td>Notice</td>
          </tr>
          <tr>
            <td>
              <strong>Frais de transfert</strong>
            </td>
            <td>Au départ vers un autre PER</td>
            <td>1 % au maximum, nuls après cinq ans (plafond légal)</td>
            <td>Notice, article L224-6 du Code monétaire et financier</td>
          </tr>
          <tr>
            <td>
              <strong>Frais sur rente</strong>
            </td>
            <td>À chaque versement de la rente</td>
            <td>Variables, à faire préciser</td>
            <td>Notice, conditions de la rente</td>
          </tr>
        </tbody>
      </table>
      <p>
        Ces ordres de grandeur sont donnés pour vous aider à situer une proposition. Ils ne valent
        pas relevé de marché et doivent être vérifiés dans les documents de chaque contrat.
      </p>
      <p>
        Pour mesurer ce que le cumul représente, prenons trois contrats entièrement fictifs et un
        versement unique de 10 000 € laissé vingt ans. Nous retenons un rendement brut de 4 % par
        an, identique pour les trois : ce chiffre est une convention de calcul, choisie pour isoler
        l'effet des frais, et non une prévision. Les hypothèses de rendement et de durée sont
        fournies à titre illustratif ; elles ne constituent pas une garantie de performance. La
        fiscalité n'est pas prise en compte.
      </p>
      <table>
        <thead>
          <tr>
            <th>Hypothèse fictive</th>
            <th>Contrat A</th>
            <th>Contrat B</th>
            <th>Contrat C</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Frais sur versement</strong>
            </td>
            <td>0 %</td>
            <td>2 %</td>
            <td>4 %</td>
          </tr>
          <tr>
            <td>
              <strong>Frais annuels cumulés</strong> (contrat, supports, mandat)
            </td>
            <td>0,9 %</td>
            <td>1,8 %</td>
            <td>2,8 %</td>
          </tr>
          <tr>
            <td>
              <strong>Somme réellement investie</strong>
            </td>
            <td>10 000 €</td>
            <td>9 800 €</td>
            <td>9 600 €</td>
          </tr>
          <tr>
            <td>
              <strong>Rendement net annuel retenu</strong>
            </td>
            <td>3,1 %</td>
            <td>2,2 %</td>
            <td>1,2 %</td>
          </tr>
          <tr>
            <td>
              <strong>Épargne après 20 ans</strong> (arrondie)
            </td>
            <td>environ 18 400 €</td>
            <td>environ 15 100 €</td>
            <td>environ 12 200 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        À rendement brut identique, l'écart entre le contrat A et le contrat C dépasse 6 000 € pour
        10 000 € versés. Le caractère responsable des supports n'y est pour rien : un contrat peut
        être labellisé et peu coûteux, ou classique et cher. Deux habitudes en découlent. Comparez
        toujours le total, jamais une ligne isolée. Et demandez-vous ce que chaque couche de frais
        rémunère : un fonds géré activement, qui vote en assemblée générale et dialogue avec les
        entreprises, ne rend pas le même service qu'un fonds indiciel, et notre article{" "}
        <LienArticle slug="etf-isr-ou-fonds-isr-actif-lequel-choisir">
          ETF ISR ou fonds ISR actif
        </LienArticle>{" "}
        vous aide à décider lequel mérite sa place dans votre plan. Pour tester vos propres
        hypothèses, le <a href="/outils/per-isr">simulateur PER responsable</a> du site donne des
        ordres de grandeur illustratifs.
      </p>

      <h2>Comment souscrire un PER ISR : étapes, documents et délais</h2>
      <p>
        La souscription suit six étapes. Les quatre premières se font avant toute signature, et ce
        sont elles qui déterminent la qualité de votre choix.
      </p>
      <ol>
        <li>
          <strong>Relever votre plafond.</strong> Il figure sur votre dernier avis d'imposition, à
          la rubrique « plafond épargne retraite ». Pour les versements de 2026, il est égal à 10 %
          des revenus professionnels de 2025, avec un minimum de 4 710 € et un maximum de 37 680 €
          pour un salarié (calculés sur le plafond de la sécurité sociale de 2025 ;
          service-public.gouv.fr affiche un maximum de 38 448 €, qui correspond au plafond de 2026 :
          c'est votre avis d'imposition qui fait foi) ; les indépendants disposent d'un mode de
          calcul spécifique, plus élevé. Les plafonds non utilisés des années précédentes s'y
          ajoutent, et les couples soumis à imposition commune peuvent mutualiser les leurs.
        </li>
        <li>
          <strong>Présélectionner deux ou trois contrats</strong> et réunir pour chacun la notice,
          le tableau standardisé des frais, la liste des supports et la grille de gestion pilotée.
        </li>
        <li>
          <strong>Remplir la grille de comparaison</strong> ligne à ligne. Une case que le
          gestionnaire ne sait pas renseigner est une information.
        </li>
        <li>
          <strong>Répondre au questionnaire de l'intermédiaire.</strong> Il porte sur votre
          situation, vos connaissances, votre tolérance au risque et, depuis 2022, vos préférences
          de durabilité. Répondez précisément : c'est sur cette base que la proposition doit être
          construite. Notre article sur{" "}
          <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
            le questionnaire de durabilité
          </LienArticle>{" "}
          explique comment formuler vos exigences, et la démarche est la même pour un PER.
        </li>
        <li>
          <strong>Signer et effectuer le premier versement.</strong> Vous choisissez à ce moment le
          mode de gestion, la répartition, la clause bénéficiaire et, pour chaque versement, la
          déduction ou la renonciation à la déduction.
        </li>
        <li>
          <strong>Contrôler l'exécution.</strong> À réception des conditions particulières, vérifiez
          que les supports et le mode de gestion correspondent à ce que vous avez demandé.
        </li>
      </ol>
      <p>
        Sur le report des plafonds, une précision s'impose. La loi de finances pour 2026 a porté de
        trois à cinq ans la durée pendant laquelle un plafond non utilisé peut être reporté. D'après{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        , cet allongement vaut pour les plafonds constitués à partir de 2026 ; la part non utilisée
        de 2024 reste utilisable jusqu'en 2027, celle de 2025 jusqu'en 2028. Si vous comptez sur
        d'anciens plafonds pour un versement important, faites confirmer le montant disponible par
        votre avis d'imposition ou par votre centre des finances publiques.
      </p>

      <h3>Quels documents préparer ?</h3>
      <ul>
        <li>Une pièce d'identité en cours de validité.</li>
        <li>Un justificatif de domicile récent.</li>
        <li>Un relevé d'identité bancaire à votre nom.</li>
        <li>Votre dernier avis d'imposition, pour le plafond et la tranche marginale.</li>
        <li>
          Un justificatif de l'origine des fonds pour un versement important, au titre de la lutte
          contre le blanchiment.
        </li>
        <li>L'identité précise des bénéficiaires que vous souhaitez désigner.</li>
        <li>Le relevé de vos contrats de retraite existants, si un transfert est envisagé.</li>
      </ul>

      <h3>Quels délais prévoir ?</h3>
      <p>
        La signature elle-même prend de quelques minutes en ligne à un ou deux rendez-vous avec un
        conseiller. L'enregistrement du contrat et l'investissement du premier versement demandent
        ensuite de quelques jours à quelques semaines selon le gestionnaire ; faites-vous confirmer
        ce délai par écrit. Deux échéances méritent votre attention. Pour être déductible des
        revenus d'une année, un versement doit être pris en compte avant le 31 décembre, et de
        nombreux gestionnaires fixent leur propre date limite courant décembre. Pour un transfert
        depuis un autre PER, le gestionnaire d'origine dispose de deux mois à compter de la
        réception de la demande complète, d'après{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F36526/0"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        .
      </p>

      <h3>Peut-on renoncer après avoir signé ?</h3>
      <p>
        Pour un PER souscrit sous forme de contrat d'assurance, vous disposez du délai de
        renonciation prévu par le Code des assurances : 30 jours calendaires à compter du moment où
        vous êtes informé que le contrat est conclu. La renonciation se fait par lettre recommandée
        ou envoi recommandé électronique, selon le modèle figurant dans la notice, et l'assureur
        doit restituer les sommes versées. Pour un PER compte-titres, ce délai n'existe pas sous
        cette forme ; un droit de rétractation peut s'appliquer en cas de démarchage ou de vente à
        distance, à vérifier dans les conditions du contrat. Une fois le délai passé, il reste le
        transfert, que la loi a voulu simple et peu coûteux.
      </p>

      <h3>Faut-il déduire ses versements ou y renoncer ?</h3>
      <p>
        À chaque versement, vous pouvez renoncer à la déduction. Vous ne bénéficiez alors d'aucune
        économie d'impôt à l'entrée, mais la part du capital correspondant à ces versements sera
        exonérée d'impôt sur le revenu à la sortie ; seuls les gains seront taxés. Ce choix est
        irrévocable pour le versement concerné. Il peut avoir du sens pour un épargnant peu imposé
        qui tient malgré tout au cadre du PER.
      </p>

      <h3>Que faut-il faire une fois le contrat ouvert ?</h3>
      <p>
        Un PER responsable ne le reste pas tout seul. Prévoyez un point par an, d'une demi-heure,
        autour de quatre vérifications : les fonds de votre plan portent-ils toujours le label ou la
        classification annoncés ; la grille de gestion pilotée a-t-elle été modifiée ; les frais
        prélevés correspondent-ils au relevé annuel ; votre clause bénéficiaire est-elle toujours à
        jour. Le relevé annuel que le gestionnaire vous adresse contient l'essentiel de ces
        informations. Si les réponses se dégradent d'une année sur l'autre, le transfert reste
        ouvert.
      </p>

      <h2>Quels sont les risques d'un PER ISR ?</h2>
      <p>
        Les risques sont ceux de tout PER, auxquels s'ajoutent deux points propres à l'approche
        responsable.
      </p>
      <ul>
        <li>
          <strong>Le risque de perte en capital.</strong> Les unités de compte ne sont pas garanties
          : leur valeur varie à la hausse comme à la baisse. Seul le fonds en euros bénéficie d'une
          garantie de l'assureur. L'
          <a
            href="https://www.amf-france.org/fr/espace-epargnants/actualites-mises-en-garde/plan-depargne-retraite-comprendre-la-gestion-pilotee-horizon"
            target="_blank"
            rel="noreferrer"
          >
            AMF rappelle
          </a>{" "}
          que la gestion pilotée ne garantit pas non plus le capital.
        </li>
        <li>
          <strong>L'indisponibilité.</strong> Hors cas légaux de déblocage, vous ne récupérez rien
          avant la retraite.
        </li>
        <li>
          <strong>Le risque fiscal.</strong> Les règles changent : en 2026, la déduction a été
          supprimée après 70 ans et les prélèvements sociaux sur les gains sont passés à 18,6 %.
          Vous vous engagez pour plusieurs décennies sur une fiscalité de sortie que personne ne
          connaît.
        </li>
        <li>
          <strong>Le risque de concentration.</strong> Un portefeuille thématique, centré sur la
          transition énergétique par exemple, est moins diversifié qu'un portefeuille généraliste et
          peut connaître des variations plus marquées.
        </li>
        <li>
          <strong>Le risque d'écart entre la promesse et le contenu.</strong> Les labels et les
          classifications évoluent ; un fonds peut perdre son label ou être reclassé. D'où l'intérêt
          d'un point annuel.
        </li>
        <li>
          <strong>Le risque de liquidité</strong> sur les supports immobiliers et non cotés, dont la
          revente peut être différée.
        </li>
      </ul>

      <h2>Où demander un avis avant de souscrire ?</h2>
      <p>
        Trois possibilités s'offrent à vous, et elles ne s'excluent pas. Vous pouvez faire le
        travail seul, avec les documents publics et la grille de comparaison : c'est tout à fait
        faisable pour une gestion pilotée simple. Vous pouvez interroger le conseiller de votre
        banque, en gardant à l'esprit qu'il ne vous présentera en général que le contrat de son
        établissement. Vous pouvez enfin consulter un intermédiaire qui compare plusieurs contrats.
        Dans ce cas, vérifiez son immatriculation sur le registre de l'
        <a href="https://www.orias.fr/" target="_blank" rel="noreferrer">
          Orias
        </a>
        , demandez-lui comment il est rémunéré et combien de contrats il a réellement comparés pour
        vous. Notre article{" "}
        <LienArticle slug="comment-choisir-conseiller-investissement-ethique-questions">
          comment choisir un conseiller en investissement éthique
        </LienArticle>{" "}
        liste les questions à lui poser.
      </p>
      <p>
        Quel que soit l'interlocuteur, apportez les mêmes pièces : votre avis d'imposition, le
        relevé de vos contrats existants, et la liste de ce que vous refusez de financer. Un avis
        sérieux commence par vos documents, pas par une brochure.
      </p>

      <h2>Vos questions sur l'achat d'un PER ISR</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Un PER ISR se choisit comme on signe un engagement de vingt ans</h2>
      <p>
        L'essentiel tient en quelques lignes. Le « PER ISR » n'existe pas en droit : il existe des
        PER, et des supports plus ou moins responsables à l'intérieur. Le bon contrat est celui dont
        la gestion réellement appliquée correspond à vos exigences, dont les frais cumulés restent
        raisonnables et dont vous pouvez sortir par transfert sans difficulté. Et le PER lui-même
        n'est le bon outil que si votre imposition, votre horizon et votre épargne disponible s'y
        prêtent.
      </p>
      <p>
        Ne rien vérifier a un prix, qui ne se voit pas tout de suite. Ce sont des frais prélevés
        année après année sur une épargne que vous ne pouvez pas retirer, et un argent qui finance
        pendant des décennies des activités que vous n'avez pas choisies. À l'inverse, souscrire
        trop vite pour profiter d'une déduction de fin d'année expose aux mêmes regrets.
      </p>
      <p>
        La suite logique dépend de votre avancement. Si vous hésitez encore sur l'enveloppe, lisez{" "}
        <LienArticle slug="per-vs-assurance-vie-isr">PER ou assurance vie ISR</LienArticle>. Si
        l'enveloppe est choisie, remplissez la grille des{" "}
        <LienArticle slug="quel-per-choisir-investir-ethique-criteres">
          sept critères de comparaison
        </LienArticle>{" "}
        pour deux contrats. Si le contrat est choisi, relisez la liste de contrôle de ce guide avant
        de signer.
      </p>
      <p>
        EXP Capital, mandataire d'intermédiaire d'assurance immatriculé à l'Orias sous le n°
        25005915, accompagne des épargnants dans ce type de choix. Si vous souhaitez faire relire
        une proposition ou comparer des contrats à partir de vos propres documents, vous pouvez{" "}
        <a href="/contact">prendre rendez-vous</a> ; les conditions d'intervention du cabinet sont
        détaillées sur la page <a href="/tarifs">tarifs</a>.
      </p>
    </>
  );
}
