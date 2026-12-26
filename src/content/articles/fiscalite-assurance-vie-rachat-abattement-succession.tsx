import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "fiscalite-assurance-vie-rachat-abattement-succession",
  title: "Fiscalité de l'assurance vie : rachat et succession",
  excerpt:
    "Au rachat, seuls les gains sont imposés. Au décès, tout dépend de l'âge aux versements. Taux, abattements, contrats anciens et cas chiffrés.",
  readingTime: "22 min",
  category: "Fiscalité",
  date: "2026-12-26",
  tags: ["assurance vie", "fiscalité", "rachat", "abattement", "succession", "990 I", "757 B"],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Est-ce que je paie des impôts sur la totalité de la somme retirée ?",
      a: "Non. Un rachat contient une part de vos versements, qui revient sans impôt, et une part de gains, seule imposable. La part de gains est proportionnelle à celle du contrat : si les gains représentent 20 % de la valeur, un retrait de 10 000 € contient 2 000 € de gains.",
    },
    {
      q: "L'abattement de 4 600 € s'applique-t-il par contrat ?",
      a: "Non. Il est annuel et commun à tous vos contrats : 4 600 € pour une personne imposée seule, 9 200 € pour un couple marié ou pacsé soumis à imposition commune. La fraction non utilisée une année est perdue. Il réduit l'impôt sur le revenu, pas les prélèvements sociaux.",
    },
    {
      q: "Que se passe-t-il si je retire avant 8 ans ?",
      a: "Le retrait reste possible à tout moment. Pour les versements effectués depuis le 27 septembre 2017, les gains sont imposés à 12,8 %, ou au barème sur option, plus 17,2 % de prélèvements sociaux. Vous ne bénéficiez pas de l'abattement annuel.",
    },
    {
      q: "Un arbitrage entre deux supports est-il imposable ?",
      a: "Non. L'impôt sur le revenu est dû lorsqu'une somme sort du contrat par rachat, ou au terme du contrat. Passer d'un support à un autre ne fait rien sortir. Le contrat peut en revanche facturer des frais d'arbitrage.",
    },
    {
      q: "Mon conjoint paiera-t-il des droits sur mon assurance vie ?",
      a: "Non. Le conjoint marié et le partenaire de Pacs sont exonérés, au titre de l'article 990 I comme de l'article 757 B du code général des impôts, quel que soit le montant et l'âge auquel les primes ont été versées.",
    },
    {
      q: "L'abattement de 152 500 € va-t-il baisser en 2027 ?",
      a: "Le texte de la loi de finances pour 2027 adopté le 18 décembre 2026 ne modifie pas cet abattement. Il n'était pas encore promulgué à la date de rédaction, le Conseil constitutionnel ayant été saisi. Il change en revanche le régime de certains contrats logeant des actifs liés au souscripteur ou à sa famille.",
    },
    {
      q: "Que change le fait d'investir en fonds responsables ?",
      a: "Rien sur le plan fiscal. Un support labellisé ISR ou Greenfin et un support sans label suivent les mêmes règles de rachat, de prélèvements sociaux et de succession.",
    },
    {
      q: "Une avance est-elle imposable comme un rachat ?",
      a: "En principe non, car l'avance est un prêt de l'assureur, qui porte intérêt et se rembourse. L'administration peut toutefois la requalifier en rachat si elle démontre que vous avez en réalité disposé définitivement de la somme.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>La réponse courte.</strong> Tant que l'argent reste dans le contrat, vous ne payez
          pas d'impôt sur le revenu. Au retrait, seule la part de gains est imposée : 12,8 % avant
          huit ans ; après huit ans, abattement de 4 600 € ou 9 200 € par an, puis 7,5 % (12,8 %
          pour la fraction liée aux versements au-delà de 150 000 €), pour les versements faits
          depuis le 27 septembre 2017. Les prélèvements sociaux de 17,2 % s'ajoutent. Au décès, les
          capitaux issus de versements faits avant 70 ans bénéficient de 152 500 € d'abattement par
          bénéficiaire ; pour les versements après 70 ans, un abattement de 30 500 € est partagé
          entre tous, et les gains échappent aux droits. Le conjoint et le partenaire de Pacs ne
          paient rien.
        </p>
      </div>

      <p>
        Vous avez un contrat depuis des années, ou vous hésitez à en ouvrir un, et chaque
        explication commence par une exception : avant ou après huit ans, avant ou après 2017, avant
        ou après 70 ans. Ces trois bornes répondent à trois questions différentes. L'âge du contrat
        règle l'impôt sur vos retraits. La date de vos versements décide des taux. Votre âge au
        moment où vous versez détermine ce que paieront vos bénéficiaires.
      </p>
      <p>
        Les règles ci-dessous sont celles en vigueur au 26 décembre 2026, pour un résident fiscal
        français détenant un contrat d'assurance vie individuel. Le plan d'épargne retraite obéit à
        d'autres règles.
      </p>

      <h2>Comment calculer la part imposable d'un rachat ?</h2>
      <p>
        L'impôt porte sur les gains contenus dans la somme retirée. L'assureur ne vous laisse pas
        choisir de récupérer d'abord vos versements : chaque retrait mélange capital et gains dans
        la proportion du contrat au jour du rachat. La{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/3951-PGP.html" target="_blank" rel="noreferrer">
          doctrine fiscale
        </a>{" "}
        donne la formule suivante :
      </p>
      <blockquote>
        <p>
          gain imposable = montant du rachat − (versements restants × montant du rachat / valeur du
          contrat)
        </p>
      </blockquote>
      <p>
        Prenons un contrat sur lequel vous avez versé 80 000 € et qui en vaut 100 000 €. Les gains
        pèsent 20 % de la valeur. Vous rachetez 10 000 € : 8 000 € sont un remboursement de vos
        versements, 2 000 € sont imposables. Les 8 000 € remboursés sortent définitivement du total
        des versements, qui tombe à 72 000 € pour le calcul suivant. Si vous avez plusieurs
        contrats, le calcul se fait contrat par contrat.
      </p>
      <p>
        Les versements retenus sont les sommes que vous avez payées, frais sur versement compris. Si
        le contrat vaut moins que ces versements, le gain imposable est nul.
      </p>

      <h2>Rachat partiel, rachat total, avance ou rente : quelle différence fiscale ?</h2>
      <p>
        Le rachat partiel retire une fraction de l'épargne et laisse le contrat ouvert, avec son
        ancienneté intacte. Le rachat total le ferme : tous les gains non encore imposés le sont, et
        un nouveau contrat repartirait de zéro pour le calcul des huit ans. L'avance est un prêt
        consenti par l'assureur, garanti par votre épargne. La rente échange le capital contre un
        revenu versé à vie.
      </p>
      <table>
        <thead>
          <tr>
            <th>Sortie</th>
            <th>Ce qui est imposé</th>
            <th>Effet sur le contrat</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rachat partiel</td>
            <td>La part de gains du montant retiré</td>
            <td>Reste ouvert, date d'origine conservée</td>
          </tr>
          <tr>
            <td>Rachat total</td>
            <td>L'ensemble des gains restants</td>
            <td>Fermé, ancienneté perdue</td>
          </tr>
          <tr>
            <td>Avance</td>
            <td>Rien en principe ; des intérêts sont dus à l'assureur</td>
            <td>Inchangé, l'épargne continue de produire ses résultats</td>
          </tr>
          <tr>
            <td>Rente viagère</td>
            <td>Une fraction de chaque rente, fixée par votre âge au premier versement</td>
            <td>Le capital n'est plus disponible</td>
          </tr>
        </tbody>
      </table>
      <p>
        L'avance sert surtout à couvrir un besoin temporaire sur un contrat jeune ou très chargé en
        gains. Son taux d'intérêt, sa durée et son plafond figurent dans le règlement des avances de
        l'assureur, à demander avant de signer. Une avance jamais remboursée et manifestement
        destinée à remplacer un rachat peut être requalifiée par l'administration (même doctrine,
        paragraphes 130 à 150). Au décès, l'assureur déduit des capitaux versés ce qui lui reste dû.
      </p>
      <p>
        Pour la rente, la fraction imposable est de 70 % si le premier versement intervient avant 50
        ans, 50 % de 50 à 59 ans, 40 % de 60 à 69 ans et 30 % au-delà de 69 ans, selon{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F3173"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        . Cette fraction rejoint vos autres revenus au barème de l'impôt sur le revenu, et la rente
        supporte aussi des prélèvements sociaux. Le pourcentage est fixé une fois pour toutes.
      </p>

      <h2>Quel taux d'imposition avant et après 8 ans ?</h2>
      <p>
        Deux dates comptent. L'ancienneté du contrat se mesure depuis sa souscription. La date de
        chaque versement, avant ou après le 27 septembre 2017, détermine le régime des gains qu'il a
        produits. Un contrat ouvert en 2012 et alimenté jusqu'à aujourd'hui contient donc deux
        compartiments fiscaux.
      </p>
      <h3>Versements effectués depuis le 27 septembre 2017</h3>
      <p>
        Les gains sont imposés à un taux forfaitaire, sauf option pour le barème. Avant huit ans, le
        taux est de 12,8 %. Après huit ans, il descend à 7,5 % dans la limite d'un encours de
        versements de 150 000 €, avec en plus l'abattement annuel décrit plus bas (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        ).
      </p>
      <h3>Versements effectués jusqu'au 26 septembre 2017</h3>
      <p>
        Leurs gains suivent par défaut le barème de l'impôt sur le revenu. Vous pouvez, au moment du
        rachat, demander à l'assureur un prélèvement forfaitaire libératoire, qui solde l'impôt sur
        le revenu. Son taux est de 35 % avant quatre ans, 15 % de quatre à huit ans et 7,5 % à
        partir de huit ans, d'après le{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/9312-PGP.html" target="_blank" rel="noreferrer">
          BOFiP
        </a>
        . L'option se prend au rachat et ne se corrige pas sur la déclaration : comparez avec votre
        tranche avant de répondre au formulaire de l'assureur. Un foyer imposé à 30 % a intérêt au
        prélèvement de 7,5 % ; un foyer non imposable a intérêt au barème.
      </p>
      <table>
        <thead>
          <tr>
            <th>Âge du contrat au rachat</th>
            <th>Versements jusqu'au 26/09/2017</th>
            <th>Versements depuis le 27/09/2017</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Moins de 4 ans</td>
            <td>Barème, ou 35 % sur option</td>
            <td>12,8 %, ou barème sur option</td>
          </tr>
          <tr>
            <td>De 4 à 8 ans</td>
            <td>Barème, ou 15 % sur option</td>
            <td>12,8 %, ou barème sur option</td>
          </tr>
          <tr>
            <td>8 ans et plus</td>
            <td>Après abattement : barème, ou 7,5 % sur option</td>
            <td>Après abattement : 7,5 % puis 12,8 % au-delà du seuil, ou barème sur option</td>
          </tr>
        </tbody>
      </table>
      <p>Les prélèvements sociaux s'ajoutent dans chaque case.</p>

      <h2>Comment fonctionne le seuil de 150 000 € après 8 ans ?</h2>
      <p>
        Le seuil porte sur les versements, et les gains n'y entrent pas. On additionne ce que vous
        avez versé, et pas encore récupéré, sur tous vos contrats d'assurance vie et de
        capitalisation, au 31 décembre de l'année qui précède le rachat. Il est personnel : les
        contrats de votre conjoint ne comptent pas. Un contrat co-souscrit par des époux peut être
        retenu pour moitié chez chacun (
        <a
          href="https://bofip.impots.gouv.fr/bofip/11224-PGP.html"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP, BOI-RPPM-RCM-20-15
        </a>
        , paragraphes 140 à 190).
      </p>
      <p>
        En dessous de 150 000 €, tous les gains des versements récents sont imposés à 7,5 %.
        Au-dessus, seule une proportion l'est : 150 000 €, diminués des versements antérieurs au 27
        septembre 2017, divisés par les versements postérieurs. Le reste passe à 12,8 %. Avec 100
        000 € versés avant 2017 et 250 000 € depuis, la proportion est de 50 000 / 250 000, soit un
        cinquième. Sur 15 000 € de gains récents, 3 000 € sont imposés à 7,5 % et 12 000 € à 12,8 %.
        Si les versements d'avant 2017 dépassent à eux seuls 150 000 €, tout ce qui vient des
        versements récents est à 12,8 %.
      </p>
      <p>
        La conséquence pratique est souvent mal comprise : dépasser 150 000 € ne fait pas perdre le
        taux de 7,5 % sur l'ensemble, et un contrat en forte plus-value parti de 100 000 € reste
        entièrement sous le seuil.
      </p>

      <h2>Comment utiliser l'abattement de 4 600 € ou 9 200 € ?</h2>
      <p>
        Après huit ans, les gains retirés dans l'année sont exonérés d'impôt sur le revenu jusqu'à 4
        600 € pour une personne imposée seule et 9 200 € pour un couple soumis à imposition commune.
        L'abattement vaut pour le foyer et pour tous les contrats réunis, se renouvelle au 1er
        janvier et ne se reporte pas (
        <a href="https://bofip.impots.gouv.fr/bofip/3951-PGP.html" target="_blank" rel="noreferrer">
          BOFiP
        </a>
        , paragraphes 250 et suivants). Il s'impute d'abord sur les gains des versements antérieurs
        au 27 septembre 2017, puis sur ceux imposables à 7,5 %, et enfin sur ceux à 12,8 %.
      </p>
      <p>
        Il porte sur des gains, alors qu'on le lit souvent comme un plafond de retrait. Pour
        connaître le retrait qu'il couvre, divisez l'abattement par la part de gains du contrat.
      </p>
      <table>
        <thead>
          <tr>
            <th>Part de gains dans la valeur du contrat</th>
            <th>Retrait annuel couvert, personne seule</th>
            <th>Retrait annuel couvert, couple</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>10 %</td>
            <td>46 000 €</td>
            <td>92 000 €</td>
          </tr>
          <tr>
            <td>20 %</td>
            <td>23 000 €</td>
            <td>46 000 €</td>
          </tr>
          <tr>
            <td>Un tiers</td>
            <td>13 800 €</td>
            <td>27 600 €</td>
          </tr>
          <tr>
            <td>50 %</td>
            <td>9 200 €</td>
            <td>18 400 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Trois usages en découlent. Pour compléter un revenu, fractionnez les retraits d'année en
        année plutôt que de tout sortir d'un coup. Pour un gros projet, un rachat en décembre et un
        autre en janvier mobilisent deux abattements. Pour réduire la plus-value latente d'un
        contrat dont vous n'avez pas besoin, certains rachètent chaque année à hauteur de
        l'abattement puis reversent la somme. Cette dernière manœuvre a un coût à vérifier avant :
        frais sur le nouveau versement, hausse du total retenu pour le seuil de 150 000 €,
        prélèvements sociaux dus sur les gains rachetés et, surtout, changement de régime au décès
        si vous avez plus de 70 ans au moment de reverser.
      </p>

      <h2>Quels prélèvements sociaux sur l'assurance vie en 2026 ?</h2>
      <p>
        Le taux est de 17,2 %, d'après la{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2329"
          target="_blank"
          rel="noreferrer"
        >
          fiche sur les prélèvements sociaux
        </a>
        . Le taux général sur les revenus de placement est passé à 18,6 % en 2026, et l'assurance
        vie a été laissée à l'ancien niveau (les contrats de rente-survie et d'épargne handicap font
        exception). Ces prélèvements s'appliquent sans abattement, quel que soit l'âge du contrat.
      </p>
      <p>Le moment du prélèvement dépend du support.</p>
      <p>
        Sur le fonds en euros, l'assureur prélève chaque année les 17,2 % sur les intérêts au moment
        où il les inscrit au contrat. Au rachat, la part de gains qui les a déjà supportés n'est pas
        prélevée une seconde fois. Sur les unités de compte, rien n'est prélevé en cours de route :
        les prélèvements sont calculés au rachat ou au décès, sur le gain à cette date et au taux
        alors en vigueur.
      </p>
      <p>
        Un contrat qui mélange les deux peut avoir trop payé : des intérêts en euros taxés chaque
        année, puis une baisse des unités de compte qui ramène le gain global sous ce qui a déjà été
        taxé. La loi prévoit alors une régularisation, et l'assureur reverse l'excédent au contrat
        lors du rachat (à proportion, s'il est partiel) ou au décès. Le mécanisme est détaillé dans
        le{" "}
        <a
          href="https://www.senat.fr/commission/fin/pjlf2011/articles/08/081.html"
          target="_blank"
          rel="noreferrer"
        >
          rapport du Sénat
        </a>{" "}
        qui a accompagné sa création. Vérifiez la ligne correspondante sur votre avis d'opération.
      </p>
      <p>
        L'impôt sur le revenu et les prélèvements sociaux ont donc deux assiettes différentes. Sous
        l'abattement de 4 600 €, un rachat n'est pas gratuit : sur 4 600 € de gains en unités de
        compte, 791,20 € de prélèvements sociaux restent dus.
      </p>

      <h2>Comment sont prélevés et déclarés les gains d'un rachat ?</h2>
      <p>
        Pour les versements depuis le 27 septembre 2017, l'impôt se règle en deux temps. L'assureur
        retient au moment du rachat un acompte de 12,8 % avant huit ans, de 7,5 % après, en plus des
        prélèvements sociaux. L'année suivante, les gains figurent sur votre déclaration, en
        principe préremplis, et l'administration calcule l'impôt définitif. L'acompte s'impute
        dessus et l'excédent vous est remboursé. Après huit ans, c'est à ce stade que l'abattement
        s'applique : l'acompte prélevé sur des gains couverts par l'abattement revient quelques mois
        plus tard. Si une partie relève de 12,8 % au lieu de 7,5 %, le complément est appelé à ce
        moment-là.
      </p>
      <p>
        Vous pouvez être dispensé de l'acompte si le revenu fiscal de référence de l'avant-dernière
        année est inférieur à 25 000 € pour une personne seule ou 50 000 € pour un couple. La
        demande se fait auprès de l'assureur avant le 30 novembre de l'année qui précède le rachat.
        Pour 2027, le délai du 30 novembre 2026 est donc passé ; le prochain vaut pour 2028.
      </p>
      <p>
        L'option pour le barème se coche sur la déclaration. Elle vaut pour tous vos revenus et
        gains mobiliers de l'année (dividendes, intérêts, plus-values de titres compris), ce qui
        oblige à calculer l'ensemble. Sur les seuls gains d'assurance vie, le barème l'emporte avant
        huit ans si votre taux marginal est de 0 % ou 11 %, et après huit ans seulement s'il est de
        0 %, sauf si une part importante de vos gains relève de 12,8 %. Au barème, une fraction de
        la CSG devient déductible.
      </p>
      <p>
        Les gains restent comptés dans le revenu fiscal de référence et peuvent entrer dans
        l'assiette de la contribution exceptionnelle sur les hauts revenus. Vérifiez ce point avant
        un rachat total très important.
      </p>
      <h3>Les retraits exonérés d'impôt sur le revenu</h3>
      <p>
        Quatre accidents de la vie suppriment l'impôt sur le revenu, quel que soit l'âge du contrat
        : licenciement, mise à la retraite anticipée, invalidité de 2e ou 3e catégorie, liquidation
        judiciaire entraînant l'arrêt d'une activité non salariée. L'événement peut toucher le
        souscripteur ou son conjoint ou partenaire de Pacs, et le rachat doit intervenir avant la
        fin de l'année suivante. Les prélèvements sociaux restent dus. La rupture conventionnelle et
        la fin d'un contrat à durée déterminée n'ouvrent pas ce droit.
      </p>

      <h2>Quelle fiscalité au décès : article 990 I ou article 757 B ?</h2>
      <p>
        Les capitaux d'une assurance vie sont versés aux bénéficiaires désignés, en dehors des
        règles ordinaires de la succession. Pour un contrat souscrit depuis le 20 novembre 1991, le
        régime dépend de l'âge de l'assuré le jour de chaque versement.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Primes versées avant 70 ans (article 990 I)</th>
            <th>Primes versées à partir de 70 ans (article 757 B)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Assiette</td>
            <td>Capitaux reçus, gains compris</td>
            <td>Primes seules ; les gains sont exonérés</td>
          </tr>
          <tr>
            <td>Abattement</td>
            <td>152 500 € par bénéficiaire</td>
            <td>30 500 € au total, tous contrats et bénéficiaires réunis</td>
          </tr>
          <tr>
            <td>Au-delà</td>
            <td>20 % jusqu'à 700 000 € taxables, puis 31,25 %</td>
            <td>Droits de succession selon le lien de parenté</td>
          </tr>
          <tr>
            <td>Rachats antérieurs</td>
            <td>Réduisent le capital transmis, donc la base</td>
            <td>Sans effet sur les primes retenues, sauf contrat en perte</td>
          </tr>
        </tbody>
      </table>
      <h3>Avant 70 ans : le prélèvement de l'article 990 I</h3>
      <p>
        Chaque bénéficiaire dispose de son propre abattement de 152 500 €, pour l'ensemble des
        contrats d'un même assuré. La part taxable supporte 20 % jusqu'à 700 000 € et 31,25 %
        au-delà. Avec un démembrement de la clause, usufruitier et nu-propriétaire se partagent
        l'abattement selon le barème fiscal de l'usufruit. Les contrats dits vie-génération,
        investis en partie dans des actifs désignés par la loi, ajoutent un abattement de 20 % sur
        la base avant les 152 500 €. Ces points figurent au{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/1335-PGP.html" target="_blank" rel="noreferrer">
          BOFiP, BOI-TCAS-AUT-60
        </a>
        .
      </p>
      <h3>À partir de 70 ans : les droits de succession sur les primes</h3>
      <p>
        Les primes versées à partir du soixante-dixième anniversaire, au-delà de 30 500 €,
        rejoignent les droits de succession. Le bénéficiaire applique l'abattement et le barème de
        son lien avec l'assuré, partagés avec ce qu'il reçoit par ailleurs dans la succession. Les
        30 500 € se répartissent entre les bénéficiaires taxables au prorata de leurs parts (
        <a href="https://bofip.impots.gouv.fr/bofip/3456-PGP.html" target="_blank" rel="noreferrer">
          BOFiP, BOI-ENR-DMTG-10-10-20-20
        </a>
        ). Verser après 70 ans garde un intérêt, puisque les gains produits par ces primes échappent
        aux droits, mais le calcul change avec la durée et le montant. La bascule de cet âge mérite
        sa propre étude avant un versement important.
      </p>
      <h3>Qui est exonéré ?</h3>
      <p>
        Le conjoint marié et le partenaire de Pacs ne paient rien, sous les deux régimes. Un frère
        ou une sœur est exonéré à trois conditions cumulées : être célibataire, veuf, divorcé ou
        séparé de corps ; avoir plus de 50 ans ou être atteint d'une infirmité empêchant de
        travailler ; avoir vécu constamment avec le défunt pendant les cinq années précédant le
        décès (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F14198"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        ). Les organismes exonérés de droits sur les dons et legs, dont certaines associations et
        fondations, le sont aussi sur les capitaux d'assurance vie.
      </p>
      <h3>La clause bénéficiaire décide de qui profite des abattements</h3>
      <p>
        Trois bénéficiaires désignés, ce sont trois abattements de 152 500 € ; un seul, un seul
        abattement. La clause type proposée à la souscription désigne le conjoint, à défaut les
        enfants. Lorsque le conjoint est déjà à l'abri, elle concentre les capitaux sur une personne
        exonérée et laisse les abattements des enfants inutilisés jusqu'au second décès. Nous
        relisons cette clause après chaque mariage, naissance, séparation ou décès. Sa rédaction se
        modifie par simple courrier à l'assureur, ou par testament.
      </p>
      <p>
        Les prélèvements sociaux restent dus au décès sur les gains qui ne les ont pas encore
        supportés, principalement ceux des unités de compte.
      </p>

      <h2>Qu'est-ce qui change avec la loi de finances pour 2027 ?</h2>
      <p>
        Pour un contrat multisupport investi en fonds en euros et en fonds du catalogue de
        l'assureur, les taux et abattements de cet article ne bougent pas. Le{" "}
        <a
          href="https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire.pdf"
          target="_blank"
          rel="noreferrer"
        >
          texte adopté
        </a>
        , considéré comme{" "}
        <a
          href="https://www.assemblee-nationale.fr/dyn/actualites-accueil-hub/adoption-du-plf-2027-apres-le-rejet-de-deux-motions-de-censure-deposees-suite-a-l-engagement-de-la-responsabilite-du-gouvernement-49-al.3-en-lec"
          target="_blank"
          rel="noreferrer"
        >
          définitivement adopté le 18 décembre 2026
        </a>
        , vise les unités de compte dédiées à un contrat ou à un cercle fermé de souscripteurs
        lorsqu'elles contiennent des actifs du souscripteur, de sa famille ou de leurs sociétés. Il
        exige aussi que les primes versées depuis le 1er octobre 2026 le soient en argent et que les
        actifs soient comparables à ceux admis en France, ce qui concerne surtout les contrats
        souscrits hors de France.
      </p>
      <p>
        Les contrats qui ne les respectent pas peuvent perdre l'abattement annuel et le taux de 7,5
        % sur les produits des versements faits depuis le 1er octobre 2026, et, pour les décès à
        partir du 1er juillet 2027, voir l'ensemble des capitaux soumis aux droits de succession.
        Les dates d'application diffèrent selon que le contrat a été souscrit avant ou après le 1er
        octobre 2026. Si vous détenez un fonds dédié, faites-le examiner avant l'été 2027. Le texte
        n'était pas promulgué à la date de rédaction, le Conseil constitutionnel ayant été saisi.
      </p>

      <h2>Contrats anciens : quels régimes particuliers ?</h2>
      <p>
        Un vieux contrat peut contenir des gains exonérés qu'aucun contrat ouvert aujourd'hui
        n'offre. Relevez la date de souscription et le détail des versements avant toute décision.
      </p>
      <table>
        <thead>
          <tr>
            <th>Situation</th>
            <th>Effet au rachat (impôt sur le revenu)</th>
            <th>Effet au décès</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Contrat souscrit avant le 1er janvier 1983</td>
            <td>
              Exonération pour les versements antérieurs au 10 octobre 2019 ; régime après huit ans
              pour les suivants
            </td>
            <td>Voir la ligne « avant le 20 novembre 1991 »</td>
          </tr>
          <tr>
            <td>Contrat souscrit du 1er janvier 1983 au 25 septembre 1997</td>
            <td>
              Exonération pour les gains des versements antérieurs au 26 septembre 1997 et
              assimilés, après huit ans (six ans si souscrit avant 1990)
            </td>
            <td>Selon la date de souscription, lignes suivantes</td>
          </tr>
          <tr>
            <td>Contrat souscrit avant le 20 novembre 1991, sans modification substantielle</td>
            <td>Lignes précédentes</td>
            <td>
              Aucune taxe sur les versements antérieurs au 13 octobre 1998 ; article 990 I sur les
              suivants, quel que soit l'âge
            </td>
          </tr>
          <tr>
            <td>Contrat souscrit depuis le 20 novembre 1991</td>
            <td>Lignes précédentes ou régime général</td>
            <td>
              Avant 70 ans : article 990 I pour les versements depuis le 13 octobre 1998. À partir
              de 70 ans : article 757 B
            </td>
          </tr>
          <tr>
            <td>Anciens contrats en actions dits DSK ou NSK</td>
            <td>Exonération après huit ans si les conditions du contrat restent remplies</td>
            <td>Règles selon les dates ci-dessus</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les exonérations portent sur l'impôt sur le revenu ; les prélèvements sociaux restent en
        principe dus. Sur les contrats à compartiments, un rachat partiel puise dans chacun à
        proportion, sans que vous puissiez choisir. Une transformation vers un autre contrat du même
        assureur conserve l'antériorité dans les cas prévus par la loi ; demandez à l'assureur de
        confirmer par écrit ce qui est conservé avant de signer.
      </p>

      <h2>Combien paie-t-on au rachat et au décès ? Cinq cas chiffrés</h2>
      <p>
        Ces exemples sont pédagogiques et ne décrivent aucun client. Hypothèses communes : résident
        fiscal français, contrat souscrit depuis le 27 septembre 2017 ou alimenté depuis cette date
        seulement, épargne en unités de compte (aucun prélèvement social déjà acquitté), taux
        forfaitaire, frais non comptés. Les montants de gains sont choisis pour la lisibilité. Les
        performances passées ne préjugent pas des performances futures, et les unités de compte
        présentent un risque de perte en capital.
      </p>
      <h3>Cas 1 : retrait de 15 000 € avant ou après 8 ans</h3>
      <p>
        Personne seule, 60 000 € versés, contrat à 90 000 €, aucun autre rachat dans l'année. Le
        retrait contient 10 000 € de versements et 5 000 € de gains.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Contrat de moins de 8 ans</th>
            <th>Contrat de 8 ans ou plus</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Impôt sur le revenu</td>
            <td>640 € (12,8 % de 5 000 €)</td>
            <td>30 € (7,5 % de 400 €)</td>
          </tr>
          <tr>
            <td>Prélèvements sociaux</td>
            <td>860 €</td>
            <td>860 €</td>
          </tr>
          <tr>
            <td>Net conservé</td>
            <td>13 500 €</td>
            <td>14 110 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Dans le second cas, l'assureur retient d'abord un acompte de 375 € ; 345 € reviennent après
        la déclaration. L'écart entre les deux situations est de 610 €. Si le besoin peut attendre
        la date anniversaire des huit ans, l'attente rapporte cette somme.
      </p>
      <h3>Cas 2 : rachat total au-delà du seuil de 150 000 €</h3>
      <p>
        Personne seule, contrat de plus de huit ans, 200 000 € versés (tous après 2017, aucun autre
        contrat), valeur 260 000 €. Les gains sont de 60 000 €, dont les trois quarts (150 000 / 200
        000) relèvent de 7,5 %, soit 45 000 €, et 15 000 € de 12,8 %. L'abattement réduit la
        première tranche à 40 400 €. L'impôt sur le revenu s'élève à 3 030 € + 1 920 € = 4 950 €,
        les prélèvements sociaux à 10 320 €. Le net est de 244 730 €.
      </p>
      <h3>Cas 3 : 400 000 € transmis, versements avant 70 ans</h3>
      <p>
        Avec un seul enfant bénéficiaire, la part taxable est de 247 500 € et le prélèvement de 49
        500 €. Avec deux enfants recevant 200 000 € chacun, chacun paie 20 % sur 47 500 €, soit 9
        500 €, et 19 000 € à eux deux. La seconde désignation économise 30 500 €.
      </p>
      <h3>Cas 4 : 900 000 € à un seul bénéficiaire, versements avant 70 ans</h3>
      <p>
        La part taxable est de 747 500 €. Les premiers 700 000 € supportent 20 % (140 000 €), les 47
        500 € restants 31,25 % (14 843,75 €). Le total est de 154 843,75 €.
      </p>
      <h3>Cas 5 : versement de 80 000 € après 70 ans</h3>
      <p>
        Le contrat vaut 110 000 € au décès et revient à un enfant qui a déjà consommé son abattement
        de 100 000 € avec le reste de la succession, et dont la tranche est de 20 %. Les 30 000 € de
        gains sont exonérés de droits. Les primes taxables sont de 80 000 − 30 500 = 49 500 €, soit
        9 900 € de droits. Les tranches de la ligne directe vont de 5 % à 45 % : un héritage plus ou
        moins important change ce montant.
      </p>
      <p>
        Pour projeter un capital avec vos propres versements et durées, le{" "}
        <a href="/outils/simulateur">simulateur de placements</a> donne des pistes chiffrées, et le{" "}
        <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a> met l'assurance vie en
        regard des autres cadres fiscaux. Pour l'effet des frais sur quinze ans, voir notre{" "}
        <LienArticle slug="assurance-vie-isr-cas-chiffre-100000-euros-15-ans">
          cas chiffré sur 100 000 €
        </LienArticle>
        .
      </p>

      <h2>Quelles erreurs coûtent le plus cher ?</h2>
      <h3>Racheter quelques semaines avant les 8 ans</h3>
      <p>
        La date qui compte figure sur vos conditions particulières. Un rachat daté de la veille de
        l'anniversaire perd l'abattement et le taux de 7,5 %. Vérifiez-la avant de signer, et tenez
        compte du délai de traitement de l'assureur.
      </p>
      <h3>Clôturer un vieux contrat pour en ouvrir un « meilleur »</h3>
      <p>
        Le rachat total déclenche l'impôt, remet à zéro le délai de huit ans et peut faire
        disparaître une exonération ancienne ou le régime favorable au décès. Si le but est
        d'accéder à d'autres supports, regardez d'abord l'arbitrage et la transformation, dont la{" "}
        <LienArticle slug="passer-epargne-isr-fiscalite-par-enveloppe">
          fiscalité est détaillée par enveloppe
        </LienArticle>
        . Garder l'ancien contrat avec un solde modeste et ouvrir un second contrat est souvent
        possible.
      </p>
      <h3>Confondre abattement sur les gains et plafond de retrait</h3>
      <p>
        Renoncer à retirer plus de 4 600 € par an parce qu'on croit qu'au-delà tout est imposé coûte
        de la liberté pour rien. Avec 20 % de gains dans le contrat, un retrait de 23 000 € reste
        sous l'abattement.
      </p>
      <h3>Verser après 70 ans sans compter</h3>
      <p>
        Le reversement d'une somme rachetée sur un contrat alimenté avant 70 ans la fait passer du
        régime des 152 500 € par bénéficiaire à celui des 30 500 € partagés.
      </p>
      <h3>Laisser la clause bénéficiaire telle qu'à la souscription</h3>
      <p>
        Une clause ancienne peut désigner un ex-conjoint ou oublier un enfant. La fiscalité la plus
        favorable ne corrige pas un capital versé à la mauvaise personne.
      </p>

      <h2>Vos questions sur la fiscalité de l'assurance vie</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Trois dates à relever avant le prochain retrait</h2>
      <p>
        La date de souscription, le total des versements restant avant et après le 27 septembre
        2017, et la part versée après vos 70 ans suffisent à situer votre contrat dans les tableaux
        ci-dessus. Votre assureur les communique sur demande. Sans eux, on risque de racheter trop
        tôt, de fermer un contrat qu'il fallait garder ou de laisser des abattements inutilisés au
        décès.
      </p>
      <p>
        Si vous hésitez encore entre enveloppes avant d'ouvrir,{" "}
        <LienArticle slug="per-vs-assurance-vie-isr">
          la comparaison entre PER et assurance vie
        </LienArticle>{" "}
        traite la question du blocage et de la déduction à l'entrée. Si le contrat existe déjà et
        que vous voulez en parler, vous pouvez échanger avec un conseiller de notre cabinet pour
        obtenir des pistes ; le premier échange est offert et sans engagement.{" "}
        <a href="/cgp-investissement-responsable">Notre accompagnement</a> est décrit sur une page
        dédiée.
      </p>
    </>
  );
}
