import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "legs-don-association-testament-donation-assurance-vie",
  title: "Léguer ou donner à une association : quelle voie ?",
  excerpt:
    "Testament, donation ou assurance vie pour une association : ce que chaque voie coûte, ce qu'elle permet de reprendre et comment la sécuriser.",
  readingTime: "13 min",
  category: "Transmission",
  date: "2026-12-26",
  tags: ["legs", "donation", "assurance vie", "testament", "association", "réduction d'impôt"],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Une association doit-elle payer des droits sur ce que je lui lègue ?",
      a: "Cela dépend de son objet et de son statut. Les associations au but exclusif d'assistance et de bienfaisance, les associations reconnues d'utilité publique aux objets visés par l'article 795 du CGI et les associations cultuelles sont notamment exonérées. Une association reconnue d'utilité publique hors de ces cas paie 35 puis 45 %, et les autres associations 60 %.",
    },
    {
      q: "Puis-je reprendre un don ou un legs si ma situation change ?",
      a: "Le testament se modifie ou s'annule jusqu'au décès. La clause bénéficiaire d'une assurance vie aussi, tant que l'association ne l'a pas acceptée avec votre accord. Une donation ou un don d'argent sont en principe définitifs.",
    },
    {
      q: "Faut-il prévenir l'association de mon vivant ?",
      a: "Rien ne vous y oblige pour un testament ou une clause bénéficiaire. Un échange préalable permet pourtant de vérifier qu'elle peut recevoir votre libéralité, d'obtenir sa désignation exacte et de savoir si elle accepterait le bien envisagé, en particulier un immeuble.",
    },
    {
      q: "Puis-je léguer ma maison à une association ?",
      a: "Oui, si elle a la capacité de recevoir un legs, et dans la limite de la quotité disponible lorsque vous avez des enfants ou un conjoint réservataire. L'association peut refuser un bien dont l'entretien ou les charges la dépassent : prévoyez un légataire de substitution.",
    },
    {
      q: "Un petit don par virement à une association doit-il passer devant un notaire ?",
      a: "Non. Un don d'argent remis par chèque ou virement est un don manuel, sans acte. Le notaire intervient pour une donation d'immeuble, de nue-propriété ou d'usufruit temporaire, qui exige un acte.",
    },
    {
      q: "Mes enfants peuvent-ils contester un legs à une association ?",
      a: "Ils peuvent demander sa réduction s'il entame leur réserve héréditaire. La part réservée reste la moitié du patrimoine avec un enfant, les deux tiers avec deux, les trois quarts avec trois ou plus. Tant que le legs tient dans le reste, cette action n'a pas d'objet.",
    },
    {
      q: "Un héritier peut-il donner à une association après le décès et payer moins de droits ?",
      a: "Oui, l'article 788 III du CGI déduit de sa part la valeur remise à une fondation ou à une association reconnue d'utilité publique dans les douze mois du décès. Il ne peut pas cumuler cet abattement avec la réduction d'impôt sur le revenu pour le même don.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          Pour que la cause reçoive de l&rsquo;argent à votre décès tout en gardant la main jusque
          là, le testament et la clause bénéficiaire d&rsquo;assurance vie sont les deux voies sûres
          : elles se modifient tant que vous vivez. Donner de votre vivant convient pour ce dont
          vous êtes certain de ne plus avoir besoin, et un don d&rsquo;argent ouvre droit à une
          réduction d&rsquo;impôt sur le revenu. Dans les quatre cas, vérifiez d&rsquo;abord que
          l&rsquo;association peut recevoir ce que vous lui destinez et ce qu&rsquo;elle paiera
          dessus : selon son statut, les droits vont de zéro à 60 %.
        </p>
      </div>

      <p>
        Vous avez soixante ans passés, une cause que vous soutenez depuis longtemps, et vous voulez
        lui réserver une part de ce que vous possédez. La question qui retient est souvent la même :
        choisir une voie qui ne vous mettra pas en difficulté si la santé ou les revenus changent,
        et qui ne finira ni devant un juge ni au Trésor public. Nous commençons chaque fois par
        trois vérifications, dans cet ordre : de quoi vous pouvez vous passer, ce qui revient de
        droit à vos proches, et la capacité de l&rsquo;organisme choisi.
      </p>

      <h2>Testament, donation ou assurance vie : quelle différence pour une association ?</h2>
      <p>
        Le testament et l&rsquo;assurance vie agissent à votre décès. La donation et le don agissent
        tout de suite et vous dépouillent du bien.
      </p>
      <table>
        <thead>
          <tr>
            <th>Voie</th>
            <th>Quand l&rsquo;association reçoit</th>
            <th>Révocable</th>
            <th>Coût fiscal</th>
            <th>Formalités</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Legs par testament</td>
            <td>Au décès</td>
            <td>Oui, jusqu&rsquo;au décès</td>
            <td>Aucun droit si l&rsquo;organisme est exonéré, sinon 35 à 60 %</td>
            <td>Testament manuscrit ou notarié, déclaration en préfecture</td>
          </tr>
          <tr>
            <td>Assurance vie</td>
            <td>Au décès, hors succession</td>
            <td>Oui, tant que la clause n&rsquo;est pas acceptée</td>
            <td>Aucun si exonéré ; sinon prélèvement ou droits selon l&rsquo;âge des versements</td>
            <td>Clause bénéficiaire auprès de l&rsquo;assureur</td>
          </tr>
          <tr>
            <td>Don d&rsquo;argent (don manuel)</td>
            <td>Immédiatement</td>
            <td>Non</td>
            <td>Réduction d&rsquo;impôt sur le revenu de 66 ou 75 %</td>
            <td>Virement ou chèque, reçu fiscal</td>
          </tr>
          <tr>
            <td>Donation notariée</td>
            <td>Immédiatement</td>
            <td>Non, sauf cas prévus par la loi</td>
            <td>Droits selon le statut de l&rsquo;organisme</td>
            <td>Acte notarié, déclaration en préfecture</td>
          </tr>
          <tr>
            <td>Usufruit temporaire</td>
            <td>Les revenus, pendant la durée prévue</td>
            <td>Non pendant la durée</td>
            <td>Le bien sort de votre IFI et ses revenus ne vous reviennent plus</td>
            <td>Acte notarié</td>
          </tr>
        </tbody>
      </table>
      <p>
        Un cinquième chemin appartient à vos héritiers : donner eux-mêmes, après votre décès, une
        partie de ce qu&rsquo;ils reçoivent. Il est traité plus bas.
      </p>

      <h2>Quelles associations peuvent recevoir un legs ou une donation ?</h2>
      <p>
        Toute association peut recevoir un don d&rsquo;argent remis de la main à la main, par chèque
        ou par virement. Les legs et les donations sont réservés à certaines. D&rsquo;après{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2722"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        , peuvent les accepter, entre autres :
      </p>
      <ul>
        <li>
          les associations d&rsquo;intérêt général déclarées depuis au moins trois ans, dans les
          domaines philanthropique, social, humanitaire, scientifique, culturel ou de défense de
          l&rsquo;environnement notamment ;
        </li>
        <li>les associations et fondations reconnues d&rsquo;utilité publique ;</li>
        <li>les associations cultuelles ;</li>
        <li>les unions agréées d&rsquo;associations familiales ;</li>
        <li>
          certaines associations d&rsquo;assistance, de bienfaisance ou de recherche déclarées avant
          le 31 juillet 2014, et les associations inscrites d&rsquo;Alsace-Moselle.
        </li>
      </ul>
      <p>
        La condition de trois ans figure aussi à{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029321832"
          target="_blank"
          rel="noreferrer"
        >
          l&rsquo;article 6 de la loi du 1er juillet 1901
        </a>
        . Un legs fait à une association qui n&rsquo;a pas cette capacité au jour du décès est nul,
        comme l&rsquo;a jugé la{" "}
        <a
          href="https://www.legifrance.gouv.fr/juri/id/JURITEXT000043473462"
          target="_blank"
          rel="noreferrer"
        >
          Cour de cassation en avril 2021
        </a>
        . Demandez à l&rsquo;organisme, par écrit, sur quel fondement il reçoit des legs et joignez
        la réponse à vos papiers.
      </p>
      <p>
        Lorsqu&rsquo;un legs s&rsquo;ouvre, le notaire chargé de la succession le déclare en
        préfecture après avoir informé l&rsquo;association. Pour une donation, l&rsquo;association
        fait la déclaration. Le préfet peut s&rsquo;opposer à l&rsquo;acceptation ; son silence
        pendant quatre mois vaut absence d&rsquo;opposition.
      </p>

      <h2>Quels legs à une association sont exonérés de droits de succession ?</h2>
      <p>
        Pouvoir recevoir un legs et ne pas payer de droits sont deux conditions distinctes. Une
        association d&rsquo;intérêt général déclarée depuis trois ans peut accepter votre legs et en
        reverser 60 % au fisc. L&rsquo;exonération vient de{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/3366-PGP.html/identifiant=BOI-ENR-DMTG-10-20-20-20220614"
          target="_blank"
          rel="noreferrer"
        >
          l&rsquo;article 795 du code général des impôts
        </a>
        , qui vise en particulier :
      </p>
      <ul>
        <li>
          les établissements d&rsquo;utilité publique exerçant certaines activités d&rsquo;intérêt
          général (culture, enseignement, science, action sociale, environnement, parmi
          d&rsquo;autres), pour les biens affectés à ces activités ;
        </li>
        <li>
          les organismes reconnus d&rsquo;utilité publique dont les ressources vont à
          l&rsquo;assistance, à la bienfaisance, à la défense de l&rsquo;environnement naturel ou à
          la protection des animaux ;
        </li>
        <li>
          les associations simplement déclarées qui poursuivent un but exclusif d&rsquo;assistance
          et de bienfaisance ;
        </li>
        <li>les associations cultuelles ;</li>
        <li>les fonds de dotation qui remplissent les conditions d&rsquo;intérêt général.</li>
      </ul>
      <p>
        L&rsquo;administration admet en outre l&rsquo;exonération pour les associations déclarées
        dont les ressources vont exclusivement à la recherche médicale ou scientifique
        désintéressée. Une association locale de protection de la nature, déclarée mais non reconnue
        d&rsquo;utilité publique, ne figure dans aucune de ces cases, sauf à relever d&rsquo;un
        autre fondement : nous le faisons confirmer avant toute rédaction.
      </p>
      <p>
        Hors exonération, les établissements d&rsquo;utilité publique sont taxés au{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/6839-PGP.html/identifiant=BOI-ENR-DMTG-10-50-80-20220630"
          target="_blank"
          rel="noreferrer"
        >
          tarif des successions entre frères et sœurs
        </a>
        , soit 35 % jusqu&rsquo;à 24 430 € puis 45 %. Les autres associations sont taxées à 60 %,
        après un abattement de 1 594 € en succession.
      </p>

      <h2>Comment rédiger un testament en faveur d&rsquo;une association ?</h2>
      <h3>Legs universel, à titre universel ou particulier</h3>
      <p>
        Le droit distingue{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/2215-PGP.html/identifiant=BOI-ENR-DMTG-10-10-10-10-20120912"
          target="_blank"
          rel="noreferrer"
        >
          trois sortes de legs
        </a>
        . Le legs <strong>universel</strong> donne vocation à recueillir tout le patrimoine ; son
        bénéficiaire paie les dettes et délivre les autres legs. Le legs{" "}
        <strong>à titre universel</strong> porte sur une quote-part (un tiers, la moitié) ou sur une
        catégorie, par exemple tous vos immeubles. Le legs <strong>particulier</strong> porte sur un
        bien ou une somme désignés : 20 000 €, un appartement, un portefeuille-titres.
      </p>
      <p>
        Avec des enfants, un legs particulier ou une quote-part limitée est le plus lisible. Sans
        héritier réservataire, le legs universel est possible, et il peut servir à aider aussi un
        proche.
      </p>

      <h3>Olographe ou notarié</h3>
      <p>
        Le testament olographe est écrit en entier à la main, daté du jour, du mois et de
        l&rsquo;année, et signé. Le testament authentique est reçu par deux notaires, ou par un
        notaire assisté de deux témoins. D&rsquo;après{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F770"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        , la rédaction d&rsquo;un testament authentique coûte 135,83 € TTC d&rsquo;émolument. Pour
        un legs à une association, surtout avec des enfants ou un immeuble, c&rsquo;est la forme que
        nous conseillons. Un testament olographe confié à un notaire peut être inscrit au fichier
        central des dispositions de dernières volontés, qui permet de le retrouver au décès.
      </p>

      <h3>Désigner l&rsquo;organisme sans ambiguïté</h3>
      <p>
        « Une association qui aide les animaux » ouvre un contentieux. Reprenez le nom exact des
        statuts, l&rsquo;adresse du siège, le numéro RNA ou SIREN, et précisez s&rsquo;il
        s&rsquo;agit de l&rsquo;association nationale ou d&rsquo;une structure locale qui a sa
        propre personnalité juridique. Ajoutez un <strong>légataire de substitution</strong> pour le
        cas où le premier aurait disparu, fusionné ou refusé. Une charge (affecter la somme à un
        programme, entretenir un bien) peut accompagner le legs ; rédigez-la assez large pour rester
        exécutable dans vingt ans.
      </p>

      <h3>Sans enfant : aider un neveu et une association par le même testament</h3>
      <p>
        Entre oncle ou tante et neveu ou nièce, les droits sont de 55 % après un{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F35794"
          target="_blank"
          rel="noreferrer"
        >
          abattement de 7 967 €
        </a>
        . Un testament peut désigner une association exonérée comme légataire universelle et la
        charger de remettre au neveu un legs particulier net de frais et droits. L&rsquo;association
        paie alors les droits du neveu. La loi permet au testament de mettre les droits à la charge
        d&rsquo;un autre que le légataire particulier (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006434738"
          target="_blank"
          rel="noreferrer"
        >
          article 1016 du code civil
        </a>
        ).
      </p>
      <p>
        Exemple pédagogique : une personne sans conjoint ni enfant laisse 300 000 € et a une nièce.
        Nous ignorons les frais, les autres donations et l&rsquo;assurance vie.
      </p>
      <table>
        <thead>
          <tr>
            <th>Scénario</th>
            <th>La nièce reçoit net</th>
            <th>L&rsquo;association reçoit net</th>
            <th>Droits payés</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Tout à la nièce</td>
            <td>139 382 €</td>
            <td>0 €</td>
            <td>160 618 €</td>
          </tr>
          <tr>
            <td>Association légataire universelle, 150 000 € nets à la nièce</td>
            <td>150 000 €</td>
            <td>71 882 €</td>
            <td>78 118 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les droits du second scénario sont calculés sur les 150 000 € du legs particulier. Le
        montage exige une association exonérée, qui accepte la charge, et une rédaction notariale :
        un notaire doit valider le calcul avant signature.
      </p>

      <h2>Peut-on désigner une association bénéficiaire de son assurance vie ?</h2>
      <p>
        Oui, pour tout ou partie du capital, par la clause du contrat, par avenant ou par testament.
        Le capital versé à un bénéficiaire désigné ne fait pas partie de la succession. Le régime
        fiscal dépend de l&rsquo;âge auquel les primes ont été versées.
      </p>
      <p>
        Une association ou une fondation exonérée par l&rsquo;article 795 échappe au{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1335-PGP.html/identifiant=BOI-TCAS-AUT-60-20230330"
          target="_blank"
          rel="noreferrer"
        >
          prélèvement de l&rsquo;article 990 I
        </a>{" "}
        sur les primes versées avant vos 70 ans. Une association non exonérée y est soumise comme un
        autre bénéficiaire : abattement de 152 500 €, puis 20 % jusqu&rsquo;à 700 000 € taxables et
        31,25 % au-delà. L&rsquo;écart avec le legs est considérable pour elle, puisque le même
        capital transmis par testament serait taxé à 60 % presque dès le premier euro.
      </p>
      <p>
        Pour les primes versées après 70 ans, les{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/3456-PGP.html/identifiant=BOI-ENR-DMTG-10-10-20-20-20230330"
          target="_blank"
          rel="noreferrer"
        >
          droits de succession s&rsquo;appliquent au-delà de 30 500 €
        </a>{" "}
        de primes, tous contrats confondus, et les gains restent exonérés. Cet abattement
        n&rsquo;est pas réparti sur les bénéficiaires exonérés : si une association exonérée partage
        le contrat avec vos neveux, ils gardent les 30 500 € entiers pour eux.
      </p>
      <p>
        Ne laissez pas l&rsquo;association accepter la clause de votre vivant sans l&rsquo;avoir
        voulu. L&rsquo;acceptation suppose votre accord ; une fois donnée, la désignation devient{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2386"
          target="_blank"
          rel="noreferrer"
        >
          irrévocable
        </a>{" "}
        et vous ne pouvez plus racheter sans elle. Enfin, les primes{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006793016"
          target="_blank"
          rel="noreferrer"
        >
          manifestement exagérées
        </a>{" "}
        au regard de vos moyens peuvent être reprises par les héritiers.
      </p>

      <h2>Donner de son vivant à une association : quelle réduction d&rsquo;impôt ?</h2>
      <p>
        Le don ouvre droit à une réduction d&rsquo;impôt sur le revenu de 66 % de son montant, dans
        la limite de 20 % du revenu imposable, l&rsquo;excédent se reportant sur les cinq années
        suivantes. Pour les organismes qui fournissent gratuitement des repas, un logement ou des
        soins à des personnes en difficulté, et pour ceux qui accompagnent les victimes de violence
        domestique, le taux est de 75 % jusqu&rsquo;à 2 000 € depuis le 14 octobre 2025, puis de 66
        % au-delà (
        <a
          href="https://bofip.impots.gouv.fr/bofip/5873-PGP.html/identifiant=BOI-IR-RICI-250-30-20260706"
          target="_blank"
          rel="noreferrer"
        >
          article 200 du CGI, commenté au BOFiP
        </a>
        ). L&rsquo;association doit entrer dans les catégories de cet article et vous remettre un
        reçu fiscal. La réduction diminue l&rsquo;impôt dû et ne donne lieu à aucun remboursement.
      </p>
      <p>
        Le don d&rsquo;argent à un organisme d&rsquo;intérêt général visé à l&rsquo;article 200 ne
        supporte pas de droits de donation (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000024445547"
          target="_blank"
          rel="noreferrer"
        >
          article 757 du CGI
        </a>
        ). La donation par acte, d&rsquo;un immeuble par exemple, suit les règles de l&rsquo;article
        795 : sans exonération, elle est taxée. Elle est en principe{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1404"
          target="_blank"
          rel="noreferrer"
        >
          irrévocable
        </a>
        , avec peu d&rsquo;exceptions, comme l&rsquo;inexécution d&rsquo;une charge. Une donation
        peut porter sur la nue-propriété d&rsquo;un logement, dont vous gardez l&rsquo;usage.
      </p>
      <p>
        Les redevables de l&rsquo;IFI ont une{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F138"
          target="_blank"
          rel="noreferrer"
        >
          réduction distincte
        </a>{" "}
        de 75 % du don, plafonnée à 50 000 €, réservée à une liste plus étroite d&rsquo;organismes
        qui comprend les fondations reconnues d&rsquo;utilité publique. La plupart des associations
        n&rsquo;y figurent pas.
      </p>

      <h2>La donation temporaire d&rsquo;usufruit, pour donner des revenus sans donner le bien</h2>
      <p>
        Vous cédez à l&rsquo;organisme, pour une durée fixée, le droit de percevoir les loyers ou
        les dividendes d&rsquo;un bien, que vous retrouvez en pleine propriété à l&rsquo;échéance.
        Pendant ce temps, ces revenus ne sont plus les vôtres et le bien n&rsquo;entre plus dans
        votre assiette d&rsquo;IFI. L&rsquo;
        <a
          href="https://bofip.impots.gouv.fr/bofip/11310-PGP.html/identifiant=BOI-PAT-IFI-20-20-30-10-20180608"
          target="_blank"
          rel="noreferrer"
        >
          administration
        </a>{" "}
        ne la regarde pas comme un abus de droit si elle passe par un notaire, dure au moins trois
        ans, profite à un organisme éligible (une association reconnue d&rsquo;utilité publique par
        exemple) et lui apporte un revenu substantiel. Elle intéresse surtout ceux qui paient
        l&rsquo;IFI et peuvent se passer de ces revenus plusieurs années.
      </p>

      <h2>Mes enfants peuvent-ils contester un legs à une association ?</h2>
      <p>
        Ils le peuvent s&rsquo;il entame leur{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2529"
          target="_blank"
          rel="noreferrer"
        >
          réserve héréditaire
        </a>
        : la moitié des biens avec un enfant, les deux tiers avec deux, les trois quarts à partir de
        trois. Sans enfant, le conjoint marié conserve un quart. Le reste, la quotité disponible,
        est à vous. L&rsquo;action appartient aux réservataires, qui peuvent obtenir la réduction
        des legs et des donations excessifs. Les donations passées comptent dans le calcul, et un
        notaire le refait avec vos chiffres. Un enfant majeur peut aussi renoncer par avance à agir
        contre une libéralité déterminée, par un acte reçu par deux notaires.
      </p>

      <h2>Un héritier peut-il donner à une association et réduire ses droits ?</h2>
      <p>
        L&rsquo;
        <a
          href="https://bofip.impots.gouv.fr/bofip/3369-PGP.html/identifiant=BOI-ENR-DMTG-10-50-20-20230524"
          target="_blank"
          rel="noreferrer"
        >
          article 788 III du CGI
        </a>{" "}
        le permet. L&rsquo;héritier, le donataire ou le légataire remet, en pleine propriété et dans
        les douze mois du décès, une somme ou un bien reçu à une fondation ou à une association
        reconnue d&rsquo;utilité publique, à l&rsquo;État ou à certains organismes publics. La
        valeur donnée est déduite de sa part taxable. Les associations d&rsquo;intérêt général non
        reconnues d&rsquo;utilité publique sont exclues.
      </p>
      <p>
        Pour un même don, il faut choisir entre cet abattement et la réduction d&rsquo;impôt sur le
        revenu. Un enfant à la tranche de 20 % des droits qui donne 10 000 € économise 2 000 € de
        droits avec l&rsquo;abattement. La réduction à 66 % vaudrait 6 600 €, à condition que ses
        revenus et son impôt suffisent à l&rsquo;absorber (plafond de 20 % du revenu imposable,
        report sur cinq ans). L&rsquo;abattement reprend l&rsquo;avantage pour l&rsquo;héritier peu
        ou pas imposé.
      </p>

      <h2>Quelle voie choisir, et avec quel notaire la mettre en place ?</h2>
      <ol>
        <li>Chiffrez ce dont vous aurez besoin jusqu&rsquo;à la fin, dépendance comprise.</li>
        <li>Calculez la quotité disponible si vous avez des enfants ou un conjoint.</li>
        <li>Obtenez de l&rsquo;association son statut, sa capacité et son régime fiscal.</li>
        <li>Choisissez la voie, puis rédigez avec un bénéficiaire de substitution.</li>
        <li>Relisez tous les trois à cinq ans et après chaque événement familial.</li>
      </ol>
      <p>
        Notre avis : si vous détenez une assurance vie avec des primes versées avant 70 ans, la
        clause bénéficiaire est la voie la plus simple pour une somme d&rsquo;argent. Pour un
        immeuble ou une fraction du patrimoine, le testament authentique. Le don annuel complète
        l&rsquo;un ou l&rsquo;autre et vous permet de voir ce que fait l&rsquo;association avant de
        lui destiner davantage.
      </p>
      <p>
        Le notaire reçoit la donation et le testament authentique, vérifie la réserve, déclare le
        legs en préfecture au décès et calcule les droits. Il n&rsquo;intervient pas dans un don par
        virement, et l&rsquo;assureur gère seul la clause bénéficiaire : faites-la relire quand
        même, à côté du testament, pour que les deux textes ne se contredisent pas.
      </p>

      <h2>Vos questions sur les dons et les legs aux associations</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Fixer votre choix pendant qu&rsquo;il reste modifiable</h2>
      <p>
        Vous pouvez destiner une part de votre patrimoine à une cause sans vous en priver
        aujourd&rsquo;hui : un testament ou une clause bénéficiaire suffit, et l&rsquo;un comme
        l&rsquo;autre se corrige. Sans écrit, la loi répartit votre succession entre vos héritiers
        et l&rsquo;association ne reçoit rien. Pour les autres formes de transmission engagée, dont
        le fonds de partage, lisez{" "}
        <LienArticle slug="transmettre-patrimoine-engage-fonds-partage">
          comment transmettre un patrimoine engagé
        </LienArticle>
        . Si vous voulez aussi donner à vos enfants avec des conditions sur l&rsquo;usage des
        sommes,{" "}
        <LienArticle slug="donation-transmission-coherence-valeurs">
          notre article sur la donation
        </LienArticle>{" "}
        détaille le pacte adjoint, et{" "}
        <LienArticle slug="heritage-donation-investir-valeurs">
          celui sur l&rsquo;héritage reçu
        </LienArticle>{" "}
        s&rsquo;adresse à ceux qui le recevront.
      </p>
      <p>
        Vous pouvez{" "}
        <a href="/cgp-investissement-responsable">échanger avec un conseiller du cabinet</a> lors
        d&rsquo;un premier échange offert et sans engagement, pour obtenir des pistes sur la voie et
        les contrats concernés avant de voir votre notaire.
      </p>
    </>
  );
}
