import type { ArticleMeta } from "../article-types";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "per-vs-assurance-vie-isr",
  title: "PER ou assurance vie ISR : comment choisir ?",
  excerpt:
    "Mêmes supports labellisés, ou presque : le choix entre PER et assurance vie ISR se joue sur l'impôt, la disponibilité de l'épargne et la transmission.",
  readingTime: "12 min",
  category: "Enveloppes",
  date: "2026-06-07",
  updated: "2026-09-28",
  tags: ["PER", "assurance vie", "ISR", "fiscalité", "retraite", "enveloppes"],
  author: "Sébastien Petrisot",
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>
            Vos supports rendent votre épargne responsable, et le PER comme l'assurance vie donnent
            accès aux mêmes fonds labellisés, ou presque.
          </strong>{" "}
          Le choix se fait sur trois critères : votre <em>impôt</em> (le PER déduit vos versements
          du revenu imposable, ce qui est décisif dans les tranches hautes, marginal en dessous),
          votre besoin de <em>disponibilité</em> (l'assurance vie reste rachetable à tout moment, le
          PER est bloqué jusqu'à la retraite sauf exceptions) et la <em>transmission</em>{" "}
          (l'assurance vie fige sa fiscalité successorale à l'âge de vos versements, le PER
          assurantiel à l'âge de votre décès). Beaucoup d'épargnants ont intérêt à détenir les deux,
          dans le bon ordre.
        </p>
      </div>

      <p>
        Vous avez décidé que votre épargne de long terme devait cesser de financer n'importe quoi.
        Reste à choisir l'enveloppe. Deux candidates reviennent systématiquement, le plan d'épargne
        retraite (PER) et l'assurance vie, et les comparatifs que vous avez lus parlent plafonds,
        abattements et tranches d'imposition, mais jamais de ce qui vous a mis en mouvement : où
        l'offre responsable est-elle la plus sérieuse ? Et l'avantage fiscal de l'un vaut-il de
        renoncer à la souplesse de l'autre ?
      </p>
      <p>
        L'hésitation est entretenue par la distribution elle-même : qui vend un PER vante la
        déduction, qui place de l'assurance vie vante la liquidité. Le{" "}
        <strong>PER individuel</strong>, créé par la loi Pacte en 2019, est une enveloppe dédiée à
        la retraite : versements volontaires déductibles du revenu imposable, en contrepartie d'une
        épargne bloquée jusqu'à la retraite, hors cas de déblocage prévus par la loi. L'
        <strong>assurance vie</strong> est l'enveloppe généraliste de l'épargne française : aucun
        avantage fiscal à l'entrée, mais un capital disponible à tout moment et une fiscalité qui
        s'adoucit après huit ans.
      </p>
      <p>
        {" "}
        Retrouvez aussi <a href="/enveloppes">toutes les enveloppes expliquées une à une</a>.{" "}
      </p>

      <h2>L'offre responsable est-elle meilleure en assurance vie ou en PER ?</h2>
      <p>
        Sur le catalogue de supports responsables, les deux enveloppes font à peu près jeu égal.
        Depuis le 1er janvier 2022, la loi Pacte impose à tout contrat d'assurance vie multisupport
        de référencer au moins une unité de compte labellisée ISR, une unité de compte verte
        (Greenfin) et une unité de compte solidaire. L'obligation est détaillée sur{" "}
        <a
          href="https://www.lelabelisr.fr/loi-pacte-lassurance-vie-en-soutien-de-linvestissement-socialement-responsable/"
          target="_blank"
          rel="noreferrer"
        >
          le site officiel du Label ISR
        </a>
        . Le PER relève d'un régime distinct sur ce point : l'article L. 131-1-2 du{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049720147"
          target="_blank"
          rel="noreferrer"
        >
          Code des assurances
        </a>{" "}
        exclut de son champ les contrats liés à la cessation d'activité professionnelle, et
        l'article L. 224-3 du{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048491274"
          target="_blank"
          rel="noreferrer"
        >
          Code monétaire et financier
        </a>{" "}
        ne cite un fonds solidaire et un fonds labellisé que pour les PER d'entreprise. Nous n'avons
        pas trouvé d'obligation équivalente pour un PER individuel ; en pratique, les PER
        assurantiels, la forme la plus répandue du PER, donnent souvent accès au même type de
        supports labellisés, puisés dans le catalogue du même assureur, mais cela se vérifie dans
        les documents du contrat.
      </p>
      <p>
        La différence se fait donc d'un <em>contrat</em> à l'autre : l'offre labellisée va du strict
        minimum légal (une unité de compte par catégorie, ce qui n'est pas une gamme) à plusieurs
        dizaines de fonds. Avant de choisir une enveloppe, demandez la liste complète des supports
        et comptez ce qui est labellisé. Certains épargnants regardent aussi du côté de{" "}
        <LienArticle slug="assurance-vie-luxembourgeoise-investissement-responsable">
          l'assurance vie luxembourgeoise
        </LienArticle>{" "}
        pour élargir la gamme.
      </p>
      <p>
        Un point de vigilance propre au PER : la loi Pacte a fait de la{" "}
        <strong>gestion pilotée à horizon</strong> son mode de gestion par défaut. Si vous signez
        sans rien préciser, c'est cette mécanique qui investit pour vous. Vérifiez donc ce que
        contiennent ses grilles, qui peuvent être construites sur des fonds labellisés… ou pas du
        tout, auquel cas votre intention responsable s'arrête à la porte du contrat. Dans les deux
        enveloppes, les unités de compte présentent un risque de perte en capital, et les
        performances passées ne préjugent pas des performances futures.
      </p>

      <h2>Quelle différence fiscale entre le PER et l'assurance vie ?</h2>
      <p>
        Les deux enveloppes divergent ici : leurs logiques fiscales sont opposées et
        complémentaires.
      </p>
      <h3>Le PER : l'avantage à l'entrée</h3>
      <p>
        Vos versements volontaires se déduisent de votre revenu imposable, dans la limite d'un
        plafond annuel : pour les versements effectués en 2026, 10 % de vos revenus professionnels
        de 2025, avec un maximum de 37 680 € et un plancher de 4 710 € si vos revenus sont modestes,
        selon{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        . Les plafonds non consommés des années précédentes se reportent ; le montant qui vous reste
        figure sur votre dernier avis d'imposition.
      </p>
      <p>
        L'économie d'impôt est proportionnelle à votre tranche marginale d'imposition (TMI). À titre
        purement illustratif : 5 000 € versés réduisent l'impôt d'environ 1 500 € en TMI 30 %,
        d'environ 2 050 € en TMI 41 %, mais de 550 € seulement en TMI 11 %, en supposant que le
        versement ne vous fait pas changer de tranche et que votre plafond le permet.
      </p>
      <p>
        Surtout, cet avantage est un report. À la sortie en capital, la part correspondant à vos
        versements déduits est imposée au barème de l'impôt sur le revenu, et les gains subissent le
        prélèvement forfaitaire unique, soit 31,4 % depuis le 1er janvier 2026, soit 12,8 % d'impôt
        et 18,6 % de prélèvements sociaux, d'après la même page de service-public.gouv.fr. Le pari
        du PER tient en une phrase : être imposé à la retraite dans une tranche plus basse
        qu'aujourd'hui, ce qui est raisonnable pour beaucoup d'actifs fortement imposés, pas pour
        tous.
      </p>
      <h3>L'assurance vie : l'avantage à la sortie</h3>
      <p>
        L'assurance vie ne vous offre rien à l'entrée, ce qui la rend simple. La fiscalité ne frappe
        que les gains, uniquement quand vous rachetez, et s'adoucit avec le temps : après huit ans,
        les gains rachetés bénéficient d'un abattement annuel de 4 600 € (9 200 € pour un couple
        soumis à imposition commune), puis d'un taux réduit de 7,5 % tant que l'ensemble de vos
        versements n'excède pas 150 000 €, comme le détaille{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        , les prélèvements sociaux restant dus. D'où un réflexe patrimonial classique : ouvrir tôt,
        même modestement, pour « prendre date » et faire courir le délai de huit ans.
      </p>
      <p>
        Le PER <em>diffère</em> votre impôt en espérant le réduire ; l'assurance vie{" "}
        <em>l'adoucit</em> avec les années sans jamais bloquer votre argent. Aucune mécanique n'est
        supérieure dans l'absolu : tout dépend de votre taux d'imposition et de votre horizon.
      </p>

      <h2>PER ou assurance vie : le tableau comparatif pour décider</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>PER individuel</th>
            <th>Assurance vie</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>La question à laquelle il répond</strong>
            </td>
            <td>« Comment préparer ma retraite en réduisant mon impôt dès maintenant ? »</td>
            <td>« Comment faire travailler une épargne qui doit rester disponible ? »</td>
          </tr>
          <tr>
            <td>
              <strong>Fiscalité à l'entrée</strong>
            </td>
            <td>
              Versements déductibles du revenu imposable (jusqu'à 37 680 € en 2026 selon vos
              revenus)
            </td>
            <td>Aucun avantage à l'entrée</td>
          </tr>
          <tr>
            <td>
              <strong>Disponibilité de l'épargne</strong>
            </td>
            <td>
              Bloquée jusqu'à la retraite, hors accidents de la vie et achat de la résidence
              principale
            </td>
            <td>Rachats possibles à tout moment</td>
          </tr>
          <tr>
            <td>
              <strong>Fiscalité à la sortie</strong>
            </td>
            <td>Capital : versements déduits au barème, gains au prélèvement forfaitaire unique</td>
            <td>
              Après 8 ans : abattement de 4 600 € / 9 200 € par an, puis 7,5 % jusqu'à 150 000 € de
              versements
            </td>
          </tr>
          <tr>
            <td>
              <strong>Offre responsable</strong>
            </td>
            <td>
              Supports labellisés selon le contrat (pas d'obligation équivalente établie pour le PER
              individuel) ; vérifier aussi le contenu de la gestion pilotée par défaut
            </td>
            <td>
              Minimum légal depuis 2022 : au moins une UC ISR, une Greenfin et une solidaire par
              contrat multisupport
            </td>
          </tr>
          <tr>
            <td>
              <strong>Transmission</strong>
            </td>
            <td>
              Fiscalité selon l'âge <em>au décès</em> : 152 500 € d'abattement par bénéficiaire
              avant 70 ans, 30 500 € global après
            </td>
            <td>
              Fiscalité selon l'âge <em>aux versements</em> : 152 500 € par bénéficiaire pour les
              primes versées avant 70 ans
            </td>
          </tr>
          <tr>
            <td>
              <strong>Changer d'établissement</strong>
            </td>
            <td>
              Transférable vers un autre PER : gratuit après 5 ans de détention, frais plafonnés à 1
              % avant (jusqu'à 5 % depuis un ancien produit détenu moins de 10 ans)
            </td>
            <td>
              Non transférable vers un autre assureur sans perdre l'antériorité fiscale (une
              transformation reste possible au sein du même assureur)
            </td>
          </tr>
          <tr>
            <td>
              <strong>Pour qui, d'abord</strong>
            </td>
            <td>Contribuables des tranches hautes, horizon retraite assumé</td>
            <td>Tous profils, épargne de moyen-long terme qui doit rester mobilisable</td>
          </tr>
        </tbody>
      </table>
      <p>
        Chaque ligne est un arbitrage, et la « meilleure » colonne dépend de la ligne qui compte le
        plus pour vous. Les trois lignes décisives, pour la plupart des lecteurs : l'entrée, la
        disponibilité, la transmission. Pour situer aussi le PEA et le compte-titres, voir{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          notre comparatif des quatre enveloppes
        </LienArticle>
        .
      </p>

      <h2>Pouvez-vous récupérer votre argent avant la retraite ?</h2>
      <p>
        En assurance vie, oui. Un rachat partiel ou total est possible à tout moment. La fiscalité
        s'applique sur les gains rachetés, mais rien ne bloque l'opération. Un projet qui change, un
        coup dur, une opportunité : votre épargne suit.
      </p>
      <p>
        Le PER, lui, assume son blocage jusqu'à la retraite : c'est le prix de la déduction. La loi
        prévoit des cas de déblocage anticipé, les accidents de la vie (décès du conjoint ou
        partenaire de Pacs, invalidité, surendettement, fin de droits au chômage, liquidation
        judiciaire) et l'achat de la résidence principale, dont la liste exacte figure sur{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        . Nuance utile : le déblocage pour la résidence principale reste fiscalisé comme une sortie
        en capital, quand les accidents de la vie bénéficient d'un régime plus favorable.
      </p>
      <p>
        Il en découle que votre épargne de précaution et vos projets à court terme n'ont rien à
        faire dans un PER. On n'y verse que ce qu'on est certain de pouvoir laisser dormir. Répondez
        à cette question avant toute considération fiscale.
      </p>

      <h2>PER ou assurance vie : lequel transmet le mieux ?</h2>
      <p>
        La transmission est le point le plus mal connu, et celui où la mécanique diffère le plus
        subtilement. Nous parlons ici du PER assurantiel ; le PER bancaire, en compte-titres, suit
        le droit commun des successions.
      </p>
      <p>
        En <strong>assurance vie</strong>, ce qui compte est votre âge{" "}
        <em>au moment des versements</em> : les capitaux issus de primes versées avant vos 70 ans
        sont transmis avec un abattement de 152 500 € par bénéficiaire désigné, puis un prélèvement
        spécifique au-delà ; les primes versées après 70 ans ne bénéficient que d'un abattement
        global de 30 500 €, mais les gains qu'elles ont produits restent exonérés. Le détail est
        publié sur{" "}
        <a
          href="https://www.impots.gouv.fr/particulier/questions/je-suis-beneficiaire-dune-assurance-vie-comment-la-declarer"
          target="_blank"
          rel="noreferrer"
        >
          impots.gouv.fr
        </a>
        .
      </p>
      <p>
        Pour le <strong>PER assurantiel</strong>, ce qui compte est votre âge{" "}
        <em>au moment du décès</em>. Avant 70 ans, chaque bénéficiaire profite du même abattement de
        152 500 € ; après, c'est l'intégralité des sommes (versements et gains confondus) qui entre
        dans l'assiette des droits de succession après un abattement global de 30 500 €. L'assurance
        vie récompense les versements précoces quelle que soit la date du décès, quand le PER fait
        dépendre toute sa fiscalité successorale d'une date que personne ne choisit. Dans les deux
        enveloppes, le conjoint ou partenaire de Pacs bénéficiaire est exonéré.
      </p>
      <p>
        Le PER garde pourtant un atout méconnu : en cas de décès avant la liquidation du plan,
        l'économie d'impôt réalisée à l'entrée n'est jamais reprise. Cet effet, et plus largement ce
        que devient un PER pour votre famille, est détaillé dans{" "}
        <LienArticle slug="per-protection-familiale">
          le PER protège-t-il votre famille au-delà de l'avantage fiscal ?
        </LienArticle>
        , à lire avant de rédiger votre clause bénéficiaire.
      </p>

      <h2>Comment choisir ? Notre méthode en trois questions</h2>
      <p>
        Posées dans cet ordre (<strong>Impôt, Disponibilité, Transmission</strong>), elles suffisent
        à trancher la plupart des situations :
      </p>
      <ol>
        <li>
          <strong>Quelle est votre tranche marginale d'imposition ?</strong> À 30 % et au-delà, la
          déduction du PER est un levier puissant, encore amplifié si votre taux baisse à la
          retraite. À 0 % ou 11 %, l'avantage est faible et le blocage se paie cher : l'assurance
          vie passe en général devant.
        </li>
        <li>
          <strong>Cet argent peut-il dormir jusqu'à la retraite ?</strong> Si la réponse est «
          peut-être », c'est un non : seule l'épargne dont vous n'aurez pas besoin avant a sa place
          dans un PER. Tout le reste relève de l'assurance vie.
        </li>
        <li>
          <strong>À qui ira ce capital si vous n'êtes plus là ?</strong> Si la transmission pèse
          dans votre décision, l'assurance vie alimentée avant 70 ans offre la mécanique la plus
          prévisible ; le PER se raisonne alors en complément, pour l'avantage fiscal pendant la vie
          active.
        </li>
      </ol>
      <p>
        Ces trois questions mènent souvent à la même conclusion : pour un actif imposé dans les
        tranches hautes, la combinaison la plus robuste est une assurance vie responsable comme
        socle disponible, ouverte tôt pour prendre date, et un PER dimensionné sur le plafond de
        déduction pour la part strictement retraite. Pour objectiver l'arbitrage, notre{" "}
        <a href="/outils/comparateur-enveloppes">comparateur d'enveloppes</a> met les options côte à
        côte selon votre horizon et votre imposition, et notre{" "}
        <a href="/outils/simulateur">simulateur de projection</a> chiffre les deux trajectoires,
        frais et fiscalité inclus. Leurs résultats sont des pistes fondées sur des hypothèses
        illustratives, sans certitude : les performances passées ne préjugent pas des performances
        futures, et le capital investi en unités de compte reste exposé à un risque de perte.
      </p>

      <h2>Vos questions sur le PER et l'assurance vie responsables</h2>

      <h3>Peut-on avoir à la fois un PER et une assurance vie ?</h3>
      <p>
        Oui, sans limite de cumul. C'est même la configuration la plus fréquente dans les
        patrimoines structurés. Les deux enveloppes ne se cannibalisent pas : chacune conserve ses
        plafonds, sa fiscalité et sa propre clause bénéficiaire.
      </p>

      <h3>Le PER vaut-il le coup si je paie peu d'impôt ?</h3>
      <p>
        Rarement. La déduction est le moteur du PER : en TMI 0 % ou 11 %, elle rapporte peu alors
        que le blocage, lui, reste entier. Il est possible de renoncer à la déduction à l'entrée
        contre une fiscalité allégée à la sortie, mais pour un épargnant faiblement imposé,
        l'assurance vie offre en général le même accès aux supports responsables avec la liberté en
        plus.
      </p>

      <h3>Puis-je débloquer mon PER pour acheter ma résidence principale ?</h3>
      <p>
        Oui, c'est l'un des cas de déblocage anticipé prévus par la loi, à l'exception des sommes
        issues de versements obligatoires d'entreprise. Attention : ce déblocage est fiscalisé comme
        une sortie en capital, ce qui peut sensiblement réduire le montant net disponible pour votre
        projet.
      </p>

      <h3>À la retraite, faut-il sortir du PER en capital ou en rente ?</h3>
      <p>
        Les deux sont possibles pour vos versements volontaires, en totalité ou en panaché, et la
        fiscalité diffère sensiblement selon l'option. C'est une décision à part entière, à préparer
        plusieurs années avant la liquidation. Nous lui avons consacré une analyse dédiée :{" "}
        <LienArticle slug="retraite-capital-ou-rente-per-ethique">
          capital ou rente à la sortie d'un PER, que choisir ?
        </LienArticle>
      </p>

      <h3>Que faire si l'offre responsable de mon PER est décevante ?</h3>
      <p>
        Le transférer : un PER se transfère vers un autre PER, avec des frais plafonnés à 1 % de
        l'épargne accumulée, et gratuitement après cinq ans de détention. C'est un avantage
        structurel sur l'assurance vie, qui ne se transfère pas d'un assureur à l'autre : quitter un
        contrat décevant y signifie clôturer et perdre l'antériorité fiscale. Raison de plus pour
        choisir son assurance vie avec exigence dès le départ.
      </p>

      <h3>Après 8 ans, l'assurance vie est-elle totalement exonérée d'impôt ?</h3>
      <p>
        Non, malgré un raccourci répandu. Après huit ans, vous bénéficiez d'un abattement annuel sur
        les gains rachetés (4 600 € pour une personne seule, 9 200 € pour un couple) et d'un taux
        réduit au-delà, mais les prélèvements sociaux restent dus sur les gains. L'enveloppe allège
        l'impôt sans le supprimer.
      </p>

      <h3>Le fonds en euros de mon contrat est-il « responsable » ?</h3>
      <p>
        C'est difficile à vérifier : le fonds en euros est adossé à l'actif général de l'assureur,
        dont la composition n'est pas toujours publiée avec la transparence d'un fonds labellisé.
        Certains assureurs publient une politique d'investissement durable de leur actif général,
        demandez-la. Seules les unités de compte labellisées se vérifient ligne à ligne.
      </p>

      <h2>L'assurance vie comme socle, le PER selon votre impôt</h2>
      <p>
        L'offre de supports labellisés ne départage pas les deux enveloppes. La décision se prend
        sur votre imposition, votre horizon et votre objectif de transmission, et aboutit souvent à
        une combinaison : l'assurance vie comme socle disponible, le PER comme levier fiscal calibré
        sur votre plafond de déduction.
      </p>
      <p>
        Attendre a, en revanche, un coût : chaque année qui passe sans décision est un plafond de
        déduction partiellement perdu, une année de moins au compteur des huit ans de l'assurance
        vie, et douze mois de plus pendant lesquels votre épargne finance ce que vous n'avez pas
        choisi. Pour raisonner par montant, voir{" "}
        <LienArticle slug="ou-placer-argent-facon-ethique-montant">
          où placer 50 000, 100 000 ou 300 000 € de façon éthique
        </LienArticle>
        .
      </p>
      <p>
        Si votre profil penche vers la souplesse, notre guide{" "}
        <LienArticle slug="assurance-vie-isr-guide-2026">
          comment choisir une assurance vie ISR en 2026
        </LienArticle>{" "}
        détaille les critères qui séparent un contrat responsable d'un contrat au minimum légal. Si
        le levier retraite vous parle, notre article{" "}
        <LienArticle slug="per-ethique-optimiser-retraite">
          comment optimiser sa retraite avec un PER éthique
        </LienArticle>{" "}
        prend le relais ; pour comparer les PER entre eux, voir{" "}
        <LienArticle slug="quel-per-choisir-investir-ethique-criteres">
          quel PER choisir pour investir de façon éthique
        </LienArticle>
        . Et si votre employeur propose un plan d'épargne salariale ou un PER collectif, notre
        article{" "}
        <LienArticle slug="epargne-salariale-solidaire-isr-pee-per-collectif">
          épargne salariale solidaire et ISR
        </LienArticle>{" "}
        explique comment en lire l'offre.
      </p>
      <p>
        Si vous préférez poser vos chiffres sur la table plutôt que de trancher seul, lors d'un
        premier échange offert, vous pouvez échanger avec un conseiller du cabinet sur votre
        imposition, votre horizon et vos clauses bénéficiaires, documents à l'appui et sans
        engagement. Découvrez{" "}
        <a href="/cgp-investissement-responsable">l'accompagnement du cabinet</a>.
      </p>
    </>
  );
}
