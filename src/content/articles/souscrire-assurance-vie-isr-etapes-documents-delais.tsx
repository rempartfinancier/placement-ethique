import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "souscrire-assurance-vie-isr-etapes-documents-delais",
  title: "Souscrire une assurance vie ISR : étapes, documents, délais",
  excerpt:
    "Les 9 étapes pour ouvrir une assurance vie ISR : questionnaires, pièces à fournir, premier versement, délais, clause bénéficiaire et 30 jours pour renoncer.",
  readingTime: "15 min",
  category: "Enveloppes",
  date: "2026-12-21",
  tags: ["assurance vie", "ISR", "souscription", "démarches", "documents", "délai de renonciation"],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Combien de temps faut-il pour ouvrir une assurance vie ISR ?",
      a: "Le temps utile dépend du canal et de la complétude du dossier. En ligne, avec signature électronique et pièces lisibles, l'ouverture peut aller vite ; avec un conseiller ou une agence, comptez le temps du rendez-vous puis celui du traitement par l'assureur. Le contrat n'est conclu qu'à la date où l'assureur vous informe de son acceptation, et c'est cette date qui fait courir le délai de renonciation. Demandez à l'assureur ou au distributeur un délai d'ouverture écrit : il varie d'un acteur à l'autre.",
    },
    {
      q: "Quels documents faut-il fournir pour souscrire ?",
      a: "En règle générale : une pièce d'identité en cours de validité, un justificatif de domicile récent, un RIB du compte au nom du souscripteur qui servira au premier versement, et des informations sur votre situation (profession, revenus, patrimoine, origine des fonds). Pour un versement important, l'assureur peut demander des justificatifs de l'origine des fonds (relevé de compte, acte de vente, attestation). La liste exacte figure dans le dossier de souscription : demandez-la avant de commencer.",
    },
    {
      q: "Quel est le montant minimum pour ouvrir une assurance vie ISR ?",
      a: "Il n'existe pas de minimum légal : chaque contrat fixe son versement initial minimum, qui varie sensiblement d'un contrat à l'autre. Vérifiez aussi les minimums sur les versements libres, sur les versements programmés et sur les fonds ISR choisis, car certains supports imposent un seuil propre.",
    },
    {
      q: "Peut-on souscrire sans conseiller, et choisir soi-même ses fonds ISR ?",
      a: "Oui, pour les contrats distribués en ligne ou en gestion libre : vous répondez à des questionnaires et choisissez vous-même vos unités de compte. Dans tous les cas, le distributeur doit recueillir vos exigences et besoins, et l'offre ou le conseil doit être cohérent avec ce que vous déclarez, y compris vos préférences de durabilité. Sans conseiller, c'est à vous de vérifier le label, la classification SFDR et les frais de chaque support.",
    },
    {
      q: "Peut-on renoncer après avoir signé ?",
      a: "Oui. Vous disposez de 30 jours calendaires à compter du moment où vous êtes informé de la conclusion du contrat pour y renoncer, par lettre recommandée avec accusé de réception ou envoi recommandé électronique. L'assureur doit ensuite vous restituer les sommes versées dans un délai maximal de 30 jours calendaires. Les modalités exactes figurent dans la note d'information et les conditions générales du contrat.",
    },
    {
      q: "La clause bénéficiaire est-elle obligatoire à la souscription ?",
      a: "Elle n'est pas indispensable pour que le contrat soit valable, mais elle détermine qui reçoit le capital en cas de décès. À défaut de désignation, le contrat prévoit généralement une clause par défaut (souvent le conjoint, puis les enfants, puis les héritiers) : vérifiez-la dans les conditions générales. Rédigez la clause avec soin et relisez-la à chaque évolution familiale.",
    },
    {
      q: "Peut-on ouvrir une assurance vie ISR pour un enfant mineur ?",
      a: "C'est possible dans certains contrats, avec l'intervention du représentant légal, et selon des règles propres à chaque assureur. Les conditions (minimum, autorisation du juge des tutelles pour certains actes, sort du contrat à la majorité) se vérifient dans les conditions générales ; nous détaillons le sujet dans un article dédié.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> ouvrir une assurance vie ISR est une démarche de neuf étapes,
          dont trois sont décisives : le choix du contrat (frais et architecture), le questionnaire
          de préférences de durabilité (qui conditionne l'offre qu'on vous présente), et la lecture
          du projet de contrat avant de signer. Le reste est administratif : pièces d'identité,
          justificatif de domicile, RIB, origine des fonds, premier versement par virement depuis
          un compte à votre nom. Après la signature, vous gardez 30 jours calendaires pour renoncer.
          Le piège le plus fréquent n'est pas la paperasse : c'est de signer en croyant acheter un
          contrat « ISR » alors que le label ne s'applique qu'à des fonds, à choisir ensuite un par
          un.
        </p>
      </div>

      <p>
        Vous avez déjà décidé d'ouvrir une assurance vie, ou presque. Vous savez que vous voulez des
        supports responsables. Reste une question très concrète que les brochures traitent en une
        ligne : qu'est-ce qui se passe, exactement, entre « je veux ouvrir » et « mon argent est
        investi » ? Quels documents, dans quel ordre, avec quels délais, et à quel moment peut-on
        encore changer d'avis ?
      </p>
      <p>
        Cet article déroule le parcours complet, étape par étape, avec les points de contrôle propres
        à l'ISR : ce que vous devez avoir lu avant de signer, ce que le questionnaire de durabilité
        change réellement, comment le premier versement se répartit entre le fonds en euros et les
        unités de compte, et ce que vous pouvez faire après la signature. Nous ne citons aucun
        contrat commercial : nous décrivons un parcours, des documents et des règles générales. Les
        délais et seuils précis dépendent de chaque assureur et se lisent dans ses conditions
        générales. Rien de ce qui suit n'est un conseil personnalisé.
      </p>

      <h2>Que signe-t-on exactement quand on ouvre une assurance vie ISR ?</h2>
      <p>
        Avant les étapes, un point de vocabulaire qui évite la première erreur. Une « assurance vie
        ISR » n'est pas une catégorie juridique. C'est un contrat d'assurance vie multisupport dans
        lequel vous choisissez, parmi les supports proposés, des unités de compte (UC) qui portent
        le <LienArticle slug="label-isr-que-garantit-il-vraiment">Label ISR</LienArticle> ou une
        autre démarche de finance durable. Le label est attribué à des fonds, pas au contrat. Ouvrir
        le contrat ne vous rend donc pas « investisseur responsable » : c'est le contenu de vos
        supports, versement après versement, qui le fait.
      </p>
      <p>
        Concrètement, vous signez un ensemble de documents :
      </p>
      <ul>
        <li>
          <strong>Le bulletin ou la demande de souscription</strong>, qui vous identifie, précise le
          montant et la répartition du premier versement et désigne la clause bénéficiaire.
        </li>
        <li>
          <strong>Le projet de contrat et la note d'information</strong>, qui décrivent les
          garanties, les frais, les modalités de rachat, de transfert et de renonciation, ainsi que
          les supports disponibles.
        </li>
        <li>
          <strong>Les documents d'informations clés (DIC) des supports</strong> que vous retenez,
          qui précisent les risques, les frais courants et, pour les fonds concernés, les
          informations de durabilité.
        </li>
        <li>
          <strong>Les questionnaires réglementaires</strong> : connaissance et expérience,
          situation financière, objectifs, tolérance au risque, et préférences de durabilité.
        </li>
        <li>
          <strong>Le cas échéant, un mandat d'arbitrage</strong> si vous choisissez la gestion
          pilotée, qui est un contrat distinct du contrat d'assurance vie.
        </li>
      </ul>
      <p>
        Ce que vous ne signez jamais : une garantie que votre argent sera « éthique ». Les supports
        en unités de compte supportent un risque de perte en capital, et l'étiquette ISR ne protège
        ni contre la baisse des marchés ni contre un changement de stratégie d'un fonds. C'est la
        première chose à garder en tête avant de passer aux étapes.
      </p>

      <h2>Les 9 étapes de la souscription, dans l'ordre</h2>
      <p>
        Le parcours ci-dessous vaut pour un contrat distribué par un conseiller, une agence ou un
        site en ligne. Seule varie la part que vous faites vous-même. Le tableau résume ; les
        sections qui suivent détaillent les étapes où l'on se trompe le plus.
      </p>
      <table>
        <thead>
          <tr>
            <th>Étape</th>
            <th>Ce qui se passe</th>
            <th>Ce que vous devez avoir en main</th>
            <th>Point de vigilance ISR</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1. Cadrer le projet</td>
            <td>Objectif, durée, montant, besoin de liquidité</td>
            <td>Un horizon de placement écrit en une phrase</td>
            <td>Définir ce que « responsable » veut dire pour vous (exclusions, thèmes)</td>
          </tr>
          <tr>
            <td>2. Choisir le contrat</td>
            <td>Comparer frais, fonds en euros, gamme de supports</td>
            <td>Frais annuels totaux (contrat + fonds) par écrit</td>
            <td>Compter les supports labellisés réellement accessibles</td>
          </tr>
          <tr>
            <td>3. Répondre aux questionnaires</td>
            <td>Profil investisseur et préférences de durabilité</td>
            <td>Vos réponses, relues avant validation</td>
            <td>Les réponses de durabilité filtrent l'offre présentée</td>
          </tr>
          <tr>
            <td>4. Constituer le dossier</td>
            <td>Identité, domicile, RIB, origine des fonds</td>
            <td>Pièces lisibles et à jour</td>
            <td>Aucun : étape administrative</td>
          </tr>
          <tr>
            <td>5. Choisir le mode de gestion</td>
            <td>Gestion libre ou pilotée</td>
            <td>Grille d'allocation et convention de mandat si pilotée</td>
            <td>Mesurer la part ISR réelle de la grille</td>
          </tr>
          <tr>
            <td>6. Répartir le premier versement</td>
            <td>Fonds en euros et unités de compte</td>
            <td>Pourcentages écrits, support par support</td>
            <td>Lire le DIC et le niveau de risque de chaque UC</td>
          </tr>
          <tr>
            <td>7. Rédiger la clause bénéficiaire</td>
            <td>Désigner qui reçoit le capital au décès</td>
            <td>État civil et coordonnées des bénéficiaires</td>
            <td>Possibilité de prévoir un bénéficiaire associatif</td>
          </tr>
          <tr>
            <td>8. Signer et verser</td>
            <td>Signature (papier ou électronique) et virement</td>
            <td>Compte bancaire au nom du souscripteur</td>
            <td>Relire le projet de contrat avant de signer</td>
          </tr>
          <tr>
            <td>9. Suivre l'ouverture</td>
            <td>Confirmation, investissement, délai de renonciation</td>
            <td>Date de conclusion indiquée par l'assureur</td>
            <td>Vérifier que les supports investis sont ceux demandés</td>
          </tr>
        </tbody>
      </table>

      <h2>Étape 1 et 2 : cadrer le projet puis choisir le contrat</h2>
      <p>
        On souscrit rarement mal par ignorance du formulaire. On souscrit mal parce que l'étape de
        choix a été expédiée. Deux décisions précèdent tout dossier : à quoi sert ce contrat, et
        lequel.
      </p>
      <h3>Cadrer : horizon, montant, liquidité</h3>
      <p>
        Une assurance vie se récupère à tout moment par un rachat, mais elle est faite pour le
        moyen et long terme : la fiscalité des gains s'allège après huit ans de contrat, et les
        unités de compte peuvent perdre de la valeur à court terme. Écrivez en une phrase l'horizon
        (par exemple « compléter ma retraite dans quinze ans » ou « transmettre à mes enfants »), le
        montant que vous pouvez immobiliser, et la réserve de précaution que vous gardez ailleurs,
        sur un livret. Cette phrase servira de référence pour répondre aux questionnaires sans
        vous laisser guider par les cases cochées d'avance.
      </p>
      <h3>Choisir : ce qui différencie vraiment deux contrats</h3>
      <p>
        Pour un contrat à vocation responsable, quatre critères font la différence, dans cet
        ordre : le coût total, l'architecture, la sécurité de l'assureur et la gamme ISR
        effectivement accessible.
      </p>
      <ul>
        <li>
          <strong>Le coût total.</strong> Les frais du contrat (versement, gestion sur les unités de
          compte) s'ajoutent aux frais courants des fonds. Les moyennes publiques 2025 que nous
          détaillons dans{" "}
          <LienArticle slug="assurance-vie-isr-frais-reels-combien-ca-coute">
            notre article sur le coût réel d'une assurance vie ISR
          </LienArticle>{" "}
          sont de 0,88 % par an pour la gestion du contrat sur les unités de compte et 1,60 % pour
          les frais courants des fonds. Demandez le chiffre « frais annuels totaux » par écrit,
          avec les supports que vous retiendrez.
        </li>
        <li>
          <strong>L'architecture.</strong> Un contrat « ouvert » donne accès à de nombreux supports
          de sociétés de gestion différentes ; un contrat « fermé » se limite à une gamme
          maison. Pour l'ISR, l'ouverture compte : elle conditionne le nombre de fonds labellisés
          parmi lesquels choisir, et la possibilité de remplacer un fonds qui perd son label.
        </li>
        <li>
          <strong>La sécurité de l'assureur.</strong> Le fonds en euros est garanti par l'assureur,
          pas par l'État. En France, le Fonds de garantie des assurances de personnes (FGAP)
          intervient en cas de défaillance de l'assureur, dans la limite de 70 000 € par assuré et
          par assureur pour l'assurance vie, tous contrats confondus ; ce plafond se vérifie sur le
          site officiel du fonds. Pour un contrat
          luxembourgeois, le dispositif est différent, avec le{" "}
          <LienArticle slug="assurance-vie-luxembourgeoise-investissement-responsable">
            triangle de sécurité
          </LienArticle>{" "}
          : nous en détaillons atouts et limites.
        </li>
        <li>
          <strong>La gamme ISR accessible.</strong> « Plus de 100 supports responsables » ne dit pas
          combien sont labellisés, ni lesquels sont ouverts à votre mode de gestion. Faites compter
          les supports portant le Label ISR dans la liste réellement ouverte à la souscription.
        </li>
      </ul>
      <p>
        Le choix d'un contrat précis dépasse le cadre de cet article : notre{" "}
        <LienArticle slug="assurance-vie-isr-guide-2026">
          guide de l'assurance vie ISR
        </LienArticle>{" "}
        détaille les critères, et le{" "}
        <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a> permet de situer
        l'assurance vie face au PER, au PEA et au compte-titres avant d'aller plus loin.
      </p>

      <h2>Étape 3 : le questionnaire de durabilité, la case qui change l'offre</h2>
      <p>
        C'est l'étape la plus spécifique à l'ISR, et la plus souvent cochée en cinq secondes. Depuis
        août 2022, lorsqu'un distributeur vous conseille un produit d'assurance à composante
        d'investissement, il doit recueillir vos préférences de durabilité, après avoir évalué vos
        objectifs et votre situation. Ces préférences s'expriment en deux temps : êtes-vous
        intéressé par la dimension durable, puis, si oui, selon quels critères.
      </p>
      <p>
        Trois grandes familles de critères sont proposées : une part minimale d'investissements
        alignés sur la taxonomie européenne, une part minimale d'« investissements durables » au
        sens du règlement SFDR, ou la prise en compte des principales incidences négatives sur les
        facteurs de durabilité. Vous pouvez en choisir une, plusieurs, et fixer des seuils. Ce que
        vous répondez agit comme un filtre : l'offre présentée doit en principe correspondre à ces
        préférences. Nous avons consacré un article entier à{" "}
        <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
          la manière de répondre à ce questionnaire
        </LienArticle>
        , avec ce que chaque réponse change concrètement.
      </p>
      <p>
        Trois conseils pratiques pour cette étape. D'abord, ne répondez jamais « peu importe »
        par défaut si ce n'est pas vrai : ce serait vous priver d'un filtre qui travaille pour vous.
        Ensuite, ne fixez pas de seuil sans savoir ce qu'il implique : un seuil très élevé de
        « taxonomie » peut réduire l'offre à très peu de supports. Enfin, demandez qu'on vous
        précise par écrit comment vos réponses ont été prises en compte dans la proposition. Sur un
        site en ligne, la transcription du questionnaire est généralement disponible dans le
        parcours ou dans vos documents ; en rendez-vous, elle doit vous être remise.
      </p>
      <div className="callout">
        <p>
          <strong>Point de méthode.</strong> Le questionnaire de durabilité ne garantit pas que
          chaque support soit « éthique » au sens où vous l'entendez : il garantit que l'offre
          respecte des critères réglementaires que vous avez choisis. Pour savoir ce qu'un fonds
          exclut ou finance réellement, il faut lire son DIC et son rapport de durabilité.{" "}
          <LienArticle slug="sfdr-article-8-ou-9-ce-que-ca-garantit">
            Ce que garantissent les articles 8 et 9
          </LienArticle>{" "}
          explique pourquoi une classification n'est pas un label.
        </p>
      </div>

      <h2>Étape 4 : les documents à fournir, sans mauvaise surprise</h2>
      <p>
        Les assureurs sont soumis à des obligations de connaissance du client et de lutte contre le
        blanchiment de capitaux et le financement du terrorisme. C'est la raison pour laquelle le
        dossier d'une assurance vie est plus exigeant que celui d'un livret. Voici les pièces
        habituelles, à vérifier dans le dossier de votre contrat.
      </p>
      <table>
        <thead>
          <tr>
            <th>Pièce</th>
            <th>À quoi elle sert</th>
            <th>Erreur fréquente</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Pièce d'identité en cours de validité</td>
            <td>Identifier le souscripteur</td>
            <td>Document périmé ou photo illisible, ce qui bloque le dossier</td>
          </tr>
          <tr>
            <td>Justificatif de domicile récent</td>
            <td>Confirmer l'adresse et la résidence fiscale</td>
            <td>Document trop ancien ou à un autre nom</td>
          </tr>
          <tr>
            <td>RIB d'un compte à votre nom</td>
            <td>Origine du versement et destination des rachats</td>
            <td>Virement depuis un compte d'un tiers, souvent refusé</td>
          </tr>
          <tr>
            <td>Informations sur la situation financière</td>
            <td>Profil, adéquation du contrat à votre situation</td>
            <td>Réponses approximatives qui fragilisent le conseil</td>
          </tr>
          <tr>
            <td>Justificatifs d'origine des fonds</td>
            <td>Lutte contre le blanchiment pour les sommes importantes</td>
            <td>Les fournir tard, ce qui retarde l'ouverture</td>
          </tr>
          <tr>
            <td>Coordonnées complètes des bénéficiaires</td>
            <td>Permettre à l'assureur de les retrouver au décès</td>
            <td>Clause trop vague, sans date de naissance ni adresse</td>
          </tr>
        </tbody>
      </table>
      <p>
        Prévoyez aussi, si vous êtes concerné, les informations de résidence fiscale : un souscripteur
        qui réside hors de France, ou qui a plusieurs résidences fiscales, doit le déclarer, et le
        contrat n'est pas toujours ouvert dans ces situations. Ce n'est pas une particularité de
        l'ISR, mais cela se découvre mieux avant qu'après la saisie du dossier.
      </p>
      <h3>Origine des fonds : pourquoi on vous la demande</h3>
      <p>
        Quand le premier versement est important, ou qu'il provient d'une vente, d'un héritage ou
        d'une donation, l'assureur peut demander un justificatif : acte notarié, relevé de compte,
        attestation de cession. Ce n'est pas un soupçon, c'est une obligation légale de l'assureur.
        Préparez-le dès le début : il s'agit de la cause la plus courante de retard à l'ouverture.
      </p>

      <h2>Étape 5 : gestion libre ou gestion pilotée, à décider avant le versement</h2>
      <p>
        Le mode de gestion se choisit dès la souscription, même s'il peut évoluer ensuite. En
        gestion libre, vous sélectionnez vous-même chaque unité de compte et vous décidez des
        arbitrages. En gestion pilotée, vous signez un mandat d'arbitrage qui confie les décisions
        à un professionnel, selon un profil d'allocation. Les deux ont un coût et des conséquences
        pour l'ISR : en moyenne en 2025, les frais de contrat sont de 0,79 % par an en gestion libre
        contre 1,08 % en gestion pilotée, et la part réellement labellisée d'une grille pilotée
        varie selon le profil.
      </p>
      <p>
        Cette décision a un article dédié :{" "}
        <LienArticle slug="gestion-pilotee-ou-gestion-libre-assurance-vie-isr">
          gestion pilotée ou gestion libre en assurance vie ISR
        </LienArticle>
        . Retenez ici la règle de souscription : si vous optez pour la gestion pilotée, exigez la
        grille d'allocation et la convention de mandat <em>avant</em> de signer, et calculez la part
        de supports labellisés. Si vous optez pour la gestion libre, assurez-vous que la liste
        des supports ISR ouverts à votre contrat est consultable et qu'elle contient les fonds
        qui vous intéressent.
      </p>

      <h2>Étape 6 : répartir le premier versement entre fonds en euros et unités de compte</h2>
      <p>
        C'est là que le projet devient concret, et que l'on constate parfois que le contrat
        « responsable » ne l'est pas autant qu'on le croyait. Le premier versement se répartit
        entre le fonds en euros (capital garanti par l'assureur, rendement variable, pas de label
        ISR par nature) et les unités de compte (pas de garantie en capital, supports possiblement
        labellisés). Plus la part en unités de compte est grande, plus la dimension ISR du contrat
        est réelle, mais plus le risque de perte en capital l'est aussi.
      </p>
      <p>
        Deux précisions utiles. Les fonds en euros ne portent pas, en règle générale, de Label ISR :
        leur contenu est celui du portefeuille général de l'assureur, dont une part peut être
        investie selon des critères ESG propres à l'assureur. Si votre priorité est l'absence
        d'exposition à certains secteurs, c'est une question à poser directement : nous l'abordons
        dans{" "}
        <LienArticle slug="que-finance-votre-assurance-vie-comment-le-savoir">
          que finance votre assurance vie, et comment le savoir
        </LienArticle>
        . Par ailleurs, certains contrats conditionnent l'accès au fonds en euros à une part minimale
        en unités de compte, ou limitent la part du fonds en euros dans le versement : lisez ce
        point dans la note d'information, il détermine ce que vous pouvez réellement faire de votre
        premier versement.
      </p>
      <h3>Une répartition illustrative pour comprendre le mécanisme</h3>
      <p>
        L'exemple suivant est purement pédagogique, il ne constitue pas une recommandation. Pour un
        premier versement de 20 000 € avec un contrat qui impose au moins 30 % en unités de compte,
        la répartition minimale est de 6 000 € en UC et 14 000 € maximum sur le fonds en euros. Si
        vous souhaitez que votre épargne soit majoritairement ISR, vous choisirez davantage d'UC,
        avec la contrepartie du risque. Il n'y a pas de bonne répartition universelle : elle dépend
        de votre horizon, de votre tolérance au risque et de votre capacité à subir une baisse
        temporaire.
      </p>
      <p>
        Avant de valider, lisez pour chaque unité de compte le DIC : indicateur de risque, frais
        courants, horizon recommandé, et mentions de durabilité. Un fonds « Article 8 » n'a pas
        les mêmes contraintes qu'un fonds « Article 9 », et un fonds labellisé n'est pas
        automatiquement le plus exigeant sur vos critères personnels. Notre{" "}
        <a href="/outils/decodeur-label">décodeur de labels</a> aide à situer chaque mention.
      </p>

      <h2>Étape 7 : la clause bénéficiaire, un acte de transmission à soigner</h2>
      <p>
        La clause bénéficiaire désigne qui reçoit le capital au décès. Elle est souvent traitée en
        dernière minute, alors qu'elle engage votre transmission pendant des décennies. Elle est
        aussi, pour les épargnants attachés à leurs valeurs, un moyen de prolonger leur démarche :
        on peut désigner une association ou une fondation reconnue, dont la capacité à recevoir doit
        être vérifiée au préalable.
      </p>
      <p>
        Les règles fiscales de la transmission par assurance vie sont favorables mais encadrées, et
        elles se vérifient sur les sources officielles : pour les primes versées avant 70 ans, un
        abattement par bénéficiaire s'applique avant un prélèvement forfaitaire ; pour les primes
        versées après 70 ans, un abattement global s'applique sur les primes, et les gains sont
        exonérés. Les montants et taux sont fixés par le code général des impôts et peuvent évoluer :
        vérifiez-les sur{" "}
        <a href="https://www.impots.gouv.fr" target="_blank" rel="noreferrer">
          impots.gouv.fr
        </a>{" "}
        avant de décider, ou demandez un point à un notaire ou à un conseiller. Pour le lien entre
        valeurs et transmission, voir{" "}
        <LienArticle slug="assurance-vie-enfants-transmettre-valeurs">
          assurance vie, enfants et transmission de valeurs
        </LienArticle>
        .
      </p>
      <p>
        Quelques réflexes de rédaction : nommez chaque bénéficiaire avec nom, prénom, date et lieu
        de naissance ; précisez les parts ; prévoyez un bénéficiaire de second rang ; évitez la
        formule vague « mes enfants nés ou à naître » sans réfléchir à ses effets si vous avez une
        famille recomposée. La clause peut être modifiée à tout moment tant que le contrat n'a pas
        été accepté par un bénéficiaire, dans les conditions prévues par la loi : une relecture
        tous les deux ou trois ans, et après chaque événement familial, évite les mauvaises
        surprises.
      </p>

      <h2>Étape 8 et 9 : signer, verser, puis surveiller l'ouverture</h2>
      <p>
        Avant de signer, relisez le projet de contrat. C'est le document qui engage l'assureur, et
        la loi impose qu'il regroupe les frais dans une même rubrique. Cherchez, dans l'ordre : le
        tableau des frais, les conditions de rachat (partiel ou total), les modalités de
        transfert, la liste des supports et le texte de la clause bénéficiaire par défaut.
      </p>
      <p>
        Le premier versement s'effectue par virement ou prélèvement depuis un compte à votre nom,
        parfois par chèque. L'argent est investi selon la répartition choisie, mais la date de prise
        d'effet n'est pas toujours celle de la signature : demandez à l'assureur comment il fixe la
        date de valorisation de vos supports, car elle détermine le cours auquel vous entrez dans
        les fonds.
      </p>
      <h3>Le délai de renonciation : 30 jours pour reprendre sa liberté</h3>
      <p>
        Après la conclusion du contrat, vous disposez d'un délai de 30 jours calendaires, à compter
        du moment où vous êtes informé de la conclusion, pour y renoncer, par lettre recommandée avec
        accusé de réception ou envoi recommandé électronique. L'assureur doit vous restituer les
        sommes versées dans les 30 jours calendaires suivant la réception de votre demande. Ce délai
        est un vrai filet de sécurité : si, en relisant le contrat reçu, vous découvrez des frais
        que vous n'aviez pas compris ou une liste de supports différente de celle annoncée, vous
        pouvez renoncer sans motif.
      </p>
      <p>
        Le délai de renonciation s'allonge lorsque l'information précontractuelle n'a pas été
        correctement remise : il court alors à partir de la remise des documents manquants, dans la
        limite de huit ans à compter de la date où vous avez été informé de la conclusion du
        contrat. La fiche officielle de{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15268"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>{" "}
        détaille les situations. Conservez la preuve de la date de conclusion indiquée par l'assureur.
      </p>
      <h3>Vérifier que les supports investis sont bien ceux demandés</h3>
      <p>
        Dans les semaines suivant l'ouverture, contrôlez l'avis d'opéré ou le premier relevé : les
        supports, les montants et les dates doivent correspondre à votre demande. En cas d'écart,
        écrivez rapidement. Cette vérification est d'autant plus importante en ISR qu'une confusion
        de ligne (un fonds « classique » à la place d'un fonds labellisé de nom proche) se
        remarque plus facilement dans les premières semaines qu'au bout de deux ans.
      </p>

      <h2>Souscrire seul, en ligne ou avec un conseiller : ce qui change dans les étapes</h2>
      <p>
        Les neuf étapes sont identiques, mais la part que vous prenez en charge varie. Le tableau
        suivant en donne une lecture générale ; elle ne remplace pas la lecture des documents de
        l'acteur que vous retiendrez.
      </p>
      <table>
        <thead>
          <tr>
            <th>Canal</th>
            <th>Ce que vous faites vous-même</th>
            <th>Ce que fait le distributeur</th>
            <th>Point à surveiller</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Souscription en ligne</td>
            <td>Comparer, choisir, remplir et signer, vérifier les supports ISR</td>
            <td>Collecte des questionnaires et vérification des pièces</td>
            <td>L'absence d'un interlocuteur pour challenger vos choix</td>
          </tr>
          <tr>
            <td>Banque ou agence d'assureur</td>
            <td>Présenter votre projet, relire l'offre proposée</td>
            <td>Propose en priorité la gamme maison</td>
            <td>Gamme ISR parfois réduite, frais d'entrée à négocier</td>
          </tr>
          <tr>
            <td>Conseiller en gestion de patrimoine</td>
            <td>Fournir des informations complètes et poser vos questions</td>
            <td>Analyse du besoin, sélection de contrats, aide à la rédaction de la clause</td>
            <td>Mode de rémunération à connaître avant de s'engager</td>
          </tr>
        </tbody>
      </table>
      <p>
        Dans tous les cas, demandez qui vous conseille et sous quel statut. Un intermédiaire
        d'assurance est immatriculé à l'ORIAS, le registre officiel (orias.fr), que vous pouvez
        consulter gratuitement. Pour notre cabinet, la page{" "}
        <a href="/tarifs">tarifs</a> détaille la rémunération. Sur le coût d'un conseil, notre
        article{" "}
        <LienArticle slug="frais-conseiller-gestion-patrimoine-independant">
          combien coûte un conseiller en gestion de patrimoine indépendant
        </LienArticle>{" "}
        pose les ordres de grandeur.
      </p>

      <h2>Les erreurs de souscription les plus fréquentes, et comment les éviter</h2>
      <p>
        Aucune de ces erreurs ne tient à un manque de connaissances financières : elles tiennent à
        un document qu'on n'a pas lu ou à une question qu'on n'a pas posée.
      </p>
      <ol>
        <li>
          <strong>Confondre contrat ISR et fonds ISR.</strong> Vérifiez le Label ISR, support par
          support, sur la liste officielle.
        </li>
        <li>
          <strong>Ne pas demander le total des frais.</strong> Le coût du contrat et celui des fonds
          s'additionnent : exigez un chiffre global par écrit.
        </li>
        <li>
          <strong>Répondre au questionnaire de durabilité par habitude.</strong> Les réponses
          filtrent l'offre ; elles méritent cinq minutes de réflexion.
        </li>
        <li>
          <strong>Laisser la clause bénéficiaire par défaut.</strong> Elle peut ne pas correspondre
          à votre situation familiale.
        </li>
        <li>
          <strong>Verser tout sur le fonds en euros « pour commencer ».</strong> Si votre objectif
          est d'investir de façon responsable, une part nulle d'unités de compte ne finance rien de
          ce que vous voulez cibler.
        </li>
        <li>
          <strong>Ne jamais relire le contrat après la signature.</strong> Les supports évoluent :
          un fonds peut perdre son label ou changer de stratégie, d'où l'intérêt d'une revue annuelle.
        </li>
        <li>
          <strong>Oublier le délai de renonciation.</strong> Il ne dure que 30 jours calendaires :
          relisez le contrat reçu dès son arrivée.
        </li>
      </ol>

      <h2>Après la souscription : les actions utiles dans les 12 mois</h2>
      <p>
        L'ouverture n'est pas la fin du parcours. Trois rendez-vous avec vous-même suffisent à
        garder un contrat aligné.
      </p>
      <ul>
        <li>
          <strong>À un mois :</strong> contrôle des supports investis et conservation du
          contrat, des DIC et des questionnaires signés.
        </li>
        <li>
          <strong>À six mois :</strong> si vous versez régulièrement, vérification que les
          versements programmés suivent la bonne répartition.
        </li>
        <li>
          <strong>À douze mois :</strong> lecture du relevé annuel (frais prélevés par support,
          éventuelles rétrocessions), vérification du label et de la classification des fonds, et
          revue de la clause bénéficiaire.
        </li>
      </ul>
      <p>
        Si, avec le temps, vous découvrez un contrat plus adapté, le changement a des conséquences
        fiscales et d'ancienneté qu'il faut mesurer avant d'agir :{" "}
        <LienArticle slug="passer-epargne-isr-fiscalite-par-enveloppe">
          passer son épargne en ISR, quelle fiscalité selon l'enveloppe
        </LienArticle>{" "}
        détaille les options.
      </p>

      <h2>Vos questions sur la souscription d'une assurance vie ISR</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Souscrire une assurance vie ISR : ce qu'il faut retenir avant de signer</h2>
      <p>
        <strong>La réponse.</strong> Souscrire une assurance vie ISR, c'est ouvrir un contrat
        multisupport, puis y choisir des fonds responsables : le contrat n'est pas « ISR », ses
        supports peuvent l'être. Les neuf étapes sont simples, mais trois exigent de la rigueur :
        le choix du contrat sur le coût total, le questionnaire de préférences de durabilité, et la
        lecture du projet de contrat. Après la signature, 30 jours calendaires pour renoncer.
      </p>
      <p>
        <strong>Le coût de l'inaction.</strong> Signer vite, c'est risquer de payer pendant des
        années des frais que l'on n'avait pas additionnés, ou de découvrir que la moitié des
        supports annoncés comme responsables n'étaient pas labellisés. L'écart se chiffre : sur 15
        ans, un point de frais annuels de plus représente plusieurs milliers d'euros pour un
        versement de quelques dizaines de milliers.
      </p>
      <p>
        <strong>La prochaine étape.</strong> Écrivez votre horizon, listez les trois à cinq critères
        responsables qui comptent pour vous, puis demandez par écrit à chaque contrat envisagé les
        frais annuels totaux et la liste des supports labellisés accessibles. Notre{" "}
        <a href="/outils/simulateur">simulateur de projection</a> aide à mesurer l'effet des frais
        avant de signer.
      </p>
      <p>
        <strong>Et si vous préférez en parler.</strong> Notre cabinet, EXP Capital, est mandataire
        d'intermédiaire d'assurance (ORIAS n° 25005915, vérifiable sur orias.fr). Vous pouvez
        échanger avec un conseiller pour faire le point sur votre projet ; le premier échange est
        offert et sans engagement.{" "}
        <a href="/cgp-investissement-responsable">L'accompagnement proposé</a> ; rémunération
        détaillée sur <a href="/tarifs">tarifs</a>.
      </p>
      <p>
        <em>
          Cet article est informatif et ne constitue pas un conseil personnalisé. Les unités de
          compte supportent un risque de perte en capital ; les performances passées ne préjugent
          pas des performances futures. Les règles et seuils mentionnés peuvent évoluer : vérifiez
          les sources officielles avant toute décision.
        </em>
      </p>
    </>
  );
}
