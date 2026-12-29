import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "vente-immobiliere-placer-prix-de-vente-facon-responsable",
  title: "Vente immobilière : où placer le prix de vente de façon responsable ?",
  excerpt:
    "Après une vente : ce qu'il reste après impôt et prêt, la garantie des dépôts relevée trois mois, puis la répartition par échéance et vos critères responsables.",
  readingTime: "21 min",
  category: "Conseil",
  date: "2026-12-28",
  tags: [
    "vente immobilière",
    "plus-value immobilière",
    "placer un capital",
    "assurance vie",
    "SCPI",
    "revenus complémentaires",
    "ISR",
  ],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Faut-il payer un impôt quand on vend sa résidence principale ?",
      a: "Non pour la plus-value : la vente de la résidence principale est exonérée, avec ses dépendances. Il doit s'agir de votre habitation habituelle et effective au moment de la vente. Restent à votre charge le remboursement du prêt et les frais liés à la vente.",
    },
    {
      q: "Combien de temps le prix de vente est-il mieux garanti sur un compte bancaire ?",
      a: "Trois mois à compter de l'arrivée de la somme sur le compte. Pour la vente d'un bien d'habitation vous appartenant, la limite de 100 000 € est relevée de 500 000 € supplémentaires, par déposant et par banque. Passé ce délai, seuls les 100 000 € habituels restent couverts.",
    },
    {
      q: "Faut-il rembourser ses autres crédits avec le prix de vente ?",
      a: "Comparez le coût total du crédit, assurance comprise, au rendement net d'un placement sans risque. Si le crédit coûte plus cher, le remboursement est un gain certain. Si son taux est bas et que vous avez peu d'épargne disponible, garder la liquidité a souvent plus de valeur. Lisez d'abord le montant de l'indemnité de remboursement anticipé.",
    },
    {
      q: "Peut-on remplacer un loyer sans toucher au capital ?",
      a: "Personne ne peut le promettre. Un fonds en euros protège le capital mais rapporte un montant qui change chaque année. Les unités de compte et les parts de SCPI peuvent distribuer des revenus et perdre de la valeur. Fixez un retrait annuel prudent, comparez-le au capital une fois par an et baissez-le si le capital recule.",
    },
    {
      q: "La vente augmente-t-elle mon impôt sur la fortune immobilière ?",
      a: "Elle tend à le réduire. L'IFI porte sur le patrimoine immobilier détenu au 1er janvier, au-delà de 1 300 000 € nets. L'argent de la vente placé en titres ou en fonds non immobiliers n'entre pas dans cette base. Les parts de SCPI et les supports immobiliers d'une assurance vie y reviennent.",
    },
    {
      q: "Une assurance vie convient-elle après 70 ans pour placer le prix d'une maison ?",
      a: "Oui pour la disponibilité et la fiscalité des rachats, qui ne dépendent pas de l'âge. La transmission change : les primes versées après 70 ans n'ont qu'un abattement de 30 500 €, partagé entre les bénéficiaires, puis supportent les droits de succession. Le conjoint ou le partenaire de Pacs reste exonéré.",
    },
    {
      q: "Peut-on placer tout le prix de vente de façon responsable ?",
      a: "La part investie sur les marchés, oui, avec des fonds labellisés ou des SCPI dont vous vérifiez les engagements. La réserve sur comptes à terme et le fonds en euros offrent moins de prise : leur politique se lit dans les documents de la banque ou de l'assureur. Le Livret de développement durable et solidaire et les produits solidaires complètent la réserve.",
    },
    {
      q: "Que faire si je n'ai pas encore signé la vente ?",
      a: "Demandez à votre notaire le calcul détaillé de la plus-value, vérifiez la date d'anniversaire de votre acquisition, et signalez avant l'acte toute demande d'exonération, en particulier le remploi dans votre résidence principale. Demandez aussi à votre banque le décompte de remboursement du prêt.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          Calculez d'abord ce qui vous appartient après le prêt, l'impôt et les frais, puis laissez
          la somme sur des comptes garantis le temps de décider. La garantie des dépôts est relevée
          pendant trois mois après la vente d'un logement. Ensuite, gardez une réserve, placez sur
          des supports à capital garanti ce qui servira dans les trois ans, et n'investissez en
          actions ou en SCPI que l'argent dont vous n'aurez pas besoin avant huit ans au moins. Pour
          un capital détenu en direct, l'assurance vie est l'enveloppe que nous regardons en
          premier. La démarche responsable porte sur les supports choisis dans chaque poche : elle
          ne change ni le risque de perte en capital ni l'ordre des décisions.
        </p>
      </div>

      <p>
        Vous venez de vendre un appartement, une maison de famille ou un logement que vous louiez,
        et votre compte affiche plusieurs centaines de milliers d'euros. Vous n'avez jamais géré de
        placements. La banque qui tient le compte l'a remarqué avant vous, et vous propose déjà un
        rendez-vous. Vous voulez savoir où mettre cet argent sans le perdre, et sans qu'il finance
        des activités que vous refusez.
      </p>
      <p>
        Placer de façon responsable consiste à ajouter à vos critères financiers des critères sur ce
        que l'argent finance : des exclusions, des exigences environnementales et sociales, et la
        preuve que le gérant les applique. On parle d'investissement socialement responsable (ISR).
        Ces critères se posent après trois autres sujets : la somme disponible, les dates auxquelles
        vous en aurez besoin et la perte que vous pouvez supporter.
      </p>

      <h2>Combien reste-t-il après la vente d'un bien immobilier ?</h2>
      <p>
        Partez du prix inscrit dans l'acte et retirez le capital restant dû sur le prêt, l'indemnité
        de remboursement anticipé, l'impôt sur la plus-value et les frais à votre charge (agence,
        diagnostics, mainlevée d'hypothèque). Le notaire règle en général la banque et l'impôt sur
        le montant de la vente : la somme virée est alors déjà nette. Demandez-lui le décompte ligne
        par ligne et gardez-le.
      </p>

      <h3>La résidence principale est exonérée</h3>
      <p>
        La plus-value sur votre résidence principale et ses dépendances{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10864"
          target="_blank"
          rel="noreferrer"
        >
          n'est pas imposée
        </a>
        , quels que soient son montant et la durée de détention. Le logement doit être votre
        habitation effective au moment de la vente. Un bien que vous avez quitté et mis en location
        avant de le vendre ne remplit plus cette condition.
      </p>

      <h3>Bien locatif ou résidence secondaire : 19 % et 17,2 %</h3>
      <p>
        La plus-value est la différence entre le prix de vente et le prix d'acquisition. Elle
        supporte{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10864"
          target="_blank"
          rel="noreferrer"
        >
          19 % d'impôt sur le revenu et 17,2 % de prélèvements sociaux
        </a>
        . La hausse des prélèvements sociaux intervenue en 2026 sur une partie des revenus de
        placement ne touche{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2329"
          target="_blank"
          rel="noreferrer"
        >
          pas les plus-values immobilières
        </a>
        .
      </p>
      <p>
        Le prix d'acquisition peut être majoré. Pour les frais d'achat, vous retenez leur montant
        réel ou un forfait de 7,5 % du prix. Pour les travaux, si vous détenez le bien depuis plus
        de cinq ans, un forfait de 15 % est admis{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/265-PGP.html" target="_blank" rel="noreferrer">
          sans avoir à prouver qu'ils ont eu lieu
        </a>
        . Les diagnostics obligatoires et les frais de mainlevée{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/263-PGP.html" target="_blank" rel="noreferrer">
          se déduisent du prix de vente
        </a>
        .
      </p>
      <p>L'impôt diminue ensuite avec la durée de détention, à deux rythmes différents.</p>
      <table>
        <thead>
          <tr>
            <th>Années de détention</th>
            <th>Abattement par an, impôt sur le revenu</th>
            <th>Abattement par an, prélèvements sociaux</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Jusqu'à la 5e</td>
            <td>0 %</td>
            <td>0 %</td>
          </tr>
          <tr>
            <td>De la 6e à la 21e</td>
            <td>6 %</td>
            <td>1,65 %</td>
          </tr>
          <tr>
            <td>22e</td>
            <td>4 %</td>
            <td>1,6 %</td>
          </tr>
          <tr>
            <td>De la 23e à la 30e</td>
            <td>Déjà exonéré</td>
            <td>9 %</td>
          </tr>
          <tr>
            <td>Au-delà de la 30e</td>
            <td>Exonéré</td>
            <td>Exonéré</td>
          </tr>
        </tbody>
      </table>
      <p>
        Quand la plus-value imposable à l'impôt sur le revenu dépasse 50 000 €, une taxe
        supplémentaire de 2 à 6 % s'ajoute. Le seuil{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/8597-PGP.html" target="_blank" rel="noreferrer">
          s'apprécie vendeur par vendeur
        </a>{" "}
        : un couple ou des héritiers en indivision comparent chacun leur quote-part aux 50 000 €. La
        plus-value imposable entre aussi dans le revenu fiscal de référence. Au-delà de 250 000 €
        pour une personne seule et 500 000 € pour un couple, elle peut déclencher la{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F31130"
          target="_blank"
          rel="noreferrer"
        >
          contribution exceptionnelle sur les hauts revenus
        </a>
        , payée avec l'impôt l'année suivante, et la{" "}
        <a
          href="https://bofip.impots.gouv.fr/bofip/15095-PGP.html"
          target="_blank"
          rel="noreferrer"
        >
          contribution différentielle
        </a>
        . Ces montants-là ne sont pas prélevés par le notaire.
      </p>

      <h3>Un bien hérité</h3>
      <p>
        Le prix d'acquisition est la valeur retenue pour les droits de succession, et la durée de
        détention{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/292-PGP.html" target="_blank" rel="noreferrer">
          court à compter du décès
        </a>
        . Une vente rapide à un prix proche de la valeur déclarée dégage donc une plus-value faible.
        Les droits de succession payés sur ce bien peuvent s'ajouter au prix d'acquisition, dans les{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/265-PGP.html" target="_blank" rel="noreferrer">
          conditions fixées par l'administration
        </a>
        . Si la succession elle-même vous occupe encore, les questions propres à un{" "}
        <LienArticle slug="heritage-donation-investir-valeurs">
          capital reçu en héritage ou par donation
        </LienArticle>{" "}
        sont traitées à part.
      </p>

      <h3>Les exonérations à demander avant l'acte</h3>
      <p>
        La première vente d'un logement autre que votre résidence principale peut être exonérée si
        vous n'avez pas été propriétaire de votre résidence principale pendant les quatre années
        précédentes et si vous utilisez le prix pour en acheter ou en construire une dans les deux
        ans. L'exonération se limite à{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/7284-PGP.html" target="_blank" rel="noreferrer">
          la fraction du prix effectivement remployée
        </a>{" "}
        et se demande dans l'acte de vente. D'autres exonérations visent, sous conditions de
        ressources, des retraités ou des personnes invalides : la{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10864"
          target="_blank"
          rel="noreferrer"
        >
          fiche officielle
        </a>{" "}
        en donne les plafonds.
      </p>

      <h3>Meublé, déficit foncier, réduction d'impôt : les rattrapages</h3>
      <p>
        Si vous avez loué en meublé non professionnel, les amortissements déduits sont{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10864"
          target="_blank"
          rel="noreferrer"
        >
          réintégrés dans le calcul de la plus-value
        </a>{" "}
        sous certaines conditions, pour les ventes faites depuis le 15 février 2025. La facture peut
        surprendre un loueur qui n'a rien payé pendant des années. Le{" "}
        <a href="https://www.senat.fr/leg/pjl26-283.html" target="_blank" rel="noreferrer">
          budget 2027
        </a>{" "}
        prévoit en plus, pour certaines cessions de meublé réalisées en 2027, de différer l'impôt
        lorsque tout le prix est réinvesti en neuf mois dans un logement relevant du nouveau régime
        d'amortissement de la location nue. Il a été adopté le 18 décembre 2026 et le{" "}
        <a
          href="https://www.senat.fr/dossier-legislatif/pjlf2027.html"
          target="_blank"
          rel="noreferrer"
        >
          Conseil constitutionnel en est saisi
        </a>
        . Le texte transmis en dernière lecture ne reprend pas la suppression des abattements pour
        durée de détention que le Sénat avait votée en première lecture.
      </p>
      <p>
        Si vous avez imputé un déficit foncier sur votre revenu global, cet avantage est{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1991"
          target="_blank"
          rel="noreferrer"
        >
          remis en cause
        </a>{" "}
        quand le logement cesse d'être loué dans les trois années qui suivent, sauf exceptions
        (licenciement ou invalidité, par exemple). Vérifiez aussi avec le notaire qu'aucun
        engagement de location pris en échange d'une réduction d'impôt ne court encore.
      </p>

      <h3>Le prêt et son indemnité</h3>
      <p>
        Hors exceptions, l'indemnité de remboursement anticipé d'un prêt immobilier{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1669"
          target="_blank"
          rel="noreferrer"
        >
          ne peut dépasser ni six mois d'intérêts ni 3 % du capital restant dû
        </a>
        . Elle n'est pas due quand la vente du logement fait suite à un changement de lieu de
        travail, à une perte d'emploi subie ou à un décès, pour vous ou votre conjoint. Certains
        contrats n'en prévoient aucune, d'autres permettent de la négocier : lisez l'offre de prêt
        avant de demander le décompte.
      </p>

      <h2>Où laisser l'argent de la vente les premières semaines ?</h2>
      <p>
        Sur des comptes et livrets bancaires, sans rien signer d'autre. Vous avez le temps : aucune
        règle fiscale n'oblige à placer le prix d'un logement vendu, hors les remplois cités plus
        haut.
      </p>
      <p>
        En temps normal, la garantie des dépôts couvre{" "}
        <a
          href="https://www.garantiedesdepots.fr/fr/plaquette-explicative-la-protection-de-votre-argent-en-cas-de-defaillance-de-votre-etablissement"
          target="_blank"
          rel="noreferrer"
        >
          100 000 € par client et par établissement
        </a>
        . La vente d'un bien d'habitation vous appartenant ouvre un relèvement temporaire : la
        limite est augmentée de 500 000 € pour les sommes encaissées moins de trois mois avant la
        défaillance de la banque, soit jusqu'à 600 000 € au total pour un déposant. L'
        <a
          href="https://www.garantiedesdepots.fr/sites/default/files/les_arretes_du_27.10.15_et_du_18.02.19.pdf"
          target="_blank"
          rel="noreferrer"
        >
          arrêté qui l'organise
        </a>{" "}
        compte les trois mois à partir du jour où la somme est portée au crédit du compte.
        L'indemnisation au-delà de 100 000 € se réclame par écrit, justificatifs à l'appui.
      </p>
      <p>
        Trois limites sont à connaître. Le relèvement vise les logements : le prix d'un local
        commercial, d'un terrain ou d'un parking vendu seul peut ne pas en relever, demandez
        confirmation au fonds de garantie. Si le vendeur est une SCI, le compte appartient à la
        société et non à vous : ne tenez pas la couverture pour acquise. Deux comptes dans la même
        banque partagent le même plafond, y compris sous deux enseignes d'un même établissement.
      </p>
      <p>
        Mettez l'acte de vente et le relevé montrant l'arrivée des fonds dans un dossier, et notez
        sur votre agenda la date située trois mois plus tard. À cette date, l'argent doit être soit
        réparti entre plusieurs banques, soit placé.
      </p>
      <table>
        <thead>
          <tr>
            <th>Lieu d'attente</th>
            <th>Ce qu'il apporte</th>
            <th>Sa limite</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Compte courant</td>
            <td>Disponible immédiatement</td>
            <td>Ne rapporte en général rien</td>
          </tr>
          <tr>
            <td>Livret A et LDDS</td>
            <td>Disponibles, exonérés d'impôt, 1,7 % pour le livret A fin 2026</td>
            <td>22 950 € et 12 000 € de versements par personne</td>
          </tr>
          <tr>
            <td>Compte à terme</td>
            <td>Taux connu à l'avance pour une durée choisie</td>
            <td>Sortie anticipée selon le contrat, intérêts imposés</td>
          </tr>
          <tr>
            <td>Fonds monétaire</td>
            <td>Suit les taux à court terme, disponible</td>
            <td>Pas de garantie des dépôts, capital non garanti</td>
          </tr>
        </tbody>
      </table>
      <p>
        Les plafonds et le taux figurent sur les fiches du{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2365"
          target="_blank"
          rel="noreferrer"
        >
          livret A
        </a>{" "}
        et du{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2368"
          target="_blank"
          rel="noreferrer"
        >
          LDDS
        </a>
        . Le taux du livret A est révisé en cours d'année. Ces livrets ne couvrent qu'une petite
        partie d'un prix de vente, le reste va sur des comptes à terme de durées courtes.
      </p>

      <h2>Quelles questions trancher avant de placer le prix de vente ?</h2>
      <h3>Allez-vous racheter un logement, et quand ?</h3>
      <p>
        L'argent d'un rachat prévu dans les trois ans ne va ni en actions ni en SCPI. Une baisse de
        20 % six mois avant de signer un compromis réduirait votre apport d'autant, et des parts de
        SCPI peuvent mettre des mois à se revendre. Comptes à terme, et fonds en euros si les
        conditions de retrait le permettent, conviennent à cette poche. Ajoutez les frais d'achat au
        budget.
      </p>
      <h3>Avez-vous besoin d'un revenu, et de quel montant ?</h3>
      <p>
        Chiffrez-le en euros nets par mois. Un vendeur qui percevait un loyer a tendance à raisonner
        sur le loyer brut, alors que la somme qui lui restait après charges, taxe foncière, travaux,
        vacance et impôt était bien plus faible. C'est ce montant net qu'il faut remplacer. Si vous
        n'avez besoin de rien avant dix ans, la question des revenus disparaît et le choix des
        supports s'élargit.
      </p>
      <h3>Voulez-vous transmettre, à qui et quand ?</h3>
      <p>
        Une somme destinée à vos enfants dans vingt ans, à votre conjoint à votre décès ou à une
        donation l'an prochain ne se loge pas au même endroit. Votre âge compte : la limite des 70
        ans change la fiscalité de l'assurance vie au décès et la déduction du PER. Le régime
        matrimonial aussi : vérifiez avec le notaire si le prix vous est propre ou commun, surtout
        pour un bien hérité, et faites constater son origine s'il doit rester propre.
      </p>
      <p>
        Posez ces réponses sur une feuille, en quatre lignes : réserve, projets datés, revenu
        recherché, transmission. Nous appelons cela la feuille des échéances. Chaque ligne porte un
        montant et une date, et le total doit égaler ce qui est sur le compte.
      </p>
      <ol>
        <li>Sortir les impôts non encore prélevés et les crédits à solder.</li>
        <li>Fixer la réserve, en mois de dépenses.</li>
        <li>Inscrire chaque projet avec son année.</li>
        <li>Traduire le besoin de revenu en montant annuel net.</li>
        <li>Répartir le solde, puis seulement choisir les contrats et les fonds.</li>
      </ol>

      <h2>Comment répartir le capital selon l'horizon ?</h2>
      <p>
        En trois poches, définies par la date à laquelle vous reprendrez l'argent. Leur taille
        dépend de vos réponses, et une poche peut être vide.
      </p>
      <h3>La réserve</h3>
      <p>
        Elle couvre les imprévus et le train de vie si un revenu s'interrompt. Nous la comptons
        d'habitude entre six mois et un an de dépenses, davantage pour un indépendant ou un retraité
        qui vivait en partie de ses loyers. Elle reste en livrets et en comptes à terme que l'on
        peut rompre.
      </p>
      <h3>Le moyen terme, de trois à huit ans</h3>
      <p>
        Le fonds en euros d'une assurance vie en forme la base : le capital y est garanti par
        l'assureur, aux conditions du contrat, et le rendement varie d'une année à l'autre. Des
        fonds obligataires peuvent le compléter. Ils baissent quand les taux montent ou quand un
        émetteur fait défaut : leur indicateur de risque, noté de 1 à 7 dans le document
        d'informations clés, donne un premier repère.
      </p>
      <h3>Le long terme, au-delà de huit ans</h3>
      <p>
        Fonds d'actions, fonds diversifiés et immobilier collectif ont leur place ici. Leur valeur
        peut baisser fortement et le rester plusieurs années. La bonne taille de cette poche se
        teste en euros : si vous y mettez 150 000 €, imaginez le relevé à 105 000 € après une
        mauvaise année. Si vous vendriez, réduisez la poche.
      </p>

      <h2>Assurance vie, SCPI, PER ou compte-titres : que choisir après un bien locatif ?</h2>
      <p>
        L'assurance vie pour le gros du capital dans la plupart des cas, les autres enveloppes pour
        un besoin précis. Un bailleur qui vend change de nature de revenu : il recevait des loyers
        imposés chaque année, il peut désormais choisir quand il retire de l'argent, et donc quand
        il paie l'impôt.
      </p>
      <h3>L'assurance vie</h3>
      <p>
        Vous retirez quand vous voulez, par rachat, et seule la part de gains contenue dans le
        retrait est imposée. Après huit ans, ces gains profitent d'un{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          abattement annuel de 4 600 €, 9 200 € pour un couple
        </a>
        , puis d'un taux de 7,5 % dans la limite de 150 000 € de primes versées, 12,8 % au-delà. Les
        prélèvements sociaux restent à 17,2 %. Au décès, les primes versées avant 70 ans ouvrent un
        abattement de 152 500 € par bénéficiaire. Après 70 ans, il n'est plus que de 30 500 € au
        total.
      </p>
      <p>
        Ouvrir le contrat tôt fait courir le délai de huit ans, même avec une partie seulement du
        capital. Le contrat n'est pas couvert par la garantie des dépôts. En cas de défaillance de
        l'assureur, le fonds de garantie des assurances de personnes intervient{" "}
        <a
          href="https://www.economie.gouv.fr/facileco/garantie-des-depots-et-des-titres"
          target="_blank"
          rel="noreferrer"
        >
          jusqu'à 70 000 € par assuré et par compagnie
        </a>
        , ce qui justifie de répartir une grosse somme entre deux assureurs ou plus. Les critères
        pour comparer les contrats sont détaillés dans notre{" "}
        <LienArticle slug="guide-achat-assurance-vie-isr">
          guide d'achat de l'assurance vie ISR
        </LienArticle>
        .
      </p>
      <h3>La SCPI en direct</h3>
      <p>
        Une société civile de placement immobilier détient des immeubles et reverse les loyers à ses
        associés. Elle attire le bailleur fatigué : plus de locataire à gérer, plusieurs immeubles
        au lieu d'un. L'
        <a
          href="https://www.amf-france.org/sites/institutionnel/files/private/2023-12/2023_investir_dans_une_scpi.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Autorité des marchés financiers
        </a>{" "}
        indique des frais d'entrée de 5 à 12 %, des frais de gestion de 8 à 10 % des revenus, une
        revente qui peut prendre des semaines ou des mois, et un placement à envisager sur dix à
        vingt ans au moins. Ni le capital ni les revenus ne sont garantis.
      </p>
      <p>
        En direct, les loyers restent des revenus fonciers : barème de l'impôt et prélèvements
        sociaux de 17,2 %. À 30 % de tranche marginale, le prélèvement approche la moitié, comme sur
        votre ancien logement. Le calcul après frais et impôts est mené dans notre article sur le{" "}
        <LienArticle slug="scpi-isr-rendement-net-reel-apres-frais-et-impots">
          rendement net réel des SCPI ISR
        </LienArticle>
        .
      </p>
      <h3>La SCPI dans une assurance vie</h3>
      <p>
        Les revenus restent dans le contrat et ne sont imposés qu'au rachat, sous le régime de
        l'assurance vie. En contrepartie, les frais annuels du contrat s'ajoutent, le choix se
        limite aux SCPI référencées par l'assureur et certains contrats ne reversent qu'une partie
        des loyers. Demandez le taux de reversement et les frais d'entrée appliqués dans le contrat,
        qui diffèrent souvent de ceux d'un achat direct.
      </p>
      <h3>Le plan d'épargne retraite (PER)</h3>
      <p>
        Il n'a d'intérêt que si vos revenus d'activité ou de pension restent fortement imposés. La
        plus-value de votre vente est taxée à taux fixe : un versement sur un PER ne la réduit pas.
        Elle ne relève pas non plus votre{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          plafond de déduction
        </a>
        , calculé sur 10 % des revenus d'activité, avec un minimum pour ceux qui en ont peu ou pas.
        Les versements faits après 70 ans ne sont plus déductibles depuis 2026.
      </p>
      <p>
        L'argent est bloqué jusqu'à la retraite, hors cas de sortie prévus par la loi, et les sommes
        déduites sont imposées à la sortie. Sans vos anciens loyers, votre tranche d'imposition
        baissera peut-être : refaites le calcul avec le revenu de l'année prochaine. Le{" "}
        <LienArticle slug="guide-achat-per-isr">guide d'achat du PER ISR</LienArticle> compare les
        gammes responsables.
      </p>
      <h3>Le compte-titres et le PEA</h3>
      <p>
        Le compte-titres donne accès à tous les fonds et titres cotés, sans plafond. Les dividendes,
        intérêts et plus-values supportent en principe le prélèvement forfaitaire de{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2329"
          target="_blank"
          rel="noreferrer"
        >
          12,8 % d'impôt et 18,6 % de prélèvements sociaux
        </a>
        , soit 31,4 %, avec une option possible pour le barème. Il sert quand le fonds que vous
        voulez n'est pas proposé ailleurs. Le PEA, plafonné et tourné vers les actions européennes,
        peut recevoir une partie de la poche longue si vous acceptez de suivre ce type de placement.
      </p>

      <h2>Peut-on remplacer un loyer par des revenus de placements ?</h2>
      <p>
        En partie ou en totalité selon le capital et le loyer net, mais aucun placement ne reproduit
        un loyer à l'identique. Un bail fixe un montant. Un placement donne soit un rendement faible
        avec un capital protégé, soit une espérance plus élevée avec des années de baisse.
      </p>
      <p>
        Deux façons de se verser un revenu existent. La première consiste à percevoir ce que le
        placement distribue (loyers de SCPI, dividendes, coupons), et le montant varie. La seconde
        consiste à programmer des rachats d'un montant fixe sur une assurance vie : le revenu est
        régulier, et le capital baisse les années où les rachats dépassent les gains.
      </p>
      <table>
        <thead>
          <tr>
            <th>Source de revenu</th>
            <th>Ce qui est imposé</th>
            <th>Régularité</th>
            <th>Principal risque</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Location nue en direct</td>
            <td>Loyers moins charges, au barème, plus 17,2 %</td>
            <td>Bonne tant que le locataire paie et reste</td>
            <td>Vacance, impayés, travaux, un seul bien</td>
          </tr>
          <tr>
            <td>SCPI en direct</td>
            <td>Revenus fonciers au barème, plus 17,2 %</td>
            <td>Variable selon les loyers encaissés</td>
            <td>Baisse du prix de part, revente lente</td>
          </tr>
          <tr>
            <td>Rachats en assurance vie</td>
            <td>La seule part de gains de chaque retrait</td>
            <td>Montant choisi par vous</td>
            <td>Capital entamé, baisse des unités de compte</td>
          </tr>
          <tr>
            <td>Compte-titres</td>
            <td>Revenus et plus-values, 31,4 % en principe</td>
            <td>Variable ou à organiser soi-même</td>
            <td>Baisse des marchés</td>
          </tr>
          <tr>
            <td>Comptes à terme</td>
            <td>Intérêts, 31,4 % en principe</td>
            <td>Connue jusqu'à l'échéance</td>
            <td>Taux plus bas au renouvellement</td>
          </tr>
        </tbody>
      </table>
      <p>
        Pour les revenus des SCPI investies à l'étranger, la fiscalité suit des conventions propres
        à chaque pays. Quel que soit le support, nous conseillons de partir d'un retrait modeste, de
        l'ordre de 2 à 3 % du capital par an, et de le revoir chaque année. C'est un repère de
        prudence de notre part, pas une règle : un horizon court ou un capital que vous acceptez de
        consommer permettent davantage. L'inflation réduit aussi le pouvoir d'achat d'un retrait
        fixe.
      </p>

      <h2>Faut-il investir le prix de vente en une fois ou par étapes ?</h2>
      <p>
        La réserve et le fonds en euros peuvent être placés tout de suite. Pour la part en actions,
        le versement unique est en moyenne le plus favorable si le placement rapporte plus que le
        support d'attente, et un étalement sur six à douze mois limite le regret d'avoir tout acheté
        avant une baisse. Si c'est votre premier investissement, nous penchons pour l'étalement à
        dates fixées d'avance. La méthode et ses coûts sont détaillés dans{" "}
        <LienArticle slug="investir-capital-en-une-fois-ou-progressivement">
          investir un capital en une fois ou progressivement
        </LienArticle>
        .
      </p>

      <h2>Qu'est-ce qu'un placement responsable change après une vente ?</h2>
      <p>
        Il change le choix des supports et le travail de vérification. La fiscalité, les horizons et
        les garanties restent les mêmes : un fonds d'actions labellisé baisse avec les marchés comme
        un autre, et une SCPI labellisée garde ses frais d'entrée et son délai de revente.
      </p>
      <p>
        En assurance vie, la loi impose un{" "}
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049720147"
          target="_blank"
          rel="noreferrer"
        >
          minimum de supports labellisés et solidaires
        </a>{" "}
        dans les contrats en unités de compte. Un minimum ne suffit pas pour bâtir une poche de
        plusieurs dizaines de milliers d'euros. Comptez dans la liste du contrat les fonds
        d'actions, d'obligations et immobiliers qui respectent vos exclusions. S'il n'y en a qu'un
        par catégorie, vous confierez une grosse somme à un seul gérant.
      </p>
      <p>
        Vérifiez ensuite fonds par fonds. Un label atteste d'une méthode contrôlée par un tiers, et{" "}
        <LienArticle slug="label-isr-que-garantit-il-vraiment">
          ses limites méritent d'être connues
        </LienArticle>
        . L'inventaire du portefeuille montre les entreprises détenues : c'est là que vous découvrez
        si une exclusion à laquelle vous tenez est appliquée. Écrivez ces exclusions avant le
        premier rendez-vous. Elles serviront aussi à répondre au{" "}
        <LienArticle slug="questionnaire-durabilite-assurance-vie-comment-repondre">
          questionnaire de préférences de durabilité
        </LienArticle>{" "}
        qui vous sera soumis.
      </p>
      <p>
        L'immobilier pose un cas particulier. Vous connaissiez l'état de votre ancien logement, sa
        facture d'énergie et ses travaux à venir. Demandez à une SCPI les mêmes informations sur son
        parc : consommation, travaux budgétés, calendrier. La poche de réserve et le fonds en euros
        offrent le moins de prise, et il faut l'accepter ou réduire leur taille en connaissance du
        risque.
      </p>

      <h2>Cas chiffré : un appartement loué vendu 390 000 €</h2>
      <p>
        Exemple pédagogique, avec des hypothèses inventées pour le calcul. Une personne seule, 58
        ans, imposée dans la tranche à 30 %, a acheté 200 000 € en mars 2012 un appartement qu'elle
        loue nu. Elle le vend 390 000 € en décembre 2026, soit après quatorze années complètes. Elle
        paie 1 000 € de diagnostics, doit encore 60 000 € à la banque sur un prêt à 1,8 %, et
        retient les forfaits de frais et de travaux. Les frais d'agence sont à la charge de
        l'acheteur et il n'y a pas d'hypothèque à lever.
      </p>
      <table>
        <thead>
          <tr>
            <th>Poste</th>
            <th>Calcul</th>
            <th>Montant</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Prix de vente net des diagnostics</td>
            <td>390 000 − 1 000</td>
            <td>389 000 €</td>
          </tr>
          <tr>
            <td>Prix d'acquisition majoré</td>
            <td>200 000 + 7,5 % + 15 %</td>
            <td>245 000 €</td>
          </tr>
          <tr>
            <td>Plus-value brute</td>
            <td>389 000 − 245 000</td>
            <td>144 000 €</td>
          </tr>
          <tr>
            <td>Impôt sur le revenu</td>
            <td>abattement de 54 %, puis 19 % de 66 240 €</td>
            <td>12 586 €</td>
          </tr>
          <tr>
            <td>Prélèvements sociaux</td>
            <td>abattement de 14,85 %, puis 17,2 % de 122 616 €</td>
            <td>21 090 €</td>
          </tr>
          <tr>
            <td>Taxe sur la plus-value élevée</td>
            <td>2 % de 66 240 €</td>
            <td>1 325 €</td>
          </tr>
          <tr>
            <td>Prêt et indemnité</td>
            <td>60 000 € + six mois d'intérêts (540 €)</td>
            <td>60 540 €</td>
          </tr>
          <tr>
            <td>Somme disponible</td>
            <td>390 000 − 1 000 − 35 001 − 60 540</td>
            <td>environ 293 000 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Une signature après mars 2027 ajouterait une année de détention et réduirait l'impôt total
        d'environ 2 300 €. Regardez toujours la date anniversaire de votre achat avant de fixer
        celle de l'acte, sans perdre un acheteur pour autant. Sur une résidence principale, ces 35
        000 € d'impôt n'auraient pas été dus.
      </p>
      <p>
        L'appartement rapportait 14 400 € de loyers par an, avec 3 400 € de charges, taxe foncière
        et entretien non récupérables. Après impôt et prélèvements sur 11 000 € (30 % et 17,2 %), il
        restait environ 5 800 € par an, hors intérêts et mensualités du prêt. La personne fixe son
        objectif à 6 000 €.
      </p>
      <p>
        Sa feuille des échéances donne 25 000 € de réserve, 68 000 € pour des travaux chez elle et
        un changement de voiture entre trois et huit ans, et 200 000 € à long terme. Les deux
        dernières poches, 268 000 €, vont en assurance vie, et les 6 000 € annuels sont prélevés par
        rachats. Voici le capital restant après dix ans, avant les dépenses prévues pour les travaux
        et la voiture, selon un rendement moyen supposé, net de frais et avant impôt sur les
        rachats.
      </p>
      <table>
        <thead>
          <tr>
            <th>Hypothèse sur les 268 000 €</th>
            <th>Retraits cumulés</th>
            <th>Capital après dix ans</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>0 % par an</td>
            <td>60 000 €</td>
            <td>208 000 €</td>
          </tr>
          <tr>
            <td>1 % par an</td>
            <td>60 000 €</td>
            <td>environ 233 000 €</td>
          </tr>
          <tr>
            <td>3 % par an</td>
            <td>60 000 €</td>
            <td>environ 291 000 €</td>
          </tr>
          <tr>
            <td>Chute de 15 % de la poche longue au départ, puis 3 % par an</td>
            <td>60 000 €</td>
            <td>environ 251 000 €</td>
          </tr>
        </tbody>
      </table>
      <p>
        Ces rendements sont des hypothèses illustratives, pas des prévisions : les performances
        passées ne préjugent pas des performances futures, et les unités de compte présentent un
        risque de perte en capital. La dernière ligne montre le poids d'une mauvaise première année
        : 40 000 € d'écart à l'arrivée avec le même rendement ensuite.
      </p>
      <p>
        La fiscalité des premiers retraits est faible. Avec 3 % de gain la première année, un rachat
        de 6 000 € contient environ 175 € de gains, soit une cinquantaine d'euros d'impôt et de
        prélèvements, contre près de 5 200 € par an sur les loyers. L'écart vient surtout de ce que
        le rachat rend votre propre capital, et la part imposable augmente avec les années. Pour vos
        chiffres, notre <a href="/outils/simulateur">simulateur de projection</a> intègre frais et
        fiscalité et fournit des pistes.
      </p>

      <h2>Quelles erreurs voit-on le plus souvent après une vente ?</h2>
      <p>
        La plus fréquente est de signer dans les jours qui suivent un contrat proposé par la banque
        qui a reçu les fonds, sans avoir lu ses frais ni la liste des supports. Comparez au moins
        deux propositions écrites. Sur 290 000 €, un écart de frais de 0,5 point par an représente 1
        450 € la première année. Demandez à chaque interlocuteur comment il est rémunéré : notre
        grille est sur <a href="/tarifs">la page tarifs</a>.
      </p>
      <p>
        L'erreur inverse coûte aussi : laisser la somme entière sur un compte courant pendant deux
        ans, au-delà de la garantie après le troisième mois, pendant que l'inflation l'entame.
      </p>
      <p>
        On voit également des vendeurs qui réinvestissent tout en SCPI pour retrouver « de la pierre
        », puis ont besoin d'argent trois ans plus tard. D'autres oublient la contribution sur les
        hauts revenus due l'année suivante, ou l'effet d'un revenu fiscal de référence gonflé sur
        les aides soumises à conditions de ressources. La clause bénéficiaire standard, enfin, est
        souvent laissée telle quelle alors que la situation de famille a changé.
      </p>

      <h2>Quel placement pour quelle échéance ?</h2>
      <table>
        <thead>
          <tr>
            <th>Échéance</th>
            <th>Supports à regarder</th>
            <th>À écarter</th>
            <th>Ce que la démarche responsable permet</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Les trois premiers mois</td>
            <td>Comptes, livrets, comptes à terme courts</td>
            <td>Tout engagement long signé dans l'urgence</td>
            <td>Peu : LDDS et produits solidaires</td>
          </tr>
          <tr>
            <td>Réserve</td>
            <td>Livret A, LDDS, compte à terme qu'on peut rompre</td>
            <td>Actions, SCPI, PER</td>
            <td>Lire la politique de la banque</td>
          </tr>
          <tr>
            <td>Moins de trois ans</td>
            <td>Comptes à terme, fonds en euros sous conditions</td>
            <td>Actions, SCPI</td>
            <td>Lire la politique de l'assureur</td>
          </tr>
          <tr>
            <td>De trois à huit ans</td>
            <td>Fonds en euros, part mesurée de fonds obligataires</td>
            <td>Une forte part d'actions, SCPI</td>
            <td>Fonds obligataires labellisés ou à impact environnemental</td>
          </tr>
          <tr>
            <td>Au-delà de huit ans</td>
            <td>Assurance vie en unités de compte, SCPI, PEA, compte-titres, PER</td>
            <td>Un seul fonds ou un seul gérant</td>
            <td>Choix le plus large : labels, exclusions, inventaires</td>
          </tr>
        </tbody>
      </table>
      <p>
        Pour des ordres de grandeur sans le contexte d'une vente, voyez{" "}
        <LienArticle slug="ou-placer-argent-facon-ethique-montant">
          où placer un capital de façon éthique selon son montant
        </LienArticle>
        . Si ce que vous avez vendu est une société, l'impôt et les enveloppes diffèrent : lisez{" "}
        <LienArticle slug="vente-entreprise-placer-produit-de-cession-facon-responsable">
          placer le produit d'une cession d'entreprise
        </LienArticle>
        . Et si vous gardez d'autres biens, vérifiez votre situation au regard de l'
        <LienArticle slug="ifi-impot-fortune-immobiliere-scpi-assurance-vie-placements">
          impôt sur la fortune immobilière
        </LienArticle>
        .
      </p>

      <h2>Vos questions sur le placement du prix d'une vente immobilière</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Commencez par le décompte du notaire et une date</h2>
      <p>
        Vous n'avez pas à choisir un placement cette semaine. Vous avez besoin du décompte du
        notaire, de la date située trois mois après l'arrivée des fonds et de la feuille des
        échéances. Avec ces trois documents, la répartition se déduit en grande partie, et le choix
        des supports responsables porte sur une somme et une durée connues. Sans eux, l'argent reste
        sur un compte peu rémunéré, mal couvert après le troisième mois, ou part dans le premier
        contrat présenté.
      </p>
      <p>
        Pour situer ce que vous acceptez de voir baisser, faites le{" "}
        <a href="/outils/profil-investisseur">test de profil investisseur</a>, qui donne des pistes.
        Comparez ensuite les frais de chaque proposition avec la{" "}
        <a href="/tarifs">grille publiée</a>, ligne par ligne.
      </p>
      <p>
        Nous sommes deux conseillers au sein d'EXP Capital. Vous pouvez{" "}
        <a href="/cgp-investissement-responsable">échanger avec l'un de nous</a>, avec votre feuille
        des échéances et vos exclusions ; le premier échange est offert et sans engagement. Pour le
        calcul de la plus-value et le régime matrimonial, votre notaire reste l'interlocuteur.
      </p>
      <p>
        <em>
          Règles et taux vérifiés au 28 décembre 2026, avant la promulgation du budget 2027. Les
          supports en unités de compte, les titres et les parts de SCPI présentent un risque de
          perte en capital.
        </em>
      </p>
    </>
  );
}
