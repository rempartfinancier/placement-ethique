import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "placer-tresorerie-entreprise-facon-responsable",
  title: "Placer la trésorerie de sa société de façon responsable",
  excerpt:
    "Compte à terme, fonds monétaire ISR, capitalisation, SCPI ou compte-titres : où placer la trésorerie de votre société selon l'horizon et l'IS.",
  readingTime: "13 min",
  category: "Enveloppes",
  date: "2026-12-26",
  tags: ["trésorerie d'entreprise", "holding", "contrat de capitalisation", "ISR", "IS"],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Une SARL ou une SAS peut-elle souscrire un contrat de capitalisation ?",
      a: "Des assureurs acceptent les personnes morales, mais chacun fixe ses conditions selon la forme de la société, son activité et son actionnariat. Une société commerciale peut se voir refuser le contrat ou le seul fonds en euros. Obtenez une réponse écrite avant de préparer le dossier.",
    },
    {
      q: "Une société peut-elle ouvrir une assurance vie avec sa trésorerie ?",
      a: "En pratique, non. L'assurance vie repose sur la vie d'une personne physique assurée et les assureurs la réservent à l'épargne des particuliers. L'enveloppe d'assurance accessible à une société est le contrat de capitalisation, sous réserve de l'accord de l'assureur.",
    },
    {
      q: "Un fonds monétaire est-il sans risque ?",
      a: "Non. Sa valeur liquidative peut baisser et l'investisseur supporte la perte, sans garantie extérieure. Le risque est faible à court terme par construction, puisque le fonds détient des instruments à échéance rapprochée, mais il existe.",
    },
    {
      q: "La trésorerie placée par ma société est-elle couverte par la garantie des dépôts ?",
      a: "Les comptes et comptes à terme d'une entreprise sont couverts par le Fonds de garantie des dépôts et de résolution jusqu'à 100 000 € par client et par établissement bancaire. Les titres, les parts de fonds, les parts de SCPI et les contrats de capitalisation ne relèvent pas de cette garantie des dépôts.",
    },
    {
      q: "Existe-t-il des fonds monétaires labellisés ISR ?",
      a: "Oui, des fonds monétaires portent le label ISR. Le label indique que les émetteurs des titres sont analysés et filtrés sur des critères environnementaux, sociaux et de gouvernance. Il ne signifie pas que l'argent finance des projets verts identifiés.",
    },
    {
      q: "Peut-on placer la trésorerie dans des placements solidaires ?",
      a: "C'est possible pour une fraction que la société accepte de rendre moins disponible. Vérifiez la durée de blocage, la liquidité et le risque de perte dans la documentation du produit, ainsi que l'ouverture de la souscription aux personnes morales, qui n'est pas systématique.",
    },
    {
      q: "Faut-il l'accord des associés pour placer la trésorerie ?",
      a: "Regardez d'abord les statuts. S'ils limitent les pouvoirs du dirigeant au-delà d'un montant ou excluent certaines opérations, il faut respecter cette limite. Même sans clause, une décision écrite des associés est une bonne précaution pour un placement long ou risqué.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>La réponse courte :</strong> découpez la trésorerie par date d'utilisation. Ce qui
          peut sortir dans l'année reste en compte à terme ou en fonds monétaire. Ce qui ne servira
          pas avant cinq ans ou davantage peut aller sur un contrat de capitalisation, un
          compte-titres ou, pour les horizons les plus longs, des parts de SCPI. La démarche
          responsable se juge ensuite ligne par ligne, sur les documents du support : label,
          politique d'exclusion, liste des émetteurs détenus. Le régime fiscal de la société (IS ou
          IR) change le classement des solutions et doit être connu avant de signer.
        </p>
      </div>

      <p>
        Votre société a accumulé du résultat, le compte courant professionnel rapporte peu ou rien,
        et vous ne voulez pas pour autant confier cet argent à n'importe quoi. Prenons un cas
        d'école : une dirigeante de PME dispose de 600 000 € au bilan, dont une partie paiera les
        salaires et la TVA des prochains mois, une autre financera peut-être un local dans deux ans,
        et le reste n'a aucun usage prévu. Trois poches, donc trois réponses différentes.
      </p>
      <p>
        On appelle trésorerie excédentaire la part des disponibilités dont l'exploitation n'a pas
        besoin, même dans une mauvaise année. Seule cette part se place au-delà de quelques mois.
      </p>

      <h2>Quelle part de votre trésorerie pouvez-vous placer ?</h2>
      <p>
        Nous commençons toujours par un échéancier, avant de parler de supports. Partez des soldes
        de fin de mois des deux ou trois derniers exercices et repérez le point le plus bas. Ajoutez
        les décaissements connus : impôt sur les sociétés, TVA, échéances d'emprunt, investissements
        décidés, dividendes envisagés, rachat de parts d'un associé. Gardez par-dessus une marge
        pour le client qui paie avec trois mois de retard.
      </p>
      <p>Ce travail donne en général trois montants :</p>
      <ul>
        <li>la trésorerie d'exploitation, mobilisable à tout moment ;</li>
        <li>la réserve pour les projets datés, à retrouver à la date prévue ;</li>
        <li>l'excédent stable, sans usage identifié avant plusieurs années.</li>
      </ul>
      <p>
        L'erreur la plus fréquente consiste à traiter la totalité comme un excédent parce que le
        solde est élevé le jour de la décision. Une holding sans salariés ni stock peut avoir une
        poche d'exploitation très réduite. Une entreprise de travaux ou de négoce, dont le besoin en
        fonds de roulement varie avec le carnet de commandes, doit en garder beaucoup plus.
      </p>
      <p>
        Cas particulier des holdings : si la trésorerie provient de la cession de titres que vous
        lui aviez apportés, un report d'imposition peut être en jeu. Lorsque la cession intervient
        dans les trois ans de l'apport, le maintien du report suppose de réinvestir au moins 70 % du
        prix dans des activités ou des véhicules éligibles, dans les trois ans de la cession, selon
        le régime issu de la loi de finances pour 2026 décrit par le{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/12039-PGP.html/identifiant=BOI-RPPM-PVBMI-30-10-60-20-20260827"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP
        </a>
        . Un compte à terme, un fonds monétaire ou un contrat de capitalisation ne comptent pas dans
        ce réinvestissement. Vérifiez ce point avec votre avocat fiscaliste avant tout placement.
      </p>

      <h2>Quels placements une société peut-elle utiliser ?</h2>
      <h3>Le compte à terme</h3>
      <p>
        Vous déposez une somme pour une durée fixée d'avance, à un taux prévu au contrat. Une sortie
        anticipée reste en général possible, avec une pénalité sur les intérêts dont la banque fixe
        les conditions (le principe est décrit par{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2372"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        ). Lisez la clause avant de signer, ainsi que le délai de préavis. Les comptes à terme des
        entreprises entrent dans la{" "}
        <a
          href="https://www.garantiedesdepots.fr/fr/connaitre-mes-garanties/je-detiens-des-comptes-et-des-livrets-bancaires-quelles-sont-mes-garanties"
          target="_blank"
          rel="noreferrer"
        >
          garantie des dépôts
        </a>
        , dans la limite de 100 000 € par client et par établissement bancaire. Au-delà, vous portez
        le risque de la banque sur le surplus.
      </p>
      <p>
        Côté responsabilité, le dépôt rejoint le bilan de la banque. Vous ne choisissez pas ce qu'il
        finance, sauf offre spécifique dont il faut demander le cahier des charges et le reporting.
      </p>

      <h3>Le fonds monétaire</h3>
      <p>
        Il investit dans des titres de dette à très courte échéance et se revend généralement sous
        quelques jours au plus. La réglementation européenne distingue les fonds « court terme »,
        dont la maturité moyenne pondérée ne dépasse pas 60 jours, et les fonds « standard », qui
        peuvent aller jusqu'à six mois (voir les{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2025-02/publication_mmf_nouveau_format_0225.pdf"
          target="_blank"
          rel="noreferrer"
        >
          indicateurs publiés par l'AMF
        </a>
        ). Le capital n'est pas garanti et la perte éventuelle reste à la charge de l'investisseur.
        Son rendement suit les taux courts et baisse avec eux.
      </p>

      <h3>Le contrat de capitalisation</h3>
      <p>
        C'est un contrat d'épargne souscrit auprès d'un assureur, sans assuré ni clause
        bénéficiaire, qui peut contenir un fonds en euros et des unités de compte (parts de fonds).
        Les rachats sont possibles en cours de vie, avec un délai de règlement et parfois des
        pénalités selon le contrat. Il se conçoit sur cinq à huit ans au moins pour une société, le
        temps d'amortir les frais et de supporter les variations des unités de compte. La garantie
        des dépôts ne le couvre pas ; les assureurs relèvent d'un mécanisme distinct, dont vous
        vérifierez l'étendue pour une personne morale.
      </p>

      <h3>Les parts de SCPI</h3>
      <p>
        La SCPI détient de l'immobilier locatif et distribue des revenus qui ne sont pas garantis.
        La valeur des parts peut baisser et la société de gestion ne garantit ni leur rachat ni leur
        revente : la sortie suppose un acheteur et peut prendre des mois. L'{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2023-12/2023_investir_dans_une_scpi.pdf"
          target="_blank"
          rel="noreferrer"
        >
          AMF
        </a>{" "}
        présente ce placement comme un investissement de long terme. Avec les frais de souscription,
        nous ne l'envisageons que sur dix ans ou davantage, pour une fraction de l'excédent stable.
      </p>

      <h3>Le compte-titres</h3>
      <p>
        Il loge en direct des obligations, des actions, des fonds et des ETF, avec la plus grande
        liberté de choix. Les obligations courtes détenues jusqu'à l'échéance offrent une visibilité
        sur les flux, sous réserve que l'émetteur paie. Les actions n'ont leur place que dans
        l'excédent que la société peut immobiliser huit ans ou plus et voir baisser fortement en
        chemin.
      </p>

      <h2>Tableau comparatif : horizon, risque et disponibilité</h2>
      <table>
        <thead>
          <tr>
            <th>Support</th>
            <th>Horizon adapté</th>
            <th>Risque sur le capital</th>
            <th>Disponibilité</th>
            <th>Impôt d'une société à l'IS</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Compte à terme</strong>
            </td>
            <td>Quelques mois à quelques années</td>
            <td>Défaillance de la banque au-delà du plafond garanti</td>
            <td>À l'échéance, ou avant avec pénalité</td>
            <td>Intérêts imposés à mesure qu'ils courent</td>
          </tr>
          <tr>
            <td>
              <strong>Fonds monétaire</strong>
            </td>
            <td>Quelques jours à un an ou deux</td>
            <td>Faible, mais perte possible</td>
            <td>Quelques jours au plus, en général</td>
            <td>Variation de valeur imposée chaque année</td>
          </tr>
          <tr>
            <td>
              <strong>Contrat de capitalisation</strong>
            </td>
            <td>Cinq à huit ans et plus</td>
            <td>Selon la répartition entre fonds en euros et unités de compte</td>
            <td>Rachat possible, avec délai</td>
            <td>Base forfaitaire annuelle, régularisée à la sortie</td>
          </tr>
          <tr>
            <td>
              <strong>Parts de SCPI</strong>
            </td>
            <td>Dix ans et plus</td>
            <td>Perte possible, revenus variables</td>
            <td>Faible, revente non garantie</td>
            <td>Quote-part de résultat imposée chez la société</td>
          </tr>
          <tr>
            <td>
              <strong>Compte-titres</strong>
            </td>
            <td>Selon les titres : d'un an à huit ans et plus</td>
            <td>De modéré à élevé</td>
            <td>Bonne pour les titres cotés liquides, au prix du jour</td>
            <td>Coupons, dividendes, plus-values ; règle annuelle pour les fonds</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les durées de ce tableau sont nos repères de travail. Le document d'informations clés de
        chaque produit indique sa propre période de détention recommandée.
      </p>

      <h2>Comment un contrat de capitalisation est-il imposé à l'IS ?</h2>
      <p>
        La société paie l'impôt chaque année sur un rendement forfaitaire, même sans aucun rachat.
        Le contrat relève des primes de remboursement de l'article 238 septies E du code général des
        impôts, dont le{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/2009-PGP.html/identifiant%3DBOI-BIC-PDSTK-10-20-60-10-20120912"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP
        </a>{" "}
        précise le champ. Quand la valeur de remboursement n'est pas connue d'avance, on retient un
        taux égal à 105 % du dernier taux mensuel des emprunts d'État à long terme connu à la
        souscription. Ce taux reste celui du contrat, et il s'applique chaque année à la prime
        versée augmentée des montants déjà imposés (
        <a
          href="https://bofip.impots.gouv.fr/bofip/2432-PGP.html/identifiant=BOI-BIC-PDSTK-10-20-60-20-20141020"
          target="_blank"
          rel="noreferrer"
        >
          modalités d'imposition
        </a>
        ). Si le contrat garantit une valeur minimale de remboursement supérieure au résultat du
        forfait, la garantie l'emporte. Au rachat, la différence entre le gain réel et les montants
        déjà taxés est régularisée.
      </p>
      <p>
        Exemple pédagogique, avec des hypothèses que nous choisissons pour le calcul : 200 000 €
        versés, taux d'emprunt d'État supposé de 3 % à la souscription, IS à 25 %. Le taux
        forfaitaire est de 3,15 %. La première année, la société ajoute 6 300 € à son résultat et
        paie 1 575 € d'IS. La deuxième, le montant imposable passe à environ 6 500 €. Si le contrat
        n'a rapporté que 4 000 € la première année, l'impôt de 1 575 € représente près de 40 % du
        gain réel, et l'écart ne se corrige qu'à la sortie. S'il a rapporté 10 000 €, les 3 700 €
        non taxés attendent le rachat. Ces chiffres sont illustratifs : les unités de compte peuvent
        perdre en capital et les performances passées ne préjugent pas des performances futures.
      </p>
      <p>
        Le forfait avantage donc un contrat investi pour la durée dans des supports dont on attend
        plus que le taux d'État. Il pénalise un contrat placé presque entièrement en supports
        prudents à faible rendement. Demandez à votre expert-comptable comment il suivra ces
        montants d'un exercice à l'autre avant de souscrire.
      </p>

      <h2>Société à l'IS ou société patrimoniale à l'IR : qu'est-ce qui change ?</h2>
      <p>
        À l'IS, les produits financiers entrent dans le résultat de la société et sont imposés au
        taux de 25 %. Un{" "}
        <a
          href="https://entreprendre.service-public.gouv.fr/vosdroits/F23575"
          target="_blank"
          rel="noreferrer"
        >
          taux réduit de 15 %
        </a>{" "}
        s'applique jusqu'à 42 500 € de bénéfice si le chiffre d'affaires ne dépasse pas 10 millions
        d'euros et si le capital, entièrement libéré, est détenu à 75 % au moins par des personnes
        physiques (ou par une société remplissant elle-même cette condition). Les fonds détenus en
        direct, monétaires compris, sont évalués à chaque clôture : la hausse de valeur liquidative
        est imposée même sans vente, en application de l'article 209-0 A (
        <a
          href="https://bofip.impots.gouv.fr/bofip/4421-PGP.html/identifiant=BOI-IS-BASE-10-20-10-20120912"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP
        </a>
        ). Certains fonds investis à 90 % au moins en actions européennes en sont exclus. Sortir
        ensuite l'argent vers les associés ajoute une seconde imposition, sur le dividende.
      </p>
      <p>
        Une société civile à l'IR dont les associés sont des personnes physiques fonctionne
        autrement. Les revenus financiers sont imposés chez les associés, à proportion de leurs
        droits, qu'ils soient distribués ou laissés dans la société. Intérêts, dividendes et
        plus-values suivent alors les règles des particuliers, avec un prélèvement forfaitaire
        unique de{" "}
        <a
          href="https://entreprendre.service-public.gouv.fr/actualites/A18796"
          target="_blank"
          rel="noreferrer"
        >
          31,4 % depuis le 1er janvier 2026
        </a>
        , sauf option pour le barème. Le contrat de capitalisation y est imposé au rachat, selon son
        régime propre : faites confirmer le taux de prélèvements sociaux applicable à votre montage.
        Quand l'un des associés est lui-même une société à l'IS, sa quote-part est calculée selon
        les règles de l'IS (
        <a
          href="https://bofip.impots.gouv.fr/bofip/7747-PGP.html/identifiant=BOI-BIC-BASE-10-20-10-20210512"
          target="_blank"
          rel="noreferrer"
        >
          article 238 bis K
        </a>
        ).
      </p>

      <h2>Que veut dire « ISR » pour un fonds monétaire ou obligataire court ?</h2>
      <p>
        Le gérant applique des critères environnementaux, sociaux et de gouvernance aux émetteurs
        auxquels il prête pour quelques semaines ou quelques mois. Dans un fonds monétaire, ces
        émetteurs sont souvent des banques, de grandes entreprises et des entités publiques. Le
        filtre porte donc sur l'emprunteur dans son ensemble. Une banque bien notée peut continuer à
        financer des activités que vous refusez, et votre argent n'est pas fléché vers un projet.
      </p>
      <p>
        Le{" "}
        <a
          href="https://www.economie.gouv.fr/particuliers/gerer-mon-argent/gerer-mon-budget-et-mon-epargne/label-investissement-socialement-responsable-isr-comment-ca-marche"
          target="_blank"
          rel="noreferrer"
        >
          label ISR
        </a>{" "}
        garantit une méthode contrôlée, avec depuis 2024 des exclusions touchant le charbon, les
        hydrocarbures non conventionnels et les nouveaux projets pétroliers et gaziers. Des termes
        comme « durable » ou « ESG » dans le nom d'un fonds sont par ailleurs encadrés par des
        orientations européennes que l'
        <a
          href="https://www.amf-france.org/en/news-publications/news/amf-updates-its-policy-following-its-decision-comply-esma-guidelines-names-esg-funds"
          target="_blank"
          rel="noreferrer"
        >
          AMF applique
        </a>
        . Une obligation verte court terme, elle, affecte les fonds levés à des projets décrits par
        l'émetteur, dont la qualité se lit dans le cadre d'émission et le rapport d'allocation.
      </p>
      <p>
        Avant de retenir un fonds, demandez l'inventaire des dix premiers émetteurs, la liste des
        exclusions et la part du portefeuille analysée. Notre{" "}
        <LienArticle slug="guide-achat-fonds-etf-isr">
          guide d'achat des fonds et ETF ISR
        </LienArticle>{" "}
        détaille les documents à lire. Si la société a une politique d'achats ou des engagements
        publics, écrivez vos exclusions et comparez-les à cet inventaire : un label ne les reprend
        pas forcément.
      </p>

      <h2>Quels risques le dirigeant doit-il regarder ?</h2>
      <p>
        La perte en capital concerne les fonds, les unités de compte, les titres et les SCPI. Un
        compte à terme expose au risque de la banque au-delà du plafond garanti. La liquidité est le
        second sujet : une somme bloquée ou invendable au moment d'une échéance fiscale oblige à
        emprunter ou à vendre au plus mauvais moment.
      </p>
      <p>
        Le troisième risque est juridique. La société est{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038589931/2023-01-01"
          target="_blank"
          rel="noreferrer"
        >
          gérée dans son intérêt social
        </a>
        , en prenant en considération les enjeux sociaux et environnementaux de son activité
        (article 1833 du code civil). Un placement doit rester compatible avec cet intérêt et avec
        les statuts. En SARL, le gérant{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006223141"
          target="_blank"
          rel="noreferrer"
        >
          répond de ses fautes de gestion
        </a>{" "}
        et des violations des statuts. Mettre la trésorerie nécessaire aux salaires sur un support
        risqué est le type même de décision qu'on vous reprocherait en cas de difficulté. Vérifiez
        aussi que l'objet social n'interdit pas la gestion de placements, surtout dans une société
        civile, et que la répétition d'opérations financières ne change pas la nature de votre
        activité aux yeux de l'administration.
      </p>

      <h2>Comment décider, en quatre étapes ?</h2>
      <p>Nous suivons un ordre que l'on peut appeler « dates d'abord, supports ensuite ».</p>
      <ol>
        <li>Établir l'échéancier et chiffrer les trois poches, avec l'expert-comptable.</li>
        <li>
          Rédiger une page de politique de placement : montant, horizon, perte acceptable,
          exclusions, personne habilitée à signer. Les associés l'approuvent.
        </li>
        <li>
          Comparer pour chaque poche deux ou trois offres sur le rendement net de frais et d'impôt,
          le délai de sortie et les documents extra-financiers.
        </li>
        <li>
          Revoir l'ensemble à chaque clôture, et plus tôt si un projet change de date ou si un label
          est retiré.
        </li>
      </ol>
      <p>
        Pour la dirigeante de notre exemple, cela pourrait donner un compte à terme et un fonds
        monétaire pour les deux premières poches, puis un contrat de capitalisation ou un
        compte-titres pour l'excédent. La proportion dépend de l'échéancier : plus le projet de
        local est proche et coûteux, plus la part investie à long terme diminue. Il s'agit d'un
        schéma d'illustration.
      </p>
      <p>
        Si vous envisagez un contrat de capitalisation, notre{" "}
        <LienArticle slug="avis-patrimoine-vie-plus-uaf-life-version-absolue">
          avis sur les deux contrats que distribue le cabinet
        </LienArticle>{" "}
        montre les points à contrôler sur un contrat, limites comprises. Et si une partie de la
        somme a vocation à sortir de la société, la question se pose alors à titre personnel :{" "}
        <LienArticle slug="ou-placer-argent-facon-ethique-montant">
          nos repères par palier de montant
        </LienArticle>{" "}
        partent de cette situation.
      </p>

      <h2>Vos questions sur la trésorerie d'entreprise responsable</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Un échéancier écrit suffit pour commencer</h2>
      <p>
        Vous pouvez placer l'excédent de votre société sans renoncer à vos exigences, à condition de
        séparer les sommes selon leur date d'emploi et de lire les inventaires. Laisser la décision
        en suspens coûte le rendement des mois qui passent, et l'inflation réduit le pouvoir d'achat
        d'un solde qui ne rapporte rien.
      </p>
      <p>
        Commencez par l'échéancier. Pour comprendre ce que recouvre{" "}
        <a href="/placement-ethique">un placement éthique</a> avant de fixer vos exclusions, la page
        dédiée pose les définitions. Si vous voulez confronter votre projet à un regard extérieur,
        EXP Capital propose un premier échange offert et sans engagement pour{" "}
        <a href="/contact">échanger avec un conseiller</a>. Notre rémunération est publiée sur la
        page <a href="/tarifs">tarifs</a> et{" "}
        <a href="/cgp-investissement-responsable">l'accompagnement du cabinet</a> y est décrit à
        part.
      </p>
      <p>
        <em>
          Article informatif, à jour au 26 décembre 2026. Les placements autres que les dépôts
          garantis comportent un risque de perte en capital. La fiscalité d'une société se vérifie
          avec son expert-comptable ou son avocat.
        </em>
      </p>
    </>
  );
}
