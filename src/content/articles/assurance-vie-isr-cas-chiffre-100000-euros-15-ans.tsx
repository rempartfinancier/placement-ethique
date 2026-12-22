import type { ArticleMeta } from "../article-types";
import { LienArticle } from "./lien";
import { FaqArticle } from "./faq";

export const meta: ArticleMeta = {
  slug: "assurance-vie-isr-cas-chiffre-100000-euros-15-ans",
  title:
    "Assurance vie ISR : 100 000 € sur 15 ans, ce que deux contrats « responsables » changent vraiment",
  excerpt:
    "Cas chiffré de deux contrats d'assurance vie présentés comme responsables : impact cumulé des frais, fiscalité au rachat après 8 ans, pièges de lecture et points à vérifier avant de signer.",
  readingTime: "16 min",
  category: "Enveloppes",
  date: "2026-12-22",
  tags: ["assurance vie", "ISR", "frais", "cas chiffré", "fiscalité", "greenwashing"],
  author: "Alexandre Pollet",
  faq: [
    {
      q: "Un contrat d'assurance vie ISR rapporte-t-il moins qu'un contrat classique ?",
      a: "Personne ne peut l'affirmer ni l'exclure. Le résultat dépend des supports choisis, de l'allocation, de la durée et surtout des frais cumulés. L'écart de frais entre deux contrats pèse en général davantage sur 15 ans que le caractère labellisé ou non d'un fonds. Les unités de compte présentent un risque de perte en capital.",
    },
    {
      q: "Quelle fiscalité s'applique à un rachat après 8 ans ?",
      a: "Seule la part de gains comprise dans le rachat est imposée. Après 8 ans, elle bénéficie d'un abattement annuel de 4 600 € (personne seule) ou 9 200 € (couple soumis à imposition commune), puis d'un taux de 7,5 % pour la part des primes versées inférieure ou égale à 150 000 € (primes versées depuis le 27 septembre 2017), et de 12,8 % au-delà. Les prélèvements sociaux s'ajoutent. Les taux sont à confirmer sur service-public.gouv.fr au moment du rachat.",
    },
    {
      q: "Les prélèvements sociaux ont-ils augmenté en 2026 sur l'assurance vie ?",
      a: "La loi de financement de la sécurité sociale pour 2026 a relevé la CSG sur certains revenus du capital, mais les sources que nous avons consultées indiquent que les produits des contrats d'assurance vie en sont exclus et restent à 17,2 %. Ce point est à vérifier sur les textes en vigueur le jour du rachat.",
    },
    {
      q: "Que couvre la garantie de 70 000 € en cas de faillite de l'assureur ?",
      a: "Le Fonds de garantie des assurances de personnes (FGAP) intervient dans la limite de 70 000 € par assuré et par compagnie, tous contrats confondus chez le même assureur. Le plafond est relevé à 90 000 € pour certaines rentes. Au-delà du plafond, la part excédentaire n'est pas garantie par le fonds.",
    },
    {
      q: "Comment savoir si les frais d'un contrat sont élevés ?",
      a: "Comparez la somme de quatre lignes : frais sur versements, frais de gestion annuels du contrat, frais courants des supports et frais d'option (gestion pilotée, arbitrages). Les distributeurs doivent publier un tableau standardisé des frais de leurs contrats sur leur site : demandez-le, et vérifiez qu'il correspond à la notice remise.",
    },
    {
      q: "Peut-on renoncer après avoir signé ?",
      a: "Oui, pendant 30 jours calendaires à compter du moment où vous êtes informé de la conclusion du contrat, par lettre recommandée. L'assureur restitue les sommes versées dans un délai maximal de 30 jours. Si les documents obligatoires ne vous ont pas été remis, le point de départ du délai peut être reporté.",
    },
    {
      q: "Un fonds labellisé ISR est-il garanti « vert » ?",
      a: "Non. Le Label ISR atteste d'une méthode de sélection ESG documentée et auditée, pas d'un portefeuille composé uniquement d'entreprises vertueuses. Il reste généraliste. Lisez les principales lignes en portefeuille et la politique d'exclusion avant de conclure.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          <strong>En résumé :</strong> sur un cas simplifié de 100 000 € investis pendant 15 ans, à
          rendement brut identique de 4 % par an avant frais, deux contrats d'assurance vie
          présentés comme « responsables » aboutissent à des capitaux séparés d'environ 22 000 €
          avant impôt et d'environ 17 000 € après impôt, uniquement à cause de leurs frais cumulés.
          Le label d'un fonds n'explique pas cet écart ; la structure de frais, si. Pour choisir,
          additionnez les quatre couches de frais, vérifiez ce que le contrat finance réellement,
          connaissez la fiscalité au rachat après 8 ans et gardez en tête que les unités de compte
          présentent un risque de perte en capital. Ce cas est une illustration arithmétique, pas
          une prévision.
        </p>
      </div>

      <p>
        Vous avez comparé deux propositions d'assurance vie « responsable ». Les deux affichent un
        logo ISR, les deux parlent de transition et d'impact, les deux promettent une gestion sur
        mesure. Une seule ligne les distingue vraiment, et elle est écrite en petits caractères :
        les frais. Or sur quinze ans, cette ligne pèse plus lourd que la plupart des débats sur la
        meilleure thématique ou le dernier fonds à la mode.
      </p>
      <p>
        L'assurance vie est une enveloppe fiscale et successorale dans laquelle on place de l'argent
        sur un fonds en euros garanti par l'assureur et sur des unités de compte, c'est-à-dire des
        fonds dont la valeur varie. L'investissement socialement responsable (ISR) désigne la
        sélection de ces fonds selon des critères environnementaux, sociaux et de gouvernance. Les
        deux se superposent, sans se confondre : le contrat est l'enveloppe, le fonds est son
        contenu.
      </p>
      <p>
        Cet article ne compare pas des produits nommés et n'établit aucun classement. Il montre, sur
        un cas chiffré, comment deux contrats d'apparence voisine divergent, quelle fiscalité
        s'applique à la sortie, quels pièges de lecture reviennent, et quoi vérifier avant de
        signer. Le guide pratique de souscription se trouve dans{" "}
        <LienArticle slug="guide-achat-assurance-vie-isr">
          notre guide d'achat de l'assurance vie ISR
        </LienArticle>{" "}
        ; ici, nous partons du principe que vous avez déjà deux candidats et que vous voulez savoir
        lequel vous coûtera moins cher, pour quel niveau d'exigence responsable.
      </p>

      <h2>Combien coûte réellement une assurance vie ISR sur 15 ans ?</h2>
      <p>
        Le coût d'un contrat ne se résume pas à ses « frais de gestion ». Quatre couches se
        cumulent, et chacune est présentée à un endroit différent de la documentation.
      </p>
      <table>
        <thead>
          <tr>
            <th>Couche de frais</th>
            <th>Prélevée sur</th>
            <th>Où la trouver</th>
            <th>Piège fréquent</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frais sur versements</td>
            <td>Chaque somme versée</td>
            <td>Notice d'information, tableau des frais</td>
            <td>
              Un taux affiché « jusqu'à » 4 % réduit à 0 % seulement par négociation ou en ligne
            </td>
          </tr>
          <tr>
            <td>Frais de gestion du contrat</td>
            <td>Encours, chaque année</td>
            <td>Notice, conditions générales</td>
            <td>Un taux différent sur le fonds en euros et sur les unités de compte</td>
          </tr>
          <tr>
            <td>Frais courants des supports</td>
            <td>Valeur liquidative de chaque fonds</td>
            <td>Document d'informations clés (DIC) du fonds</td>
            <td>
              Ils ne sont jamais facturés séparément : ils réduisent silencieusement la performance
            </td>
          </tr>
          <tr>
            <td>Frais d'options et d'arbitrage</td>
            <td>Gestion pilotée, arbitrages, rachats programmés</td>
            <td>Annexe tarifaire</td>
            <td>
              Une gestion « responsable » ajoute souvent sa propre couche de 0,2 à 0,6 % par an à
              confirmer contrat par contrat
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Les distributeurs d'assurance vie doivent publier sur leur site un tableau standardisé des
        frais de leurs contrats. Cette obligation de transparence est relativement récente et sa
        qualité varie : certains tableaux sont lisibles, d'autres ne renvoient qu'à la notice. Nous
        recommandons de demander la version à jour et de la rapprocher du{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15273"
          target="_blank"
          rel="noreferrer"
        >
          descriptif de souscription de service-public.gouv.fr
        </a>
        . La base légale exacte de ce tableau est à vérifier sur Légifrance avant de la citer face à
        un distributeur.
      </p>
      <p>
        Pour une vue d'ensemble de ce que coûtent les contrats dans le détail, consultez{" "}
        <LienArticle slug="assurance-vie-isr-frais-reels-combien-ca-coute">
          notre article sur les frais réels d'une assurance vie ISR
        </LienArticle>
        . Ici, nous franchissons l'étape suivante : transformer ces pourcentages en euros.
      </p>

      <h2>Le cas chiffré : deux contrats, 100 000 €, 15 ans</h2>
      <p>
        Hypothèses du cas, volontairement simples. Vous versez 100 000 € en une fois. Les deux
        contrats investissent dans des unités de compte dont le rendement brut, avant tous frais,
        serait de 4 % par an, de façon strictement identique. Aucun versement complémentaire, aucun
        rachat avant la quinzième année. Cette hypothèse de 4 % est un chiffre d'école, pas une
        prévision de marché : le rendement réel peut être inférieur, supérieur ou négatif.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poste</th>
            <th>Contrat A</th>
            <th>Contrat B</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frais sur versements</td>
            <td>0 %</td>
            <td>2 %</td>
          </tr>
          <tr>
            <td>Frais de gestion du contrat (par an)</td>
            <td>0,6 %</td>
            <td>0,8 %</td>
          </tr>
          <tr>
            <td>Frais courants des supports (moyenne, par an)</td>
            <td>0,9 %</td>
            <td>1,4 %</td>
          </tr>
          <tr>
            <td>Gestion pilotée « responsable » (par an)</td>
            <td>0 %</td>
            <td>0,3 %</td>
          </tr>
          <tr>
            <td>
              <strong>Frais annuels cumulés</strong>
            </td>
            <td>
              <strong>1,5 %</strong>
            </td>
            <td>
              <strong>2,5 %</strong>
            </td>
          </tr>
          <tr>
            <td>Capital investi après frais d'entrée</td>
            <td>100 000 €</td>
            <td>98 000 €</td>
          </tr>
          <tr>
            <td>Rendement net annuel</td>
            <td>2,5 %</td>
            <td>1,5 %</td>
          </tr>
          <tr>
            <td>
              <strong>Capital à 15 ans, avant impôt</strong>
            </td>
            <td>
              <strong>≈ 144 800 €</strong>
            </td>
            <td>
              <strong>≈ 122 500 €</strong>
            </td>
          </tr>
          <tr>
            <td>Écart</td>
            <td colSpan={2}>≈ 22 300 € en faveur du contrat A</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les deux contrats sont, dans la brochure, « responsables ». Le contrat B peut même avoir une
        gamme labellisée plus étoffée. Mais un point de frais annuels supplémentaire, plus deux
        points à l'entrée, coûte un quart de la plus-value brute sur quinze ans. L'enseignement
        n'est pas que le contrat A est préférable : il peut avoir une gamme plus pauvre, un assureur
        moins solide ou un service moins bon. L'enseignement est que le débat sur le caractère
        responsable ne dispense jamais de poser l'addition.
      </p>
      <p>
        Une réserve de méthode. Dans la réalité, les frais de gestion du contrat s'appliquent
        souvent sur l'encours moyen de l'année, la part en fonds en euros n'a pas les mêmes frais
        que celle en unités de compte, et les rendements des supports varient d'une année à l'autre.
        Le calcul ci-dessus est donc une approximation qui sert à ordonner les grandeurs. Il ne
        remplace pas la simulation fournie par le distributeur, laquelle doit rester accompagnée de
        la mention que les performances passées ne préjugent pas des performances futures.
      </p>

      <h2>Quelle fiscalité au rachat après 8 ans ?</h2>
      <p>
        Les mêmes deux contrats, une fois le capital racheté en totalité à la quinzième année,
        n'aboutissent pas au même résultat net. La fiscalité de l'assurance vie est décrite sur{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        . En synthèse, pour un contrat de plus de 8 ans :
      </p>
      <ul>
        <li>
          seule la fraction de gains incluse dans le rachat est imposable ; un rachat partiel
          n'impose donc qu'une partie du capital ;
        </li>
        <li>
          un abattement annuel de 4 600 € pour une personne seule, 9 200 € pour un couple soumis à
          imposition commune, s'applique sur les gains, tous contrats confondus ;
        </li>
        <li>
          le taux d'impôt est de 7,5 % sur la part des primes versées inférieure ou égale à 150 000
          € (pour les primes versées depuis le 27 septembre 2017), et de 12,8 % au-delà ;
        </li>
        <li>
          les prélèvements sociaux, de 17,2 % sur les produits d'assurance vie, sont dus sur la
          totalité des gains, sans abattement.
        </li>
      </ul>
      <p>
        Un point d'actualité 2026 : la loi de financement de la sécurité sociale a relevé de 1,4
        point la CSG sur certains revenus du capital, portant à 18,6 % le taux global de
        prélèvements sociaux sur ces revenus. Les sources que nous avons consultées indiquent que
        les produits des contrats d'assurance vie sont exclus de cette hausse et restent à 17,2 %.
        Comme ce point peut évoluer, il est à vérifier sur les textes en vigueur au moment du
        rachat. Le cas ci-dessous retient 17,2 %.
      </p>
      <table>
        <thead>
          <tr>
            <th>Rachat total à 15 ans, personne seule</th>
            <th>Contrat A</th>
            <th>Contrat B</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Primes versées</td>
            <td>100 000 €</td>
            <td>100 000 €</td>
          </tr>
          <tr>
            <td>Gains</td>
            <td>≈ 44 800 €</td>
            <td>≈ 22 500 €</td>
          </tr>
          <tr>
            <td>Gains après abattement de 4 600 €</td>
            <td>≈ 40 200 €</td>
            <td>≈ 17 900 €</td>
          </tr>
          <tr>
            <td>Impôt à 7,5 %</td>
            <td>≈ 3 000 €</td>
            <td>≈ 1 300 €</td>
          </tr>
          <tr>
            <td>Prélèvements sociaux à 17,2 %</td>
            <td>≈ 7 700 €</td>
            <td>≈ 3 900 €</td>
          </tr>
          <tr>
            <td>
              <strong>Capital net après impôts et prélèvements</strong>
            </td>
            <td>
              <strong>≈ 134 100 €</strong>
            </td>
            <td>
              <strong>≈ 117 300 €</strong>
            </td>
          </tr>
          <tr>
            <td>Écart net</td>
            <td colSpan={2}>≈ 16 800 € en faveur du contrat A</td>
          </tr>
        </tbody>
      </table>
      <p>
        Deux leçons. La première : la fiscalité réduit l'écart sans l'effacer, parce que l'impôt est
        proportionnel aux gains, et que des frais élevés diminuent les gains. La seconde : le rachat
        total n'est pas la seule option. Un rachat partiel programmé, en tirant chaque année juste
        ce qui tient dans l'abattement, réduit l'impôt dû. Cette optimisation se prépare, et la
        fiscalité par enveloppe est détaillée dans{" "}
        <LienArticle slug="passer-epargne-isr-fiscalite-par-enveloppe">
          notre article sur le passage à l'épargne ISR et la fiscalité par enveloppe
        </LienArticle>
        .
      </p>

      <h2>Les pièges de lecture d'un contrat « responsable »</h2>
      <p>
        Le greenwashing en assurance vie prend moins la forme d'un mensonge que d'un raccourci.
        Voici ceux que nous rencontrons le plus souvent en accompagnant des épargnants.
      </p>
      <h3>« Contrat éthique » : un adjectif, pas un cahier des charges</h3>
      <p>
        Aucune définition légale ne régit « contrat éthique », « contrat vert » ou « contrat
        responsable ». Ce qui compte, c'est ce que contient la liste de supports et ce que finance
        le fonds en euros. Les contrats d'assurance vie multisupports doivent proposer au moins une
        unité de compte ISR, une verte et une solidaire : c'est un minimum légal, pas un indice de
        qualité. Un contrat de 250 supports qui en compte trois labellisés satisfait la loi, sans
        être pour autant « responsable ».
      </p>
      <h3>Le fonds en euros, grand absent de la discussion</h3>
      <p>
        Pour beaucoup de contrats, 40 à 70 % de l'épargne reste placée sur le fonds en euros. Son
        contenu, géré par l'assureur dans son actif général, n'est pas choisi par vous et sa
        composition précise est rarement publiée au niveau d'une ligne. Demandez la politique
        d'investissement de l'assureur, ses exclusions sectorielles et son taux d'obligations vertes
        ou sociales. À défaut, la partie sécurisée de votre épargne est peut-être la moins «
        responsable » de votre contrat. Notre article{" "}
        <LienArticle slug="que-finance-votre-assurance-vie-comment-le-savoir">
          que finance votre assurance vie et comment le savoir
        </LienArticle>{" "}
        explique comment obtenir ces informations.
      </p>
      <h3>Une gestion pilotée « ISR » qui ne l'est qu'à moitié</h3>
      <p>
        Une gestion pilotée présentée comme responsable peut combiner des fonds labellisés avec des
        supports classiques ou monétaires. Demandez la grille exacte et la part labellisée, puis
        recoupez-la avec la{" "}
        <a
          href="https://www.lelabelisr.fr/comment-investir/fonds-labellises/"
          target="_blank"
          rel="noreferrer"
        >
          liste officielle des fonds labellisés ISR
        </a>
        . Le choix entre pilotage et gestion libre est traité dans{" "}
        <LienArticle slug="gestion-pilotee-ou-gestion-libre-assurance-vie-isr">
          gestion pilotée ou gestion libre
        </LienArticle>
        .
      </p>
      <h3>Le label confondu avec la garantie</h3>
      <p>
        Le Label ISR atteste d'une méthode de sélection auditée, il ne certifie ni la performance ni
        l'absence de sociétés controversées dans le portefeuille. Un fonds peut être labellisé et
        détenir des entreprises que vous préféreriez éviter, parce que le label reste généraliste. À
        l'inverse, un fonds non labellisé peut être sérieusement géré : la labellisation a un coût
        et n'est pas toujours demandée. Pour un tour d'horizon honnête, voyez{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ce que garantit vraiment le Label ISR
        </LienArticle>{" "}
        et{" "}
        <LienArticle slug="reperer-greenwashing-fonds-vert-methode">
          notre méthode pour repérer le greenwashing d'un fonds vert
        </LienArticle>
        .
      </p>
      <h3>Article 8 ou 9 : une déclaration, pas une certification</h3>
      <p>
        Le règlement européen SFDR oblige les sociétés de gestion à classer leurs fonds, notamment
        en Article 8 (promotion de caractéristiques environnementales ou sociales) et Article 9
        (objectif d'investissement durable). Cette classification est auto-déclarée. En novembre
        2025, la Commission européenne a proposé de remplacer ces articles par trois catégories de
        produits, dites « transition », « ESG basics » et « durable », dans le cadre d'une réforme
        qui doit encore être discutée par le Parlement européen et le Conseil. Le calendrier
        d'adoption est à vérifier : en pratique, la mention « Article 8 » ou « Article 9 » sur un
        document commercial 2026 peut donc changer de nom prochainement. Notre article{" "}
        <LienArticle slug="sfdr-refonte-et-regles-esma-noms-de-fonds-ce-qui-change">
          sur la refonte de SFDR et les règles de l'ESMA sur les noms de fonds
        </LienArticle>{" "}
        décrit ces évolutions, et{" "}
        <LienArticle slug="sfdr-article-8-ou-9-ce-que-ca-garantit">
          celui sur la portée des Articles 8 et 9
        </LienArticle>{" "}
        ce que ces classifications permettent de conclure aujourd'hui.
      </p>

      <h2>Quels risques et quelles protections en cas de problème ?</h2>
      <p>
        Trois risques se superposent. Le risque de marché d'abord : sur les unités de compte, le
        capital n'est pas garanti et peut être inférieur aux sommes versées. Seul le fonds en euros
        bénéficie d'une garantie de l'assureur, et cette garantie est celle du capital investi, pas
        du rendement futur. Le risque de défaillance de l'assureur ensuite : le{" "}
        <a href="https://www.fgap.fr/" target="_blank" rel="noreferrer">
          Fonds de garantie des assurances de personnes (FGAP)
        </a>{" "}
        intervient dans la limite de 70 000 € par assuré et par compagnie, tous contrats confondus
        chez le même assureur ; ce plafond est porté à 90 000 € pour certaines rentes. Au delà, la
        part excédentaire n'est pas couverte par le fonds de garantie. Le risque de concentration
        enfin : un contrat dont l'essentiel est en fonds thématiques de la transition est plus
        volatil qu'un portefeuille diversifié.
      </p>
      <p>
        À ces risques s'ajoute un point de transmission. L'assurance vie bénéficie d'un régime
        successoral spécifique, avec une clause bénéficiaire que vous rédigez et pouvez modifier.
        Une clause obsolète est une des erreurs les plus coûteuses : un ex-conjoint, un enfant
        décédé non remplacé, un bénéficiaire imprécis. Relire la clause tous les deux ou trois ans
        fait partie de l'entretien d'un contrat, au même titre que les frais.
      </p>

      <h2>Comment choisir entre deux contrats : la méthode en cinq questions</h2>
      <ol>
        <li>
          <strong>Quel est le total des frais annuels, sur un cas réel de ma situation ?</strong>{" "}
          Demandez au distributeur de remplir un tableau comparable pour mon profil et mon montant.
        </li>
        <li>
          <strong>
            Quelle part de mon épargne sera réellement sur des supports labellisés ou Article 9 ?
          </strong>{" "}
          En gestion pilotée, demandez la grille. En gestion libre, comptez les fonds labellisés
          disponibles.
        </li>
        <li>
          <strong>Que finance le fonds en euros ?</strong> Demandez le document de politique
          d'investissement de l'assureur.
        </li>
        <li>
          <strong>Quelle est la solidité de l'assureur ?</strong> Consultez son rapport sur la
          solvabilité et la situation financière, publié chaque année, et rappelez-vous le plafond
          de 70 000 € du fonds de garantie.
        </li>
        <li>
          <strong>Comment sortir ?</strong> Frais de rachat, délai de versement, possibilité de
          transfert vers un autre contrat du même assureur sans perdre l'antériorité fiscale.
        </li>
      </ol>
      <p>
        Pour un questionnaire de durabilité qu'un conseiller doit vous poser et auquel vous devez
        répondre avec précision, lisez{" "}
        <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
          comment répondre au questionnaire de durabilité
        </LienArticle>
        . Et si le doute porte sur le choix de l'enveloppe, regardez la comparaison{" "}
        <LienArticle slug="quelle-enveloppe-investissement-ethique">
          quelle enveloppe pour un investissement éthique
        </LienArticle>
        .
      </p>

      <h2>Et si vous avez déjà un contrat ?</h2>
      <p>
        Une assurance vie existante n'est pas à jeter pour changer de contrat. Le point crucial est
        l'antériorité fiscale : un contrat de plus de 8 ans bénéficie de l'abattement et des taux
        réduits décrits ci-dessus, et un nouveau contrat repart à zéro, même si la date d'ouverture
        fiscale d'un contrat peut être préservée dans certains cas de transfert entre contrats d'un
        même assureur. Avant d'arbitrer, calculez le coût fiscal d'un rachat et comparez-le à
        l'économie de frais. Sur un contrat ancien et bien doté, il vaut parfois mieux rééquilibrer
        l'intérieur du contrat : arbitrer les supports vers des fonds labellisés, sans sortir de
        l'enveloppe, évite de réinitialiser l'horloge fiscale.
      </p>
      <p>
        La même logique vaut pour les versements futurs. Il est possible de garder l'ancien contrat
        pour son antériorité et d'ouvrir un second contrat, plus adapté, pour les nouveaux
        versements. Le plafond de 70 000 € du fonds de garantie, qui s'apprécie par assureur, plaide
        d'ailleurs pour ne pas concentrer tout son patrimoine chez un unique assureur.
      </p>

      <h2>Vos questions sur le coût et la fiscalité d'une assurance vie ISR</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Poser l'addition avant de choisir le logo</h2>
      <p>
        Retenons trois choses. Un contrat responsable se juge à ce qu'il contient, y compris sa
        poche sécurisée, et non à son adjectif. Sur quinze ans, un point de frais annuels en plus
        peut coûter plusieurs dizaines de milliers d'euros sur 100 000 € investis, comme le montre
        ce cas, sans que la dimension responsable y gagne quoi que ce soit. Enfin, la fiscalité
        après 8 ans est favorable, mais elle ne corrige pas un contrat trop cher.
      </p>
      <p>
        Ne pas faire ce calcul a un coût que vous ne verrez pas : il ne figurera sur aucun relevé.
        Il se mesure à la fin, en comparant ce que vous avez touché à ce qu'un contrat plus sobre
        aurait produit.
      </p>
      <p>
        Pour passer à l'action, commencez par demander à chaque distributeur le tableau standardisé
        des frais et la grille de gestion pilotée, puis refaites le calcul ci-dessus avec vos
        chiffres. Notre{" "}
        <LienArticle slug="guide-achat-assurance-vie-isr">guide d'achat</LienArticle> détaille
        ensuite les étapes de souscription et{" "}
        <LienArticle slug="souscrire-assurance-vie-isr-etapes-documents-delais">
          les documents et les délais
        </LienArticle>
        .
      </p>
      <p>
        EXP Capital, mandataire d'intermédiaire d'assurance immatriculé à l'Orias sous le n°
        25005915, accompagne des épargnants dans la comparaison de contrats. Si vous souhaitez faire
        relire deux propositions à partir de vos propres documents, vous pouvez{" "}
        <a href="/contact">prendre rendez-vous</a> ; les conditions d'intervention figurent sur la
        page <a href="/tarifs">tarifs</a>.
      </p>
    </>
  );
}
