import type { ArticleMeta } from "../article-types";
import { FaqArticle } from "./faq";
import { LienArticle } from "./lien";

export const meta: ArticleMeta = {
  slug: "changer-assurance-vie-bancaire-transfert-rachat-anteriorite-fiscale",
  title: "Assurance vie à la banque : transférer ou racheter pour investir responsable ?",
  excerpt:
    "Aucun transfert vers un autre assureur. Arbitrer ou transformer chez le même conserve l'antériorité ; racheter la fait perdre. Voici ce que cela coûte.",
  readingTime: "20 min",
  category: "Enveloppes",
  date: "2026-12-28",
  tags: ["assurance vie", "antériorité fiscale", "rachat", "transfert", "loi Pacte", "ISR"],
  author: "Sébastien Petrisot",
  faq: [
    {
      q: "Puis-je transférer mon assurance vie bancaire chez un autre assureur ?",
      a: "Non, pas en conservant son antériorité fiscale. La loi réserve la transformation sans conséquence fiscale aux contrats de la même entreprise d'assurance. Pour changer d'assureur, il faut racheter le contrat, payer l'impôt sur les gains, puis en ouvrir un autre qui démarre son propre délai de huit ans.",
    },
    {
      q: "Puis-je changer de banque sans toucher à mon assurance vie ?",
      a: "Oui. Le contrat vous lie à un assureur, dont le nom figure sur vos conditions particulières. Fermer un compte courant ne met pas fin au contrat d'assurance vie. Vérifiez seulement d'où partent vos versements programmés et si le contrat est nanti en garantie d'un prêt.",
    },
    {
      q: "Que devient mon antériorité après un rachat partiel ?",
      a: "Elle reste entière pour la somme laissée sur le contrat. La date d'ouverture ne change pas, et vos versements restants sont réduits de la part de capital que vous avez récupérée. Seul le rachat total ferme le contrat.",
    },
    {
      q: "La transformation d'un contrat chez le même assureur est-elle un droit ?",
      a: "La loi la rend neutre fiscalement et impose à l'assureur de vous informer chaque année de sa possibilité et de ses conditions. Elle ne l'oblige pas à ouvrir tous ses contrats à cette opération. Demandez par écrit la liste des contrats de destination.",
    },
    {
      q: "Faut-il attendre les huit ans avant de racheter ?",
      a: "Si l'échéance est proche, oui dans la plupart des cas : avant huit ans, les gains des versements faits depuis le 27 septembre 2017 sont taxés à 12,8 % sans abattement annuel. Après l'anniversaire, l'abattement s'ouvre et le taux peut tomber à 7,5 % : chiffrez l'impôt aux deux dates et comparez l'économie à l'écart de frais pendant l'attente.",
    },
    {
      q: "Un fonds en euros ancien peut-il justifier de garder le contrat ?",
      a: "Oui, s'il comporte un taux minimum garanti encore supérieur à ce que proposent les contrats ouverts aujourd'hui. Ce taux figure dans les conditions du contrat. La garantie disparaît sur les sommes que vous sortez du fonds, par rachat ou parfois par arbitrage.",
    },
    {
      q: "J'ai plus de 70 ans : puis-je encore changer de contrat ?",
      a: "Une transformation chez le même assureur ne fait pas passer vos anciens versements sous le régime des plus de 70 ans. Un rachat suivi d'un nouveau versement le fait : la somme reversée ne profite plus que d'un abattement de 30 500 €, partagé entre tous les bénéficiaires.",
    },
  ],
};

