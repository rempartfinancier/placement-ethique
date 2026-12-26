import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "per-compartiments-transfert-anciens-contrats-deblocage-anticipe",
  title: "PER : compartiments, transfert et sorties anticipées",
  excerpt:
    "PERP, Madelin, article 83, PERCO : les trois compartiments du PER, la fiscalité de chaque sortie, le coût d'un transfert et les cas de déblocage.",
  readingTime: "22 min",
  category: "Enveloppes",
  date: "2026-12-26",
  tags: [
    "PER",
    "transfert",
    "PERP",
    "Madelin",
    "article 83",
    "PERCO",
    "déblocage anticipé",
    "compartiments",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Quels anciens contrats peut-on transférer sur un PER ?",
      a: "Le PERP, le contrat Madelin, Préfon, le PERCO, le Corem, le Complément retraite des hospitaliers (CRH) et le contrat dit article 83. Pour ce dernier, et pour les plans à adhésion obligatoire, il faut ne plus être tenu d'y adhérer, ce qui suppose en pratique d'avoir quitté l'entreprise ou la catégorie de salariés concernée.",
    },
    {
      q: "Combien coûte le transfert d'un ancien contrat vers un PER ?",
      a: "L'article D. 224-18 du Code monétaire et financier, en vigueur depuis le 24 octobre 2024, plafonne les frais à 1 % des droits acquis. La fiche service-public sur le PER mentionne encore 5 % pour un contrat détenu depuis moins de 10 ans. Demandez au gestionnaire un chiffrage écrit et citez l'article. Au-delà de 10 ans, le transfert est sans frais.",
    },
    {
      q: "Peut-on retirer son PER pour acheter sa résidence principale ?",
      a: "Oui pour les droits issus des versements volontaires et de l'épargne salariale. Les droits issus des versements obligatoires, ceux du compartiment 3, restent bloqués. La part issue de versements déduits est imposée au barème de l'impôt sur le revenu, sans abattement, et les gains correspondants au prélèvement forfaitaire unique.",
    },
    {
      q: "Peut-on récupérer tout son PER en capital à la retraite ?",
      a: "Les compartiments 1 et 2 peuvent sortir en capital, en une ou plusieurs fois, sauf si vous avez opté définitivement pour la rente. Le compartiment 3 sort en rente viagère. La conversion en capital n'y est possible que si la rente mensuelle ne dépasse pas 110 €, avec l'accord de l'assureur et du bénéficiaire.",
    },
    {
      q: "Que devient un PER si le titulaire décède avant la retraite ?",
      a: "Le plan est clôturé et l'épargne est versée aux héritiers ou aux bénéficiaires désignés. Pour un PER assurantiel, un décès avant 70 ans relève d'un prélèvement après un abattement de 152 500 € par bénéficiaire ; à partir de 70 ans, les sommes entrent dans les droits de succession après un abattement global de 30 500 €. Le conjoint survivant et le partenaire de Pacs sont exonérés. Un PER bancaire entre dans la succession.",
    },
    {
      q: "Jusqu'à quel âge les versements sur un PER sont-ils déductibles ?",
      a: "Jusqu'à la veille des 70 ans. Depuis le 1er janvier 2026, un versement fait à 70 ans ou plus reste possible si le contrat l'accepte, mais il n'est plus déductible du revenu imposable. En contrepartie, le capital correspondant à ce versement n'est pas imposé à l'impôt sur le revenu à la sortie.",
    },
    {
      q: "Peut-on ouvrir un PER à un enfant mineur ?",
      a: "Non, depuis le 1er janvier 2024 il faut avoir 18 ans à l'ouverture. Les plans ouverts auparavant au nom d'un mineur ne reçoivent plus de versements volontaires. La doctrine fiscale mentionne la possibilité d'en demander le rachat tant que le titulaire a moins de 18 ans.",
    },
    {
      q: "Faut-il regrouper tous ses contrats retraite sur un seul PER ?",
      a: "Pas systématiquement. Le regroupement simplifie le suivi et ouvre la sortie en capital sur la plupart des droits. Il fait en revanche perdre les garanties attachées à certains anciens contrats (table de mortalité, taux technique ou minimum garanti) et l'option du prélèvement de 7,5 % sur un capital de PERP ou de Madelin. Obtenez ces informations par écrit avant de décider.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>La réponse courte :</strong> un PER range votre argent dans trois compartiments
          selon son origine. Les versements volontaires et l'épargne salariale peuvent sortir en
          capital à la retraite ou pour l'achat de la résidence principale ; les cotisations
          obligatoires d'entreprise sortent en rente viagère. Un PERP, un Madelin, un article 83 ou
          un PERCO peuvent rejoindre un PER, sous condition d'avoir quitté l'entreprise pour
          l'article 83. Avant de signer le transfert, demandez à l'ancien gestionnaire quelles
          garanties vous perdriez : certaines valent plus que la souplesse gagnée.
        </p>
      </div>

      <p>
        Vous avez peut-être un PERCO chez un ancien employeur, un Madelin ouvert pendant trois
        années d'activité indépendante et un relevé « article 83 » que vous rangez chaque printemps
        sans l'ouvrir. Chaque contrat a son gestionnaire, ses frais et ses règles de sortie. La
        question du regroupement finit par se poser, avec une inquiétude légitime : un transfert ne
        se défait pas, et une erreur de compartiment se paie au moment de la retraite.
      </p>
      <p>
        Le plan d'épargne retraite (PER), issu de la loi Pacte, est commercialisé depuis le 1er
        octobre 2019. Il existe en version individuelle, en version collective ouverte à tous les
        salariés d'une entreprise (souvent appelée PERECO) et en version obligatoire (PERO). Ces
        trois formes partagent la même organisation interne, décrite par la{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          fiche service-public sur le PER
        </a>
        , et l'épargne circule de l'une à l'autre.
      </p>

      <h2>Quels sont les trois compartiments d'un PER et qu'est-ce qui les alimente ?</h2>
      <p>
        Le compartiment d'une somme dépend de la façon dont elle est entrée dans un plan de
        retraite, et il la suit d'un PER à l'autre. L'
        <a
          href="https://bofip.impots.gouv.fr/bofip/14911-PGP.html/identifiant=BOI-ANNX-000513-20260810"
          target="_blank"
          rel="noreferrer"
        >
          administration fiscale
        </a>{" "}
        les désigne par les trois points de l'article L. 224-2 du Code monétaire et financier.
      </p>
      <table>
        <thead>
          <tr>
            <th>Compartiment</th>
            <th>Ce qui l'alimente</th>
            <th>Anciens produits qui y arrivent</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1. Versements volontaires</td>
            <td>Ce que vous versez de votre poche, déduit ou non de votre revenu imposable</td>
            <td>PERP, Madelin, versements facultatifs d'un article 83</td>
          </tr>
          <tr>
            <td>2. Épargne salariale</td>
            <td>
              Intéressement, participation, abondement, prime de partage de la valeur, droits d'un
              compte épargne temps
            </td>
            <td>PERCO</td>
          </tr>
          <tr>
            <td>3. Versements obligatoires</td>
            <td>Cotisations obligatoires de l'employeur et, selon l'accord, du salarié</td>
            <td>Cotisations obligatoires d'un article 83</td>
          </tr>
        </tbody>
      </table>
      <p>
        Sur un PER individuel, vous n'alimentez directement que le premier compartiment. Les deux
        autres se remplissent quand vous y transférez un PER d'entreprise ou un ancien contrat
        collectif.
      </p>

      <h3>Que change le choix de déduire ou non ses versements ?</h3>
      <p>
        Par défaut, un versement volontaire fait avant 70 ans se déduit de votre revenu imposable,
        dans la limite d'un plafond. Vous pouvez y renoncer, versement par versement, en le
        signalant au gestionnaire. La déduction fait baisser l'impôt de l'année ; à la sortie, le
        capital versé est alors imposé au barème. Sans déduction, ce même capital sort sans impôt
        sur le revenu et seuls les gains sont taxés.
      </p>
      <p>
        Le raisonnement tient à l'écart entre votre tranche d'imposition aujourd'hui et celle de
        l'année de sortie. Déduire à 30 % puis sortir à 11 % vous fait gagner la différence. Un
        foyer non imposable ou imposé à la première tranche, lui, obtient peu ou rien en déduisant
        et se prépare un capital taxable : la non-déduction mérite alors d'être cochée.
      </p>
      <p>
        Pour les versements de 2026, la{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          limite de déduction d'un salarié
        </a>{" "}
        est de 10 % des revenus d'activité de 2025 nets de frais professionnels, avec un maximum de
        38 448 €, ou de 4 710 € si ce montant est plus élevé. L'abondement et les cotisations
        d'entreprise la réduisent. Les travailleurs indépendants ont leur propre calcul, plus large.
        Le montant qui vous reste figure sur votre avis d'impôt.
      </p>

      <h3>Quelles règles d'âge et de plafond ont changé récemment ?</h3>
      <p>
        La loi de finances pour 2026 (loi n° 2026-103 du 19 février 2026) a modifié deux points,
        commentés au{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1068-PGP.html/identifiant=BOI-IR-BASE-20-50-10-20260810"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP sur les cotisations d'épargne retraite
        </a>
        . Depuis le 1er janvier 2026, un versement volontaire fait à 70 ans ou plus n'est plus
        déductible. L'abondement versé sur un PER collectif à un titulaire de cet âge perd aussi son{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/14906-PGP.html/identifiant=BOI-RSA-ES-10-40-10-20260810"
          target="_blank"
          rel="noreferrer"
        >
          exonération d'impôt sur le revenu
        </a>
        .
      </p>
      <p>
        Le report des plafonds non utilisés s'allonge à cinq ans à partir du plafond de 2026. Ceux
        de 2024 et 2025 restent soumis à l'ancien délai de trois ans, donc utilisables jusqu'en 2027
        pour le premier et jusqu'en 2028 pour le second.
      </p>
      <p>
        Les mineurs sont sortis du dispositif : depuis le 1er janvier 2024, l'ouverture d'un PER
        individuel suppose d'avoir 18 ans, et les plans d'enfants ouverts auparavant ne reçoivent
        plus de versements volontaires.
      </p>

      <h2>Comment sort-on de chaque compartiment, et avec quelle fiscalité ?</h2>
      <p>
        Le tableau réunit les quatre situations. Il suit la{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/14911-PGP.html/identifiant=BOI-ANNX-000513-20260810"
          target="_blank"
          rel="noreferrer"
        >
          synthèse officielle du BOFiP
        </a>{" "}
        à jour du 10 août 2026. « IR » désigne l'impôt sur le revenu, « PS » les prélèvements
        sociaux, « PFU » le prélèvement forfaitaire unique, dont la part d'impôt est de 12,8 % avec
        option possible pour le barème.
      </p>
      <table>
        <thead>
          <tr>
            <th>Origine des droits</th>
            <th>Capital à la retraite</th>
            <th>Rente viagère</th>
            <th>Achat de la résidence principale</th>
            <th>Accident de la vie</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Compartiment 1, versements déduits</td>
            <td>
              Versements au barème, sans l'abattement de 10 %, sans PS. Gains : PFU et PS (31,4 % au
              total)
            </td>
            <td>Imposée comme une pension. PS sur une fraction qui dépend de l'âge</td>
            <td>Autorisé, mêmes règles que le capital à la retraite</td>
            <td>Aucun IR. PS sur les gains</td>
          </tr>
          <tr>
            <td>Compartiment 1, versements non déduits (dont ceux faits à 70 ans ou plus)</td>
            <td>Versements sans IR ni PS. Gains : PFU et PS</td>
            <td>Rente viagère à titre onéreux : IR et PS sur une fraction seulement</td>
            <td>Autorisé, mêmes règles que le capital à la retraite</td>
            <td>Aucun IR. PS sur les gains</td>
          </tr>
          <tr>
            <td>Compartiment 2, épargne salariale exonérée à l'entrée</td>
            <td>Aucun IR sur les versements ni sur les gains. PS sur les gains</td>
            <td>Rente viagère à titre onéreux</td>
            <td>Autorisé, mêmes règles que le capital à la retraite</td>
            <td>Aucun IR. PS sur les gains</td>
          </tr>
          <tr>
            <td>Compartiment 3, versements obligatoires</td>
            <td>
              Impossible, sauf rente mensuelle de 110 € au plus : versements au barème sans
              abattement, gains au PFU et PS
            </td>
            <td>Imposée comme une pension, avec la CSG des revenus de remplacement</td>
            <td>Interdit</td>
            <td>Aucun IR. PS sur les gains</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les prélèvements sociaux sur les gains d'un PER sont de 18,6 % en 2026. La fraction d'une
        rente soumise à ces prélèvements, ou imposée dans le cas d'une rente à titre onéreux, est de
        70 % si vous avez moins de 50 ans au premier versement de la rente, de 50 % entre 50 et 59
        ans, de 40 % entre 60 et 69 ans et de 30 % ensuite.
      </p>
      <p>
        L'épargne salariale qui n'a pas été exonérée à l'entrée suit une règle voisine : le capital
        versé sort sans impôt, les gains qui s'y rattachent passent au PFU.
      </p>
      <p>
        Trois détails changent la facture. La part de capital imposée au barème ouvre droit au
        système du quotient, qui limite l'effet d'une grosse rentrée sur votre tranche ; si vous
        retirez en plusieurs fois, ce bénéfice se perd dès lors que vous avez perçu un versement de
        même nature au cours des trois années précédentes. Le PFU prélevé sur les gains est un
        acompte, dont les foyers sous 25 000 € de revenu fiscal de référence (50 000 € pour un
        couple) peuvent demander à être dispensés. Une perte constatée dans un compartiment ne
        s'impute pas sur les gains d'un autre, selon le{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/7456-PGP.html/identifiant=BOI-RSA-PENS-30-10-20-20260810"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP sur les retraites en capital
        </a>
        .
      </p>

      <h3>Que coûte une même sortie selon que les versements ont été déduits ?</h3>
      <p>
        Exemple pédagogique, hypothèse illustrative : un capital de 42 000 €, dont 30 000 € de
        versements volontaires et 12 000 € de gains, retiré en une fois. Nous supposons que les 30
        000 € ajoutés au revenu restent imposés à 30 % en totalité, sans quotient, et que les gains
        supportent le PFU sans option pour le barème.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poste</th>
            <th>Versements déduits</th>
            <th>Versements non déduits</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Impôt sur les 30 000 € versés</td>
            <td>9 000 €</td>
            <td>0 €</td>
          </tr>
          <tr>
            <td>PFU et PS sur les 12 000 € de gains (31,4 %)</td>
            <td>3 768 €</td>
            <td>3 768 €</td>
          </tr>
          <tr>
            <td>Capital net</td>
            <td>29 232 €</td>
            <td>38 232 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        La colonne de gauche n'est pas perdante pour autant : au moment des versements, la déduction
        à 30 % avait réduit l'impôt de 9 000 €, somme qui a pu être investie pendant des années. Le
        résultat s'inverse si la tranche de sortie dépasse celle de l'entrée. Un PER investi en
        unités de compte comporte un risque de perte en capital, et les performances passées ne
        préjugent pas des performances futures. Le <a href="/outils/per-isr">simulateur PER ISR</a>{" "}
        permet de faire varier les tranches et la durée.
      </p>
      <p>
        Le fractionnement et l'arbitrage avec la rente sont traités dans notre article{" "}
        <LienArticle slug="retraite-capital-ou-rente-per-ethique">
          capital ou rente à la sortie d'un PER
        </LienArticle>
        , à lire quand la liquidation est à moins de cinq ans.
      </p>

      <h2>Quand peut-on débloquer un PER avant la retraite ?</h2>
      <p>
        En temps normal, l'argent reste indisponible jusqu'à la liquidation de votre pension ou
        jusqu'à l'âge légal de départ, qui dépend de votre année de naissance. Les exceptions sont
        limitativement énumérées à{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/id/LEGISCTA000038507607"
          target="_blank"
          rel="noreferrer"
        >
          l'article L. 224-4 du Code monétaire et financier
        </a>
        . La demande porte sur un versement unique.
      </p>
      <table>
        <thead>
          <tr>
            <th>Motif</th>
            <th>Qui doit être concerné</th>
            <th>Compartiments débloqués</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Décès</td>
            <td>Votre conjoint ou partenaire de Pacs</td>
            <td>1, 2 et 3</td>
          </tr>
          <tr>
            <td>Invalidité de 2e ou 3e catégorie</td>
            <td>Vous, vos enfants, votre conjoint ou partenaire de Pacs</td>
            <td>1, 2 et 3</td>
          </tr>
          <tr>
            <td>Affection grave, handicap ou accident d'une particulière gravité</td>
            <td>Un enfant à votre charge</td>
            <td>1, 2 et 3</td>
          </tr>
          <tr>
            <td>Surendettement</td>
            <td>Vous, sur demande écrite de la commission de surendettement</td>
            <td>1, 2 et 3</td>
          </tr>
          <tr>
            <td>
              Fin des droits au chômage, ou fin d'un mandat social depuis au moins deux ans sans
              contrat de travail ni pension liquidée
            </td>
            <td>Vous</td>
            <td>1, 2 et 3</td>
          </tr>
          <tr>
            <td>Liquidation judiciaire mettant fin à une activité non salariée</td>
            <td>Vous</td>
            <td>1, 2 et 3</td>
          </tr>
          <tr>
            <td>Achat de la résidence principale</td>
            <td>Vous</td>
            <td>1 et 2 seulement</td>
          </tr>
          <tr>
            <td>Titulaire âgé de moins de 18 ans à la date de la demande</td>
            <td>Le mineur</td>
            <td>Cas résiduel des plans ouverts avant 2024</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le licenciement, le divorce, la création d'entreprise ou les travaux dans un logement déjà
        possédé ne figurent pas dans la liste. Une rupture de contrat n'ouvre le déblocage qu'une
        fois les droits au chômage épuisés.
      </p>

      <h3>Jusqu'où va le déblocage pour la résidence principale ?</h3>
      <p>
        Il porte sur l'achat de la résidence principale, et les droits issus des versements
        obligatoires en sont exclus. Un salarié qui a passé dix ans sous un article 83 avant de
        transférer vers un PER peut donc découvrir que la plus grosse ligne de son plan n'est pas
        mobilisable pour son apport. Pour un projet de construction ou un montage particulier,
        demandez au gestionnaire la liste des justificatifs avant de compter sur la somme.
      </p>
      <p>
        Ce motif est fiscalisé, à la différence des accidents de la vie. Un titulaire qui débloque
        des versements déduits pendant ses années de plus forts revenus peut les voir imposés à une
        tranche élevée, l'année même de l'achat. Calculez l'apport net d'impôt, puis comparez avec
        les autres sources possibles : livrets, assurance vie, épargne salariale disponible d'un
        PEE.
      </p>

      <h2>Comment transférer un PERP, un Madelin, un article 83 ou un PERCO vers un PER ?</h2>
      <p>
        La demande se fait auprès du nouveau gestionnaire ou de l'ancien, et l'argent passe d'un
        établissement à l'autre sans transiter par votre compte. Fiscalement,{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/7456-PGP.html/identifiant=BOI-RSA-PENS-30-10-20-20260810"
          target="_blank"
          rel="noreferrer"
        >
          le transfert n'est pas un dénouement
        </a>{" "}
        : rien n'est imposé à cette occasion. La liste des produits concernés et leurs conditions
        figurent à{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/id/LEGISCTA000038818819"
          target="_blank"
          rel="noreferrer"
        >
          l'article L. 224-40
        </a>
        . Le mouvement est à sens unique : depuis le 1er octobre 2020, un PERP ne peut plus être
        transféré que vers un PER.
      </p>
      <table>
        <thead>
          <tr>
            <th>Ancien produit</th>
            <th>Condition</th>
            <th>Ce que le PER change à la sortie</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>PERP</td>
            <td>Aucune condition d'âge ni de situation</td>
            <td>Capital possible en totalité, contre 20 % au plus dans le cas général du PERP</td>
          </tr>
          <tr>
            <td>Madelin, Préfon, Corem, CRH</td>
            <td>Aucune condition d'âge ni de situation</td>
            <td>Capital possible sur les droits transférés</td>
          </tr>
          <tr>
            <td>PERCO</td>
            <td>
              Avant le départ de l'entreprise : un transfert tous les trois ans au plus vers un
              autre plan
            </td>
            <td>Droits classés en épargne salariale exonérée</td>
          </tr>
          <tr>
            <td>Article 83</td>
            <td>Ne plus être tenu d'adhérer au contrat</td>
            <td>
              Versements facultatifs en compartiment 1, cotisations obligatoires en compartiment 3,
              toujours en rente
            </td>
          </tr>
        </tbody>
      </table>

      <h3>Que se passe-t-il quand l'assureur ne sait pas trier les versements ?</h3>
      <p>
        Pour un article 83 ancien, les relevés ne distinguent pas toujours les cotisations
        obligatoires des versements facultatifs. L'article L. 224-40 prévoit alors de traiter les
        droits comme issus de versements obligatoires, sauf si vous prouvez le montant de vos
        versements volontaires. La conséquence est lourde, puisque tout part en rente. Retrouvez vos
        bulletins de salaire, attestations fiscales et relevés annuels avant de lancer la demande.
      </p>
      <p>
        La même précaution vaut pour les gains. Les droits d'un PERP, d'un Madelin ou d'un article
        83 transférés en compartiment 1 sont traités comme des versements déduits, et le
        gestionnaire doit reconstituer la part des produits. S'il n'y parvient pas, le BOFiP prévoit
        dans certains cas une répartition forfaitaire selon l'ancienneté du contrat, moins précise
        que votre historique réel.
      </p>

      <h3>Combien de temps prend un transfert et combien coûte-t-il ?</h3>
      <p>
        Depuis un ancien produit, service-public indique un délai maximal de quatre mois. Les
        blocages viennent souvent d'informations manquantes sur l'origine des sommes. Le{" "}
        <a
          href="https://www.amf-france.org/en/amf-ombudsman/ombudsman-online-diary/latest/transfer-retirement-savings-plan-when-incomplete-information-results-blockage-situation"
          target="_blank"
          rel="noreferrer"
        >
          médiateur de l'AMF
        </a>{" "}
        a traité un dossier de ce type, où le teneur de compte d'origine n'avait pas fourni de quoi
        calculer le régime fiscal. Relancez par écrit, puis saisissez le médiateur compétent : celui
        de l'AMF pour un plan tenu en compte titres, celui que désigne votre contrat pour une
        assurance.
      </p>
      <p>
        Sur les frais, deux textes officiels affichent des taux différents. L'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049896722"
          target="_blank"
          rel="noreferrer"
        >
          article D. 224-18 du Code monétaire et financier
        </a>
        , créé par un décret du 4 juillet 2024 et en vigueur depuis le 24 octobre 2024, plafonne les
        frais de transfert des anciens produits à 1 % des droits acquis. La{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          fiche service-public
        </a>{" "}
        mentionne toujours 5 % pour un produit détenu depuis moins de dix ans. À notre avis, le
        texte réglementaire le plus récent s'applique : demandez le chiffrage par écrit et citez
        l'article. Après dix ans, le transfert est gratuit dans les deux lectures. Sur 40 000 €
        d'épargne, l'écart entre 1 % et 5 % représente 1 600 €.
      </p>
      <p>
        Une seconde retenue est possible sur le fonds en euros. Quand les actifs qui le représentent
        sont en moins-value, le contrat peut prévoir de réduire la valeur transférée, dans la limite
        de 15 %, selon le même article D. 224-18. Demandez la valeur de transfert, qui peut différer
        de la valeur affichée sur votre relevé.
      </p>

      <h2>Quand vaut-il mieux ne pas transférer un ancien contrat ?</h2>
      <p>
        Gardez l'ancien contrat quand il promet quelque chose que le PER d'accueil ne reprend pas.
        C'est le cas le plus fréquent avec les contrats signés il y a quinze ou vingt ans.
      </p>

      <h3>La table de mortalité garantie</h3>
      <p>
        Pour calculer une rente, l'assureur divise votre capital selon une durée de service estimée,
        tirée d'une table de mortalité. Plus l'espérance de vie de la table est longue, plus la
        rente annuelle est faible. Certains contrats fixent la table à la date d'adhésion ou de
        chaque versement. Les gains de longévité constatés depuis ne réduisent alors pas votre
        rente. Un plan ouvert aujourd'hui appliquera le plus souvent la table en vigueur à la
        liquidation, sauf clause contraire.
      </p>

      <h3>Le taux technique et le taux minimum garanti</h3>
      <p>
        Le taux technique est une fraction du rendement futur que l'assureur intègre d'avance dans
        le calcul de la rente, ce qui relève son montant de départ. Le taux minimum garanti, lui,
        assure un rendement plancher au fonds en euros pendant la phase d'épargne. Certains anciens
        contrats en comportent encore. Les deux se lisent dans les conditions générales d'origine et
        leurs avenants.
      </p>

      <h3>Le capital taxé à 7,5 % et les petites garanties</h3>
      <p>
        Le PERP permet, à la retraite, de prendre 20 % en capital, et la totalité si la rente ne
        dépasse pas 110 € par mois. Sous conditions (capital versé en une fois, contrat alimenté
        uniquement par des versements déductibles), ce capital peut supporter un{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10259"
          target="_blank"
          rel="noreferrer"
        >
          prélèvement libératoire de 7,5 %
        </a>{" "}
        au lieu du barème. Une fois les droits transférés sur un PER, cette option disparaît. Pour
        un petit contrat détenu par quelqu'un imposé à 30 % ou plus, la différence plaide souvent
        pour le laisser en place.
      </p>
      <p>
        Vérifiez aussi les garanties annexes : capital ou rente en cas de décès, exonération des
        cotisations en cas d'incapacité, garantie plancher, réversion à un taux fixé. Sur un
        Madelin, le transfert met fin à l'obligation de cotiser chaque année, ce qui soulage
        certains anciens indépendants, mais il peut aussi résilier la prévoyance qui était adossée
        au contrat.
      </p>
      <p>
        À l'inverse, nous transférerions sans hésiter un contrat sans garantie particulière, chargé
        en frais annuels, proposant peu de supports, détenu depuis plus de dix ans. Les frais de
        transfert sont alors nuls et l'économie joue dès la première année.
      </p>
      <p>
        La question à poser à l'ancien gestionnaire tient en quelques lignes : « Quelle table de
        mortalité et quel taux technique s'appliqueront à ma rente, et sont-ils garantis ? Quel est
        le taux minimum garanti ? Quelles garanties prennent fin en cas de transfert, et quelle est
        la valeur de transfert nette à ce jour ? » Exigez une réponse écrite.
      </p>

      <h2>Comment transférer un PER vers un autre PER ?</h2>
      <p>
        Tout PER individuel peut rejoindre un autre PER, à tout moment. Les frais sont plafonnés à 1
        % des droits acquis et deviennent nuls cinq ans après le premier versement, ou à partir de
        l'échéance du plan, selon{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048252425"
          target="_blank"
          rel="noreferrer"
        >
          l'article L. 224-6
        </a>
        . Les compartiments et la fiscalité suivent les sommes à l'identique. Le gestionnaire d'un
        plan individuel a deux mois à compter de la demande complète pour transmettre au nouveau les
        informations nécessaires.
      </p>
      <p>
        Les plans d'entreprise ont leurs conditions. Un PER collectif se transfère librement après
        votre départ, et au plus une fois tous les trois ans tant que vous êtes salarié. Un PER
        obligatoire ne se transfère que lorsque vous n'êtes plus tenu d'y adhérer. Pour ces deux
        plans, service-public indique un délai maximal de trois mois.
      </p>
      <p>
        Avant de quitter un PER collectif, comptez ce que vous perdez : l'employeur prend en charge
        les frais de gestion du compte tant que vous êtes dans l'entreprise, et l'abondement
        continue de s'y verser. Déplacer le stock une fois tous les trois ans en laissant les
        nouveaux versements sur le plan d'entreprise est permis. Le fonds en euros d'un PER que vous
        quittez peut lui aussi subir une retenue en cas de moins-values latentes (
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038871096"
          target="_blank"
          rel="noreferrer"
        >
          article R. 224-6
        </a>
        ).
      </p>

      <h2>Que devient le PER si le titulaire décède, avant ou après la liquidation ?</h2>
      <h3>Décès avant d'avoir liquidé le plan</h3>
      <p>
        Le plan est clôturé et l'épargne, compartiment 3 compris, va aux héritiers ou aux
        bénéficiaires désignés, en capital ou en rente. La fiscalité dépend d'abord de la nature du
        plan. Un PER bancaire, tenu en compte titres, entre dans la succession. Un PER d'assurance
        obéit à des règles liées à l'âge du titulaire au jour du décès, quelle que soit la date des
        versements.
      </p>
      <table>
        <thead>
          <tr>
            <th>PER d'assurance</th>
            <th>Décès avant 70 ans</th>
            <th>Décès à 70 ans ou après</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Régime</td>
            <td>Prélèvement de l'article 990 I du CGI</td>
            <td>Droits de succession, article 757 B du CGI</td>
          </tr>
          <tr>
            <td>Abattement</td>
            <td>152 500 € par bénéficiaire</td>
            <td>30 500 € au total, à partager</td>
          </tr>
          <tr>
            <td>Au-delà</td>
            <td>20 % jusqu'à 700 000 € de part taxable, 31,25 % ensuite</td>
            <td>Barème des droits selon le lien de parenté</td>
          </tr>
          <tr>
            <td>Conjoint survivant ou partenaire de Pacs</td>
            <td>Exonéré</td>
            <td>Exonéré</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1335-PGP.html/identifiant=BOI-TCAS-AUT-60-20230330"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP sur le prélèvement
        </a>{" "}
        et le{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/3456-PGP.html/identifiant=BOI-ENR-DMTG-10-10-20-20-20230330"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP sur les droits de succession
        </a>{" "}
        précisent ces règles. Le point qui surprend : après 70 ans, la totalité des sommes dues,
        gains inclus, entre dans les droits de succession, alors qu'une assurance vie n'y soumet que
        les primes versées après cet âge. Un titulaire qui approche de 70 ans avec un PER important
        et des bénéficiaires autres que son conjoint a intérêt à étudier sa sortie avant cette date.
      </p>

      <h3>Décès après la liquidation</h3>
      <p>
        Le capital déjà retiré fait partie de votre patrimoine et suit la succession. Une rente
        viagère s'éteint avec vous, sauf réversion prévue au profit d'un bénéficiaire ou garantie
        d'annuités inscrite au contrat. Ces options se choisissent au moment de la liquidation et
        réduisent le montant de la rente. La rédaction de la clause et la protection des proches
        font l'objet d'un article séparé,{" "}
        <LienArticle slug="per-protection-familiale">le PER protège-t-il ma famille ?</LienArticle>,
        utile dès que vous désignez quelqu'un d'autre que votre conjoint.
      </p>

      <h2>Comment regrouper ses anciens contrats retraite sur un PER ?</h2>
      <p>Nous procédons en cinq étapes, et l'inventaire vient avant le choix du contrat.</p>
      <ol>
        <li>
          Dressez la liste des contrats. Reprenez vos employeurs successifs et vos périodes
          d'activité indépendante, puis réclamez un relevé à chaque gestionnaire. Le service gratuit{" "}
          <a
            href="https://economie.gouv.fr/epargne-retraite-service-mes-contrats-epargne-retraite"
            target="_blank"
            rel="noreferrer"
          >
            « Mes contrats épargne retraite »
          </a>
          , accessible depuis Info-retraite, liste les contrats à votre nom.
        </li>
        <li>
          Obtenez pour chacun la valeur de transfert, la date du premier versement, la ventilation
          entre versements et gains, le classement par compartiment et la liste des garanties.
        </li>
        <li>
          Triez. D'un côté les contrats à conserver (garantie de table, taux garanti, petit PERP
          éligible au 7,5 %, prévoyance utile), de l'autre ceux qui peuvent partir.
        </li>
        <li>
          Choisissez le PER d'accueil sur pièces : frais d'entrée et de gestion, frais de chaque
          support, table de mortalité appliquée à la rente, options de sortie, gestion pilotée.
          Notre grille{" "}
          <LienArticle slug="quel-per-choisir-investir-ethique-criteres">
            des sept critères pour choisir un PER
          </LienArticle>{" "}
          sert à cette comparaison.
        </li>
        <li>
          Envoyez la demande, conservez une copie datée et suivez le délai. À réception, contrôlez
          que chaque somme a été placée dans le bon compartiment et que la part des gains a été
          reprise. Mettez à jour la clause bénéficiaire du nouveau plan, qui ne reprend pas celle
          des anciens.
        </li>
      </ol>

      <h3>Quelles sont les erreurs les plus fréquentes ?</h3>
      <p>
        La première est de signer un transfert proposé avec un nouveau versement sans avoir lu les
        conditions de l'ancien contrat. Vient ensuite le compartiment 3 sous-estimé : des titulaires
        regroupent pour financer un achat immobilier, puis apprennent que la part obligatoire reste
        en rente.
      </p>
      <p>
        On voit aussi des demandes lancées sans les justificatifs de versements volontaires d'un
        article 83, des cases de déduction laissées par défaut par des foyers peu imposés, et des
        clauses bénéficiaires restées au nom d'un ancien conjoint. La dernière erreur porte sur le
        calendrier : un versement fait pour sa déduction doit tomber dans l'année civile visée, et
        un transfert demandé en décembre peut n'aboutir qu'au printemps.
      </p>

      <h2>Le transfert permet-il d'investir de façon plus responsable ?</h2>
      <p>
        Oui, quand le PER d'accueil référence des supports que l'ancien contrat n'avait pas : fonds
        labellisés ISR ou Greenfin, fonds solidaires, gestion pilotée construite avec eux. Le
        transfert lui-même ne trie rien. L'argent arrive sur les supports que vous désignez, ou à
        défaut dans la gestion pilotée « équilibré horizon retraite », dont il faut lire la
        composition. Un PER collectif doit proposer au moins un support permettant d'investir dans
        un fonds solidaire ; la façon de le repérer est expliquée dans{" "}
        <LienArticle slug="epargne-salariale-solidaire-isr-pee-per-collectif">
          épargne salariale ISR et solidaire
        </LienArticle>
        . Pour un plan individuel, notre{" "}
        <LienArticle slug="guide-achat-per-isr">guide d'achat du PER ISR</LienArticle> détaille ce
        qu'on vérifie avant de souscrire.
      </p>

      <h2>Vos questions sur le PER, le transfert et le déblocage</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Commencer par les relevés avant de décider quoi que ce soit</h2>
      <p>
        Regrouper est souvent utile et rarement urgent. Avec la valeur de transfert, la date du
        premier versement, la ventilation par compartiment et la liste des garanties de chaque
        contrat, la décision se prend ligne par ligne. Sans ces informations, le risque est
        d'abandonner une rente garantie pour un contrat à peine moins cher, ou de laisser courir des
        frais élevés pendant dix ans de plus.
      </p>
      <p>
        Demandez vos relevés cette semaine. Une fois les documents réunis, vous pouvez{" "}
        <a href="/cgp-investissement-responsable">
          échanger avec un conseiller spécialisé en investissement responsable
        </a>{" "}
        lors d'un premier échange offert et sans engagement, pour obtenir des pistes sur l'ordre des
        transferts. Les frais appliqués par le cabinet sont publiés sur la page{" "}
        <a href="/tarifs">tarifs</a>.
      </p>
    </>
  );
}
