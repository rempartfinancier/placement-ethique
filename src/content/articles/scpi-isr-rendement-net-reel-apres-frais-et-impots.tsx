import type { ArticleMeta } from "../article-types";
import { LienArticle } from "./lien";
import { FaqArticle } from "./faq";

export const meta: ArticleMeta = {
  slug: "scpi-isr-rendement-net-reel-apres-frais-et-impots",
  title:
    "SCPI ISR : le rendement affiché, le rendement net réel, et ce que la mention « responsable » ne dit pas",
  excerpt:
    "Cas chiffré de 50 000 € en SCPI ISR : du taux de distribution annoncé au rendement net après frais d'entrée et fiscalité, selon la tranche d'imposition et l'évolution du prix de la part, avec les pièges du greenwashing immobilier.",
  readingTime: "17 min",
  category: "Enveloppes",
  date: "2026-12-22",
  tags: ["SCPI", "ISR", "rendement", "fiscalité", "greenwashing", "DPE", "cas chiffré"],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Quel est le rendement net d'une SCPI ISR ?",
      a: "Il n'existe pas de chiffre unique. Le taux de distribution affiché est un rendement brut de fiscalité, calculé sur le prix de souscription. Le rendement net réel dépend de vos frais d'entrée, de votre tranche d'imposition, de la durée de détention et de l'évolution du prix de la part. Aucun rendement n'est garanti et les performances passées ne préjugent pas des performances futures.",
    },
    {
      q: "Une SCPI labellisée ISR est-elle forcément plus performante ou plus risquée ?",
      a: "Ni l'un ni l'autre n'est établi. Le Label ISR atteste d'une méthode de gestion ESG documentée, pas d'une performance. Le risque dépend surtout de la qualité des locataires, de la localisation, du taux d'occupation, de l'endettement éventuel et de la liquidité des parts, qui n'est pas garantie.",
    },
    {
      q: "Comment sont imposés les revenus d'une SCPI détenue en direct ?",
      a: "Les loyers distribués sont des revenus fonciers, imposés au barème de l'impôt sur le revenu avec les prélèvements sociaux de 17,2 %, sauf cas particulier du micro-foncier. Les revenus de source étrangère obéissent à des règles propres, avec des conventions fiscales : renseignez-vous auprès de la société de gestion. Les règles sont décrites sur service-public.gouv.fr et sont à vérifier chaque année.",
    },
    {
      q: "Peut-on perdre de l'argent avec une SCPI ?",
      a: "Oui. Le prix de la part peut baisser, des loyers peuvent diminuer, et la revente peut prendre du temps ou se faire avec une décote. Des sociétés de gestion ont abaissé le prix de leurs parts ces dernières années. Avec les frais d'entrée, la valeur de retrait est inférieure de plusieurs points au prix de souscription dès le premier jour.",
    },
    {
      q: "Que signifie le taux d'occupation financier (TOF) ?",
      a: "C'est la part des loyers effectivement encaissés par rapport aux loyers qui seraient perçus si tous les locaux étaient loués. Un TOF élevé n'est pas une garantie de rendement futur, mais un TOF en baisse prolongée est un signal à examiner dans le bulletin trimestriel.",
    },
    {
      q: "Vaut-il mieux détenir une SCPI ISR en direct ou en assurance vie ?",
      a: "Cela dépend de votre fiscalité, de votre horizon et du coût de l'enveloppe. En direct, les loyers sont imposés chaque année. En assurance vie, la fiscalité est différée jusqu'au rachat, mais le contrat ajoute ses frais et la distribution peut être réduite. Notre guide d'achat compare les deux voies.",
    },
    {
      q: "Une SCPI ISR finance-t-elle réellement la rénovation énergétique ?",
      a: "Certaines poursuivent un objectif de réduction de consommation énergétique de leur parc, d'autres se contentent d'exclure quelques usages. Demandez le plan de travaux chiffré, la part du parc classée par DPE et l'échéancier des obligations du décret tertiaire. Une affirmation sans chiffre ne se vérifie pas.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> une SCPI ISR qui affiche 5 % de distribution ne procure pas 5
          % net. Pour 50 000 € investis par un contribuable imposé à 30 %, avec 10 % de frais
          d'entrée, un prix de part inchangé après 10 ans et la fiscalité des revenus fonciers, le
          rendement annuel net ressort à environ 1,7 % ; à 41 %, environ 1,1 % ; et si le prix de la
          part recule de 10 %, environ 0,8 % à 30 %. Ce chiffre est une illustration arithmétique,
          pas une prévision. Le caractère « ISR » ne le modifie pas : il se juge à des éléments
          vérifiables (DPE du parc, plan de travaux, gouvernance), et la liquidité des parts n'est
          jamais garantie.
        </p>
      </div>

      <p>
        Vous avez repéré une SCPI qui coche toutes les cases : label ISR, immeubles économes en
        énergie, taux de distribution affiché à 5 %. Le chiffre qui vous attire est vrai, et il ne
        vous dit presque rien de ce que vous toucherez : il n'inclut ni vos frais d'entrée, ni vos
        impôts, ni l'évolution du prix de votre part.
      </p>
      <p>
        Une société civile de placement immobilier (SCPI) est un véhicule collectif qui détient un
        parc immobilier, le plus souvent professionnel (bureaux, commerces, santé, logistique), et
        reverse à ses associés les loyers nets de frais. Le mot « ISR » (investissement socialement
        responsable) indique que la gestion prend en compte des critères environnementaux, sociaux
        et de gouvernance, éventuellement certifiés par le Label ISR immobilier. Il ne dit rien du
        rendement, ni du risque de perte en capital, ni de la facilité de revendre ses parts.
      </p>
      <p>
        Nous ne classons aucune SCPI. Cet article prend le chemin inverse d'une brochure : il part
        du taux de distribution, retire les couches une à une, puis examine ce que « responsable »
        recouvre en immobilier. L'achat étape par étape est décrit dans{" "}
        <LienArticle slug="guide-achat-scpi-isr">le guide d'achat des SCPI ISR</LienArticle>.
      </p>

      <h2>Du taux de distribution au rendement net : les quatre couches</h2>
      <p>
        Le « taux de distribution » est le dividende brut versé au titre de l'année, rapporté au
        prix de souscription de la part au 1er janvier de cette année. Il est calculé avant
        fiscalité de l'associé. Il n'est ni un taux de rendement interne, ni une garantie. Entre
        cette annonce et votre poche, quatre couches s'intercalent.
      </p>
      <table>
        <thead>
          <tr>
            <th>Couche</th>
            <th>Effet</th>
            <th>Où la lire</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Commission de souscription</td>
            <td>
              Réduit immédiatement la valeur de retrait ; souvent autour de 10 % TTC, à vérifier
            </td>
            <td>Note d'information, bulletin trimestriel</td>
          </tr>
          <tr>
            <td>Frais de gestion annuels</td>
            <td>Déjà déduits des loyers distribués, donc invisibles sur votre relevé</td>
            <td>Note d'information</td>
          </tr>
          <tr>
            <td>Fiscalité annuelle</td>
            <td>
              Barème de l'impôt sur le revenu et prélèvements sociaux sur les loyers, en direct
            </td>
            <td>Votre avis d'imposition</td>
          </tr>
          <tr>
            <td>Évolution du prix de la part</td>
            <td>Peut majorer ou réduire le capital à la revente ; non garantie</td>
            <td>Bulletin, valeur de reconstitution</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les frais d'entrée et leur effet sur l'horizon de rentabilité sont chiffrés dans le guide
        d'achat. Nous poussons ici le calcul jusqu'au résultat après impôt, en comparant ce que deux
        contribuables obtiennent avec la même SCPI.
      </p>

      <h2>Cas chiffré : 50 000 € en direct, 10 ans, trois scénarios</h2>
      <p>
        Hypothèses. Vous souscrivez des parts pour 50 000 €. La commission de souscription est de 10
        % : la valeur de retrait immédiate est donc d'environ 45 000 €. Le taux de distribution est
        de 5 % par an sur le prix de souscription, soit 2 500 € de loyers par an, maintenus
        constants. Les revenus sont imposés comme revenus fonciers au barème de l'impôt sur le
        revenu et aux prélèvements sociaux de 17,2 %. Les trois scénarios diffèrent par votre
        tranche et par l'évolution du prix à la dixième année. Ces chiffres sont illustratifs : ni
        le taux de 5 %, ni la stabilité du prix ne sont des prévisions.
      </p>
      <table>
        <thead>
          <tr>
            <th>Scénario</th>
            <th>Tranche marginale</th>
            <th>Taux global sur les loyers</th>
            <th>Revenu net annuel</th>
            <th>Prix de la part à 10 ans</th>
            <th>Rendement annuel net approximatif</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>30 %</td>
            <td>47,2 %</td>
            <td>≈ 1 320 €</td>
            <td>Inchangé : valeur de retrait ≈ 45 000 €</td>
            <td>≈ 1,7 %</td>
          </tr>
          <tr>
            <td>2</td>
            <td>41 %</td>
            <td>58,2 %</td>
            <td>≈ 1 045 €</td>
            <td>Inchangé : ≈ 45 000 €</td>
            <td>≈ 1,1 %</td>
          </tr>
          <tr>
            <td>3</td>
            <td>30 %</td>
            <td>47,2 %</td>
            <td>≈ 1 320 €</td>
            <td>Baisse de 10 % : ≈ 40 500 €</td>
            <td>≈ 0,8 %</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le rendement annuel net est ici le taux qui égalise les 50 000 € investis à la somme des
        revenus nets annuels et de la valeur de revente après dix ans. Il illustre un ordre de
        grandeur, non un résultat attendu, et ne tient pas compte de la part de CSG déductible du
        revenu imposable, qui allège légèrement l'impôt. Trois enseignements s'en dégagent.
      </p>
      <ul>
        <li>
          <strong>La fiscalité du revenu foncier est le premier poste de réduction.</strong> À 41 %
          de tranche marginale, près de six euros sur dix de loyers partent en impôts et
          prélèvements, et l'écart avec la tranche à 30 % se compte en demi-point de rendement par
          an.
        </li>
        <li>
          <strong>Les frais d'entrée se récupèrent lentement.</strong> Avec un prix inchangé, les 5
          000 € de commission représentent à eux seuls près de quatre ans de revenus nets (1 320 €
          par an) dans le premier scénario : tant qu'ils ne sont pas absorbés, votre capital de
          départ n'est pas reconstitué.
        </li>
        <li>
          <strong>Le prix de la part est la variable que personne ne maîtrise.</strong> Une baisse
          de 10 % suffit à ramener le rendement sous 1 %. Plusieurs sociétés de gestion ont abaissé
          le prix de leurs parts ces dernières années ; l'ampleur et le calendrier sont à vérifier
          dans les bulletins de chaque société.
        </li>
      </ul>
      <p>
        Ce calcul ne dit pas que la SCPI est un mauvais placement. Il dit que sa valeur se juge sur
        un horizon long, après impôt et frais, et que la comparaison avec un produit sans frais
        d'entrée doit se faire sur la même base. L'écart entre SCPI classique et SCPI ISR est
        analysé dans{" "}
        <LienArticle slug="scpi-isr-vs-scpi-classique">SCPI ISR ou SCPI classique</LienArticle>.
      </p>

      <h2>Quelle fiscalité exactement ?</h2>
      <h3>Les loyers : revenus fonciers</h3>
      <p>
        En détention directe, les loyers sont des revenus fonciers imposables au barème de l'impôt
        sur le revenu, auxquels s'ajoutent les prélèvements sociaux de 17,2 %. La hausse de CSG de
        la loi de financement de la sécurité sociale pour 2026 ne concerne pas les revenus fonciers,
        d'après{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2329"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        . Un régime micro-foncier existe jusqu'à 15 000 € de revenus fonciers bruts annuels, avec un
        abattement forfaitaire de 30 %, mais il n'est pas ouvert si vos seuls revenus fonciers
        proviennent de parts de SCPI : il faut aussi louer un bien nu en direct.
      </p>
      <h3>Les revenus de source étrangère</h3>
      <p>
        Une SCPI qui investit hors de France distribue des loyers soumis à des conventions fiscales
        : le plus souvent, l'impôt est dû dans le pays d'implantation, et la France applique un
        crédit d'impôt ou un taux effectif. L'effet sur le net varie d'un pays à l'autre. Demandez à
        la société de gestion le détail par pays et ne comparez pas deux SCPI sans cela.
      </p>
      <h3>La plus-value à la revente</h3>
      <p>
        La revente de parts relève du régime des plus-values immobilières des particuliers, avec des
        abattements pour durée de détention qui réduisent progressivement l'impôt et les
        prélèvements sociaux, et une exonération totale au-delà d'un certain nombre d'années, de
        l'ordre de 22 ans pour l'impôt et 30 ans pour les prélèvements sociaux. Ces seuils et taux
        sont à vérifier sur{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10864"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>{" "}
        avant toute décision. Notre article sur{" "}
        <LienArticle slug="passer-epargne-isr-fiscalite-par-enveloppe">
          la fiscalité par enveloppe
        </LienArticle>{" "}
        replace ces règles dans le paysage global.
      </p>
      <h3>Détention via une assurance vie</h3>
      <p>
        Loger la SCPI dans un contrat reporte l'imposition des loyers jusqu'au rachat et la place
        sous la fiscalité de l'assurance vie, avec ses frais propres. Le calcul ne change pas de
        nature : il faut recompter frais d'entrée, frais du contrat et part de loyers reversée. Le
        guide d'achat détaille un exemple de comparaison.
      </p>

      <h2>Que veut dire « SCPI ISR » : vérifier au lieu de croire</h2>
      <p>
        Le Label ISR a été étendu à l'immobilier, avec un référentiel adapté à ce secteur. Il
        atteste d'une démarche ESG auditée, mais ne certifie ni un niveau de performance énergétique
        de chaque immeuble ni une absence de risque. La{" "}
        <a
          href="https://www.lelabelisr.fr/comment-investir/fonds-labellises/"
          target="_blank"
          rel="noreferrer"
        >
          liste officielle des fonds labellisés
        </a>{" "}
        permet de contrôler la mention. Pour en comprendre la portée générale, voyez{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ce que le Label ISR garantit vraiment
        </LienArticle>
        .
      </p>
      <p>
        Cinq vérifications distinguent une SCPI réellement engagée d'une SCPI simplement étiquetée.
      </p>
      <ol>
        <li>
          <strong>La répartition du parc par DPE.</strong> Les logements classés G sont interdits à
          la location depuis 2025 et les F le seront à partir de 2028 selon le calendrier en
          vigueur, à vérifier ; pour l'immobilier tertiaire, le décret éco-énergie tertiaire fixe
          des objectifs de réduction de consommation de 40 % en 2030, 50 % en 2040 et 60 % en 2050
          pour les bâtiments concernés. Demandez ce qui est prévu pour chaque immeuble.
        </li>
        <li>
          <strong>Le plan de travaux chiffré.</strong> Budget, calendrier, impact attendu sur les
          loyers et sur le taux de distribution.
        </li>
        <li>
          <strong>La classification SFDR.</strong> Article 8 ou 9 est une déclaration de la société
          de gestion, non une certification. Le cadre est en cours de réforme : le 19 novembre 2026,
          le Conseil et le Parlement européens ont trouvé un accord provisoire pour remplacer ces
          articles par trois catégories de produits ; le texte doit encore être adopté formellement
          et s'appliquera deux ans après sa publication. Voyez{" "}
          <LienArticle slug="sfdr-article-8-ou-9-ce-que-ca-garantit">
            ce que garantissent les Articles 8 et 9
          </LienArticle>
          .
        </li>
        <li>
          <strong>La gouvernance.</strong> Politique de conflits d'intérêts, rémunération de la
          société de gestion, part des acquisitions auprès d'entités du même groupe.
        </li>
        <li>
          <strong>Le niveau d'endettement.</strong> Un levier amplifie les revenus en période
          favorable et les baisses de valeur en période défavorable.
        </li>
      </ol>
      <p>
        Sur l'offre elle-même, notre{" "}
        <LienArticle slug="scpi-isr-environnementales-panorama">
          panorama des SCPI environnementales
        </LienArticle>{" "}
        explique les approches (best-in-class, best-in-progress, thématique) sans classer de
        produit.
      </p>

      <h2>Les risques, sans euphémisme</h2>
      <ul>
        <li>
          <strong>Perte en capital.</strong> Le prix de la part n'est pas garanti ; il peut baisser.
        </li>
        <li>
          <strong>Liquidité.</strong> Il n'y a pas de marché continu garanti. Selon le type de SCPI,
          la sortie passe par un retrait ou par un marché secondaire organisé, avec des délais
          variables, et des demandes de retrait peuvent rester en attente.
        </li>
        <li>
          <strong>Revenus variables.</strong> Les loyers dépendent des locataires et de la
          conjoncture ; ils peuvent être réduits.
        </li>
        <li>
          <strong>Concentration.</strong> Une SCPI thématique ou localisée est moins diversifiée.
        </li>
        <li>
          <strong>Risque de durabilité.</strong> Un immeuble non rénové peut perdre en valeur et en
          location à mesure que la réglementation se durcit.
        </li>
      </ul>
      <p>
        Ces risques sont décrits dans le document d'informations clés et la note d'information, que
        l'AMF présente sur son site ; lisez-les avant de signer. Pour une vue plus large de
        l'immobilier responsable, voyez{" "}
        <LienArticle slug="investissement-immobilier-responsable-commencer">
          comment commencer en immobilier responsable
        </LienArticle>{" "}
        et{" "}
        <LienArticle slug="foncieres-cotees-scpi-immobilier-durable-bourse">
          foncières cotées et SCPI
        </LienArticle>
        , qui compare des véhicules à liquidité différente.
      </p>

      <h2>Combien investir, et à quel moment ?</h2>
      <p>
        Une règle de prudence souvent citée consiste à ne pas dépasser une fraction raisonnable de
        son patrimoine financier en un seul actif illiquide ; elle n'a pas de valeur officielle et
        dépend de votre situation. Un conseil utile reste de ne placer en SCPI que des sommes dont
        vous n'aurez pas besoin avant au moins dix ans, de fractionner les souscriptions pour lisser
        le prix d'entrée, et de ne pas emprunter pour souscrire sans avoir calculé le coût du crédit
        au regard d'un rendement net de l'ordre de celui du cas ci-dessus. Pour le choix de
        l'enveloppe, lisez{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          quelle enveloppe pour un investissement éthique
        </LienArticle>
        .
      </p>

      <h2>Lire un bulletin trimestriel en dix minutes</h2>
      <p>
        Le bulletin trimestriel de la société de gestion est le document de suivi le plus utile et
        le moins lu. Cinq lignes suffisent à repérer une dérive.
      </p>
      <ul>
        <li>
          <strong>Le taux d'occupation financier.</strong> Une baisse de plusieurs trimestres de
          suite précède souvent une baisse de distribution.
        </li>
        <li>
          <strong>L'évolution de la distribution</strong> par rapport à l'objectif annoncé, et la
          part prélevée sur les réserves plutôt que sur les loyers encaissés : une distribution
          maintenue grâce aux réserves n'est pas pérenne.
        </li>
        <li>
          <strong>La valeur de reconstitution</strong> comparée au prix de la part : un écart
          important annonce parfois une révision du prix.
        </li>
        <li>
          <strong>Les parts en attente de retrait,</strong> quand elles existent : c'est le meilleur
          indicateur de liquidité réelle.
        </li>
        <li>
          <strong>Les acquisitions et cessions du trimestre,</strong> avec leur classe énergétique
          et leur localisation, pour vérifier que la politique responsable est appliquée aux
          nouveaux actifs.
        </li>
      </ul>
      <p>
        Gardez un classeur des bulletins : la tendance sur trois ans dit plus que la dernière ligne.
        Et si vous détenez déjà des parts, ce suivi annuel est l'occasion de décider de renforcer,
        de conserver ou d'arbitrer, à froid et avec les chiffres sous les yeux.
      </p>

      <h2>Vos questions sur le rendement net des SCPI ISR</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Un taux de distribution n'est pas un rendement</h2>
      <p>
        Retenons trois points. Le taux affiché est brut de fiscalité et de frais d'entrée : le
        rendement que vous obtiendrez sera nettement inférieur. Le mot « ISR » ne dit rien de la
        performance, ni de la liquidité ; il se vérifie sur des éléments chiffrés. Et la revente est
        la phase où se révèle le vrai prix de l'investissement.
      </p>
      <p>
        Ne pas faire le calcul, c'est découvrir à la dixième année que l'on a immobilisé 50 000 €
        pour un gain annuel proche de celui d'un placement sans frais d'entrée, voire inférieur. La
        prochaine étape : reprenez le tableau avec votre tranche d'imposition, demandez à la société
        de gestion le détail par pays, le plan de travaux et le TOF des dernières années, et suivez
        les étapes du <LienArticle slug="guide-achat-scpi-isr">guide d'achat</LienArticle>.
      </p>
      <p>
        EXP Capital, mandataire d'intermédiaire d'assurance immatriculé à l'Orias sous le n°
        25005915, peut relire une proposition à partir de vos documents : vous pouvez{" "}
        <a href="/contact">prendre rendez-vous</a> ; les conditions d'intervention figurent sur la
        page <a href="/tarifs">tarifs</a>.
      </p>
    </>
  );
}
