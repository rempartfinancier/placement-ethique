import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "ifi-impot-fortune-immobiliere-scpi-assurance-vie-placements",
  title: "IFI : quels placements entrent dans le calcul ?",
  excerpt:
    "SCPI, assurance vie, OPCI, forêts, dettes, dons : ce que vos placements ajoutent à la base de l'IFI ou en retirent, et ce qu'un label ISR n'y change pas.",
  readingTime: "22 min",
  category: "Fiscalité",
  date: "2026-12-26",
  tags: ["IFI", "SCPI", "assurance vie", "unités de compte", "démembrement", "dons", "fiscalité"],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Une assurance vie est-elle soumise à l'IFI ?",
      a: "Pour partie seulement, et seulement si le contrat est rachetable. La valeur de rachat au 1er janvier entre dans la base à hauteur de la fraction des unités de compte constituées d'actifs immobiliers imposables : SCPI, OPCI, SCI, et certaines autres. Le fonds en euros et les unités de compte en actions ou en obligations sans immobilier imposable n'y entrent pas.",
    },
    {
      q: "Les parts de SCPI sont-elles imposables dès la première part ?",
      a: "Oui, si votre patrimoine immobilier net taxable dépasse 1 300 000 €. Le seuil de détention de 10 % qui écarte certaines participations vise les sociétés ayant une activité industrielle, commerciale, artisanale, agricole ou libérale. Une SCPI, société civile qui loue des immeubles, n'en relève pas. Seule la fraction immobilière de la valeur de vos parts est retenue.",
    },
    {
      q: "Une SCPI labellisée ISR paie-t-elle moins d'IFI ?",
      a: "Non. Les règles de l'IFI regardent la nature de l'actif détenu et, pour certains fonds, votre niveau de participation. Le label ISR, la classification SFDR et les objectifs environnementaux de la société de gestion n'y figurent pas. À valeur et fraction immobilière égales, une SCPI labellisée et une SCPI qui ne l'est pas ajoutent le même montant à votre base.",
    },
    {
      q: "Le nu-propriétaire de parts de SCPI doit-il les déclarer ?",
      a: "En principe non : l'usufruitier déclare le bien pour sa valeur en pleine propriété. La loi prévoit des exceptions, dans lesquelles chacun déclare sa part, par exemple pour l'usufruit légal du conjoint survivant. En contrepartie, l'emprunt qui a financé une nue-propriété non imposable chez vous ne se déduit pas de vos autres biens.",
    },
    {
      q: "L'emprunt qui a financé ma résidence principale est-il déductible ?",
      a: "Oui, pour le capital restant dû au 1er janvier et les intérêts échus ou courus non payés, dans la limite de la valeur imposable du logement, soit 70 % de sa valeur vénale après l'abattement. Un prêt in fine n'est retenu que pour une fraction qui diminue chaque année.",
    },
    {
      q: "Un don à une association écologique réduit-il l'IFI ?",
      a: "Le plus souvent non. La réduction d'IFI vise une liste fermée de bénéficiaires, parmi lesquels les fondations reconnues d'utilité publique, qui peuvent avoir pour objet la défense de l'environnement, des établissements de recherche et d'enseignement et des structures d'insertion. Une association d'intérêt général ordinaire ouvre droit à une réduction d'impôt sur le revenu, sans effet sur l'IFI. Demandez à l'organisme à quel titre il délivre ses reçus.",
    },
    {
      q: "Faut-il joindre des justificatifs à la déclaration d'IFI ?",
      a: "En principe non, ni pour les dettes ni pour les dons. Vous remplissez la déclaration n° 2042-IFI et ses annexes avec votre déclaration de revenus, et vous conservez les pièces pour les produire si l'administration les demande. Les bois, forêts et parts de groupements forestiers font exception : le certificat administratif est à fournir lors de la première demande d'exonération partielle.",
    },
    {
      q: "Que se passe-t-il si je vends mes SCPI en cours d'année ?",
      a: "Rien pour l'IFI de l'année en cours, qui est figé au 1er janvier. La vente retire les parts de la base au 1er janvier suivant, et le prix encaissé n'entre pas dans la base tant qu'il n'est pas réinvesti dans l'immobilier. La cession a son propre coût, fiscal et commercial, à comparer à l'économie attendue.",
    },
  ],
};

const BOFIP = "https://bofip.impots.gouv.fr/bofip";
const SP_CALCUL = "https://www.service-public.gouv.fr/particuliers/vosdroits/F138";
const SP_BIENS = "https://www.service-public.gouv.fr/particuliers/vosdroits/F563";
const PLF_2027 =
  "https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire";
