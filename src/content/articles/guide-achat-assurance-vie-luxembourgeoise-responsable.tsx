import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "guide-achat-assurance-vie-luxembourgeoise-responsable",
  title: "Assurance vie luxembourgeoise responsable : le guide d'achat",
  excerpt:
    "Comment choisir, quel contrat selon votre profil, différences avec un contrat français, alternatives, frais, seuils d'accès et étapes de souscription : le guide d'achat complet.",
  readingTime: "28 min",
  category: "Enveloppes",
  date: "2026-12-22",
  tags: [
    "guide d'achat",
    "assurance vie luxembourgeoise",
    "fonds interne dédié",
    "triangle de sécurité",
    "investissement responsable",
    "ISR",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Quel est le montant minimum pour ouvrir une assurance vie luxembourgeoise ?",
      a: "La réglementation luxembourgeoise ne fixe aucun minimum pour un contrat investi en fonds externes. Elle impose en revanche 125 000 € de prime à la souscription pour un fonds interne dédié. En pratique, chaque assureur et chaque distributeur fixe son propre minimum commercial, souvent compris entre 50 000 € et 250 000 € selon les offres publiées, parfois davantage. Demandez ce minimum par écrit avant de constituer un dossier.",
    },
    {
      q: "Paie-t-on moins d'impôts avec une assurance vie luxembourgeoise ?",
      a: "Non, pas si vous êtes résident fiscal français. Le Luxembourg ne prélève rien sur les gains des non-résidents, et la fiscalité française de l'assurance vie s'applique en totalité, pour les rachats comme pour la transmission. Vous devez en plus déclarer le contrat chaque année avec le formulaire 3916. L'avantage fiscal n'existe que dans un cas particulier : celui d'un départ à l'étranger, où le contrat s'adapte plus facilement à la fiscalité du nouveau pays de résidence.",
    },
    {
      q: "Le triangle de sécurité garantit-il mon capital ?",
      a: "Non. Le triangle de sécurité et le super-privilège vous protègent en cas de défaillance de la compagnie d'assurance : vos actifs sont séparés de son patrimoine et vous êtes créancier de premier rang sur ces actifs. Ils ne protègent pas contre la baisse des marchés. Un contrat luxembourgeois investi en unités de compte présente le même risque de perte en capital qu'un contrat français.",
    },
    {
      q: "Une assurance vie luxembourgeoise est-elle plus « éthique » qu'un contrat français ?",
      a: "Non, pas par nature. Le caractère responsable d'un contrat dépend des supports qu'il contient, pas du pays où il est souscrit. Le contrat luxembourgeois apporte deux moyens supplémentaires : un choix de fonds plus large et, à partir de 125 000 €, un fonds interne dédié dont la politique d'investissement peut reprendre vos exclusions par écrit. Sans cette exigence écrite, il contient les mêmes fonds qu'ailleurs.",
    },
    {
      q: "Peut-on transférer une assurance vie française vers le Luxembourg ?",
      a: "Non. Il n'existe pas de transfert d'un assureur à un autre. Il faut racheter le contrat français, ce qui déclenche l'imposition des gains et fait perdre l'ancienneté fiscale, puis souscrire un nouveau contrat au Luxembourg. Pour un contrat de plus de huit ans, ce calcul mérite d'être posé noir sur blanc avant toute décision.",
    },
    {
      q: "Peut-on récupérer son argent facilement ?",
      a: "Oui, par rachat partiel ou total, comme sur un contrat français. Les délais dépendent de l'assureur, de la banque dépositaire et surtout de la liquidité des supports : un fonds coté se vend en quelques jours, un fonds non coté ou immobilier peut demander beaucoup plus de temps. Un rachat qui fait passer un contrat dédié sous 125 000 € entraîne son reclassement : le fonds dédié ne peut plus être maintenu.",
    },
    {
      q: "Que se passe-t-il si je pars vivre à l'étranger ?",
      a: "C'est l'un des vrais atouts du contrat luxembourgeois : il est conçu pour suivre son souscripteur. Les assureurs luxembourgeois adaptent en général le contrat aux règles du nouveau pays de résidence, alors qu'un contrat français reste pensé pour un résident français. La fiscalité applicable dépend alors du pays d'accueil et de la convention fiscale : une étude préalable avec un fiscaliste est indispensable.",
    },
    {
      q: "Faut-il passer par un conseiller pour souscrire ?",
      a: "Dans la pratique, oui : les assureurs luxembourgeois ne vendent presque jamais en direct aux particuliers. La souscription passe par un intermédiaire, qu'il s'agisse d'une banque privée, d'un courtier, d'un conseiller en gestion de patrimoine ou d'une plateforme en ligne. Vérifiez son immatriculation sur orias.fr et demandez-lui par écrit comment il est rémunéré sur le contrat.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> une assurance vie luxembourgeoise ne se justifie, pour un
          épargnant responsable résidant en France, que dans trois cas : vous voulez un fonds
          interne dédié qui applique vos propres exclusions par écrit (125 000 € de prime au
          minimum), vous placez chez un même assureur des sommes très supérieures aux 70 000 €
          couverts par la garantie française, ou vous prévoyez de vivre à l'étranger. La fiscalité
          est la même que celle d'un contrat français, et le contrat n'est pas plus « éthique » par
          nature : tout dépend des supports et de ce qui est écrit dans la politique
          d'investissement. Le bon contrat se choisit dans cet ordre : votre cahier des charges
          durable, le type de support (fonds externes, fonds dédié, fonds d'assurance spécialisé),
          le coût total couche par couche, puis l'assureur, la banque dépositaire et le
          gestionnaire. En dessous de 125 000 € environ, un bon contrat français fait presque
          toujours aussi bien, pour moins cher.
        </p>
      </div>

      <p>
        Vous avez vendu un bien, cédé une entreprise, reçu une succession, ou simplement accumulé
        une épargne qui dépasse ce qu'un contrat grand public sait traiter. Depuis, on vous parle de
        Luxembourg. Le banquier privé évoque le « triangle de sécurité », le courtier le «
        super-privilège », un ami la loi Sapin 2. Vous, vous avez deux questions plus simples :
        est-ce que ce contrat vaut ce qu'il coûte, et est-ce qu'il permet enfin d'obtenir un
        portefeuille conforme à vos convictions, pas seulement une étiquette verte sur une brochure
        ?
      </p>
      <p>
        L'inquiétude est fondée. Sur ces montants, une erreur coûte cher : un point de frais en trop
        sur 300 000 €, c'est 3 000 € par an. Et les comparatifs que l'on trouve en ligne sont le
        plus souvent publiés par ceux qui vendent ces contrats.
      </p>
      <p>
        Une assurance vie luxembourgeoise est un contrat d'assurance vie souscrit auprès d'une
        compagnie établie au Luxembourg, que les résidents français peuvent ouvrir depuis la France.
        Elle fonctionne comme un contrat français (versements, supports, rachats, clause
        bénéficiaire), avec une protection des actifs différente et des supports sur mesure. Ce
        guide est écrit pour la décision d'achat : comment choisir, quel contrat pour quel profil,
        ce qui le distingue d'un contrat français, ce qu'il coûte, par quoi le remplacer, et comment
        souscrire. Pour comprendre d'abord le mécanisme, lisez notre article de fond sur{" "}
        <LienArticle slug="assurance-vie-luxembourgeoise-investissement-responsable">
          les atouts et les limites de l'assurance vie luxembourgeoise pour l'ISR
        </LienArticle>
        . Rien de ce qui suit n'est un conseil personnalisé.
      </p>

      <h2>Qu'achète-t-on exactement avec une assurance vie luxembourgeoise ?</h2>
      <p>
        On achète une enveloppe, pas un placement. La distinction commande tout le reste du guide.
        L'enveloppe, c'est le contrat : son droit, sa protection, ses frais, sa fiscalité. Le
        contenu, ce sont les supports dans lesquels votre argent est investi. Votre exigence
        responsable se joue dans le contenu. Le Luxembourg n'améliore pas ce contenu à votre place ;
        il vous donne des moyens supplémentaires pour le définir.
      </p>

      <h3>La libre prestation de services : souscrire au Luxembourg depuis la France</h3>
      <p>
        Les assureurs luxembourgeois vendent leurs contrats aux résidents français en libre
        prestation de services (LPS), le régime européen qui permet à un assureur agréé dans un État
        membre de couvrir des clients dans un autre sans y être établi. Deux conséquences pratiques,
        rarement expliquées. La surveillance financière de l'assureur relève du régulateur
        luxembourgeois, le Commissariat aux Assurances (CAA). Le contrat lui-même est, pour un
        souscripteur qui réside en France, soumis au droit français du contrat d'assurance : la
        clause bénéficiaire, le délai de renonciation de 30 jours et la fiscalité suivent les règles
        françaises. Vérifiez la mention du droit applicable dans les conditions générales ; elle
        doit y figurer.
      </p>

      <h3>Le triangle de sécurité et le super-privilège</h3>
      <p>
        Le triangle de sécurité désigne une organisation à trois acteurs. L'assureur doit déposer
        les actifs qui représentent ses engagements envers ses clients auprès d'une banque
        dépositaire agréée par le CAA. Ces actifs sont séparés du patrimoine propre de la compagnie.
        Le régulateur contrôle l'ensemble et peut bloquer les comptes en cas de difficulté. S'y
        ajoute le super-privilège, prévu par la{" "}
        <a
          href="https://legilux.public.lu/eli/etat/leg/loi/2015/12/07/n1/jo"
          target="_blank"
          rel="noreferrer"
        >
          loi luxembourgeoise du 7 décembre 2015 sur le secteur des assurances
        </a>{" "}
        (article 118) : si l'assureur fait faillite, les souscripteurs sont créanciers de premier
        rang sur ces actifs, avant tous les autres créanciers.
      </p>
      <p>
        En France, la protection passe par un autre mécanisme : le Fonds de garantie des assurances
        de personnes indemnise{" "}
        <a href="https://www.fgap.fr/?page_id=69" target="_blank" rel="noreferrer">
          jusqu'à 70 000 € par assuré et par compagnie
        </a>
        . Le Luxembourg n'a pas de fonds de garantie de ce type. Sa protection n'a pas de plafond,
        mais elle n'est pas absolue. Trois limites sont à connaître avant de signer.
      </p>
      <ul>
        <li>
          <strong>Le privilège est collectif.</strong> Il porte sur l'ensemble des actifs
          représentatifs des engagements de l'assureur, pas sur « votre » ligne de titres. Si ces
          actifs ne suffisaient pas à couvrir tous les souscripteurs, la perte serait partagée entre
          eux.
        </li>
        <li>
          <strong>Les liquidités sont le point faible.</strong> Les titres conservés par la banque
          dépositaire restent séparés de son bilan. Les espèces déposées chez elle sont, comme tout
          dépôt bancaire, exposées à sa propre défaillance. Un contrat qui garde durablement
          beaucoup de liquidités mérite une question précise à l'assureur sur ce point.
        </li>
        <li>
          <strong>Le fonds en euros obéit à une autre logique.</strong> Les fonds en euros proposés
          dans les contrats luxembourgeois sont souvent réassurés auprès d'un assureur français du
          même groupe. La sécurité dépend alors aussi de ce réassureur.
        </li>
      </ul>
      <p>
        Et une limite plus générale : cette protection concerne la défaillance de l'assureur, pas la
        valeur de vos supports. Les unités de compte présentent un risque de perte en capital, au
        Luxembourg comme en France.
      </p>

      <h3>Les quatre types de supports, du prêt-à-porter au sur-mesure</h3>
      <p>
        C'est ici que le contrat luxembourgeois se distingue vraiment. La réglementation, fixée
        depuis le 1er février 2026 par la{" "}
        <a
          href="https://www.caa.lu/uploads/documents/files/LC26-1_FR.pdf"
          target="_blank"
          rel="noreferrer"
        >
          lettre circulaire 26/1 du Commissariat aux Assurances
        </a>{" "}
        pour les nouveaux contrats, prévoit quatre familles de supports.
      </p>
      <table>
        <thead>
          <tr>
            <th>Support</th>
            <th>Qui décide des investissements ?</th>
            <th>Seuil réglementaire</th>
            <th>Intérêt pour une démarche responsable</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Fonds externes</strong> (fonds et ETF du marché)
            </td>
            <td>Vous, ou un gestionnaire en gestion pilotée</td>
            <td>Aucun</td>
            <td>
              Choix plus large qu'en France de fonds labellisés ou classés SFDR Article 8 et 9
            </td>
          </tr>
          <tr>
            <td>
              <strong>Fonds interne collectif</strong> (FIC)
            </td>
            <td>L'assureur ou un gestionnaire, pour plusieurs clients</td>
            <td>Selon le type du fonds (N, A, B, C ou D)</td>
            <td>Une politique commune, à lire comme celle d'un fonds classique</td>
          </tr>
          <tr>
            <td>
              <strong>Fonds interne dédié</strong> (FID)
            </td>
            <td>Un gestionnaire unique, sous mandat, pour votre seul contrat</td>
            <td>125 000 € de prime à la souscription</td>
            <td>
              Vos exclusions et vos critères écrits dans la politique d'investissement, que le
              gestionnaire doit respecter
            </td>
          </tr>
          <tr>
            <td>
              <strong>Fonds d'assurance spécialisé</strong> (FAS)
            </td>
            <td>Vous, actif par actif, sans gestionnaire</td>
            <td>Aucune condition de prime ou de fortune dans la circulaire</td>
            <td>
              Titres en direct que vous avez vous-même vérifiés (obligations vertes, ETF, actions)
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Un même contrat peut combiner ces supports : une poche en fonds dédié sous mandat, une poche
        en fonds externes que vous arbitrez vous-même. Les assureurs appliquent leurs propres
        minimums à chaque support, en général plus élevés que ceux de la circulaire.
      </p>

      <h2>À partir de quel montant peut-on souscrire une assurance vie luxembourgeoise ?</h2>
      <p>
        Il existe deux séries de seuils, et on les confond souvent : ceux de la réglementation et
        ceux des assureurs.
      </p>
      <p>
        <strong>Les seuils réglementaires.</strong> La lettre circulaire 26/1 classe les
        souscripteurs en cinq catégories, selon la prime investie chez l'assureur et la fortune
        mobilière déclarée. Cette fortune comprend vos instruments financiers, vos dépôts bancaires
        et la valeur de vos contrats d'assurance vie, dettes déduites. L'immobilier n'en fait pas
        partie.
      </p>
      <table>
        <thead>
          <tr>
            <th>Catégorie</th>
            <th>Prime minimale chez l'assureur (tous contrats)</th>
            <th>Fortune mobilière déclarée</th>
            <th>Ce que la catégorie ouvre</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>N</strong> (par défaut)
            </td>
            <td>Aucune</td>
            <td>Aucune</td>
            <td>Fonds externes, fonds collectifs de type N, fonds d'assurance spécialisé</td>
          </tr>
          <tr>
            <td>
              <strong>A</strong>
            </td>
            <td>125 000 €</td>
            <td>250 000 € ou plus</td>
            <td>Fonds dédié de type A</td>
          </tr>
          <tr>
            <td>
              <strong>B</strong>
            </td>
            <td>250 000 €</td>
            <td>500 000 € ou plus</td>
            <td>Limites d'investissement élargies</td>
          </tr>
          <tr>
            <td>
              <strong>C</strong>
            </td>
            <td>250 000 €</td>
            <td>1 250 000 € ou plus</td>
            <td>Accès plus large aux actifs non cotés</td>
          </tr>
          <tr>
            <td>
              <strong>D</strong>
            </td>
            <td>1 000 000 €</td>
            <td>2 500 000 € ou plus</td>
            <td>Contraintes d'investissement les plus légères</td>
          </tr>
        </tbody>
      </table>
      <p>
        Plus la catégorie est élevée, plus le contrat peut détenir d'actifs risqués ou peu liquides.
        Ce n'est pas un grade à viser : vous pouvez toujours demander à être classé dans une
        catégorie inférieure, et c'est souvent raisonnable. Autre règle utile : un rachat partiel
        qui ramène un contrat dédié sous 125 000 € entraîne son reclassement, alors qu'une simple
        baisse des marchés n'a pas cet effet. Les contrats souscrits avant le 1er février 2026
        restent régis par l'ancienne circulaire 15/3.
      </p>
      <p>
        <strong>Les seuils commerciaux.</strong> Chaque assureur et chaque distributeur fixe son
        propre minimum. Les offres publiées en 2026 vont d'environ 50 000 € pour quelques contrats
        distribués en ligne à 250 000 € ou davantage pour les contrats de banque privée. Ces
        chiffres changent d'une offre à l'autre et d'une année à l'autre : demandez le minimum par
        écrit, pour le contrat et pour chaque support.
      </p>
      <p>
        <strong>Le seuil de bon sens.</strong> Pouvoir souscrire ne veut pas dire que c'est
        opportun. Si le contrat doit absorber la quasi-totalité de votre épargne financière, la
        diversification et l'épargne de précaution passent avant. Notre article{" "}
        <LienArticle slug="ou-placer-argent-facon-ethique-montant">
          où placer 50 000, 100 000 ou 300 000 € de façon éthique
        </LienArticle>{" "}
        raisonne palier par palier et vous aidera à situer votre montant.
      </p>

      <h2>
        Comment choisir une assurance vie luxembourgeoise pour investir de façon responsable ?
      </h2>
      <p>
        Dans l'ordre inverse de celui des plaquettes. Elles commencent par la sécurité et le
        prestige de la compagnie. Une décision solide commence par ce que vous voulez financer et ce
        que vous refusez de financer, puis descend vers le contrat. Sept critères, du plus
        déterminant au moins déterminant.
      </p>

      <h3>1. Votre cahier des charges durable, écrit avant le premier rendez-vous</h3>
      <p>
        Écrivez sur une page vos exclusions (secteurs, pratiques, seuils de chiffre d'affaires
        tolérés), vos préférences positives (climat, social, biodiversité, économie solidaire) et
        votre position sur l'engagement actionnarial. Ce document servira trois fois : pour répondre
        au questionnaire de préférences de durabilité, pour comparer les propositions, et pour
        rédiger la politique d'investissement d'un fonds dédié. Si vous hésitez entre exclure et
        rester actionnaire pour peser sur les entreprises, notre article{" "}
        <LienArticle slug="engagement-actionnarial-vs-exclusion">exclure ou engager</LienArticle>{" "}
        expose les deux raisonnements sans trancher à votre place.
      </p>

      <h3>2. Le type de support adapté à cette exigence</h3>
      <p>
        Si des fonds labellisés ou classés Article 9 répondent à vos critères, des fonds externes
        suffisent, et la question devient : un contrat français n'en propose-t-il pas autant ? Si
        vos exclusions sont plus strictes ou plus personnelles que celles des fonds du marché, le
        fonds dédié prend son sens. Si vous voulez choisir chaque titre vous-même, c'est le fonds
        d'assurance spécialisé. Ce choix détermine le montant nécessaire et la structure des frais.
      </p>

      <h3>3. Ce qui est écrit, et ce qui sera rendu compte</h3>
      <p>
        Une orientation « responsable » évoquée en rendez-vous n'engage personne. Dans un fonds
        dédié, demandez que la politique d'investissement annexée au contrat mentionne vos
        exclusions, la source de données utilisée pour les appliquer, et le reporting que vous
        recevrez : inventaire complet du portefeuille, au moins une fois par an, avec la
        classification SFDR et les labels des fonds détenus. Pour des fonds externes, demandez la
        liste des supports accessibles avec leur classification et leur label à jour. La méthode de
        contrôle est la même que pour n'importe quel fonds : nous la détaillons dans{" "}
        <LienArticle slug="reperer-greenwashing-fonds-vert-methode">
          notre méthode pour repérer le greenwashing d'un fonds « vert »
        </LienArticle>
        .
      </p>

      <h3>4. Le coût total, couche par couche</h3>
      <p>
        Un contrat luxembourgeois empile jusqu'à cinq niveaux de frais : entrée, gestion du contrat,
        gestion financière, banque dépositaire et transactions, frais internes des fonds. Aucun
        comparatif en ligne ne les additionne pour votre cas, parce qu'ils se négocient. Exigez un
        devis écrit qui les chiffre tous, en pourcentage et en euros par an. Nous y consacrons une
        section entière plus bas.
      </p>

      <h3>5. L'assureur, la banque dépositaire et le gestionnaire</h3>
      <p>
        Vous choisissez trois acteurs, pas un seul. Pour l'assureur : son groupe d'appartenance, sa
        solidité (rapport sur la solvabilité et la situation financière, publié chaque année), son
        ancienneté sur le marché français, la qualité de son espace client et de ses relevés. Pour
        la banque dépositaire : son identité, sa notation, et la façon dont les liquidités sont
        traitées. Pour le gestionnaire d'un fonds dédié : ses moyens d'analyse extra-financière, ses
        fournisseurs de données, sa politique de vote, et des exemples de reporting durable déjà
        remis à d'autres clients.
      </p>

      <h3>6. La liquidité et les conditions de sortie</h3>
      <p>
        Demandez les délais de rachat constatés, les éventuels frais de sortie, et la part d'actifs
        peu liquides prévue dans le portefeuille. Les fonds non cotés et immobiliers, où se logent
        certains fonds à impact, peuvent allonger fortement les délais.
      </p>

      <h3>7. Le service après la signature</h3>
      <p>
        Qui vous envoie chaque année les éléments nécessaires à votre déclaration de revenus ? Qui
        vous aide pour le formulaire 3916 ? Qui met à jour la clause bénéficiaire, et sous quel
        délai ? Sur un contrat destiné à durer vingt ans, ces questions pèsent plus lourd que le nom
        sur la brochure.
      </p>

      <div className="callout">
        <p>
          <strong>La liste de contrôle avant de signer.</strong> Vous devez pouvoir répondre « oui »
          à chaque ligne :
        </p>
        <ul>
          <li>J'ai écrit mes exclusions et mes préférences, et je les ai remises au conseiller.</li>
          <li>
            Je sais dans quelle catégorie de souscripteur (N, A, B, C ou D) je suis classé, et
            pourquoi.
          </li>
          <li>J'ai un devis écrit qui additionne tous les frais, en euros par an.</li>
          <li>J'ai comparé ce devis avec celui d'un contrat français équivalent.</li>
          <li>La politique d'investissement annexée reprend mes exclusions mot pour mot.</li>
          <li>Je connais le nom de la banque dépositaire et du gestionnaire.</li>
          <li>Je sais ce que je recevrai comme reporting, et à quelle fréquence.</li>
          <li>Je sais comment mon intermédiaire est rémunéré sur ce contrat.</li>
          <li>J'ai noté l'obligation de déclarer le contrat chaque année (formulaire 3916).</li>
        </ul>
      </div>

      <h3>Les six pièges les plus fréquents</h3>
      <ul>
        <li>
          <strong>Souscrire pour payer moins d'impôts.</strong> Pour un résident français, il n'y a
          aucun gain fiscal.
        </li>
        <li>
          <strong>Confondre sécurité du contrat et sécurité du capital.</strong> Le triangle de
          sécurité ne protège pas contre la baisse des marchés.
        </li>
        <li>
          <strong>Payer un fonds dédié pour y loger des fonds ordinaires.</strong> Si le mandat se
          contente d'acheter les fonds que tout le monde peut acheter, vous payez deux couches de
          gestion pour un résultat de série.
        </li>
        <li>
          <strong>Accepter une politique d'investissement vague.</strong> « Prise en compte de
          critères ESG » ne veut rien dire de vérifiable. Une exclusion se rédige avec un périmètre
          et un seuil.
        </li>
        <li>
          <strong>Racheter un contrat français ancien pour alimenter le nouveau.</strong> Vous
          perdez l'ancienneté fiscale et payez l'impôt sur les gains. Le calcul se fait avant.
        </li>
        <li>
          <strong>Demander la catégorie la plus élevée par principe.</strong> Elle autorise plus de
          risque et moins de liquidité ; elle n'apporte rien si votre portefeuille reste composé de
          fonds cotés.
        </li>
      </ul>

      <h2>
        Quelle est la meilleure assurance vie luxembourgeoise pour un investisseur responsable ?
      </h2>
      <p>
        Il n'y en a pas une, et tout classement qui en désigne une vous renseigne surtout sur son
        auteur. La raison est simple : les conditions d'un contrat luxembourgeois (frais, seuils,
        supports, gestionnaires) se négocient selon le montant et le distributeur. Deux clients du
        même assureur n'ont pas le même contrat. Le meilleur contrat est celui dont les
        caractéristiques correspondent à votre situation, et cela dépend de quatre choses : votre
        montant, le degré de personnalisation de vos critères, votre envie de gérer vous-même ou de
        déléguer, et vos projets de vie (transmission, départ à l'étranger).
      </p>
      <p>
        Nous ne publions pas de palmarès de contrats nommés. Nous sommes mandataire d'intermédiaire
        d'assurance : nous serions juge et partie, et un classement qui ignore les conditions
        négociées serait faux de toute façon. Les profils ci-dessous sont des cas types, donnés pour
        vous situer, pas des recommandations.
      </p>
      <table>
        <thead>
          <tr>
            <th>Votre situation</th>
            <th>Ce qui convient en général</th>
            <th>Point à surveiller</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Moins de 125 000 € à placer, critères couverts par des fonds labellisés</td>
            <td>Un contrat français bien fourni en fonds ISR</td>
            <td>Le Luxembourg n'apporterait que des frais et des formalités en plus</td>
          </tr>
          <tr>
            <td>125 000 à 250 000 €, envie de choisir soi-même parmi un large choix de fonds</td>
            <td>Contrat luxembourgeois en fonds externes, ou contrat français haut de gamme</td>
            <td>
              Comparer les deux devis ligne à ligne : l'écart de choix justifie-t-il l'écart de coût
              ?
            </td>
          </tr>
          <tr>
            <td>
              250 000 € et plus, exclusions précises que les fonds du marché ne respectent pas
            </td>
            <td>Contrat luxembourgeois avec fonds interne dédié sous mandat</td>
            <td>La rédaction de la politique d'investissement et la qualité du reporting</td>
          </tr>
          <tr>
            <td>Investisseur autonome qui veut détenir des titres en direct</td>
            <td>Fonds d'assurance spécialisé</td>
            <td>Vous portez seul la sélection et le suivi ; les frais de transaction s'ajoutent</td>
          </tr>
          <tr>
            <td>
              Plusieurs centaines de milliers d'euros chez un seul assureur, souci de protection
            </td>
            <td>Contrat luxembourgeois, ou répartition entre plusieurs assureurs</td>
            <td>La protection porte sur la faillite de l'assureur, pas sur les marchés</td>
          </tr>
          <tr>
            <td>Projet de départ à l'étranger, famille installée dans plusieurs pays</td>
            <td>Contrat luxembourgeois, après étude fiscale du pays d'accueil</td>
            <td>La fiscalité dépend du pays et de la convention ; un fiscaliste est nécessaire</td>
          </tr>
        </tbody>
      </table>

      <h3>Sur quels critères classer les propositions que vous recevez ?</h3>
      <p>
        Demandez deux ou trois propositions pour le même montant et le même cahier des charges, puis
        notez-les sur six points : le coût total annuel en euros ; la fidélité de la politique
        d'investissement à vos exclusions ; la qualité du reporting durable promis ; la solidité et
        l'identité des trois acteurs ; la liquidité du portefeuille proposé ; la clarté sur la
        rémunération de l'intermédiaire. Une proposition qui gagne sur le prix mais reste floue sur
        les exclusions n'est pas la meilleure pour vous.
      </p>

      <h3>Comment lire un comparatif publié en ligne ?</h3>
      <p>
        Regardez d'abord qui l'écrit : la plupart des classements de « meilleures assurances vie
        luxembourgeoises » sont publiés par des courtiers ou des plateformes qui distribuent les
        contrats classés. Ce n'est pas illégitime, mais cela se lit comme un catalogue. Regardez
        ensuite ce qui est comparé : presque toujours les seuls frais de gestion du contrat, alors
        que les frais du mandat, de la banque dépositaire et des fonds s'y ajoutent. Regardez enfin
        ce qui manque : aucun de ces comparatifs ne dit ce que valent les supports au regard de vos
        critères. Notre article sur{" "}
        <LienArticle slug="comment-choisir-conseiller-investissement-ethique-questions">
          les questions à poser pour choisir un conseiller en investissement éthique
        </LienArticle>{" "}
        vous donne de quoi tester votre interlocuteur.
      </p>

      <h2>
        Quelle est la différence entre une assurance vie luxembourgeoise et un contrat français ?
      </h2>
      <p>
        Cinq différences comptent : la protection en cas de faillite, les supports sur mesure, le
        choix de fonds, les formalités et le coût. La fiscalité, elle, ne change pas pour un
        résident français.
      </p>
      <table>
        <thead>
          <tr>
            <th>Critère</th>
            <th>Assurance vie française</th>
            <th>Assurance vie luxembourgeoise</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Minimum</strong>
            </td>
            <td>Quelques centaines d'euros</td>
            <td>Souvent 50 000 à 250 000 € selon l'offre ; 125 000 € pour un fonds dédié</td>
          </tr>
          <tr>
            <td>
              <strong>Protection si l'assureur fait faillite</strong>
            </td>
            <td>Fonds de garantie : 70 000 € par assuré et par compagnie</td>
            <td>
              Actifs séparés et super-privilège, sans plafond, avec les limites décrites plus haut
            </td>
          </tr>
          <tr>
            <td>
              <strong>Choix de supports</strong>
            </td>
            <td>
              Liste référencée par l'assureur, de quelques dizaines à plusieurs centaines de fonds
            </td>
            <td>Référencement plus large et plus souple, fonds de toute l'Europe</td>
          </tr>
          <tr>
            <td>
              <strong>Personnalisation des critères durables</strong>
            </td>
            <td>Choix parmi les fonds référencés ; mandats de gestion standardisés</td>
            <td>
              Fonds dédié ou fonds d'assurance spécialisé : exclusions écrites pour votre contrat
            </td>
          </tr>
          <tr>
            <td>
              <strong>Fonds en euros</strong>
            </td>
            <td>Au cœur de l'offre</td>
            <td>Souvent accessoire, parfois réassuré en France, part limitée</td>
          </tr>
          <tr>
            <td>
              <strong>Devises</strong>
            </td>
            <td>Euro</td>
            <td>Contrat possible en plusieurs devises</td>
          </tr>
          <tr>
            <td>
              <strong>Fiscalité des rachats et de la transmission (résident français)</strong>
            </td>
            <td>Règles françaises</td>
            <td>Les mêmes règles françaises</td>
          </tr>
          <tr>
            <td>
              <strong>Formalités fiscales</strong>
            </td>
            <td>L'assureur prélève et déclare</td>
            <td>
              Formulaire 3916 chaque année ; déclaration des rachats à votre charge ou par un
              mandataire de l'assureur
            </td>
          </tr>
          <tr>
            <td>
              <strong>Suspension des rachats (loi Sapin 2)</strong>
            </td>
            <td>Possible sur décision du Haut Conseil de stabilité financière</td>
            <td>
              Hors du champ direct du dispositif, sauf effet indirect sur un fonds en euros réassuré
              en France
            </td>
          </tr>
          <tr>
            <td>
              <strong>Changement de pays de résidence</strong>
            </td>
            <td>Contrat conçu pour un résident français</td>
            <td>Contrat conçu pour s'adapter au nouveau pays</td>
          </tr>
          <tr>
            <td>
              <strong>Frais</strong>
            </td>
            <td>Publiés, faciles à comparer</td>
            <td>Négociés, à plusieurs couches, à faire chiffrer</td>
          </tr>
          <tr>
            <td>
              <strong>Souscription</strong>
            </td>
            <td>Quelques jours, souvent en ligne</td>
            <td>Plusieurs semaines, dossier plus fourni</td>
          </tr>
        </tbody>
      </table>

      <h3>La fiscalité est-elle vraiment la même ?</h3>
      <p>
        Oui. Le Luxembourg n'impose pas les gains des souscripteurs qui n'y résident pas : c'est la
        « neutralité fiscale ». Pour un résident fiscal français, les règles françaises s'appliquent
        en totalité.
      </p>
      <ul>
        <li>
          <strong>Rachats.</strong> Seule la part de gains comprise dans le rachat est imposée.
          Avant huit ans : prélèvement forfaitaire de 12,8 %, ou barème de l'impôt sur le revenu sur
          option. Après huit ans : abattement annuel de 4 600 € (9 200 € pour un couple soumis à
          imposition commune), puis 7,5 % pour la part des gains correspondant aux primes n'excédant
          pas 150 000 €, et 12,8 % au-delà (
          <a
            href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
            target="_blank"
            rel="noreferrer"
          >
            fiche officielle Service-Public
          </a>
          ).
        </li>
        <li>
          <strong>Prélèvements sociaux.</strong> 17,2 % sur les gains. La hausse de la CSG votée
          pour 2026 sur d'autres revenus du capital n'a pas été appliquée à l'assurance vie, d'après
          les textes adoptés fin 2025 ; vérifiez le taux en vigueur l'année de votre rachat.
        </li>
        <li>
          <strong>Transmission.</strong> Pour les primes versées avant 70 ans, chaque bénéficiaire
          dispose d'un abattement de 152 500 €, puis d'un prélèvement de 20 % jusqu'à 700 000 € et
          de 31,25 % au-delà (article 990 I du Code général des impôts). Pour les primes versées
          après 70 ans, un abattement global de 30 500 € s'applique, puis les droits de succession
          (article 757 B). Le conjoint ou le partenaire de PACS est exonéré. Notre article sur{" "}
          <LienArticle slug="transmettre-patrimoine-engage-fonds-partage">
            la transmission d'un patrimoine engagé
          </LienArticle>{" "}
          replace ces règles dans un projet de transmission cohérent avec vos valeurs.
        </li>
      </ul>
      <p>
        Trois particularités pratiques existent tout de même. Vous devez déclarer le contrat chaque
        année, à l'ouverture, pendant sa vie et à sa clôture (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000028447465"
          target="_blank"
          rel="noreferrer"
        >
          article 1649 AA du Code général des impôts
        </a>
        , formulaire 3916) ; l'oubli est sanctionné d'une amende de 1 500 € par contrat et par
        année. Comme l'assureur n'est pas établi en France, la déclaration et le paiement de l'impôt
        sur un rachat reposent sur vous, sauf si l'assureur a désigné un mandataire fiscal qui s'en
        charge : posez la question avant de signer. Enfin, les prélèvements sociaux sur un fonds en
        euros luxembourgeois sont en général acquittés au moment du rachat et non chaque année, ce
        qui est à vérifier dans la documentation fiscale de l'assureur.
      </p>
      <p>
        <strong>À surveiller fin 2026.</strong> Le budget 2027, adopté par le Parlement le 18
        décembre 2026 selon la presse spécialisée, était encore soumis au Conseil constitutionnel et
        non promulgué à notre connaissance au 23 décembre. Son article 6 réserve le régime fiscal de
        l'assurance vie aux contrats qui respectent plusieurs conditions : primes versées en
        numéraire, unités de compte proches de celles admises en droit français, fonds dédiés sans
        actifs liés au souscripteur ou à ses proches. Ces conditions viseraient les contrats
        souscrits depuis le 1er octobre 2026 et les primes versées depuis cette date sur les
        contrats plus anciens ; pour les fonds dédiés de ces derniers, l'échéance serait le 1er
        juillet 2027. Vérifiez le texte promulgué et ses décrets avant de souscrire.
      </p>
      <p>
        Si vous envisagez de vendre des placements existants pour alimenter le contrat, notre
        article{" "}
        <LienArticle slug="passer-epargne-isr-fiscalite-par-enveloppe">
          passer son épargne en ISR : quelle fiscalité selon l'enveloppe
        </LienArticle>{" "}
        chiffre ce que coûte chaque sortie.
      </p>

      <h3>Et la loi Sapin 2 ?</h3>
      <p>
        Depuis 2016, le Haut Conseil de stabilité financière peut, en cas de menace grave pour le
        système financier, limiter ou suspendre temporairement les rachats sur les contrats français
        (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000034386882"
          target="_blank"
          rel="noreferrer"
        >
          article L. 631-2-1 du Code monétaire et financier
        </a>
        ). Les contrats luxembourgeois ne relèvent pas directement de ce dispositif, qui n'a jamais
        été activé. L'argument est exact, mais il pèse peu dans une décision : le Luxembourg dispose
        de ses propres pouvoirs de crise, et un fonds en euros réassuré en France pourrait être
        touché indirectement. Ce n'est pas une raison suffisante pour souscrire.
      </p>

      <h3>Fonds externes, fonds dédié ou fonds d'assurance spécialisé : lequel choisir ?</h3>
      <table>
        <thead>
          <tr>
            <th>Question</th>
            <th>Fonds externes</th>
            <th>Fonds interne dédié</th>
            <th>Fonds d'assurance spécialisé</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Qui gère ?</td>
            <td>Vous, ou une gestion pilotée</td>
            <td>Un gestionnaire sous mandat</td>
            <td>Vous seul</td>
          </tr>
          <tr>
            <td>Qui fixe les règles durables ?</td>
            <td>Chaque société de gestion, fonds par fonds</td>
            <td>Vous, dans la politique d'investissement</td>
            <td>Vous, par vos choix de titres</td>
          </tr>
          <tr>
            <td>Preuve disponible</td>
            <td>Label, classification SFDR, rapports des fonds</td>
            <td>Politique écrite et inventaire du portefeuille</td>
            <td>La liste de vos lignes</td>
          </tr>
          <tr>
            <td>Frais propres</td>
            <td>Frais internes des fonds</td>
            <td>Frais de mandat, plus les frais des sous-jacents</td>
            <td>Frais de transaction et de conservation</td>
          </tr>
          <tr>
            <td>Temps à y consacrer</td>
            <td>Modéré</td>
            <td>Faible après la mise en place</td>
            <td>Élevé</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le choix entre déléguer et gérer soi-même se pose dans les mêmes termes que pour un contrat
        français : notre comparaison{" "}
        <LienArticle slug="gestion-pilotee-ou-gestion-libre-assurance-vie-isr">
          gestion pilotée ou gestion libre en assurance vie ISR
        </LienArticle>{" "}
        détaille les critères. Et pour le contenu d'un fonds dédié, la question des ETF face aux
        fonds actifs revient vite, car elle commande le coût :{" "}
        <LienArticle slug="etf-isr-ou-fonds-isr-actif-lequel-choisir">
          ETF ISR ou fonds ISR actif, lequel choisir
        </LienArticle>
        .
      </p>

      <h3>Les labels et la classification SFDR valent-ils la même chose au Luxembourg ?</h3>
      <p>
        Pour le socle réglementaire, oui. Le{" "}
        <a
          href="https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32019R2088"
          target="_blank"
          rel="noreferrer"
        >
          règlement européen SFDR
        </a>{" "}
        s'applique de la même façon aux fonds domiciliés au Luxembourg et à ceux domiciliés en
        France. Un fonds classé Article 8 promeut des caractéristiques environnementales ou sociales
        ; un fonds classé Article 9 a un objectif d'investissement durable. Dans les deux cas il
        s'agit d'un régime de transparence, pas d'un label de qualité, comme nous l'expliquons dans{" "}
        <LienArticle slug="sfdr-article-8-ou-9-ce-que-ca-garantit">
          ce que garantissent vraiment les Articles 8 et 9
        </LienArticle>
        . Ce cadre est en cours de révision : le 19 novembre 2026, le Conseil et le Parlement
        européens ont trouvé un accord provisoire pour remplacer ces articles par trois catégories
        de produits, applicables deux ans après la publication du texte définitif ; notre point sur{" "}
        <LienArticle slug="sfdr-refonte-et-regles-esma-noms-de-fonds-ce-qui-change">
          la refonte de SFDR et les règles de l'ESMA sur les noms de fonds
        </LienArticle>{" "}
        indique ce qui change.
      </p>
      <p>
        Les labels, eux, diffèrent. Un contrat luxembourgeois donne accès à des fonds porteurs du
        Label ISR ou du label Greenfin français, mais aussi de labels d'autres pays, par exemple
        ceux de l'agence luxembourgeoise{" "}
        <a href="https://luxflag.org/" target="_blank" rel="noreferrer">
          LuxFLAG
        </a>
        . Chaque label a son référentiel et ses exclusions. Avant de vous y fier, lisez{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ce que le Label ISR garantit et ce qu'il ne garantit pas
        </LienArticle>
        , puis appliquez la même lecture aux autres. Dans un fonds dédié investi en titres en
        direct, aucun label ne s'applique : la preuve repose uniquement sur la politique écrite et
        sur l'inventaire.
      </p>

      <h2>Combien coûte une assurance vie luxembourgeoise ?</h2>
      <p>
        Plus cher qu'un contrat français en ligne, dans la plupart des cas, et parfois moins cher
        qu'un contrat de banque privée française pour un montant élevé. La seule réponse fiable est
        un devis écrit. Le tableau suivant décrit les couches de frais et les ordres de grandeur que
        l'on rencontre dans les offres publiées en 2026. Ces fourchettes sont indicatives, varient
        selon le montant et se négocient : faites-les confirmer.
      </p>
      <table>
        <thead>
          <tr>
            <th>Couche de frais</th>
            <th>À quoi elle correspond</th>
            <th>Ordre de grandeur indicatif</th>
            <th>Négociable ?</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frais d'entrée</td>
            <td>Prélevés sur chaque versement</td>
            <td>De 0 % à quelques pour cent</td>
            <td>Oui, largement</td>
          </tr>
          <tr>
            <td>Frais de gestion du contrat</td>
            <td>Rémunération de l'assureur et, pour partie, de l'intermédiaire</td>
            <td>De 0,5 % à 1,5 % par an, dégressifs avec le montant</td>
            <td>Oui</td>
          </tr>
          <tr>
            <td>Frais de gestion financière</td>
            <td>Mandat du gestionnaire d'un fonds dédié ou d'une gestion pilotée</td>
            <td>De 0,3 % à 1 % par an</td>
            <td>Oui</td>
          </tr>
          <tr>
            <td>Banque dépositaire et transactions</td>
            <td>Conservation des titres, courtage, change</td>
            <td>De l'ordre de 0,1 % à 0,2 % par an, plus les frais par opération</td>
            <td>Parfois</td>
          </tr>
          <tr>
            <td>Frais internes des supports</td>
            <td>Frais courants des fonds et ETF détenus</td>
            <td>D'environ 0,2 % pour un ETF à plus de 2 % pour certains fonds actifs</td>
            <td>Par le choix des supports et des classes de parts</td>
          </tr>
          <tr>
            <td>Frais d'arbitrage et de sortie</td>
            <td>Changement de support, rachat</td>
            <td>Souvent nuls, parfois forfaitaires</td>
            <td>Oui</td>
          </tr>
        </tbody>
      </table>

      <h3>Un exemple chiffré, entièrement fictif</h3>
      <p>
        <em>
          Les trois devis ci-dessous sont inventés pour montrer comment additionner les frais. Ils
          ne décrivent aucun contrat existant, ne sont pas une estimation de ce que vous obtiendrez
          et ne disent rien du rendement. Nous avons retenu 300 000 € parce que ce montant ouvre le
          fonds dédié tout en laissant le choix avec un contrat français.
        </em>
      </p>
      <table>
        <thead>
          <tr>
            <th>Pour 300 000 € investis</th>
            <th>Devis fictif A : contrat français, fonds ISR actifs</th>
            <th>Devis fictif B : contrat luxembourgeois, mêmes fonds ISR</th>
            <th>Devis fictif C : contrat luxembourgeois, fonds dédié en ETF et titres directs</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Gestion du contrat</td>
            <td>0,60 %</td>
            <td>0,80 %</td>
            <td>0,80 %</td>
          </tr>
          <tr>
            <td>Gestion financière (mandat)</td>
            <td>Aucune</td>
            <td>Aucune</td>
            <td>0,60 %</td>
          </tr>
          <tr>
            <td>Banque dépositaire et transactions</td>
            <td>Incluses</td>
            <td>Incluses</td>
            <td>0,15 %</td>
          </tr>
          <tr>
            <td>Frais internes des supports</td>
            <td>1,40 %</td>
            <td>1,40 %</td>
            <td>0,25 %</td>
          </tr>
          <tr>
            <td>
              <strong>Total annuel</strong>
            </td>
            <td>
              <strong>2,00 %, soit 6 000 €</strong>
            </td>
            <td>
              <strong>2,20 %, soit 6 600 €</strong>
            </td>
            <td>
              <strong>1,80 %, soit 5 400 €</strong>
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Deux enseignements, valables au-delà de ces chiffres inventés. À supports identiques, le
        contrat luxembourgeois coûte plus cher : dans le devis B, vous payez 600 € par an pour
        l'enveloppe sans rien changer au contenu. Et le fonds dédié n'est compétitif que si le
        mandat utilise des supports peu chargés en frais ; rempli de fonds actifs à 1,40 %, le devis
        C monterait à 2,95 %. Le poste qui pèse le plus est presque toujours celui des frais
        internes des supports, celui que les comparatifs ne montrent pas.
      </p>
      <p>
        Pour mesurer l'effet de ces écarts dans la durée, utilisez notre{" "}
        <a href="/outils/simulateur">simulateur de projection</a>, dont les hypothèses sont
        illustratives. Et pour la méthode complète de lecture d'un devis, voyez{" "}
        <LienArticle slug="assurance-vie-isr-frais-reels-combien-ca-coute">
          ce que coûte réellement une assurance vie ISR
        </LienArticle>
        , dont le raisonnement s'applique ici couche par couche.
      </p>

      <h3>Comment l'intermédiaire est-il rémunéré ?</h3>
      <p>
        Le plus souvent par une part des frais d'entrée et des frais de gestion du contrat, reversée
        par l'assureur, et parfois par une part des frais des fonds. Certains conseillers facturent
        des honoraires à la place ou en complément. Aucun de ces modèles n'est répréhensible ; ce
        qui compte, c'est que vous le sachiez. L'intermédiaire doit vous indiquer la nature de sa
        rémunération avant la souscription : demandez-la par écrit, en euros pour votre dossier.
        Notre article sur{" "}
        <LienArticle slug="frais-conseiller-gestion-patrimoine-independant">
          les frais d'un conseiller en gestion de patrimoine
        </LienArticle>{" "}
        explique les différents modes de rémunération.
      </p>

      <h2>Quels sont les risques d'une assurance vie luxembourgeoise ?</h2>
      <ul>
        <li>
          <strong>Le risque de marché.</strong> Les unités de compte peuvent perdre de la valeur. Le
          capital investi n'est pas garanti, et un portefeuille responsable n'y échappe pas.
        </li>
        <li>
          <strong>Le risque de liquidité.</strong> Plus la catégorie de souscripteur est élevée,
          plus le contrat peut détenir d'actifs non cotés. La circulaire prévoit d'ailleurs que
          l'assureur peut, pour des actifs à liquidité réduite, se réserver le droit de remettre les
          titres eux-mêmes plutôt que des espèces, et de déduire les frais de leur vente.
        </li>
        <li>
          <strong>Le risque de gestion.</strong> Un gestionnaire sous mandat peut se tromper, ou
          interpréter largement une politique mal rédigée.
        </li>
        <li>
          <strong>Le risque de frais.</strong> L'empilement des couches peut absorber une part
          importante de la performance sans que cela se voie sur un seul relevé.
        </li>
        <li>
          <strong>Le risque de dérive par rapport à vos critères.</strong> Un fonds peut perdre son
          label ou changer de classification SFDR ; une entreprise peut changer d'activité. Sans
          reporting régulier, vous ne le saurez pas.
        </li>
        <li>
          <strong>Le risque de change,</strong> si le contrat détient des actifs dans d'autres
          devises que l'euro.
        </li>
        <li>
          <strong>Le risque de contrepartie résiduel,</strong> décrit plus haut : liquidités chez la
          banque dépositaire, fonds en euros réassuré, caractère collectif du privilège.
        </li>
        <li>
          <strong>Le risque administratif et fiscal.</strong> Oubli du formulaire 3916, erreur dans
          la déclaration d'un rachat, évolution des règles fiscales françaises, qui s'appliqueront
          au contrat comme à tout autre.
        </li>
      </ul>
      <p>
        Les performances passées d'un fonds ou d'un mandat ne préjugent pas de ses performances
        futures. Sur la question de savoir si un portefeuille responsable rapporte plus ou moins
        qu'un autre, les études se contredisent selon la période et la méthode ; nous en faisons
        l'inventaire dans{" "}
        <LienArticle slug="investir-ethique-performance-chiffres">
          investir éthique : ce que disent les chiffres sur la performance
        </LienArticle>
        .
      </p>

      <h2>Quelles sont les alternatives à l'assurance vie luxembourgeoise ?</h2>
      <p>
        Six solutions répondent à tout ou partie du même besoin. Aucune ne réunit à la fois la
        protection sans plafond et le fonds dédié, mais plusieurs suffisent largement selon votre
        situation.
      </p>
      <table>
        <thead>
          <tr>
            <th>Alternative</th>
            <th>Ce qu'elle apporte</th>
            <th>Ses limites</th>
            <th>À envisager si</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Assurance vie française bien fournie en fonds ISR</strong>
            </td>
            <td>Même fiscalité, frais publiés, souscription simple, fonds en euros</td>
            <td>Liste de fonds fermée, garantie plafonnée à 70 000 € par assureur</td>
            <td>Vos critères sont couverts par des fonds labellisés</td>
          </tr>
          <tr>
            <td>
              <strong>Plusieurs contrats français chez des assureurs différents</strong>
            </td>
            <td>Répartit le risque de défaillance, donne accès à plusieurs listes de fonds</td>
            <td>
              Suivi plus lourd ; peu réaliste au-delà de quelques centaines de milliers d'euros
            </td>
            <td>Votre seul motif est la protection</td>
          </tr>
          <tr>
            <td>
              <strong>Contrat français de banque privée avec gestion sous mandat</strong>
            </td>
            <td>Délégation à un gestionnaire, parfois avec une orientation durable</td>
            <td>Mandats le plus souvent standardisés ; exclusions personnelles rarement écrites</td>
            <td>Vous voulez déléguer sans exigence très spécifique</td>
          </tr>
          <tr>
            <td>
              <strong>Contrat de capitalisation</strong> (français ou luxembourgeois)
            </td>
            <td>Mêmes supports, peut être donné ou détenu par une société</td>
            <td>Pas de clause bénéficiaire : il entre dans la succession</td>
            <td>Votre projet porte sur la donation ou la trésorerie d'une société patrimoniale</td>
          </tr>
          <tr>
            <td>
              <strong>Compte-titres ou PEA</strong>
            </td>
            <td>Choix total des titres, frais d'enveloppe faibles, droits de vote en direct</td>
            <td>
              Fiscalité annuelle sur le compte-titres, plafond du PEA, pas d'avantage successoral
            </td>
            <td>Vous tenez à voter en assemblée générale et à gérer vous-même</td>
          </tr>
          <tr>
            <td>
              <strong>PER</strong>
            </td>
            <td>Déduction des versements du revenu imposable</td>
            <td>Épargne bloquée jusqu'à la retraite, sauf cas prévus par la loi</td>
            <td>Votre objectif est la retraite et votre taux d'imposition est élevé</td>
          </tr>
        </tbody>
      </table>
      <p>
        Pour la première alternative, la plus fréquente, notre{" "}
        <LienArticle slug="assurance-vie-isr-guide-2026">
          guide de l'assurance vie ISR en 2026
        </LienArticle>{" "}
        donne la méthode de sélection d'un contrat français. Pour comparer l'assurance vie aux
        autres enveloppes, voyez{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          quelle enveloppe choisir pour investir de façon éthique
        </LienArticle>{" "}
        et notre <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a>. Et si la
        retraite est votre premier objectif,{" "}
        <LienArticle slug="per-vs-assurance-vie-isr">PER ou assurance vie ISR</LienArticle> tranche
        entre les deux.
      </p>

      <h3>Dans quels cas vaut-il mieux ne pas souscrire ?</h3>
      <ul>
        <li>Vous disposez de moins de 100 000 à 125 000 € à y placer.</li>
        <li>
          Le contrat représenterait l'essentiel de votre épargne financière, sans réserve de
          précaution à côté.
        </li>
        <li>Votre motivation principale est fiscale.</li>
        <li>
          Vous souhaitez surtout un fonds en euros : les contrats français font mieux sur ce
          terrain.
        </li>
        <li>
          Vos critères durables sont déjà satisfaits par des fonds accessibles dans un contrat
          français moins cher.
        </li>
        <li>
          Vous devriez racheter un contrat français de plus de huit ans, avec des gains importants,
          pour financer le nouveau.
        </li>
        <li>Vous ne voulez pas d'une formalité fiscale annuelle supplémentaire.</li>
        <li>Votre horizon de placement est inférieur à huit ans.</li>
      </ul>
      <p>
        Dans chacun de ces cas, une personne qui vous recommande malgré tout un contrat
        luxembourgeois vous doit une explication écrite.
      </p>

      <h2>Quelles sont les offres du marché, et comment souscrire ?</h2>

      <h3>Qui vend des contrats luxembourgeois aux résidents français ?</h3>
      <p>
        Les assureurs luxembourgeois sont, pour la plupart, des filiales de grands groupes
        d'assurance ou de banque européens. Ils ne vendent presque jamais en direct. Quatre familles
        de distributeurs se partagent le marché.
      </p>
      <table>
        <thead>
          <tr>
            <th>Distributeur</th>
            <th>Ce qu'il propose en général</th>
            <th>Atout</th>
            <th>Question à lui poser</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Banque privée</strong>
            </td>
            <td>Le contrat de l'assureur du groupe, avec la gestion de la maison</td>
            <td>Un interlocuteur unique, crédit adossé au contrat possible</td>
            <td>Puis-je choisir un autre gestionnaire et une autre banque dépositaire ?</td>
          </tr>
          <tr>
            <td>
              <strong>Courtier ou conseiller en gestion de patrimoine</strong>
            </td>
            <td>Les contrats de plusieurs assureurs, plusieurs gestionnaires possibles</td>
            <td>Mise en concurrence, accompagnement sur le cahier des charges</td>
            <td>Combien d'assureurs comparez-vous, et comment êtes-vous rémunéré sur chacun ?</td>
          </tr>
          <tr>
            <td>
              <strong>Plateforme en ligne</strong>
            </td>
            <td>Un contrat standardisé, minimum plus bas, souvent en gestion pilotée</td>
            <td>Frais affichés, parcours rapide</td>
            <td>
              Mes exclusions personnelles peuvent-elles être écrites, ou le mandat est-il le même
              pour tous ?
            </td>
          </tr>
          <tr>
            <td>
              <strong>Family office</strong>
            </td>
            <td>Un montage sur mesure pour des patrimoines très importants</td>
            <td>Négociation des conditions, coordination avec notaire et avocat</td>
            <td>Vos honoraires sont-ils indépendants des produits retenus ?</td>
          </tr>
        </tbody>
      </table>
      <p>
        Quel que soit le canal, vérifiez l'immatriculation de l'intermédiaire sur{" "}
        <a href="https://www.orias.fr/" target="_blank" rel="noreferrer">
          orias.fr
        </a>{" "}
        et la catégorie sous laquelle il exerce. Notre comparaison{" "}
        <LienArticle slug="ou-souscrire-assurance-vie-isr-banque-courtier-en-ligne-cgp">
          banque, courtier, plateforme en ligne ou conseiller : où souscrire
        </LienArticle>{" "}
        détaille ce que chaque canal fait bien et moins bien.
      </p>

      <h3>Les huit étapes de la souscription</h3>
      <p>Le parcours tient en quatre temps : cadrer, comparer, signer, suivre. Dans le détail :</p>
      <ol>
        <li>
          <strong>Faire le point sur votre situation.</strong> Patrimoine, horizon, besoins de
          liquidité, objectifs de transmission, résidence fiscale présente et à venir. C'est à cette
          étape que l'on vérifie si un contrat luxembourgeois se justifie.
        </li>
        <li>
          <strong>Rédiger votre cahier des charges durable.</strong> Exclusions, préférences, niveau
          de preuve attendu.
        </li>
        <li>
          <strong>Demander deux ou trois propositions comparables.</strong> Même montant, même
          cahier des charges, avec un devis complet des frais et le nom des trois acteurs.
        </li>
        <li>
          <strong>Répondre aux questionnaires.</strong> Connaissance et expérience financières,
          situation, objectifs, tolérance au risque, et préférences de durabilité. Vos réponses à ce
          dernier questionnaire orientent ce que l'on a le droit de vous proposer : nous expliquons{" "}
          <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
            comment y répondre
          </LienArticle>{" "}
          sans vous enfermer ni vous sous-estimer.
        </li>
        <li>
          <strong>Constituer le dossier.</strong> Voir la liste des pièces ci-dessous.
        </li>
        <li>
          <strong>Relire le projet de contrat.</strong> Conditions générales, note d'information,
          document d'informations clés, annexes des supports, politique d'investissement du fonds
          dédié, convention avec le gestionnaire, clause bénéficiaire. C'est le moment de faire
          corriger ce qui ne correspond pas à votre cahier des charges.
        </li>
        <li>
          <strong>Signer et verser.</strong> Le versement se fait par virement depuis un compte
          bancaire à votre nom. L'assureur examine le dossier, peut demander des compléments, puis
          accepte le contrat et investit les fonds.
        </li>
        <li>
          <strong>Suivre.</strong> Première vérification de l'inventaire après investissement,
          déclaration du contrat au printemps suivant, puis revue annuelle du reporting et de la
          clause bénéficiaire.
        </li>
      </ol>

      <h3>Quels documents faut-il fournir ?</h3>
      <ul>
        <li>Une pièce d'identité en cours de validité, souvent deux, pour chaque souscripteur.</li>
        <li>Un justificatif de domicile récent.</li>
        <li>Un relevé d'identité bancaire du compte d'où partira le versement.</li>
        <li>
          Les justificatifs de l'origine des fonds : acte de vente, acte de cession, attestation
          notariale de succession ou de donation, relevés montrant la constitution de l'épargne. Les
          assureurs luxembourgeois sont exigeants sur ce point ; préparez-les tôt.
        </li>
        <li>La déclaration de fortune mobilière, qui détermine votre catégorie de souscripteur.</li>
        <li>L'auto-certification de résidence fiscale, et votre numéro fiscal.</li>
        <li>Le dernier avis d'imposition, fréquemment demandé.</li>
        <li>Les questionnaires complétés et signés.</li>
        <li>Le texte de la clause bénéficiaire.</li>
        <li>
          Pour une souscription par une société : statuts, extrait Kbis, identification des
          bénéficiaires effectifs.
        </li>
      </ul>
      <p>La liste exacte dépend de l'assureur. Demandez-la au début, pas à la fin.</p>

      <h3>Quels sont les délais ?</h3>
      <p>
        Comptez plusieurs semaines entre le premier rendez-vous et l'investissement effectif, et
        davantage pour un fonds dédié, dont la politique d'investissement et la convention de
        gestion doivent être rédigées et validées. Le délai dépend surtout de la complétude du
        dossier sur l'origine des fonds. Aucun délai n'est fixé par la loi : demandez à
        l'intermédiaire le délai constaté sur ses derniers dossiers, et faites-le écrire si une
        échéance vous importe.
      </p>

      <h3>Peut-on changer d'avis après avoir signé ?</h3>
      <p>
        Oui. Un contrat souscrit par un résident français relève des règles françaises de protection
        du souscripteur : vous disposez de 30 jours calendaires à compter du moment où vous êtes
        informé que le contrat est conclu pour y renoncer, par lettre recommandée avec accusé de
        réception ou par envoi recommandé électronique (article L. 132-5-1 du Code des assurances).
        L'assureur restitue alors les sommes versées dans un délai maximal de 30 jours. Les
        modalités pratiques, et le sort des sommes déjà investies en unités de compte pendant ce
        délai, figurent dans la note d'information : lisez ce passage avant de signer. Le parcours
        général d'ouverture d'un contrat est décrit pas à pas dans{" "}
        <LienArticle slug="souscrire-assurance-vie-isr-etapes-documents-delais">
          souscrire une assurance vie ISR : étapes, documents, délais
        </LienArticle>
        .
      </p>

      <h3>Où et comment demander un avis avant de vous décider ?</h3>
      <p>
        Trois interlocuteurs sont utiles, et ils ne se remplacent pas. Un intermédiaire en assurance
        immatriculé pour comparer les contrats et monter le dossier. Un notaire dès que la
        transmission ou le régime matrimonial sont en jeu. Un avocat fiscaliste si vous envisagez de
        changer de pays de résidence. Arrivez au premier rendez-vous avec trois documents : votre
        cahier des charges durable, un état simple de votre patrimoine, et la liste de contrôle de
        ce guide.
      </p>
      <p>
        Si vous souhaitez en parler avec nous, la <a href="/contact">prise de rendez-vous</a> est en
        ligne ; le premier échange est offert et sert à vérifier si la question luxembourgeoise se
        pose vraiment pour vous. Notre mode de rémunération est publié sur la page{" "}
        <a href="/tarifs">tarifs</a>.
      </p>

      <h2>Vos questions sur l'achat d'une assurance vie luxembourgeoise responsable</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Ce qu'il faut retenir avant de souscrire une assurance vie luxembourgeoise</h2>
      <p>
        <strong>L'essentiel.</strong> L'assurance vie luxembourgeoise est un outil de sur-mesure et
        de protection pour des montants élevés. Elle ne réduit pas l'impôt d'un résident français et
        ne rend pas un portefeuille plus responsable par elle-même. Elle se justifie quand vous
        voulez faire écrire vos propres règles d'investissement dans un fonds dédié, quand vos
        encours chez un même assureur dépassent de loin la garantie française, ou quand votre vie se
        déroulera dans plusieurs pays. Le choix se fait dans l'ordre : vos critères, le support, le
        coût total, puis les trois acteurs.
      </p>
      <p>
        <strong>Ce qu'il en coûte de se tromper.</strong> Dans un sens, payer pendant vingt ans
        quelques milliers d'euros par an pour une enveloppe dont vous n'utilisez aucune
        particularité. Dans l'autre, garder dans un contrat standard une épargne importante dont
        vous ne maîtrisez ni les exclusions ni le reporting, alors que vous aviez les moyens de les
        fixer vous-même.
      </p>
      <p>
        <strong>La suite.</strong> Écrivez votre cahier des charges durable cette semaine. Demandez
        ensuite deux devis complets, l'un pour un contrat français, l'autre pour un contrat
        luxembourgeois, sur le même montant. Si vous n'avez pas encore vérifié ce que finance votre
        contrat actuel, commencez par là :{" "}
        <LienArticle slug="que-finance-votre-assurance-vie-comment-le-savoir">
          que finance votre assurance vie, et comment le savoir
        </LienArticle>
        .
      </p>
      <p>
        <strong>Notre rôle.</strong> Notre cabinet, EXP Capital, est mandataire d'intermédiaire
        d'assurance (ORIAS n° 25005915, vérifiable sur orias.fr). Nous sommes rémunérés par les
        partenaires dont nous distribuons les contrats : nous sommes donc juge et partie, et c'est
        pourquoi ce guide vous donne de quoi vérifier sans nous.{" "}
        <a href="/cgp-investissement-responsable">L'accompagnement proposé</a> est décrit sur le
        site, la rémunération sur la page <a href="/tarifs">tarifs</a>, et le{" "}
        <a href="/contact">premier échange</a> est offert et sans engagement.
      </p>
      <p>
        <em>
          Ce guide est informatif et ne constitue pas un conseil personnalisé. Les unités de compte
          présentent un risque de perte en capital ; les performances passées ne préjugent pas des
          performances futures. Les seuils, taux et règles cités sont ceux connus au 22 décembre
          2026 et peuvent évoluer : vérifiez les sources officielles et les documents contractuels
          avant toute décision.
        </em>
      </p>
    </>
  );
}
