import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "assurance-vie-apres-70-ans-investir-responsable-transmettre",
  title: "Assurance vie après 70 ans : a-t-elle encore un intérêt ?",
  excerpt:
    "Après 70 ans, l'assurance vie garde 30 500 € d'abattement et exonère les gains de droits de succession. Voici quand verser, et quand s'abstenir.",
  readingTime: "12 min",
  category: "Transmission",
  date: "2026-12-26",
  tags: [
    "assurance vie",
    "après 70 ans",
    "succession",
    "article 757 B",
    "transmission",
    "investissement responsable",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Est-il trop tard pour ouvrir une assurance vie à 75 ou 80 ans ?",
      a: "La règle fiscale des 70 ans ne fixe aucun âge limite pour ouvrir un contrat : à 75 ou 80 ans, les primes relèvent du même abattement global de 30 500 € et les gains restent exonérés de droits de succession. Ce qui change avec l'âge est le temps disponible pour produire des gains et pour traverser une baisse des marchés. Les assureurs peuvent aussi fixer leurs propres limites d'âge ou des conditions de souscription, à demander avant de constituer le dossier.",
    },
    {
      q: "L'abattement de 30 500 € s'applique-t-il par bénéficiaire ou par contrat ?",
      a: "Ni l'un ni l'autre. Il est unique pour un même assuré, tous contrats et tous bénéficiaires confondus, et se répartit entre les bénéficiaires imposables au prorata de leur part dans les primes. La part revenant au conjoint ou au partenaire de PACS, exonéré, est écartée de cette répartition.",
    },
    {
      q: "Si je retire de l'argent d'un contrat alimenté après 70 ans, la base taxable diminue-t-elle ?",
      a: "Pas tant que le capital restant dépasse les primes versées après 70 ans. L'administration retient les primes, sans les réduire des rachats partiels, dans la limite du capital effectivement versé aux bénéficiaires. Un retrait consomme donc d'abord, en pratique, l'avantage lié aux gains.",
    },
    {
      q: "Que se passe-t-il si mon contrat perd de la valeur ?",
      a: "Lorsque le capital versé aux bénéficiaires est inférieur aux primes payées après 70 ans, les droits sont calculés sur ce capital, puis l'abattement de 30 500 € s'applique. Vos héritiers ne paient pas de droits sur une somme qu'ils n'ont pas reçue, mais la perte reste une perte.",
    },
    {
      q: "Un support labellisé ISR est-il moins risqué à mon âge ?",
      a: "Non. Le Label ISR porte sur la méthode de sélection des titres et ne garantit ni le capital ni une moindre volatilité. Le niveau de risque se lit sur l'indicateur de 1 à 7 du document d'informations clés, avec la durée de détention recommandée.",
    },
    {
      q: "Faut-il fermer un ancien contrat avant d'en ouvrir un nouveau ?",
      a: "Non, dans la grande majorité des cas. Un rachat total fait perdre l'antériorité du contrat et la qualité fiscale des primes versées avant 70 ans, qui relèvent de l'abattement de 152 500 € par bénéficiaire. Reverser ensuite la même somme après 70 ans la fait basculer sous l'abattement de 30 500 €.",
    },
    {
      q: "Mon conjoint doit-il payer quelque chose s'il est bénéficiaire ?",
      a: "Le conjoint survivant et le partenaire de PACS sont exonérés de droits de succession, sur les primes versées avant comme après 70 ans. Les prélèvements sociaux sur les gains qui ne les ont pas encore supportés sont une imposition distincte de ces droits.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>Notre réponse :</strong> oui, dans trois situations. Vous voulez protéger des
          héritiers qui paieront des droits, vous pouvez laisser l'argent placé plusieurs années, et
          vous gardez à côté de quoi vivre. Après 70 ans, les primes ne bénéficient plus que d'un
          abattement global de 30 500 €, mais les intérêts et plus-values qu'elles produisent
          échappent aux droits de succession. L'intérêt devient faible ou nul si vos héritiers ne
          devraient de toute façon rien, ou si vous comptez dépenser cet argent à court terme. Les
          supports responsables ne modifient pas cette fiscalité, et les unités de compte comportent
          un risque de perte en capital.
        </p>
      </div>

      <p>
        Vous avez vendu un bien, reçu un héritage ou laissé une épargne dormir sur un compte, et
        quelqu'un vous a dit qu'« après 70 ans, l'assurance vie ne sert plus à rien ». La formule
        circule aussi chez les enfants qui aident un parent à décider. Elle résume mal une règle qui
        laisse un avantage réel, à condition de savoir où il se trouve.
      </p>

      <h2>Qu'est-ce qui change pour une assurance vie à 70 ans ?</h2>
      <p>
        C'est votre âge au jour de chaque versement qui compte. La date d'ouverture du contrat ne
        déplace pas la frontière : une somme versée à 72 ans sur un contrat ouvert à 50 ans suit les
        règles d'après 70 ans, comme le précise la{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/3456-PGP.html/identifiant=BOI-ENR-DMTG-10-10-20-20-20230330"
          target="_blank"
          rel="noreferrer"
        >
          doctrine fiscale sur les contrats d'assurance
        </a>
        .
      </p>
      <p>
        Pour les versements faits avant 70 ans, le décès déclenche le prélèvement de l'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047288653/2026-06-07"
          target="_blank"
          rel="noreferrer"
        >
          article 990 I du code général des impôts
        </a>{" "}
        : chaque bénéficiaire dispose d'un abattement de 152 500 €, puis paie 20 % sur la fraction
        taxable jusqu'à 700 000 € et 31,25 % au-delà (
        <a
          href="https://bofip.impots.gouv.fr/bofip/1335-PGP.html/identifiant=BOI-TCAS-AUT-60-20230330"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP, prélèvement sur les capitaux décès
        </a>
        ). Gains compris.
      </p>
      <p>
        Pour les versements faits après 70 ans, c'est l'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047288569"
          target="_blank"
          rel="noreferrer"
        >
          article 757 B
        </a>{" "}
        qui s'applique. Les primes sont soumises aux droits de succession, selon le lien entre vous
        et le bénéficiaire, après un abattement global de 30 500 €. Les intérêts, participations aux
        bénéfices et plus-values attachés à ces primes sortent de l'assiette, quel que soit leur
        montant.
      </p>

      <table>
        <thead>
          <tr>
            <th>Question</th>
            <th>Versements avant 70 ans</th>
            <th>Versements après 70 ans</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Texte applicable</td>
            <td>Article 990 I</td>
            <td>Article 757 B</td>
          </tr>
          <tr>
            <td>Abattement</td>
            <td>152 500 € par bénéficiaire</td>
            <td>30 500 € au total, pour tous les contrats et bénéficiaires</td>
          </tr>
          <tr>
            <td>Ce qui est taxé</td>
            <td>Le capital transmis, gains compris</td>
            <td>Les primes seules</td>
          </tr>
          <tr>
            <td>Taux</td>
            <td>20 % puis 31,25 %</td>
            <td>Barème des droits de succession selon le lien de parenté</td>
          </tr>
          <tr>
            <td>Conjoint ou partenaire de PACS</td>
            <td>Exonéré</td>
            <td>Exonéré</td>
          </tr>
        </tbody>
      </table>

      <p>
        Trois précisions évitent des erreurs coûteuses. Ce tableau vaut pour les contrats courants :
        ceux ouverts avant le 20 novembre 1991 et les primes payées avant le 13 octobre 1998
        obéissent à des règles plus favorables, qu'un versement ou un avenant peut remettre en
        cause. Faites vérifier un contrat aussi ancien avant d'y toucher. Ensuite, le plan d'épargne
        retraite (PER) ne suit pas cette logique : en cas de décès après 70 ans, la totalité du
        plan, gains compris, entre dans les droits de succession, ce que détaille notre article sur{" "}
        <LienArticle slug="per-protection-familiale">
          le PER et la protection de vos proches
        </LienArticle>
        .
      </p>
      <p>
        Enfin, si vous avez 68 ou 69 ans, la date de votre 70e anniversaire est une échéance. Une
        somme versée avant relève de l'abattement de 152 500 € par bénéficiaire, la même somme
        versée après relève des 30 500 € partagés.
      </p>

      <h3>Ce que le budget 2027 prévoit de modifier</h3>
      <p>
        La loi de finances pour 2027 a été{" "}
        <a
          href="https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire"
          target="_blank"
          rel="noreferrer"
        >
          définitivement adoptée le 18 décembre 2026
        </a>
        . Au 26 décembre, elle est soumise au Conseil constitutionnel et n'est pas promulguée. Le
        texte ne touche ni à l'abattement de 30 500 € ni à l'exonération des gains. Il ajoute une
        condition de conformité du contrat : les versements faits à compter du 1er octobre 2026
        doivent l'être en argent, et les supports doivent correspondre aux actifs autorisés par le
        code des assurances. À défaut, pour les décès survenus à compter du 1er juillet 2027, les
        sommes dues au titre du décès seraient soumises aux droits de succession. Un contrat
        français alimenté par virement et investi dans des unités de compte courantes remplit en
        principe ces conditions. Si votre contrat loge des titres apportés ou un fonds dédié,
        faites-le contrôler.
      </p>

      <h2>Pourquoi l'exonération des gains reste-t-elle intéressante ?</h2>
      <p>
        Parce qu'elle n'est pas plafonnée. Sur 100 000 € versés à 71 ans qui en vaudraient 130 000
        au décès, les droits se calculent sur 100 000 € moins l'abattement, et les 30 000 € de gains
        passent à vos bénéficiaires sans droits de succession. Plus la durée et le rendement sont
        élevés, plus cette part compte. Un rendement n'est jamais acquis sur des unités de compte.
      </p>
      <p>L'avantage se réduit ou disparaît dans quatre cas, qu'il faut examiner avant de signer.</p>
      <p>
        Le premier est celui où vos héritiers ne paieraient rien. Chaque enfant bénéficie de 100 000
        € d'abattement sur ce qu'il reçoit de chacun de ses parents (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F14198"
          target="_blank"
          rel="noreferrer"
        >
          barème des droits de succession
        </a>
        ). Cet abattement est le même pour la succession et pour les primes taxables de l'assurance
        vie : le contrat n'en ouvre pas un second. Si la part totale de chaque enfant reste sous ce
        seuil, exonérer des gains ne lui rapporte rien.
      </p>
      <p>
        Le deuxième tient aux prélèvements sociaux. Exonérés de droits de succession, les gains
        restent soumis aux prélèvements sociaux, au taux de{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          17,2 % pour l'assurance vie en 2026
        </a>
        . Ceux du fonds en euros sont prélevés chaque année ; ceux des unités de compte le sont au
        rachat ou{" "}
        <a
          href="https://www.senat.fr/questions/base/2026/qSEQ260308142.html"
          target="_blank"
          rel="noreferrer"
        >
          au décès
        </a>
        . Pour des titres détenus en direct, l'héritier qui les revend calcule sa plus-value à
        partir de{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/3621-PGP.html/identifiant=BOI-RPPM-PVBMI-20-10-20-30-20191220"
          target="_blank"
          rel="noreferrer"
        >
          la valeur retenue dans la succession
        </a>
        , ce qui efface la hausse antérieure au décès. La comparaison entre assurance vie et
        portefeuille de titres doit intégrer ce point.
      </p>
      <p>
        Le troisième vient de vos retraits. Un rachat partiel ne réduit pas les primes retenues par
        l'administration tant que le capital restant les dépasse. Vous consommez alors les gains
        exonérés sans alléger la base taxable. Quand vous avez le choix, puisez d'abord dans
        l'épargne qui entre de toute façon dans la succession.
      </p>
      <p>
        Le quatrième est un horizon court. Au-delà des 30 500 €, une prime qui n'a pas eu le temps
        de produire des gains est taxée comme si elle était restée sur un compte, et le contrat a
        ses frais en plus. La grille de ce que nous percevons sur ces contrats est publiée sur la
        page <a href="/tarifs">tarifs</a>.
      </p>

      <h2>Combien l'assurance vie après 70 ans peut-elle faire économiser ?</h2>
      <p>
        Prenons un exemple pédagogique. Une personne veuve de 72 ans dispose de 200 000 € issus
        d'une vente. Elle a deux enfants, dont les abattements de 100 000 € sont déjà absorbés par
        le reste de la succession, et dont la part supplémentaire est taxée au taux de 20 % (en
        ligne directe, ce taux couvre la tranche de 15 933 à 552 324 €). Nous supposons que le
        capital vaut 260 000 € dix ans plus tard, dans un cas comme dans l'autre. Cette hypothèse
        est illustrative : les performances passées ne préjugent pas des performances futures et le
        capital investi en unités de compte peut baisser.
      </p>
      <table>
        <thead>
          <tr>
            <th>Au décès, à 82 ans</th>
            <th>Hors assurance vie</th>
            <th>Assurance vie alimentée à 72 ans</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Valeur transmise</td>
            <td>260 000 €</td>
            <td>260 000 €</td>
          </tr>
          <tr>
            <td>Somme soumise aux droits</td>
            <td>260 000 €</td>
            <td>169 500 € (200 000 € moins 30 500 €)</td>
          </tr>
          <tr>
            <td>Droits au taux de 20 %</td>
            <td>52 000 €</td>
            <td>33 900 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        L'écart de droits est de 18 100 € : 6 100 € viennent de l'abattement, 12 000 € de
        l'exonération des 60 000 € de gains. Il faut ensuite retrancher les prélèvements sociaux. Si
        les 60 000 € proviennent d'unités de compte jamais taxées, ils représentent 10 320 €. Face à
        un portefeuille de titres dont la plus-value serait effacée au décès, l'avantage net tombe à
        7 780 €, avant les frais de chaque solution. Face à une épargne dont les intérêts auraient
        été imposés chaque année, il serait plus élevé.
      </p>
      <p>
        Changez une seule hypothèse et la conclusion s'inverse. Si chaque enfant reste sous son
        abattement de 100 000 €, les droits sont nuls des deux côtés et l'assurance vie n'économise
        rien. Si le bénéficiaire est un concubin ou un ami, taxé à 60 %, l'abattement et les gains
        exonérés pèsent au contraire bien davantage. Pour comparer, la même somme versée avant 70
        ans au profit des deux enfants, avec la même valeur au décès, leur laisserait 130 000 €
        chacun, sous l'abattement de 152 500 € : aucun prélèvement au titre du 990 I.
      </p>

      <h2>Que reçoit mon conjoint, et que mettre dans la clause bénéficiaire ?</h2>
      <p>
        Le conjoint survivant et le partenaire de PACS ne paient pas de droits de succession sur les
        capitaux qu'ils reçoivent, avant comme après 70 ans. La part qui leur revient est aussi
        écartée du partage des 30 500 €, qui profite alors aux autres bénéficiaires imposables. Le
        concubin n'a pas cette protection.
      </p>
      <p>
        Désigner son conjoint seul a une conséquence : l'argent qu'il n'aura pas dépensé entrera
        dans sa propre succession. Partager entre conjoint et enfants, ou démembrer la clause,
        répond à cette difficulté et demande une rédaction soignée. La clause doit prévoir des
        bénéficiaires de second rang, pour le cas où le premier décède avant vous ou renonce. Sans
        bénéficiaire identifiable, le capital rejoint la succession.
      </p>
      <p>
        La clause se relit après un mariage, un divorce, un veuvage, une naissance ou le décès d'un
        bénéficiaire. Si un bénéficiaire a formellement accepté sa désignation, vos rachats peuvent
        exiger son accord, comme le rappelle la{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          fiche assurance vie de Service Public
        </a>
        .
      </p>

      <h2>Quel horizon et quel niveau de risque après 70 ans ?</h2>
      <p>
        L'horizon pertinent est celui de l'argent. Une somme destinée à vos enfants, dont vous
        n'aurez pas l'usage, peut avoir devant elle quinze ans ou plus. Une somme qui doit financer
        des travaux, une aide à domicile ou un établissement dans les trois prochaines années n'a
        rien à faire sur des supports qui fluctuent. Nous séparons toujours ces deux poches avant de
        parler de fonds.
      </p>
      <p>
        Le fonds en euros offre la garantie du capital par l'assureur, dans les conditions du
        contrat. Les unités de compte n'en offrent aucune, qu'elles soient labellisées ou non.
        Chaque support a un document d'informations clés qui affiche un{" "}
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2023-06/Guide%20comprendre%20le%20DIC_MAJ2023_DEF.pdf"
          target="_blank"
          rel="noreferrer"
        >
          indicateur de risque de 1 à 7 et une durée de détention recommandée
        </a>
        . Une durée recommandée de huit ans se discute à 70 ans et davantage à 80. Placer la
        totalité en unités de compte parce que « c'est pour les enfants » expose à un rachat forcé
        au mauvais moment si vos besoins changent.
      </p>
      <p>
        Les retraits de votre vivant ont leur propre fiscalité. Les gains supportent les
        prélèvements sociaux, et l'impôt sur le revenu dépend de l'âge du contrat : après huit ans,
        un abattement annuel de 4 600 € pour une personne seule ou 9 200 € pour un couple s'applique
        (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          fiscalité des rachats
        </a>
        ). Un contrat ouvert à 74 ans atteint ce cap à 82 ans. Si vous détenez déjà un contrat de
        plus de huit ans, gardez-le ouvert.
      </p>

      <h2>Peut-on investir de façon responsable sur un contrat ouvert après 70 ans ?</h2>
      <p>
        Oui, sans différence liée à l'âge. Un contrat en unités de compte doit proposer au moins un
        support pour chaque label reconnu par l'État au titre de la transition écologique ou de
        l'investissement socialement responsable (ISR), ainsi qu'un support solidaire (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049720147"
          target="_blank"
          rel="noreferrer"
        >
          article L. 131-1-2 du code des assurances
        </a>
        ). Ce minimum est étroit. Demandez la liste complète des supports labellisés et leurs frais
        avant de choisir.
      </p>
      <p>
        Un label renseigne sur la façon dont les titres sont choisis. Il ne dit rien de la
        volatilité, et notre article sur{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ce que garantit le Label ISR
        </LienArticle>{" "}
        montre ce qu'il faut vérifier au-delà du logo. L'assureur vous interrogera aussi sur vos
        préférences de durabilité, et{" "}
        <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
          la façon de répondre à ce questionnaire
        </LienArticle>{" "}
        détermine les supports qui vous seront présentés.
      </p>

      <h2>Quelles autres solutions pour transmettre après 70 ans ?</h2>
      <p>
        Le contrat de capitalisation ressemble à l'assurance vie pour l'épargne, avec les mêmes
        types de supports, mais il n'a pas de bénéficiaire en cas de décès : il{" "}
        <a
          href="https://www.senat.fr/questions/base/2002/qSEQ020902372.html"
          target="_blank"
          rel="noreferrer"
        >
          entre dans la succession
        </a>{" "}
        et ne profite ni du 757 B ni du 990 I. Il peut en revanche être donné de votre vivant.
      </p>
      <p>
        La donation transmet tout de suite et de façon définitive. Chaque parent peut donner 100 000
        € à chaque enfant sans droits, et cet abattement se reconstitue après quinze ans (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F14203"
          target="_blank"
          rel="noreferrer"
        >
          droits de donation
        </a>
        ). Un don familial de somme d'argent ajoute 31 865 € si vous avez moins de 80 ans et si le
        bénéficiaire est majeur (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10203"
          target="_blank"
          rel="noreferrer"
        >
          dons d'argent
        </a>
        ). La{" "}
        <a
          href="https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire"
          target="_blank"
          rel="noreferrer"
        >
          loi de finances pour 2027
        </a>
        , sous la même réserve de promulgation, crée aussi un régime limité à l'année 2027 pour les
        dons d'argent aux descendants : exonération familiale portée à 70 000 € sans limite d'âge du
        donateur, et taux unique de 6 % dans certaines limites. Demandez à votre notaire d'en
        vérifier les conditions avant de fixer une date. La cohérence entre ces gestes et vos
        convictions fait l'objet de{" "}
        <LienArticle slug="donation-transmission-coherence-valeurs">
          notre article sur la donation
        </LienArticle>
        .
      </p>
      <p>
        Les présents d'usage, faits pour un anniversaire, un mariage ou une réussite et
        proportionnés à vos moyens, ne supportent pas de droits (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10203"
          target="_blank"
          rel="noreferrer"
        >
          Service Public
        </a>
        ). Si une cause compte autant que vos héritiers, lisez comment{" "}
        <LienArticle slug="transmettre-patrimoine-engage-fonds-partage">
          léguer à une association
        </LienArticle>
        . Pour des petits-enfants, l'article sur{" "}
        <LienArticle slug="assurance-vie-enfants-transmettre-valeurs">
          l'assurance vie ouverte au nom d'un enfant
        </LienArticle>{" "}
        traite un montage différent, où l'enfant est lui-même le souscripteur.
      </p>

      <h2>Quelles erreurs évite-t-on avant de verser ?</h2>
      <p>
        La clause bénéficiaire standard, souvent laissée telle quelle depuis l'ouverture, est la
        première chose que nous relisons. La deuxième erreur consiste à ouvrir un contrat par
        bénéficiaire en pensant multiplier l'abattement : les 30 500 € restent uniques. Plusieurs
        contrats se justifient pour des clauses différentes, des assureurs différents ou pour isoler
        les versements d'après 70 ans, ce qui facilite le suivi.
      </p>
      <p>
        La troisième est de tout investir en unités de compte. La quatrième est de verser une somme
        disproportionnée par rapport à votre patrimoine et à vos revenus. Des héritiers peuvent
        alors contester des primes « manifestement exagérées ». Les juges regardent l'âge, la
        situation patrimoniale et familiale et l'utilité du contrat pour vous au moment du versement
        (
        <a
          href="https://www.legifrance.gouv.fr/juri/id/JURITEXT000045967786"
          target="_blank"
          rel="noreferrer"
        >
          Cour de cassation, 16 juin 2022
        </a>
        ).
      </p>
      <p>Avant tout versement, nous passons par quatre vérifications, dans cet ordre.</p>
      <ol>
        <li>Mettre de côté ce dont vous pourriez avoir besoin, dépendance comprise.</li>
        <li>Estimer ce que chaque héritier paierait aujourd'hui sans rien changer.</li>
        <li>Relire les contrats existants, leurs dates, et les versements faits avant 70 ans.</li>
        <li>Rédiger la clause, puis choisir les supports selon la durée prévue.</li>
      </ol>

      <h2>Vos questions sur l'assurance vie après 70 ans</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Décider avant que l'argent reste une année de plus sur un compte</h2>
      <p>
        Une assurance vie alimentée après 70 ans reste utile lorsque des droits sont à payer et que
        l'argent a du temps devant lui. Elle apporte peu à une famille qui reste sous les
        abattements ou à une épargne que vous allez dépenser. Attendre a un coût : chaque année sans
        décision est une année de gains en moins dans le contrat, et pour ceux qui ont 69 ans,
        l'abattement de 152 500 € peut être perdu.
      </p>
      <p>
        Pour prolonger, notre page sur le{" "}
        <a href="/cgp-investissement-responsable">
          conseil en gestion de patrimoine et investissement responsable
        </a>{" "}
        explique comment nous travaillons, et le <a href="/outils/simulateur">simulateur</a> permet
        de tester d'autres durées et montants pour obtenir des pistes. Vous pouvez aussi échanger
        avec un conseiller : le premier rendez-vous est offert et sans engagement.
      </p>
    </>
  );
}