export function Corps() {
  return (
    <>
      <div className="callout callout-grenat">
        <p>
          Une assurance vie ne se transfère pas d'un assureur à un autre. Vous pouvez la rendre plus
          responsable sans perdre son antériorité fiscale de deux façons : arbitrer vers les
          supports que le contrat référence déjà, ou le faire transformer en un autre contrat du
          même assureur. Si aucune des deux ne convient, il faut racheter, en une fois ou par
          tranches annuelles. Sur un contrat de plus de huit ans, l'impôt est souvent plus faible
          qu'on ne le craint ; la transmission après 70 ans peut en revanche coûter cher.
        </p>
      </div>

      <p>
        Votre contrat a été ouvert au guichet il y a dix ou quinze ans. Une partie dort sur le fonds
        en euros, le reste sur des fonds maison que vous n'avez pas choisis. Chaque versement
        supporte des frais, et la liste des supports responsables tient en quelques lignes, quand
        elle existe. Vous envisagez de partir, puis vous pensez aux huit ans « acquis » et vous ne
        faites rien.
      </p>
      <p>
        Les règles ci-dessous sont celles en vigueur au 28 décembre 2026 pour un résident fiscal
        français titulaire d'un contrat individuel. La{" "}
        <a
          href="https://www.assemblee-nationale.fr/dyn/17/dossiers/PLF_2027"
          target="_blank"
          rel="noreferrer"
        >
          loi de finances pour 2027
        </a>
        , adoptée le 18 décembre, était encore soumise au Conseil constitutionnel : vérifiez son
        texte définitif avant une opération importante.
      </p>

      <h2>Que recouvre l'antériorité fiscale d'une assurance vie ?</h2>
      <p>
        L'antériorité fiscale est l'âge que l'administration reconnaît à votre contrat. Il se compte
        depuis son ouverture, et non depuis chaque versement. Un euro versé hier sur un contrat de
        2012 est retiré avec l'ancienneté d'un contrat de quatorze ans.
      </p>
      <p>
        Passé huit ans, les gains compris dans vos rachats profitent d'un{" "}
        <strong>abattement annuel</strong> d'impôt sur le revenu de 4 600 € pour une personne seule
        et de 9 200 € pour un couple soumis à imposition commune, tous contrats réunis. Au-delà,
        pour les versements faits depuis le 27 septembre 2017, le taux est de 7,5 % tant que
        l'ensemble de vos versements non remboursés ne dépasse pas 150 000 €, et de 12,8 % sur la
        fraction correspondant à l'excédent. Avant huit ans, il n'y a pas d'abattement et le taux
        est de 12,8 %. Vous pouvez dans tous les cas opter pour le barème de l'impôt sur le revenu (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr, imposition des rachats
        </a>
        ).
      </p>
      <p>
        La date de chaque versement compte aussi. Les gains des sommes versées avant le 27 septembre
        2017 suivent le barème, sauf si vous demandez au moment du rachat un prélèvement forfaitaire
        libératoire : 35 % avant quatre ans, 15 % de quatre à huit ans, 7,5 % après (
        <a href="https://bofip.impots.gouv.fr/bofip/9312-PGP.html" target="_blank" rel="noreferrer">
          BOFiP, prélèvement libératoire
        </a>
        ). Un contrat ancien alimenté au fil des années contient donc deux compartiments fiscaux, et
        parfois trois s'il a été ouvert avant 1998. Un rachat puise dans chacun à proportion.
      </p>
      <h3>Ce que les huit ans ne changent pas</h3>
      <p>
        Les prélèvements sociaux de 17,2 % restent dus sur les gains, sans abattement, quel que soit
        l'âge du contrat (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2329"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr, prélèvements sociaux
        </a>
        ). Sur le fonds en euros, l'assureur les a déjà retenus chaque année ; sur les unités de
        compte, il les prélève au rachat.
      </p>
      <p>
        La fiscalité au décès obéit à une autre horloge : votre âge au jour de chaque versement. Un
        contrat de vingt ans alimenté après 70 ans ne donne aucun avantage successoral
        supplémentaire sur ces sommes. L'ancienneté ne dit rien non plus de la qualité du contrat,
        de ses frais ni de ce qu'il finance. Le détail des taux et des abattements est dans notre
        article sur la{" "}
        <LienArticle slug="fiscalite-assurance-vie-rachat-abattement-succession">
          fiscalité du rachat et de la succession
        </LienArticle>
        .
      </p>

      <h2>Peut-on transférer une assurance vie de sa banque vers un autre assureur ?</h2>
      <p>
        Non. Ni votre banque ni le nouvel assureur ne peuvent déplacer le contrat en gardant sa
        date. Le{" "}
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
          target="_blank"
          rel="noreferrer"
        >
          plan d'épargne retraite
        </a>{" "}
        et le PEA se transfèrent ; l'assurance vie n'a pas d'équivalent.
      </p>
      <p>
        La seule opération neutre est la <strong>transformation</strong> auprès de la même
        entreprise d'assurance, élargie par la loi Pacte de 2019. La{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/9312-PGP.html" target="_blank" rel="noreferrer">
          doctrine fiscale
        </a>{" "}
        (paragraphes 335 à 380) précise qu'un contrat ne se transforme « qu'auprès du même organisme
        assureur », en un contrat de même nature, totalement ou partiellement. Le nouveau contrat
        est réputé souscrit à la date du premier versement sur l'ancien, pour les rachats comme pour
        le décès.
      </p>
      <p>
        La banque qui vous a vendu le contrat en est le distributeur. L'assureur est une société
        distincte, souvent une filiale du même groupe, dont le nom figure sur vos conditions
        particulières. La règle porte sur lui. Si un courtier ou un autre réseau distribue des
        contrats du même assureur, la question d'une transformation peut lui être posée, mais
        l'assureur reste libre de la refuser.
      </p>

      <h2>Quelles sont les quatre voies pour sortir d'un contrat mal adapté ?</h2>
      <p>
        Elles vont de la moins à la plus irréversible. Les deux premières gardent la date du
        contrat. La troisième la garde sur ce qui reste, la quatrième la supprime.
      </p>
      <table>
        <thead>
          <tr>
            <th>Voie</th>
            <th>Antériorité</th>
            <th>Impôt sur le moment</th>
            <th>Frais à vérifier</th>
            <th>Elle convient si</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Arbitrer dans le contrat</td>
            <td>Conservée</td>
            <td>Aucun</td>
            <td>Frais d'arbitrage, frais des nouveaux supports</td>
            <td>La gamme contient des supports qui vous conviennent, à un prix acceptable</td>
          </tr>
          <tr>
            <td>Transformer chez le même assureur</td>
            <td>Conservée, à la date du premier versement</td>
            <td>Aucun au titre d'un dénouement</td>
            <td>Frais du contrat d'arrivée, frais de l'opération</td>
            <td>L'assureur ouvre à la transformation un contrat mieux fourni</td>
          </tr>
          <tr>
            <td>Racheter par tranches annuelles</td>
            <td>Conservée sur le solde, perdue sur les sommes sorties</td>
            <td>Prélèvements sociaux ; impôt nul tant que les gains restent sous l'abattement</td>
            <td>
              Frais de l'ancien contrat pendant toute la durée, frais sur versement du nouveau
            </td>
            <td>Contrat de plus de huit ans, écart de frais faible, pas d'urgence</td>
          </tr>
          <tr>
            <td>Racheter en totalité</td>
            <td>Perdue</td>
            <td>Impôt sur tous les gains, plus prélèvements sociaux</td>
            <td>Indemnité de rachat éventuelle, frais sur versement du nouveau contrat</td>
            <td>Peu de gains, ou frais très supérieurs à ceux du contrat d'arrivée</td>
          </tr>
        </tbody>
      </table>

      <h3>Arbitrer vers les supports responsables déjà référencés</h3>
      <p>
        Vous gardez tout : la date, les compartiments, le fonds en euros pour la part que vous y
        laissez, la clause bénéficiaire. Un arbitrage ne fait sortir aucune somme et ne déclenche
        aucun impôt. Vous perdez seulement ce que valaient les supports quittés, avec leurs
        éventuelles garanties.
      </p>
      <p>
        Ne présumez pas que votre contrat propose des supports labellisés. Les contrats en unités de
        compte doivent aujourd'hui offrir au moins un support ISR, un Greenfin et un solidaire pour
        leurs nouveaux souscripteurs (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr, fonctionnement du contrat
        </a>
        ). Le{" "}
        <a
          href="https://www.assemblee-nationale.fr/dyn/15/textes/l15t0258_texte-adopte-provisoire.pdf"
          target="_blank"
          rel="noreferrer"
        >
          texte de la loi Pacte
        </a>{" "}
        (article 72) réservait cette obligation aux contrats conclus à partir du 1er janvier 2020,
        pour un support au moins, et du 1er janvier 2022 pour les trois. L'article du code a été
        modifié depuis et nous n'avons pas pu contrôler à la source le sort actuel des contrats
        antérieurs. Sur un contrat de 2012, demandez la liste.
      </p>
      <p>
        Vérifiez ensuite trois choses sur chaque support proposé : le label, les frais courants
        indiqués au document d'informations clés, et ce que le fonds détient. Un support labellisé
        cher et proche de son indice apporte peu. La méthode pour lire les inventaires est dans{" "}
        <LienArticle slug="que-finance-votre-assurance-vie-comment-le-savoir">
          que finance votre assurance vie
        </LienArticle>
        . Une unité de compte, labellisée ou non, peut perdre de la valeur : l'assureur garantit un
        nombre de parts, pas leur cours.
      </p>

      <h3>Faire transformer le contrat chez le même assureur</h3>
      <p>
        Vous gardez la date d'origine et changez de gamme, parfois de grille de frais. La
        transformation prend la forme d'un avenant ou d'un transfert de l'épargne vers un nouveau
        contrat, l'ancien étant alors dénoué sans impôt. Une transformation partielle laisse vivre
        l'ancien contrat avec sa propre antériorité.
      </p>
      <p>
        Vous pouvez perdre au passage ce que l'ancien contrat avait de particulier : un taux
        garanti, une garantie en cas de décès, des frais d'arbitrage gratuits. La clause
        bénéficiaire doit être reprise, et il faut la relire sur le document d'arrivée. Comparez les
        deux notices ligne à ligne avant de signer. Faites aussi écrire la date fiscale que portera
        le nouveau contrat.
      </p>
      <p>
        Cette opération ne coûte aucun impôt de rachat. L'assureur peut la facturer, et le contrat
        d'arrivée a ses propres frais de gestion. Un contrat récent n'est pas moins cher par
        construction.
      </p>

      <h3>Racheter par tranches, sous l'abattement annuel</h3>
      <p>
        Vous retirez chaque année une somme dont la part de gains tient sous 4 600 € ou 9 200 €,
        puis vous la placez sur un contrat choisi pour ses supports. L'impôt sur le revenu est nul,
        les prélèvements sociaux restent dus. L'ancien contrat conserve sa date tant qu'il reste
        ouvert, et le nouveau commence à vieillir dès la première tranche.
      </p>
      <p>
        Trois frottements apparaissent. L'épargne restante continue de supporter les frais de
        l'ancien contrat. Chaque reversement peut subir des frais sur versement. Enfin, l'assureur
        retient 7,5 % au moment du rachat sur les gains des versements récents, et ne vous rend la
        part couverte par l'abattement qu'après la déclaration de l'année suivante. La dispense de
        cet acompte, réservée aux revenus fiscaux de référence inférieurs à 25 000 € (50 000 € pour
        un couple), devait être demandée au plus tard le 30 novembre 2026 pour les retraits de 2027
        (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414"
          target="_blank"
          rel="noreferrer"
        >
          conditions de la dispense
        </a>
        ).
      </p>

      <h3>Racheter en totalité</h3>
      <p>
        Vous récupérez tout, en deux mois au plus, et le contrat disparaît avec sa date, ses
        compartiments anciens et son régime au décès. Tous les gains sont imposés la même année,
        avec un seul abattement. Si le contrat a moins de dix ans, il peut prévoir une indemnité de
        rachat, limitée à 5 % ; elle est interdite ensuite (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F15274"
          target="_blank"
          rel="noreferrer"
        >
          service-public.gouv.fr
        </a>
        ).
      </p>
      <p>
        Deux situations suppriment l'impôt sur le revenu : un rachat lié à un licenciement, à une
        mise à la retraite anticipée, à une invalidité de 2e ou 3e catégorie ou à une liquidation
        judiciaire, et un contrat sans gain. Les prélèvements sociaux restent dus sur les gains.
        Vérifiez aussi que rien ne bloque l'opération : un bénéficiaire qui a accepté sa désignation
        (pour les acceptations depuis le 19 décembre 2007) doit donner son accord, un nantissement
        au profit d'un prêteur suppose le sien, et une curatelle ou une tutelle impose ses
        autorisations.
      </p>

      <h2>Comment calculer l'impôt d'un rachat ?</h2>
      <p>
        L'impôt ne porte que sur la part de gains contenue dans la somme retirée. Vous ne pouvez pas
        choisir de récupérer d'abord vos versements. La{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/3951-PGP.html" target="_blank" rel="noreferrer">
          formule fiscale
        </a>{" "}
        est la suivante :
      </p>
      <blockquote>
        <p>
          gain imposable = somme rachetée − (versements restants × somme rachetée / valeur du
          contrat)
        </p>
      </blockquote>
      <p>
        Exemple pédagogique : vous avez versé 90 000 €, le contrat vaut 120 000 €. Les gains pèsent
        25 % de la valeur. Sur un rachat de 20 000 €, il y a 15 000 € de versements et 5 000 € de
        gains. Pour une personne seule, sur un contrat de plus de huit ans entièrement en unités de
        compte, l'abattement couvre 4 600 € : il reste 400 € taxés à 7,5 %, soit 30 €. Les
        prélèvements sociaux s'élèvent à 860 €. Vous conservez 19 110 € sur 20 000 €. Après ce
        retrait, les versements restants tombent à 75 000 € et la valeur à 100 000 €.
      </p>
      <p>
        Pour trouver la somme que l'abattement couvre, divisez-le par la part de gains. Avec 25 % de
        gains, une personne seule peut retirer 18 400 € par an et un couple 36 800 € sans impôt sur
        le revenu. Un contrat qui a doublé, à 50 % de gains, ne laisse passer que 9 200 € ou 18 400
        €.
      </p>

      <h2>Vaut-il mieux racheter en une fois ou étaler ? Un cas chiffré</h2>
      <p>
        Voici une situation construite pour le calcul, qui ne décrit aucun client. Une personne
        seule de 63 ans détient depuis 2012 un contrat de 120 000 €, pour 90 000 € versés,
        entièrement en unités de compte. Elle n'a pas d'autre contrat ni de rachat dans l'année,
        demande le prélèvement de 7,5 % pour ses versements antérieurs à septembre 2017, et les
        valeurs sont supposées stables pendant toute la période. Les règles fiscales sont supposées
        inchangées. Un marché réel monte ou baisse, et les performances passées ne préjugent pas des
        performances futures.
      </p>
      <table>
        <thead>
          <tr>
            <th>Voie</th>
            <th>Impôt sur le revenu</th>
            <th>Prélèvements sociaux</th>
            <th>Délai</th>
            <th>Date fiscale de l'épargne ensuite</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Arbitrage ou transformation</td>
            <td>0 €</td>
            <td>0 € au titre d'un rachat</td>
            <td>Celui du traitement par l'assureur</td>
            <td>2012</td>
          </tr>
          <tr>
            <td>Rachats de 18 400 € par an</td>
            <td>0 €</td>
            <td>5 160 €</td>
            <td>Sept années civiles, la dernière pour 9 600 €</td>
            <td>Date d'ouverture du nouveau contrat</td>
          </tr>
          <tr>
            <td>Rachat total</td>
            <td>1 905 €</td>
            <td>5 160 €</td>
            <td>Deux mois au plus</td>
            <td>Date d'ouverture du nouveau contrat</td>
          </tr>
        </tbody>
      </table>
      <p>
        L'étalement sur sept ans économise donc 1 905 €. Un couple en économiserait 1 560 €,
        puisqu'il dispose déjà de 9 200 € d'abattement la première année. Les prélèvements sociaux
        sont les mêmes par les deux chemins.
      </p>
      <p>
        Ajoutons une hypothèse sur les frais : le contrat d'arrivée, supports compris, coûte 0,8
        point de moins par an que l'ancien. En retirant 18 400 € chaque janvier, la personne laisse
        successivement 101 600 €, 83 200 €, 64 800 €, 46 400 €, 28 000 € puis 9 600 € sur le contrat
        cher. L'écart de frais sur ces soldes totalise environ 2 670 €, davantage que les 1 905 €
        d'impôt évités. Dans cet exemple, le seuil se situe près de 0,57 point : en dessous, étaler
        rapporte ; au-dessus, partir en une fois coûte moins. Le calcul suppose des frais sur
        versement identiques dans les deux cas et ignore le rendement.
      </p>
      <p>
        Refaites-le avec vos chiffres. Additionnez les frais annuels des deux contrats comme
        expliqué dans{" "}
        <LienArticle slug="assurance-vie-isr-frais-reels-combien-ca-coute">
          les frais réels d'une assurance vie ISR
        </LienArticle>
        , puis projetez l'écart avec le <a href="/outils/simulateur">simulateur</a>, qui donne des
        pistes et non une prévision. Pour voir comment une grille de rémunération peut être publiée,
        la nôtre est sur la page <a href="/tarifs">tarifs</a>.
      </p>

      <h2>Que se passe-t-il si je rachète puis reverse après 70 ans ?</h2>
      <p>
        La somme reversée change de régime au décès. Les versements faits avant 70 ans ouvrent droit
        à un abattement de 152 500 € par bénéficiaire, puis à un prélèvement de 20 % jusqu'à 700 000
        € taxables et de 31,25 % au-delà. Pour les versements à partir de 70 ans, les primes au-delà
        de 30 500 €, montant partagé entre tous les bénéficiaires, entrent dans les droits de
        succession ; leurs gains en sont exonérés (
        <a href="https://bofip.impots.gouv.fr/bofip/1335-PGP.html" target="_blank" rel="noreferrer">
          BOFiP, versements avant 70 ans
        </a>{" "}
        et{" "}
        <a href="https://bofip.impots.gouv.fr/bofip/3456-PGP.html" target="_blank" rel="noreferrer">
          après 70 ans
        </a>
        ). Le conjoint marié et le partenaire de Pacs ne paient rien dans les deux cas.
      </p>
      <p>
        Prenons une personne de 72 ans : 100 000 € versés avant ses 70 ans, un contrat qui en vaut
        150 000, un seul enfant bénéficiaire. Si elle ne touche à rien et décède, les{" "}
        <a
          href="https://www.senat.fr/commission/fin/pjlf2011/articles/08/081.html"
          target="_blank"
          rel="noreferrer"
        >
          prélèvements sociaux dus au décès
        </a>{" "}
        (8 600 €) laissent 141 400 €, sous l'abattement de 152 500 €. L'enfant reçoit tout.
      </p>
      <p>
        Si elle rachète la totalité, elle paie 3 405 € d'impôt et 8 600 € de prélèvements sociaux,
        puis reverse 137 995 €. Supposons un décès peu après, un enfant dont l'abattement de 100 000
        € est déjà utilisé par le reste de la succession, et une tranche de 20 % (
        <a
          href="https://www.service-public.gouv.fr/particuliers/vosdroits/F14198"
          target="_blank"
          rel="noreferrer"
        >
          barème des droits de succession
        </a>
        ). Les droits portent sur 107 495 € et s'élèvent à 21 499 €. L'enfant reçoit 116 496 €, près
        de 24 900 € de moins.
      </p>
      <p>
        Le piège existe aussi pour un contrat alimenté après 70 ans. Après un rachat partiel, les
        primes versées sur l'ancien contrat restent retenues en entier tant que le capital restant
        les couvre. La somme retirée puis replacée ailleurs devient à son tour une prime taxable :
        la même épargne peut être comptée deux fois. Avant 70 ans, à l'inverse, un nouveau versement
        reste sous le régime des 152 500 €. La date anniversaire mérite d'être regardée si vous avez
        69 ans. Les arbitrages à cet âge sont détaillés dans{" "}
        <LienArticle slug="assurance-vie-apres-70-ans-investir-responsable-transmettre">
          l'assurance vie après 70 ans
        </LienArticle>
        .
      </p>

      <h2>Dans quels cas vaut-il mieux garder son contrat bancaire ?</h2>
      <p>
        Un contrat souscrit avant le 20 novembre 1991 est le premier que nous hésiterions à fermer.
        S'il n'a pas été substantiellement modifié, les capitaux issus des versements antérieurs au
        13 octobre 1998 échappent à toute taxation au décès, et les versements faits après 70 ans
        n'entrent pas dans les droits de succession. Les contrats ouverts avant le 26 septembre 1997
        gardent aussi des gains exonérés d'impôt sur le revenu sur les versements anciens. Aucun
        contrat ouvert aujourd'hui ne redonne ces avantages.
      </p>
      <p>
        Un fonds en euros à taux minimum garanti élevé justifie de laisser en place la part qui en
        profite. Relisez la clause : le taux peut ne valoir que pour les anciens versements, ou pour
        une durée limitée.
      </p>
      <p>
        L'âge pèse lourd après 70 ans, pour les raisons chiffrées plus haut. L'état de santé aussi :
        un contrat ancien peut comporter une garantie décès qu'un assureur ne vous accorderait plus.
      </p>
      <p>
        Enfin, une clause bénéficiaire acceptée vous prive de la liberté de racheter seul. Sans
        l'accord du bénéficiaire acceptant, il reste à organiser autrement vos nouveaux versements.
        Si l'acceptation date d'avant le 19 décembre 2007, la règle est différente et dépend de ce
        que vous avez signé.
      </p>

      <h2>Ouvrir un second contrat à côté suffit-il ?</h2>
      <p>
        Souvent, lorsque vous avez encore de l'épargne à placer. L'ancien contrat garde sa date et
        ses garanties, vous cessez d'y verser, et les nouvelles sommes vont sur un contrat choisi
        pour ses supports et ses frais. Vous arbitrez dans l'ancien ce qui peut l'être.
      </p>
      <p>
        Cette solution convient quand l'ancien contrat a un avantage à protéger, quand ses frais de
        gestion restent supportables, ou quand vous avez plus de 70 ans et peu de raisons de
        déplacer des sommes déjà bien placées pour la succession. Elle répond mal à la demande si
        presque toute votre épargne financière est dans le vieux contrat : le second restera petit
        et vos convictions ne s'appliqueront qu'à la marge.
      </p>
      <p>
        L'abattement annuel est commun aux deux contrats, et le seuil de 150 000 € aussi. En ouvrir
        un second n'en crée pas un autre. Il peut en revanche recevoir sa propre clause
        bénéficiaire, à rédiger en cohérence avec la première (voir{" "}
        <LienArticle slug="clause-beneficiaire-assurance-vie-redaction-erreurs">
          les erreurs de rédaction de la clause
        </LienArticle>
        ). Le choix du distributeur est un sujet à part, traité dans{" "}
        <LienArticle slug="ou-souscrire-assurance-vie-isr-banque-courtier-en-ligne-cgp">
          banque, courtier ou CGP
        </LienArticle>
        .
      </p>

      <h2>Comment lire son relevé annuel pour décider ?</h2>
      <p>
        L'information annuelle prévue à l'article L. 132-22 du code des assurances donne la valeur
        de rachat et, pour les unités de compte, leur valeur, les frais prélevés par l'assureur, les
        frais supportés par chaque fonds et les rétrocessions perçues sur leur gestion. La loi Pacte
        y a ajouté, une fois par an, la possibilité et les conditions de transformation du contrat.
        Ce dernier paragraphe, souvent placé en fin de courrier, répond à votre première question.
      </p>
      <p>
        Le relevé ne suffit pas pour les frais sur versement : ils figurent au bulletin de
        souscription et aux conditions du contrat, et un taux négocié au guichet peut différer du
        maximum affiché. Comparez ce que vous avez versé à ce qui a été investi sur vos avis
        d'opération. Notez les frais de gestion du fonds en euros et ceux des unités de compte, qui
        sont souvent différents, puis ajoutez pour chaque unité de compte les frais du fonds.
      </p>
      <p>
        La liste complète des supports ne se trouve généralement pas sur le relevé : demandez
        l'annexe financière à jour. Calculez ensuite la part responsable de votre contrat en
        additionnant les montants placés sur des supports labellisés et en les divisant par la
        valeur totale. Avec 12 000 € sur de tels supports pour un contrat de 120 000 €, elle est de
        10 %. Le fonds en euros ne porte en général aucun de ces labels, qui visent des fonds. Sa
        politique d'investissement se lit dans les publications de l'assureur.
      </p>
      <p>
        Relevez enfin quatre dates ou montants : la date d'effet, les versements restants avant et
        après le 27 septembre 2017, et la part versée après vos 70 ans. Si l'un manque, réclamez-le.
      </p>

      <h2>Quelles questions poser à sa banque par écrit ?</h2>
      <p>
        Une réponse écrite vous protège et se compare. Adressez la demande à la banque et, si elle
        ne sait pas répondre, à l'assureur désigné sur le contrat.
      </p>
      <ol>
        <li>
          Quelle est la date d'effet fiscale du contrat, et a-t-il connu des avenants ou une
          transformation ?
        </li>
        <li>
          Quel est le détail des versements non remboursés avant le 27 septembre 2017, depuis cette
          date, et après mes 70 ans ? Quelle est la part de gains à ce jour ?
        </li>
        <li>
          Quels supports labellisés ISR, Greenfin ou solidaires sont disponibles sur ce contrat,
          avec quels frais courants et quels frais d'arbitrage ?
        </li>
        <li>
          Vers quels contrats ce contrat peut-il être transformé ? Avec quels frais, quelle date
          fiscale conservée et quelles garanties perdues ?
        </li>
        <li>
          Le fonds en euros comporte-t-il un taux minimum garanti ? Sur quelles sommes et jusqu'à
          quand ?
        </li>
        <li>Une indemnité s'applique-t-elle en cas de rachat ?</li>
        <li>Le contrat fait-il l'objet d'une acceptation ou d'un nantissement ?</li>
        <li>Quelle clause bénéficiaire est enregistrée aujourd'hui ?</li>
      </ol>

      <h2>Arbitrer, transformer ou racheter : dans quel ordre décider ?</h2>
      <p>Prenez les questions dans l'ordre et arrêtez-vous à la première réponse qui conclut.</p>
      <ol>
        <li>
          Le contrat date-t-il d'avant le 20 novembre 1991, ou porte-t-il un taux garanti élevé ? Si
          oui, gardez la part protégée et ne traitez que le reste, après avoir vérifié qu'un
          arbitrage ne fait pas perdre la garantie.
        </li>
        <li>
          La gamme contient-elle des supports responsables qui vous conviennent, à des frais
          acceptables ? Si oui, arbitrez.
        </li>
        <li>
          L'assureur propose-t-il une transformation vers une gamme qui convient ? Si oui, comparez
          les notices et transformez.
        </li>
        <li>
          Avez-vous 70 ans ou plus ? Si oui, ne rachetez pas avant d'avoir chiffré la succession. Un
          second contrat alimenté par de l'argent disponible est souvent préférable.
        </li>
        <li>
          Le contrat a-t-il moins de huit ans ? Si l'anniversaire approche, attendez-le. S'il est
          loin, comparez l'impôt à 12,8 % à l'écart de frais cumulé.
        </li>
        <li>
          Le total des gains tient-il dans un abattement annuel ? Si oui, un rachat total ne coûte
          que les prélèvements sociaux, hors indemnité et frais du nouveau contrat.
        </li>
        <li>
          Sinon, calculez votre seuil comme dans le cas chiffré. Si l'écart de frais le dépasse,
          rachetez en une fois ; s'il reste en dessous, étalez.
        </li>
      </ol>

      <h2>Vos questions sur le changement d'assurance vie</h2>
      <FaqArticle items={meta.faq!} />

      <h2>Commencez par la liste des supports et la date du contrat</h2>
      <p>
        Vouloir une épargne responsable n'oblige pas à sacrifier l'ancienneté de votre contrat. La
        réponse se trouve dans deux documents que vous pouvez réclamer cette semaine : l'annexe des
        supports et l'information sur la transformation. Tant qu'ils restent dans un tiroir, les
        frais courent et l'argent reste investi comme au jour où vous avez signé.
      </p>
      <p>
        Une fois ces documents en main, la{" "}
        <LienArticle slug="passer-epargne-isr-fiscalite-par-enveloppe">
          fiscalité du passage à l'ISR par enveloppe
        </LienArticle>{" "}
        vous permettra de traiter aussi votre PEA, votre PER ou votre compte-titres. Si vous
        souhaitez relire ces pièces avec nous, vous pouvez{" "}
        <a href="/contact">prendre rendez-vous</a> ; le premier échange est offert et sans
        engagement.
      </p>
      <p>
        <em>
          Article d'information. Les unités de compte présentent un risque de perte en capital. Les
          taux et règles cités sont ceux connus au 28 décembre 2026.
        </em>
      </p>
    </>
  );
}