const PLF_2027_DOSSIER = "https://www.senat.fr/dossier-legislatif/pjlf2027.html";

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>La réponse courte :</strong> l'impôt sur la fortune immobilière (IFI) est dû quand
          le patrimoine immobilier net taxable du foyer dépasse <strong>1 300 000 €</strong> au 1er
          janvier. Vos placements comptent pour leur part immobilière : parts de SCPI, d'OPCI et de
          SCI, y compris logées dans une assurance vie ou un contrat de capitalisation rachetables.
          Les actions, les obligations, les livrets et le fonds en euros n'entrent pas dans la base,
          sous réserve de quelques règles pour les fonds et foncières qui détiennent des immeubles.
          Le caractère responsable d'un placement ne change rien au calcul : seuls la nature de
          l'actif, les dettes admises et certains dons le modifient.
        </p>
      </div>

      <p>
        Vous possédez votre logement, un appartement loué, peut-être une maison de famille, et vous
        envisagez des parts de SCPI. Additionnés, ces biens approchent le seuil, ou le dépassent
        déjà. La question devient pratique : qu'ajoute exactement chaque ligne de votre épargne à la
        base de l'IFI, et avec quelle valeur ?
      </p>
      <p>
        Les règles ci-dessous sont celles en vigueur au 26 décembre 2026, tirées du code général des
        impôts (CGI, articles 964 et suivants) tel que le commente le Bulletin officiel des finances
        publiques (BOFiP), qui est la doctrine de l'administration.
      </p>

      <h2>À partir de quel patrimoine paie-t-on l'IFI, et qui est redevable ?</h2>
      <p>
        Le seuil est de 1 300 000 € de patrimoine immobilier <strong>net</strong> taxable, apprécié
        au 1er janvier de l'année d'imposition (
        <a href={`${BOFIP}/11290-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, fait générateur et annualité
        </a>
        ). Une vente, une donation ou un achat réalisés en cours d'année ne modifient pas l'impôt de
        cette année. Un bien encore dans votre patrimoine le 1er janvier se déclare même si une
        promesse de vente est signée ; un immeuble donné par acte authentique avant cette date sort
        de la base du donateur.
      </p>
      <p>
        L'IFI se calcule par foyer, avec une définition plus large que celle de l'impôt sur le
        revenu (
        <a href={`${BOFIP}/11298-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, le redevable et son foyer
        </a>
        ). Les époux et les partenaires de Pacs sont imposés ensemble, sauf cas de résidence séparée
        prévus par la loi. Les concubins notoires le sont aussi, alors qu'ils remplissent deux
        déclarations de revenus : leurs immeubles s'additionnent face à un seul seuil. S'y ajoutent
        les biens des enfants mineurs dont le couple ou le parent a l'administration légale. Les
        enfants majeurs, même rattachés au foyer fiscal pour l'impôt sur le revenu, sont imposés
        pour leur propre compte.
      </p>
      <p>
        Un résident de France est imposé sur ses immeubles situés en France et à l'étranger, sous
        réserve des conventions fiscales. Un non-résident ne l'est que sur ses actifs immobiliers
        français. La personne qui s'installe en France après au moins cinq années civiles passées
        hors de France bénéficie de cette même limitation jusqu'au 31 décembre de la cinquième année
        suivant son arrivée (
        <a href={`${BOFIP}/11293-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, personnes domiciliées en France
        </a>
        ).
      </p>

      <h3>Quel est le barème de l'IFI ?</h3>
      <p>
        Le seuil de 1,3 million d'euros ouvre l'impôt, mais le barème démarre à 800 000 €. Une
        personne à 1 299 000 € ne paie rien ; à 1 300 000 €, l'impôt porte sur tout ce qui dépasse
        800 000 € (
        <a href={`${BOFIP}/11319-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, tarif de l'impôt
        </a>
        ,{" "}
        <a href={SP_CALCUL} target="_blank" rel="noreferrer">
          service-public
        </a>
        ).
      </p>
      <table>
        <thead>
          <tr>
            <th>Fraction de la valeur nette taxable</th>
            <th>Taux</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Jusqu'à 800 000 €</td>
            <td>0 %</td>
          </tr>
          <tr>
            <td>De 800 000 € à 1 300 000 €</td>
            <td>0,50 %</td>
          </tr>
          <tr>
            <td>De 1 300 000 € à 2 570 000 €</td>
            <td>0,70 %</td>
          </tr>
          <tr>
            <td>De 2 570 000 € à 5 000 000 €</td>
            <td>1 %</td>
          </tr>
          <tr>
            <td>De 5 000 000 € à 10 000 000 €</td>
            <td>1,25 %</td>
          </tr>
          <tr>
            <td>Au-delà de 10 000 000 €</td>
            <td>1,50 %</td>
          </tr>
        </tbody>
      </table>
      <p>
        Entre 1 300 000 € et 1 400 000 €, une décote réduit l'impôt : 17 500 € moins 1,25 % de la
        valeur nette taxable. Elle adoucit l'entrée sans la supprimer, puisque l'impôt vaut 1 250 €
        à 1 300 000 €. Dans cette tranche de 100 000 €, chaque euro supplémentaire coûte 0,70 % au
        titre du barème et 1,25 % de décote perdue, soit 1,95 %. C'est la zone où une ligne de SCPI
        pèse le plus lourd.
      </p>

      <h3>Le budget 2027 modifie-t-il l'IFI ?</h3>
      <p>
        La loi de finances pour 2027 a été adoptée définitivement le 18 décembre 2026, puis déférée
        au Conseil constitutionnel (
        <a href={PLF_2027_DOSSIER} target="_blank" rel="noreferrer">
          dossier législatif du Sénat
        </a>
        ). Au 26 décembre, elle n'est pas promulguée. À notre lecture du{" "}
        <a href={PLF_2027} target="_blank" rel="noreferrer">
          texte adopté n° 413
        </a>
        , publié à titre provisoire, aucun de ses articles ne modifie le seuil, le barème,
        l'assiette ou les réductions de l'IFI. Vérifiez la version publiée au Journal officiel avant
        de déposer votre déclaration 2027.
      </p>

      <h2>Quels placements entrent dans le calcul de l'IFI ?</h2>
      <p>
        Tous ceux qui vous font détenir un immeuble, directement ou à travers une société ou un
        fonds. Voici les lignes que l'on trouve le plus souvent dans un patrimoine, avec leur
        traitement.
      </p>
      <table>
        <thead>
          <tr>
            <th>Actif</th>
            <th>Dans la base ?</th>
            <th>Pour quel montant</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Logement, location, terrain détenus en direct</td>
            <td>Oui</td>
            <td>Valeur vénale au 1er janvier</td>
          </tr>
          <tr>
            <td>Parts de SCPI, de SCI, d'OPCI</td>
            <td>Oui</td>
            <td>Fraction immobilière de la valeur des parts</td>
          </tr>
          <tr>
            <td>SCPI ou OPCI en assurance vie ou en capitalisation rachetable</td>
            <td>Oui</td>
            <td>Fraction immobilière de l'unité de compte</td>
          </tr>
          <tr>
            <td>PER ouvert sous forme de compte-titres</td>
            <td>Oui</td>
            <td>Fraction immobilière</td>
          </tr>
          <tr>
            <td>Foncières cotées (SIIC)</td>
            <td>À partir de 5 % du capital ou des droits de vote</td>
            <td>Fraction immobilière</td>
          </tr>
          <tr>
            <td>OPCVM et autres fonds visés par la loi</td>
            <td>Non si les deux seuils ci-dessous sont respectés</td>
            <td>Sinon, fraction immobilière</td>
          </tr>
          <tr>
            <td>Actions et obligations d'entreprises exploitantes, détention sous 10 %</td>
            <td>Non</td>
            <td></td>
          </tr>
          <tr>
            <td>Fonds en euros, livrets, comptes, liquidités</td>
            <td>Non</td>
            <td></td>
          </tr>
          <tr>
            <td>Bois, forêts, groupements forestiers éligibles</td>
            <td>Oui, exonération partielle</td>
            <td>Un quart de la valeur, sous conditions</td>
          </tr>
        </tbody>
      </table>

      <h3>L'immobilier détenu en direct</h3>
      <p>
        Tous les immeubles comptent, bâtis ou non : résidence principale, résidence secondaire,
        biens loués, biens prêtés à un proche, terrains, terres agricoles, constructions en cours
        dans leur état d'avancement au 1er janvier (
        <a href={`${BOFIP}/11303-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, biens imposables
        </a>
        ). Chacun se déclare à sa valeur vénale, c'est-à-dire au prix auquel il aurait pu se vendre
        à cette date. Pour un bien loué, les conditions de location entrent dans l'estimation.
        L'administration met à disposition le service Patrim, dans l'espace particulier
        d'impots.gouv.fr, pour consulter des ventes comparables.
      </p>
      <p>
        L'immobilier affecté à votre activité professionnelle principale peut être exonéré, sous des
        conditions propres aux actifs professionnels (article 975 du CGI). La location meublée
        relève de cette exonération dans des cas limités, liés au statut de loueur en meublé
        professionnel.
      </p>

      <h3>Les parts de SCPI, d'OPCI et de SCI</h3>
      <p>
        Une part de société entre dans la base à hauteur de la fraction de sa valeur qui représente
        des immeubles, détenus directement ou par des filiales. La formule est un coefficient :
        valeur des immeubles imposables divisée par la valeur de l'ensemble des actifs de la
        société, appliquée à la valeur de vos parts (
        <a href={`${BOFIP}/11305-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, fraction immobilière des parts
        </a>
        ). Une SCPI qui détient 92 % d'immeubles et 8 % de trésorerie, avec des parts valant 100 000
        €, ajoute 92 000 € à votre base.
      </p>
      <p>
        Les immeubles que la société affecte à sa propre activité industrielle ou commerciale sont
        écartés du calcul, et la participation inférieure à 10 % dans une société exploitante est
        ignorée. Ces deux règles ne profitent pas à une SCPI ni à une SCI de gestion, dont
        l'activité est civile. Vous êtes imposable dès la première part.
      </p>
      <p>
        Le traitement d'une SCPI dans son ensemble (frais d'entrée, revenus fonciers, liquidité) est
        un autre sujet, que détaille notre article sur le{" "}
        <LienArticle slug="scpi-isr-rendement-net-reel-apres-frais-et-impots">
          rendement net réel d'une SCPI ISR
        </LienArticle>
        . L'IFI s'ajoute à la fiscalité des loyers qu'il décrit, et se déduit du même taux de
        distribution : 0,70 % d'impôt sur la valeur d'une part, dans la tranche correspondante, ce
        sont 0,70 point de rendement en moins, avant d'affiner par la fraction immobilière.
      </p>

      <h3>Les fonds et les foncières cotées : les seuils de 10 %, 20 % et 5 %</h3>
      <p>
        Un fonds d'actions ou un fonds diversifié peut détenir un peu d'immobilier. Pour éviter de
        demander ce calcul à chaque porteur, la loi écarte certains fonds (article 972 bis) quand
        deux conditions sont réunies : votre foyer détient moins de 10 % des droits du fonds, et
        l'actif du fonds est composé, directement ou indirectement, de moins de 20 % d'immobilier
        imposable. Pour les sociétés d'investissement immobilier cotées (article 972 ter), la
        condition unique est de détenir moins de 5 % du capital et des droits de vote (
        <a href={`${BOFIP}/11307-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, exclusions liées au niveau de participation
        </a>
        ).
      </p>
      <table>
        <thead>
          <tr>
            <th>Véhicule</th>
            <th>Condition pour rester hors de l'IFI</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>OPCVM, fonds d'investissement à vocation générale, FCPR et autres fonds listés</td>
            <td>Moins de 10 % des droits et moins de 20 % d'immobilier imposable à l'actif</td>
          </tr>
          <tr>
            <td>SIIC</td>
            <td>Moins de 5 % du capital et des droits de vote</td>
          </tr>
          <tr>
            <td>SCPI, OPCI</td>
            <td>Absents de la liste : fraction immobilière imposable</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les seuils de détention s'apprécient en additionnant ce que détient le foyer en direct et à
        travers ses contrats d'assurance vie ou de capitalisation. Pour un particulier qui possède
        quelques milliers d'euros d'une grande foncière cotée, la condition de 5 % est remplie de
        très loin.
      </p>

      <h2>Les SCPI en assurance vie ou en contrat de capitalisation sont-elles imposables ?</h2>
      <p>
        Oui. L'article 972 du CGI ajoute à la base la valeur de rachat des contrats d'assurance
        rachetables et des bons ou contrats de capitalisation, à hauteur de la fraction représentée
        par des unités de compte constituées d'actifs imposables (
        <a href={`${BOFIP}/11314-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, actifs en unités de compte
        </a>
        ). Ni l'âge de l'assuré ni la date d'ouverture du contrat n'y changent quelque chose.
        L'enveloppe modifie la fiscalité des revenus, elle laisse l'IFI intact sur la partie
        immobilière.
      </p>
      <p>
        Le calcul se fait comme si vous déteniez directement les supports. Prenons un contrat de 200
        000 € réparti entre 120 000 € de fonds en euros, 50 000 € d'unités de compte en actions et
        30 000 € d'une unité de compte SCPI à 90 % immobilière. La base augmente de 27 000 €. Les
        170 000 € restants n'y figurent pas, à condition que les fonds actions respectent les seuils
        ci-dessus.
      </p>
      <p>
        Une clause qui interdit le rachat pendant une durée limitée ne fait pas sortir le contrat de
        l'impôt, et la délégation du contrat en garantie d'un prêt non plus. À l'inverse, un contrat
        sans valeur de rachat n'est pas à déclarer pendant sa phase d'épargne. Le BOFiP cite à ce
        titre le plan d'épargne retraite populaire. Pour le plan d'épargne retraite,{" "}
        <a href={SP_BIENS} target="_blank" rel="noreferrer">
          service-public
        </a>{" "}
        précise que les PER ouverts sous forme de compte-titres sont imposables, durant l'épargne, à
        hauteur de leur fraction immobilière. Avant de conclure qu'un PER assurantiel est hors de la
        base, demandez à l'assureur s'il le considère comme non rachetable et s'il émet une valeur
        IFI.
      </p>
      <p>
        Au terme du contrat, le capital reçu en argent n'est pas un actif immobilier. S'il vous est
        remis en parts de SCPI, ou si vous le réinvestissez dans la pierre, il redevient imposable.
      </p>

      <h2>Où trouver la valeur à déclarer pour une part de SCPI ou une unité de compte ?</h2>
      <p>
        Auprès de la société de gestion pour les parts détenues en direct, auprès de l'assureur pour
        les unités de compte. L'article 313 BQ quater de l'annexe III au CGI les oblige à fournir
        ces informations au redevable qui les demande (
        <a href={`${BOFIP}/11343-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, informations à fournir
        </a>
        ). Les sociétés de gestion adressent souvent une attestation en début d'année ; si vous ne
        l'avez pas reçue, réclamez-la par écrit.
      </p>
      <p>
        L'attestation utile donne la valeur des parts au 1er janvier et la fraction de cette valeur
        qui représente des immeubles imposables. Quand la société a des emprunts in fine ou des
        dettes sans rapport avec ses immeubles, des données complémentaires sont dues, car elles
        modifient le calcul. Vérifiez trois points avant de recopier le chiffre.
      </p>
      <ul>
        <li>
          La date : la valeur doit être celle du 1er janvier de l'année déclarée, et non celle du
          dernier relevé disponible.
        </li>
        <li>
          La quantité : le nombre de parts doit inclure les acquisitions de l'année précédente, même
          si elles ne produisent pas encore de revenus.
        </li>
        <li>
          La nature du montant : valeur d'une part, fraction imposable en pourcentage ou montant
          imposable par part. Appliquer deux fois le coefficient, ou l'oublier, sont deux erreurs
          faciles.
        </li>
      </ul>
      <p>
        Une SCPI publie plusieurs valeurs : le prix de souscription, le prix de retrait, la valeur
        de réalisation issue de l'expertise, la valeur de reconstitution. La loi demande la valeur
        vénale au 1er janvier. Demandez à la société de gestion sur laquelle repose le chiffre de
        son attestation, et conservez la réponse avec le document. Sur une part achetée avec des
        frais d'entrée, le prix de souscription est le plus élevé de ces montants.
      </p>
      <p>
        Pour les SICAV et les fonds communs de placement imposables détenus en direct, la valeur à
        retenir est la dernière valeur de rachat connue au 1er janvier (
        <a href={`${BOFIP}/11360-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, évaluations particulières
        </a>
        ). Si une société détient des immeubles à travers des filiales et que vous ne pouvez pas, de
        bonne foi, obtenir les informations, la loi exclut tout redressement sur cette détention
        indirecte. La preuve de cette impossibilité vous incombe : gardez vos demandes restées sans
        réponse.
      </p>

      <h3>L'inventaire en quatre passes</h3>
      <p>
        Avant de remplir les annexes, nous conseillons de parcourir le patrimoine dans cet ordre.
      </p>
      <ol>
        <li>
          Les murs : chaque immeuble détenu en direct, avec son mode d'occupation et sa valeur
          estimée.
        </li>
        <li>Les parts : SCPI, SCI, OPCI, groupements, avec une attestation par société.</li>
        <li>
          Les contrats : chaque assurance vie, contrat de capitalisation et PER, avec la liste des
          supports au 1er janvier et le montant IFI communiqué par l'assureur, même quand vous
          pensez être entièrement en fonds euros.
        </li>
        <li>
          Les dettes : un tableau d'amortissement ou une attestation de capital restant dû par prêt,
          l'avis de taxe foncière, et pour chaque somme empruntée la dépense qu'elle a financée.
        </li>
      </ol>

      <h2>Quels placements restent en dehors de l'IFI ?</h2>
      <p>
        Les placements financiers sans immobilier imposable. Les comptes courants, les livrets, les
        comptes à terme, le fonds en euros d'une assurance vie, les actions et les obligations
        d'entreprises exploitantes détenues sous le seuil de 10 %, les fonds qui respectent les
        seuils de 10 % et 20 %, les métaux précieux et les objets d'art n'entrent pas dans
        l'assiette.
      </p>
      <p>
        Le fonds en euros mérite une précision, car l'assureur y détient souvent des immeubles.
        L'article 972 vise les unités de compte : la part placée en euros n'est pas retenue, quel
        que soit le patrimoine de l'assureur.
      </p>
      <p>
        La distinction décide de l'effet d'un arbitrage. Passer 100 000 € d'une unité de compte
        immobilière vers le fonds en euros ou vers des actions, à l'intérieur d'un contrat, réduit
        la base au 1er janvier suivant d'un montant voisin de la fraction immobilière. L'arbitrage
        change aussi le risque et le rendement attendu, et le support immobilier peut avoir ses
        propres pénalités ou délais de sortie. Une économie d'impôt de 0,70 % par an ne suffit pas à
        justifier une sortie qui coûterait plusieurs années de cette économie.
      </p>
      <p>
        Les actions cotées, les obligations et les parts de fonds en capital ne sont pas sans risque
        pour autant : leur valeur peut baisser, et vous pouvez perdre une partie du capital investi.
      </p>

      <h2>Comment la résidence principale, le démembrement et les forêts sont-ils traités ?</h2>
      <h3>La résidence principale : un abattement de 30 %</h3>
      <p>
        Le logement que son propriétaire occupe à titre de résidence principale est retenu pour 70 %
        de sa valeur vénale (article 973 du CGI). Un foyer imposé ensemble n'en bénéficie que pour
        un seul logement, et les résidences secondaires comme les biens loués en sont exclus.
      </p>
      <p>
        Un piège concerne les familles qui ont logé leur maison dans une société : les titres d'une
        société civile immobilière de gestion ne donnent pas droit à l'abattement, même si la maison
        détenue par la société est votre résidence principale. Seules les sociétés dites
        transparentes de l'article 1655 ter font exception (
        <a href={`${BOFIP}/11360-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, résidence principale
        </a>
        ).
      </p>

      <h3>Nue-propriété et usufruit : qui déclare ?</h3>
      <p>
        L'usufruitier déclare, pour la valeur en pleine propriété, et le nu-propriétaire ne déclare
        rien (article 968 du CGI,{" "}
        <a href={`${BOFIP}/11310-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, biens démembrés
        </a>
        ). La règle vaut pour un immeuble comme pour des parts de SCPI, dans la limite de leur
        fraction immobilière. Une donation de la nue-propriété avec réserve d'usufruit laisse donc
        toute la valeur chez le donateur.
      </p>
      <p>
        Dans les exceptions, l'usufruitier et le nu-propriétaire déclarent chacun leur fraction
        selon le barème fiscal de l'article 669, lié à l'âge de l'usufruitier. C'est le cas de
        l'usufruit légal du conjoint survivant, et de certaines ventes de la nue-propriété avec
        réserve d'usufruit à des personnes extérieures à la famille et aux donataires. L'usufruit du
        conjoint issu d'une donation entre époux ou d'un testament suit la règle générale.
      </p>
      <p>
        L'achat temporaire de la nue-propriété de parts de SCPI, avec un usufruit souscrit par un
        tiers, laisse en principe les parts hors de votre base jusqu'au remembrement. La
        contrepartie est que la dette contractée pour les acheter ne se déduit pas : un bien non
        imposable ne produit pas de passif déductible. Une personne qui emprunte en comptant à la
        fois sur l'exclusion des parts et sur la déduction du prêt n'obtiendra que la première.
      </p>

      <h3>Bois, forêts et groupements forestiers</h3>
      <p>
        Les bois et forêts ne sont retenus que pour le quart de leur valeur, sous les conditions de
        l'article 793 du CGI auquel renvoie l'article 976 : certificat de l'administration attestant
        que la forêt peut faire l'objet d'une gestion durable, engagement d'appliquer pendant trente
        ans un régime d'exploitation régulière, renouvellement du certificat tous les dix ans avec
        un bilan (
        <a href={`${BOFIP}/11383-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, bois et forêts
        </a>
        ). Des forêts exploitées à titre professionnel peuvent être exonérées en totalité.
      </p>
      <p>
        Les parts de groupements forestiers suivent la même exonération des trois quarts, pour la
        fraction correspondant aux bois et forêts. Quand elles ont été achetées, elles doivent être
        détenues depuis plus de deux ans au 1er janvier ; la condition ne s'applique pas à une
        souscription à la constitution ou à une augmentation de capital. Les groupements forestiers
        dits d'investissement et les sociétés d'épargne forestière n'ouvrent pas droit à cette
        exonération : leurs parts sont retenues selon le droit commun. Avant de souscrire un produit
        présenté comme un placement forestier, demandez sa forme juridique exacte. Un engagement
        rompu entraîne un rappel d'impôt et un droit supplémentaire.
      </p>
      <p>
        Les terres agricoles louées par bail à long terme et les parts de groupements fonciers
        agricoles bénéficient d'une exonération partielle qui leur est propre, avec des plafonds. La
        forêt comme les terres sont des placements peu liquides, au capital non garanti.
      </p>

      <h2>Quelles dettes peut-on déduire de l'IFI ?</h2>
      <p>
        Celles qui existent au 1er janvier, que le foyer supporte réellement, qui se justifient par
        écrit et qui ont financé une dépense liée à un actif imposable (article 974 du CGI,{" "}
        <a href={`${BOFIP}/11364-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, conditions de déductibilité
        </a>
        ). La liste des dépenses est fermée : achat de l'immeuble ou des parts, frais d'acte compris
        ; réparation et entretien ; construction, amélioration et agrandissement ; impôts dus en
        tant que propriétaire.
      </p>
      <p>
        Pour un emprunt amortissable, vous déduisez le capital restant dû et les intérêts échus ou
        courus non payés. Pour les impôts, la taxe foncière, les droits de succession ou de donation
        portant sur un bien imposable et l'IFI lui-même sont admis. La taxe d'habitation, l'impôt
        sur le revenu et les prélèvements sociaux sur les loyers ne le sont pas. Le dépôt de
        garantie versé par votre locataire ne figure pas non plus dans la liste.
      </p>
      <p>
        Quand l'actif n'est imposable qu'en partie, la dette suit la même proportion. Un prêt de 50
        000 € ayant acheté des parts de SCPI à 90 % immobilières se déduit pour 45 000 €. La
        résidence principale bénéficie d'une tolérance : la dette se déduit en entier, sans pouvoir
        dépasser les 70 % de la valeur du logement qui sont imposés.
      </p>

      <h3>Prêt in fine, prêt familial, gros patrimoines : les limites</h3>
      <p>
        Un prêt in fine, remboursé en une fois à l'échéance, est traité comme s'il s'amortissait
        chaque année de façon égale. Pour 300 000 € empruntés sur quinze ans, la somme déductible
        baisse de 20 000 € par année pleine écoulée : après six ans, il reste 180 000 €, alors que
        vous devez toujours 300 000 € à la banque. Un prêt sans terme est amorti sur vingt ans (
        <a href={`${BOFIP}/11365-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, imputation spéciale
        </a>
        ). La même logique s'applique aux emprunts de ce type portés par une société dont vous
        détenez les parts.
      </p>
      <p>
        Les prêts entre membres du foyer ne sont jamais déductibles. Ceux accordés par d'autres
        membres de la famille ou par une société que vous contrôlez sont écartés, sauf, dans
        certains cas, si vous démontrez le caractère normal du prêt (
        <a href={`${BOFIP}/11367-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, passif non déductible
        </a>
        ). Des règles voisines empêchent de faire baisser la valeur de parts avec des dettes de la
        société envers son associé.
      </p>
      <p>
        Enfin, quand le patrimoine imposable brut dépasse 5 millions d'euros et que les dettes
        excèdent 60 % de cette valeur, la moitié seulement de l'excédent est admise, sauf à prouver
        que les emprunts n'avaient pas un objectif principalement fiscal.
      </p>

      <h2>Comment le plafonnement et les dons réduisent-ils l'IFI ?</h2>
      <h3>Le plafonnement à 75 % des revenus</h3>
      <p>
        Pour un résident de France, l'IFI de l'année ajouté aux impôts sur les revenus de l'année
        précédente ne peut pas dépasser 75 % de ces revenus. L'excédent vient en diminution de
        l'IFI, sans être remboursable au-delà (article 979 du CGI,{" "}
        <a href={`${BOFIP}/11336-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, plafonnement
        </a>
        ). Les impôts comptés comprennent l'impôt sur le revenu et les prélèvements sociaux. Les
        revenus sont pris au sens large, y compris des revenus exonérés.
      </p>
      <p>
        Pour les contrats d'assurance vie et de capitalisation, les produits sont retenus lors d'un
        rachat ou du dénouement. Un patrimoine immobilier important avec de faibles revenus
        imposables peut donc être plafonné. La loi vise en revanche les montages dans lesquels des
        revenus sont accumulés dans une société soumise à l'impôt sur les sociétés que le redevable
        contrôle, pour faire jouer le plafond : ils sont alors réintégrés.
      </p>

      <h3>La réduction pour dons : 75 %, dans la limite de 50 000 €</h3>
      <p>
        Un don ouvre droit à une réduction d'IFI égale à 75 % de son montant, plafonnée à 50 000 €
        d'impôt par an, soit un peu plus de 66 000 € de dons (article 978 du CGI,{" "}
        <a href={`${BOFIP}/11334-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, modalités de la réduction
        </a>
        ). La part de réduction qui dépasse le plafond ou l'impôt dû est perdue pour l'IFI, sans
        report.
      </p>
      <p>
        Les bénéficiaires sont énumérés : établissements de recherche, d'enseignement supérieur ou
        artistique d'intérêt général, fondations reconnues d'utilité publique, certaines structures
        d'insertion et entreprises adaptées, Agence nationale de la recherche, fondations
        universitaires et partenariales, certaines associations d'aide à la création d'entreprise (
        <a href={`${BOFIP}/11321-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, organismes éligibles
        </a>
        ). Le don se fait en argent ou en titres cotés, en pleine propriété et sans contrepartie
        autre que symbolique.
      </p>
      <p>
        Les dons comptés pour une année sont ceux effectués entre la date limite de déclaration de
        l'année précédente et celle de l'année en cours. Un don de mai 2027, fait avant votre date
        limite, peut donc réduire l'IFI 2027. La même fraction d'un versement ne donne pas à la fois
        une réduction d'IFI et une réduction d'impôt sur le revenu ; vous pouvez répartir un don
        entre les deux. Le choix d'un organisme et la place du don dans une transmission sont
        traités dans notre article sur la{" "}
        <LienArticle slug="donation-transmission-coherence-valeurs">
          donation et la transmission en cohérence avec vos valeurs
        </LienArticle>
        , à lire si le don vous intéresse au-delà de l'impôt.
      </p>

      <h2>Une épargne responsable change-t-elle quelque chose à l'IFI ?</h2>
      <p>
        Non. Aucune des règles d'assiette, d'évaluation ou de taux ne tient compte d'un label ISR,
        d'une classification SFDR, d'une performance énergétique ou d'un objectif à impact. Une SCPI
        labellisée qui rénove son parc et une SCPI sans démarche environnementale ajoutent le même
        montant à la base si leurs parts ont la même valeur et la même fraction immobilière. Une
        performance énergétique dégradée peut abaisser la valeur vénale d'un logement, mais cela
        relève de l'estimation du bien, au même titre que son emplacement.
      </p>
      <table>
        <thead>
          <tr>
            <th>Décision</th>
            <th>Effet sur l'IFI</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Choisir une SCPI labellisée ISR plutôt qu'une autre</td>
            <td>Aucun</td>
          </tr>
          <tr>
            <td>Remplacer une SCPI par un fonds actions responsable respectant les seuils</td>
            <td>Sortie de la base, avec un autre risque</td>
          </tr>
          <tr>
            <td>Remplacer une SCPI par un fonds actions classique respectant les seuils</td>
            <td>Même sortie de la base</td>
          </tr>
          <tr>
            <td>Détenir une forêt sous engagement de gestion durable</td>
            <td>Base réduite au quart, à cause de la nature de l'actif et des engagements</td>
          </tr>
          <tr>
            <td>Donner à une fondation éligible agissant pour l'environnement</td>
            <td>Réduction de 75 % du don, plafonnée</td>
          </tr>
          <tr>
            <td>Donner à une association non éligible</td>
            <td>Aucun sur l'IFI</td>
          </tr>
        </tbody>
      </table>
      <p>
        La forêt est le cas qui prête à confusion. La « gestion durable » exigée par la loi est une
        condition forestière précise, attestée par un document administratif. Elle ne se déduit pas
        d'un discours de commercialisation et ne s'étend pas aux autres placements « verts ».
      </p>
      <p>
        Choisir des placements selon vos convictions reste possible, et se décide sur d'autres
        critères que cet impôt. Pour les SCPI, notre{" "}
        <LienArticle slug="guide-achat-scpi-isr">guide d'achat des SCPI ISR</LienArticle> donne les
        documents à lire pour savoir ce que recouvre le label avant d'ajouter des parts à une base
        déjà taxée.
      </p>

      <h2>Combien coûte l'IFI sur deux patrimoines types ?</h2>
      <p>
        Les deux exemples sont pédagogiques. Les valeurs, les fractions immobilières et les revenus
        sont des hypothèses, et aucun rendement n'est supposé.
      </p>
      <h3>Exemple 1 : les placements font franchir le seuil</h3>
      <p>
        Un couple marié occupe un logement valant 1 200 000 € et loue un appartement estimé à 450
        000 €. Il détient 200 000 € de parts de SCPI (fraction immobilière de 95 %), un PEA de 150
        000 € sans immobilier imposable, et une assurance vie de 300 000 € dont 40 000 € en unité de
        compte SCPI (fraction de 90 %). Il reste 150 000 € à rembourser sur le logement, et la taxe
        foncière due est de 4 000 €.
      </p>
      <table>
        <thead>
          <tr>
            <th>Ligne</th>
            <th>Montant retenu</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Résidence principale (1 200 000 € après abattement de 30 %)</td>
            <td>840 000 €</td>
          </tr>
          <tr>
            <td>Appartement loué</td>
            <td>450 000 €</td>
          </tr>
          <tr>
            <td>SCPI en direct (200 000 € × 95 %)</td>
            <td>190 000 €</td>
          </tr>
          <tr>
            <td>SCPI en assurance vie (40 000 € × 90 %)</td>
            <td>36 000 €</td>
          </tr>
          <tr>
            <td>PEA, fonds en euros, autres unités de compte</td>
            <td>0 €</td>
          </tr>
          <tr>
            <td>Emprunt et taxe foncière</td>
            <td>− 154 000 €</td>
          </tr>
          <tr>
            <td>Valeur nette avant IFI</td>
            <td>1 362 000 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        L'IFI étant lui-même un passif déductible, on calcule d'abord un impôt théorique sur 1 362
        000 € : 2 934 € au barème, moins 475 € de décote, soit 2 459 €. Après déduction, la base est
        de 1 359 541 €. Le barème donne 2 917 €, la décote 506 €, et l'IFI ressort à environ 2 411
        €.
      </p>
      <p>
        Sans les 226 000 € issus des SCPI, la base resterait sous 1 300 000 € et l'impôt serait nul.
        La totalité des 2 411 € tient donc à ces deux lignes, soit un peu plus de 1 % de leur part
        imposable chaque année. Ce couple a intérêt à intégrer ce coût avant tout nouvel achat
        immobilier.
      </p>

      <h3>Exemple 2 : un don quand le plafonnement joue déjà</h3>
      <p>
        Une personne seule détient 4 000 000 € de patrimoine immobilier net avant déduction de
        l'IFI. Ses revenus de l'année précédente sont de 40 000 €, et l'on suppose 7 000 € d'impôt
        sur le revenu et de prélèvements sociaux. L'impôt théorique est de 25 690 € ; après sa
        déduction, la base de 3 974 310 € donne un IFI de 25 433 €.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Sans don</th>
            <th>Avec 10 000 € de don éligible</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>IFI au barème</td>
            <td>25 433 €</td>
            <td>25 433 €</td>
          </tr>
          <tr>
            <td>Réduction pour don (75 %)</td>
            <td>0 €</td>
            <td>7 500 €</td>
          </tr>
          <tr>
            <td>IFI avant plafonnement</td>
            <td>25 433 €</td>
            <td>17 933 €</td>
          </tr>
          <tr>
            <td>Impôts totaux comparés au plafond de 30 000 €</td>
            <td>32 433 €</td>
            <td>24 933 €</td>
          </tr>
          <tr>
            <td>Réduction par plafonnement</td>
            <td>2 433 €</td>
            <td>0 €</td>
          </tr>
          <tr>
            <td>IFI à payer</td>
            <td>23 000 €</td>
            <td>17 933 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le don de 10 000 € fait baisser l'impôt de 5 067 € au lieu des 7 500 € attendus, et coûte
        donc 4 933 €. La réduction pour don s'impute avant le plafonnement, qui absorbait déjà une
        partie de l'impôt. Un redevable plafonné doit faire ce double calcul avant de fixer le
        montant de son don.
      </p>

      <h2>Quelles erreurs voit-on dans une déclaration d'IFI ?</h2>
      <p>
        La première chose que nous vérifions est l'assurance vie : le relevé annuel affiche une
        valeur globale, et la fraction immobilière se trouve sur un document distinct. Les unités de
        compte immobilières ajoutées par une gestion pilotée passent d'autant plus facilement
        inaperçues que vous ne les avez pas choisies.
      </p>
      <p>
        Viennent ensuite les erreurs de valeur et de passif : une estimation de logement reconduite
        d'année en année, le prix d'achat d'une SCPI recopié à la place de la valeur au 1er janvier,
        le capital d'origine d'un prêt in fine déduit en entier, la dette d'un bien en nue-propriété
        imputée sur les autres actifs, l'abattement de 30 % appliqué à une maison détenue par une
        SCI de famille. Dans l'autre sens, des redevables oublient la taxe foncière et l'IFI
        théorique, ou déclarent en entier des parts dont seule la fraction immobilière est
        imposable.
      </p>
      <p>
        La déclaration se fait sur le formulaire 2042-IFI et ses annexes, en même temps que la
        déclaration de revenus, et l'impôt est réclamé par un avis séparé (
        <a href={`${BOFIP}/11342-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, déclaration
        </a>
        ). Une inexactitude commise de bonne foi entraîne des intérêts de retard. Un manquement
        délibéré ajoute une majoration de 40 %, portée à 80 % en cas de manœuvres frauduleuses ou
        d'abus de droit, et fait perdre l'imputation de la réduction pour dons sur les droits
        rappelés (
        <a href={`${BOFIP}/11347-PGP.html`} target="_blank" rel="noreferrer">
          BOFiP, pénalités
        </a>
        ).
      </p>

      <h2>Vos questions sur l'IFI et vos placements</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Avant le 1er janvier : dresser la liste de ce qui compte</h2>
      <p>
        L'IFI se calcule sur une photographie : les immeubles et la fraction immobilière de vos
        placements au 1er janvier, moins les dettes admises. Connaître cette base avant d'acheter
        évite de découvrir au printemps qu'une souscription de fin d'année a fait passer le foyer
        au-dessus du seuil. La première étape tient en deux demandes écrites, l'une à vos sociétés
        de gestion, l'autre à vos assureurs, pour obtenir les valeurs IFI.
      </p>
      <p>
        Si une nouvelle acquisition de SCPI est en projet, lisez ensuite le calcul du{" "}
        <LienArticle slug="scpi-isr-rendement-net-reel-apres-frais-et-impots">
          rendement après frais et impôts
        </LienArticle>
        , auquel l'IFI ajoute une ligne. Si vous voulez comprendre comment nous travaillons sur
        l'ensemble d'un patrimoine, la page consacrée à notre{" "}
        <a href="/cgp-investissement-responsable">cabinet en investissement responsable</a> le
        décrit, et vous pouvez y prendre un premier échange, offert et sans engagement.
      </p>
    </>
  );
}
