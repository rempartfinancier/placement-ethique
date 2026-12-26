import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "per-independants-tns-plafond-deduction-investir-responsable",
  title: "PER indépendant : combien déduire en 2026 et où investir",
  excerpt:
    "En 2026, un indépendant déduit jusqu'à 88 911 € sur un PER selon son bénéfice. Formule, cas chiffré, Madelin, micro-entreprise et supports responsables.",
  readingTime: "13 min",
  category: "Fiscalité",
  date: "2026-12-26",
  tags: ["PER", "TNS", "profession libérale", "déduction fiscale", "Madelin", "ISR"],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Jusqu'à quelle date un indépendant peut-il verser pour déduire sur 2026 ?",
      a: "Pour une déduction sur le bénéfice, le versement doit être effectivement payé pendant l'exercice. Si vous clôturez au 31 décembre, c'est avant le 31 décembre 2026. Demandez au gestionnaire sa date limite de réception, souvent antérieure de plusieurs jours, surtout pour un plan à ouvrir.",
    },
    {
      q: "La déduction du PER réduit-elle mes cotisations sociales ?",
      a: "Non pour l'assiette de la CSG : le BOFiP précise que les cotisations personnelles déduites au titre de l'article 154 bis sont réintégrées au bénéfice pour la calculer. Chiffrez votre gain sur l'impôt sur le revenu seul.",
    },
    {
      q: "Puis-je cumuler le plafond 154 bis et le plafond de mon avis d'imposition ?",
      a: "Oui, avec une limite. La fraction de vos versements qui dépasse le plafond 154 bis peut être déduite de votre revenu global dans la limite disponible sur votre avis. Les versements déduits sur le bénéfice réduisent ensuite le plafond de l'année suivante, à l'exception de la fraction correspondant aux 15 %.",
    },
    {
      q: "Un gérant majoritaire de SARL a-t-il droit au plafond des indépendants ?",
      a: "Oui, pour les gérants dont la rémunération relève de l'article 62 du CGI. Le bénéfice de la formule est alors remplacé par cette rémunération. Les dividendes ne sont pas des revenus d'activité et n'ouvrent aucun plafond.",
    },
    {
      q: "Faut-il transférer son contrat Madelin vers un PER ?",
      a: "Pas automatiquement. Comparez d'abord les frais, la table de mortalité et le taux technique garantis pour la rente, les garanties de prévoyance attachées et les supports disponibles. Le transfert ouvre la sortie en capital, mais ces garanties peuvent disparaître avec l'ancien contrat.",
    },
    {
      q: "Peut-on verser sur un PER après 70 ans quand on travaille encore ?",
      a: "Le versement reste possible si le plan l'accepte, mais il n'est plus déductible depuis le 1er janvier 2026.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>La réponse courte :</strong> pour 2026, un travailleur non salarié au régime réel
          peut déduire de son bénéfice 10 % de celui-ci jusqu'à 384 480 €, plus 15 % de la part
          comprise entre 48 060 € et 384 480 €. Le plafond va ainsi de 4 806 € à 88 911 €. Un
          micro-entrepreneur relève d'un autre plafond, au minimum de 4 710 €. Pour le support,
          exigez la liste des fonds du contrat et vérifiez leurs labels avant de verser.
        </p>
      </div>

      <p>
        Fin décembre, le bénéfice de l'année est à peu près connu, l'impôt aussi, et la question du
        versement revient. Vous hésitez sur le montant, parce que les simulateurs grand public
        calculent souvent un plafond de salarié, et sur le support, parce que l'argent sera bloqué
        jusqu'à la retraite et que vous ne voulez pas qu'il finance n'importe quoi.
      </p>
      <p>
        Si vous clôturez au 31 décembre, le délai est court : pour la retraite, la cotisation n'est
        déductible que sur l'exercice où elle a été effectivement payée, comme le précise le{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/6566-PGP.html/identifiant=BOI-BIC-CHG-40-50-40-20-20120912"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP
        </a>
        . Ouvrir un plan et y faire arriver des fonds prend plusieurs jours.
      </p>

      <h2>Quel est le plafond PER d'un travailleur non salarié en 2026 ?</h2>
      <p>
        L'article 154 bis du code général des impôts permet de déduire les versements directement du
        résultat professionnel, en BIC comme en BNC, et de la rémunération des gérants relevant de
        l'article 62. La formule, commentée par le{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/6566-PGP.html/identifiant=BOI-BIC-CHG-40-50-40-20-20120912"
          target="_blank"
          rel="noreferrer"
        >
          BOFiP
        </a>
        , additionne deux termes : 10 % du bénéfice retenu dans la limite de huit plafonds annuels
        de la sécurité sociale (PASS), et 15 % de la fraction de ce bénéfice comprise entre un et
        huit PASS. Le total ne peut pas être inférieur à 10 % d'un PASS.
      </p>
      <p>
        Le PASS à retenir est celui de l'année de clôture de l'exercice, soit{" "}
        <a
          href="https://www.service-public.gouv.fr/entreprendre/actualites/A15386"
          target="_blank"
          rel="noreferrer"
        >
          48 060 € en 2026
        </a>
        . Le bénéfice s'entend avant déduction de vos cotisations facultatives. Un exercice de moins
        de douze mois réduit le PASS au prorata.
      </p>
      <table>
        <thead>
          <tr>
            <th>Bénéfice 2026 avant versement</th>
            <th>10 %</th>
            <th>15 % au-delà d'un PASS</th>
            <th>Plafond 154 bis</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Déficit ou 30 000 €</td>
            <td>plancher</td>
            <td>0 €</td>
            <td>4 806 €</td>
          </tr>
          <tr>
            <td>60 000 €</td>
            <td>6 000 €</td>
            <td>1 791 €</td>
            <td>7 791 €</td>
          </tr>
          <tr>
            <td>80 000 €</td>
            <td>8 000 €</td>
            <td>4 791 €</td>
            <td>12 791 €</td>
          </tr>
          <tr>
            <td>110 000 €</td>
            <td>11 000 €</td>
            <td>9 291 €</td>
            <td>20 291 €</td>
          </tr>
          <tr>
            <td>150 000 €</td>
            <td>15 000 €</td>
            <td>15 291 €</td>
            <td>30 291 €</td>
          </tr>
          <tr>
            <td>384 480 € et plus</td>
            <td>38 448 €</td>
            <td>50 463 €</td>
            <td>88 911 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Ce plafond est partagé. Les cotisations d'un ancien contrat Madelin retraite, les versements
        déduits sur un PER et l'abondement reçu sur un plan d'épargne retraite collectif le
        consomment ensemble. La première chose à vérifier avant un versement est donc ce qui a déjà
        été prélevé depuis janvier.
      </p>

      <h2>Comment s'articulent l'article 154 bis et l'article 163 quatervicies ?</h2>
      <p>
        L'article 163 quatervicies fixe le plafond de droit commun, celui qui figure sur votre avis
        d'imposition et qui s'impute sur le revenu global. Pour un versement de 2026, il vaut{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1124-PGP.html/identifiant=BOI-IR-BASE-20-50-20-20260217"
          target="_blank"
          rel="noreferrer"
        >
          10 % des revenus professionnels de 2025, retenus dans la limite de huit PASS de 2025
        </a>
        , diminués de l'épargne retraite déjà déduite à titre professionnel, avec un minimum brut de
        10 % du PASS. Cela donne une fourchette brute de 4 710 € à 37 680 €.
      </p>
      <p>
        Les deux plafonds peuvent servir la même année. Vous déduisez du bénéfice jusqu'au plafond
        154 bis, puis le surplus de votre revenu global dans la limite restante de l'avis. Les
        plafonds inutilisés de l'article 163 quatervicies se reportent : depuis la loi de finances
        pour 2026, ceux de 2026 et des années suivantes restent disponibles{" "}
        <a
          href="https://www.senat.fr/questions/base/2026/qSEQ260308155.html"
          target="_blank"
          rel="noreferrer"
        >
          cinq ans
        </a>
        , tandis que ceux de 2024 et 2025 gardent un délai de trois ans. Un couple imposé en commun
        peut aussi mutualiser les plafonds de ses deux membres. Le plafond 154 bis, lui, se perd
        s'il n'est pas utilisé dans l'exercice.
      </p>
      <p>
        L'effet sur l'année suivante est souvent oublié. Les versements déduits du bénéfice en 2026
        viennent réduire le plafond 163 quatervicies calculé pour 2027, sauf la part correspondant
        aux 15 %. Utiliser tout le plafond 154 bis en 2026 peut donc ramener à zéro le nouveau
        plafond inscrit sur l'avis pour 2027. Les reports antérieurs ne sont pas effacés par ce
        calcul.
      </p>

      <h2>Exemple : une profession libérale avec 110 000 € de bénéfice</h2>
      <p>
        Exemple pédagogique, avec des hypothèses choisies pour que le calcul reste lisible. Une
        personne seule, une part, en BNC au régime réel, clôture au 31 décembre. Son bénéfice 2026
        avant versement est de 110 000 € et constitue tout son revenu imposable. Aucun contrat
        Madelin, aucun abondement. Son avis montre au moins 9 709 € de plafond disponible. Le barème
        utilisé est{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1419"
          target="_blank"
          rel="noreferrer"
        >
          celui appliqué aux revenus 2025
        </a>{" "}
        (41 % au-delà de 84 577 € par part), faute de barème des revenus 2026 définitivement voté à
        la date de publication.
      </p>
      <table>
        <thead>
          <tr>
            <th>Versement avant le 31 décembre</th>
            <th>10 000 €</th>
            <th>20 000 €</th>
            <th>30 000 €</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Déduit du bénéfice (154 bis)</td>
            <td>10 000 €</td>
            <td>20 000 €</td>
            <td>20 291 €</td>
          </tr>
          <tr>
            <td>Déduit du revenu global (163 quatervicies)</td>
            <td>0 €</td>
            <td>0 €</td>
            <td>9 709 €</td>
          </tr>
          <tr>
            <td>Impôt sur le revenu économisé, environ</td>
            <td>4 100 €</td>
            <td>8 200 €</td>
            <td>11 800 €</td>
          </tr>
          <tr>
            <td>Effort réel</td>
            <td>5 900 €</td>
            <td>11 800 €</td>
            <td>18 200 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Le troisième versement rapporte moins par euro. Les 25 423 premiers euros déduits effacent
        un revenu taxé à 41 %, les 4 577 suivants un revenu taxé à 30 %. Au-delà de la tranche à 41
        %, nous conseillons de garder le solde pour une année plus chargée, d'autant que le plafond
        de l'avis se reporte.
      </p>
      <p>
        Avec 20 000 € déduits du bénéfice, le calcul du plafond de 2027 retient 90 000 € de
        bénéfice. Le premier terme est de 9 000 €. L'épargne à en retirer est de 20 000 € moins 15 %
        de la fraction entre 48 060 € et 90 000 €, soit environ 13 700 €. Aucun nouveau plafond 163
        quatervicies ne naît donc au titre de 2027.
      </p>
      <p>
        Pour projeter ce versement sur plusieurs années, avec votre tranche et un rendement que vous
        fixez, utilisez notre <a href="/outils/per-isr">outil PER responsable</a>. Il ne calcule pas
        le plafond des indépendants : reprenez celui du tableau ci-dessus. Tout rendement projeté
        est une hypothèse illustrative, les performances passées ne préjugent pas des performances
        futures et les unités de compte présentent un risque de perte en capital.
      </p>

      <h2>Contrat Madelin : continuer à verser ou transférer vers un PER ?</h2>
      <p>
        Le contrat Madelin retraite{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F36526/0"
          target="_blank"
          rel="noreferrer"
        >
          n'est plus proposé depuis le 1er octobre 2020
        </a>
        . Un contrat ouvert avant cette date garde ses propres règles, notamment l'obligation de
        cotiser chaque année dans la fourchette prévue au contrat, et ses cotisations se déduisent
        toujours dans le plafond 154 bis. Relisez la cotisation minimale avant d'ouvrir un PER à
        côté : les deux se partagent l'enveloppe fiscale.
      </p>
      <p>
        L'épargne peut être transférée vers un PER. Les frais sont alors limités à 5 % de l'épargne
        et nuls après dix ans de détention, pour un délai maximal de quatre mois, selon{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          service-public
        </a>
        . Une fois transférés, les droits Madelin sont{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/374-PGP.html/identifiant%3DBOI-RSA-PENS-10-20-20-20260810"
          target="_blank"
          rel="noreferrer"
        >
          traités fiscalement comme des versements volontaires déduits
        </a>
        , et peuvent donc sortir en capital alors que le Madelin était un contrat en rente.
      </p>
      <p>
        Avant de signer un transfert, demandez à l'assureur la table de mortalité et le taux
        technique garantis, ainsi que le sort des garanties de prévoyance. Un ancien contrat aux
        conditions de rente favorables mérite parfois d'être conservé, même avec une offre de
        supports pauvre.
      </p>

      <h2>Micro-entrepreneur : peut-on déduire un versement PER ?</h2>
      <p>
        Pas du bénéfice professionnel. Au régime micro, l'
        <a
          href="https://entreprendre.service-public.gouv.fr/vosdroits/F23267"
          target="_blank"
          rel="noreferrer"
        >
          abattement forfaitaire
        </a>{" "}
        (71 % en vente, 50 % en prestations de services BIC, 34 % en BNC dans le cas général) tient
        lieu de toutes les charges. Le versement se déduit du revenu global, dans le plafond de
        l'article 163 quatervicies.
      </p>
      <p>
        Les revenus retenus pour ce plafond sont ceux d'après abattement. Une activité libérale qui
        a encaissé 60 000 € en 2025 pèse 39 600 €, dont 10 % font 3 960 € : le minimum de 4 710 €
        s'applique donc, augmenté des reports disponibles.
      </p>
      <p>
        Avec le versement libératoire, le chiffre d'affaires{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/1124-PGP.html/identifiant=BOI-IR-BASE-20-50-20-20260217"
          target="_blank"
          rel="noreferrer"
        >
          compte pour calculer le plafond
        </a>
        , mais l'impôt sur l'activité est déjà réglé au forfait. La déduction ne sert alors que si
        votre foyer a d'autres revenus imposés au barème. Sinon, demandez au gestionnaire de ne pas
        déduire le versement : la part correspondante ne sera pas imposée à la sortie en capital.
      </p>

      <h2>Que paie-t-on à la sortie ?</h2>
      <p>
        La déduction reporte l'impôt. Pour les versements déduits sortis en capital, le montant
        versé est imposé au barème sans l'abattement de 10 %, et les gains supportent 31,4 % (12,8 %
        d'impôt et 18,6 % de prélèvements sociaux), selon{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          service-public
        </a>{" "}
        pour l'année 2026. La rente suit le régime des pensions, avec des prélèvements sociaux sur
        une fraction qui dépend de votre âge au premier versement. Ces taux peuvent changer d'ici
        votre départ.
      </p>
      <p>
        Reprenons les 20 000 € de l'exemple. Ils ont économisé 8 200 €. Retirés à une tranche de 30
        %, ils coûtent 6 000 € d'impôt ; à 41 %, 8 200 €, et l'avantage se limite alors au placement
        de l'impôt différé. Un retrait en une fois peut lui-même vous faire changer de tranche. Le
        détail des arbitrages est dans{" "}
        <LienArticle slug="retraite-capital-ou-rente-per-ethique">
          notre article sur la sortie en capital ou en rente
        </LienArticle>
        .
      </p>

      <h2>Dans quels cas le PER est-il un mauvais outil pour un indépendant ?</h2>
      <p>
        À 11 % de tranche marginale ou moins, la déduction rapporte peu pour une épargne bloquée
        pendant des années. Le plancher de 4 806 € n'est pas une raison de verser.
      </p>
      <p>
        Si votre trésorerie doit couvrir l'impôt, les cotisations sociales, un creux d'activité ou
        un investissement professionnel, gardez-la disponible. Les sorties anticipées sont limitées
        à des cas précis : liquidation judiciaire de l'activité, invalidité, décès du conjoint ou du
        partenaire de Pacs, surendettement, fin des droits au chômage, achat de la résidence
        principale et quelques situations graves concernant un enfant. Une baisse de chiffre
        d'affaires n'en fait pas partie.
      </p>
      <p>
        Avec des revenus irréguliers, évitez les versements programmés calés sur une bonne année.
        Versez en fin d'exercice, une fois le bénéfice estimé, en ayant à l'esprit que le plafond
        154 bis d'une année faible ne se rattrape pas. Si la disponibilité compte davantage que la
        déduction, la comparaison{" "}
        <LienArticle slug="per-vs-assurance-vie-isr">PER ou assurance vie</LienArticle> vous donnera
        les critères de choix.
      </p>

      <h2>Comment investir son PER de façon responsable ?</h2>
      <p>
        Aucun texte ne définit un « PER responsable » : ce sont les supports qui le sont, ou non. En
        fin d'année, la tentation est d'ouvrir le premier contrat disponible et de laisser la
        gestion pilotée par défaut. Un PER ne se quitte que par un transfert, et le choix des fonds
        engage des années.
      </p>
      <ol>
        <li>
          Obtenez la liste des supports du contrat et la composition de la gestion pilotée pour
          votre âge.
        </li>
        <li>
          Pour chaque fonds, vérifiez le label, la classification SFDR et les premières lignes du
          portefeuille.
        </li>
        <li>
          Additionnez les frais sur versement, de gestion du contrat et des supports. Comparez-les
          avec la <a href="/tarifs">grille de rémunération du cabinet</a> si vous passez par nous.
        </li>
        <li>
          Si le temps manque avant le 31 décembre, regardez si le contrat permet de verser d'abord
          sur un support d'attente puis d'arbitrer, et à quel coût.
        </li>
      </ol>
      <p>
        Les critères de sélection d'un contrat sont détaillés dans{" "}
        <LienArticle slug="quel-per-choisir-investir-ethique-criteres">
          quel PER choisir pour investir de façon éthique
        </LienArticle>
        , la vérification des supports dans{" "}
        <LienArticle slug="per-ethique-optimiser-retraite">
          notre méthode pour un PER éthique
        </LienArticle>
        , et les étapes de souscription dans le{" "}
        <LienArticle slug="guide-achat-per-isr">guide d'achat du PER ISR</LienArticle>. L'effet des
        frais sur vingt ans est chiffré dans{" "}
        <LienArticle slug="per-isr-simulation-20-ans-frais-contre-avantage-fiscal">
          cette simulation
        </LienArticle>
        .
      </p>

      <h2>Vos questions sur le PER des indépendants</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Avant de verser : bénéfice estimé, plafond restant, supports lus</h2>
      <p>
        Le montant se calcule en une demi-heure : demandez à votre expert-comptable le bénéfice
        estimé, retranchez ce que Madelin et PER ont déjà reçu, puis regardez votre tranche et le
        plafond de l'avis. Un exercice clos sans versement perd son plafond 154 bis.
      </p>
      <p>
        Si vous voulez confronter ce calcul et la liste des supports à un second regard, vous pouvez
        échanger avec un conseiller du cabinet, lors d'un premier échange offert et sans engagement.
        La démarche est présentée sur la page{" "}
        <a href="/cgp-investissement-responsable">conseil en investissement responsable</a>.
      </p>
    </>
  );
}
