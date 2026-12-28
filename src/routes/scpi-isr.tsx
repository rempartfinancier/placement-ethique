import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { CTA } from "@/components/CTA";
import { CONTRATS, GRILLE_FRAIS_ENTREE } from "@/lib/simulateur-placements/contrats";

const TITLE = "SCPI ISR : label, frais, fiscalité et liquidité";
const DESCRIPTION =
  "Ce que le label ISR immobilier couvre et ne couvre pas, les frais d'une SCPI et la part qui revient au cabinet, la fiscalité, la revente des parts et les étapes de souscription.";
const URL = "https://placement-ethique.fr/scpi-isr";

/** Date à laquelle les règles fiscales de la page ont été relues sur les sources officielles. */
const DROIT_AU = "26 décembre 2026";

const SP_FONCIER = "https://www.service-public.gouv.fr/particuliers/vosdroits/F1991";
const SP_PS = "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329";
const SP_PV = "https://www.service-public.gouv.fr/particuliers/vosdroits/F10864";
const SP_IFI_BIENS = "https://www.service-public.gouv.fr/particuliers/vosdroits/F563";
const SP_IFI_CALCUL = "https://www.service-public.gouv.fr/particuliers/vosdroits/F138";
const SP_RENONCIATION = "https://www.service-public.gouv.fr/particuliers/vosdroits/F15268";
const BOFIP_MICRO = "https://bofip.impots.gouv.fr/bofip/3973-PGP.html";
const LISTE_LABEL = "https://www.lelabelisr.fr/comment-investir/fonds-labellises/";

/* ─────────────────────────── FAQ (aussi en JSON-LD) ─────────────────────────── */

const faqItems: { q: string; a: string }[] = [
  {
    q: "Qu'est-ce qu'une SCPI ISR ?",
    a: "Une société civile de placement immobilier qui détient le label ISR, le label public de l'investissement socialement responsable, dans sa version applicable aux fonds immobiliers. Vous achetez des parts d'une société qui possède des immeubles loués et vous percevez une quote-part des loyers, nets de frais. Le label encadre la façon dont la société de gestion note, améliore et suit ses immeubles sur des critères environnementaux, sociaux et de gouvernance.",
  },
  {
    q: "Le label ISR garantit-il des immeubles sobres en énergie ?",
    a: "Non. Le label atteste une méthode auditée par un organisme indépendant. Une SCPI labellisée peut acheter des immeubles peu performants si elle s'engage sur un plan d'amélioration suivi. La preuve se lit dans le rapport extra-financier annuel : part du parc notée, consommations d'énergie et émissions par mètre carré, évolution d'un exercice à l'autre.",
  },
  {
    q: "Quels frais paie-t-on en souscrivant une SCPI par votre cabinet ?",
    a: "Les frais d'entrée de la SCPI, d'environ 12\u00a0% du montant souscrit, inclus dans le prix de la part et identiques si vous souscrivez en direct. Environ 6\u00a0% nous sont rétrocédés par la société de gestion. À partir de 100\u202f000\u00a0€ investis, nous vous reversons 2\u00a0%. Nous ne touchons aucune commission annuelle sur vos parts. La commission de gestion de la SCPI, prélevée sur les loyers avant distribution, revient à la société de gestion.",
  },
  {
    q: "Est-ce moins cher de souscrire directement auprès de la société de gestion ?",
    a: "Non. Le prix de la part est fixé par la société de gestion et il est le même quel que soit l'intermédiaire. La part de commission qui nous est rétrocédée reste chez la société de gestion si vous souscrivez sans intermédiaire.",
  },
  {
    q: "Qu'est-ce que le délai de jouissance ?",
    a: "La période, après la souscription, pendant laquelle vos parts ne donnent pas encore droit aux revenus. Sa durée est fixée par chaque SCPI et figure dans sa note d'information ; elle se compte en mois. Si vous achetez à crédit, vos mensualités commencent avant vos premiers revenus.",
  },
  {
    q: "Peut-on revendre ses parts quand on veut ?",
    a: "Vous pouvez demander à les revendre à tout moment, sans garantie de délai ni de prix. Dans une SCPI à capital variable, votre retrait est servi lorsqu'une souscription nouvelle le compense ; sans collecte, les demandes attendent. Dans une SCPI à capital fixe, la vente passe par un marché secondaire où le prix dépend de l'offre et de la demande. Le label ISR ne change rien à ce mécanisme.",
  },
  {
    q: "Le prix d'une part de SCPI peut-il baisser ?",
    a: "Oui. Le prix de souscription est fixé par la société de gestion à partir des expertises des immeubles. Quand ces expertises baissent, la société de gestion peut abaisser le prix de part, du jour au lendemain. Un prix resté stable plusieurs années ne prouve pas que le capital est protégé : les parts de SCPI présentent un risque de perte en capital.",
  },
  {
    q: "Comment sont imposés les revenus d'une SCPI détenue en direct ?",
    a: "Comme des revenus fonciers : ils s'ajoutent à vos revenus et sont imposés au barème de l'impôt sur le revenu, plus 17,2\u00a0% de prélèvements sociaux. Dans la tranche à 30\u00a0%, cela représente 47,2\u00a0% de prélèvements sur le revenu foncier net ; 58,2\u00a0% dans la tranche à 41\u00a0%. Les intérêts d'un emprunt contracté pour acheter les parts sont déductibles au régime réel.",
  },
  {
    q: "Peut-on bénéficier du micro-foncier avec des parts de SCPI ?",
    a: "Seulement si vous louez aussi un bien immobilier nu en direct et que le total de vos revenus fonciers bruts ne dépasse pas 15\u202f000\u00a0€ par an. L'abattement forfaitaire est alors de 30\u00a0%. Si vos seuls revenus fonciers viennent de SCPI, le micro-foncier ne s'applique pas : vous relevez du régime réel.",
  },
  {
    q: "Vaut-il mieux détenir une SCPI en direct ou dans une assurance vie ?",
    a: "En direct si vous êtes peu imposé et que vous cherchez un revenu régulier : vous touchez l'intégralité des distributions. En assurance vie si vous êtes dans la tranche à 30\u00a0% ou au-delà et que vous n'avez pas besoin du revenu : la fiscalité est celle du contrat, en échange de ses frais annuels, d'un choix limité aux SCPI référencées par l'assureur et de l'impossibilité d'acheter à crédit ou en nue-propriété.",
  },
  {
    q: "Les parts de SCPI entrent-elles dans l'impôt sur la fortune immobilière ?",
    a: "Oui, pour leur fraction représentative d'immeubles, y compris lorsqu'elles sont logées en unités de compte dans une assurance vie rachetable. L'IFI concerne les patrimoines immobiliers nets supérieurs à 1\u202f300\u202f000\u00a0€. En nue-propriété, c'est en règle générale l'usufruitier qui déclare.",
  },
  {
    q: "Combien de temps faut-il garder des parts de SCPI ?",
    a: "Huit à dix ans au moins dans la plupart des cas : c'est la durée de détention recommandée que les sociétés de gestion inscrivent le plus souvent dans le document d'informations clés. Avec environ 12\u00a0% de frais d'entrée, il faut plusieurs années de revenus pour retrouver sa mise. Une somme dont vous pourriez avoir besoin dans les cinq ans n'a pas sa place en SCPI.",
  },
];

export const Route = createFileRoute("/scpi-isr")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Accueil",
              item: "https://placement-ethique.fr/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Placements",
              item: "https://placement-ethique.fr/placements",
            },
            { "@type": "ListItem", position: 3, name: "SCPI ISR", item: URL },
          ],
        }),
      },
    ],
  }),
  component: ScpiIsrPage,
});

/* ─────────────────────────── Données de la page ─────────────────────────── */

const pct = (n: number) => `${n.toFixed(2).replace(".", ",")}\u00a0%`;

/** Frais des deux assurances vie du cabinet (source : contrats.ts), pour la détention en unités de compte. */
const fraisAv = Object.values(CONTRATS)
  .filter((c) => c.frais.av !== undefined)
  .map((c) => ({
    id: c.id,
    nom: `${c.libelle} (${c.assureur.split(" (")[0]})`,
    gestion: pct(c.frais.av?.gestionUcPct ?? 0),
  }));
const entreeAvMax = pct(GRILLE_FRAIS_ENTREE[0].tauxPct);

const label: { couvre: string; neCouvrePas: string }[] = [
  {
    couvre: "Une grille de notation ESG appliquée aux immeubles du parc",
    neCouvrePas: "Le niveau de performance énergétique des immeubles au jour de l'achat",
  },
  {
    couvre: "Un plan d'amélioration pour les immeubles sous la note visée",
    neCouvrePas: "L'activité des locataires, sauf engagement propre à la SCPI",
  },
  {
    couvre: "Des indicateurs publiés chaque année (énergie, carbone, et d'autres selon le fonds)",
    neCouvrePas: "Le revenu distribué, le prix de la part et la possibilité de revendre",
  },
  {
    couvre: "Un audit par un organisme certificateur indépendant, à renouveler",
    neCouvrePas: "Le niveau des frais",
  },
];

const pasPourVous: string[] = [
  "Vous pourriez avoir besoin de cette somme dans les cinq ans.",
  "Vous n'avez pas d'épargne de précaution disponible à côté.",
  "Vous comptez sur un revenu fixe pour rembourser un crédit ou payer une charge incompressible.",
  "Votre patrimoine est déjà fait en majorité d'immobilier.",
  "Vous n'acceptez pas que le prix de la part puisse baisser pendant plusieurs années.",
  "Vous voulez exclure un type de locataire précis et la SCPI ne publie pas la liste des siens.",
];

const quiToucheQuoi: { poste: string; combien: string; qui: string; ou: string }[] = [
  {
    poste: "Frais d'entrée (commission de souscription)",
    combien: "Environ 12\u00a0% du montant souscrit, inclus dans le prix de la part",
    qui: "La société de gestion, qui en rétrocède environ 6\u00a0% à notre cabinet",
    ou: "Bulletin de souscription, note d'information",
  },
  {
    poste: "Cashback du cabinet",
    combien: "2\u00a0%, à partir de 100\u202f000\u00a0€ investis",
    qui: "Vous",
    ou: "Page tarifs ; [À COMPLÉTER : assiette et modalités de versement]",
  },
  {
    poste: "Commission de gestion",
    combien: "Un pourcentage des loyers, propre à chaque SCPI, prélevé avant distribution",
    qui: "La société de gestion. Notre cabinet ne perçoit rien chaque année.",
    ou: "Note d'information, rapport annuel",
  },
  {
    poste: "Commissions ponctuelles (acquisition, cession d'immeubles, suivi de travaux)",
    combien: "Variables selon la SCPI",
    qui: "La société de gestion",
    ou: "Note d'information, rapport annuel",
  },
  {
    poste: "Frais de cession ou de retrait des parts",
    combien: "Selon la SCPI et le mode de revente",
    qui: "La société de gestion",
    ou: "Note d'information",
  },
];

const fiscalite: { tmi: string; total: string; reste: string }[] = [
  { tmi: "0\u00a0%", total: "17,2\u00a0%", reste: "82,80\u00a0€" },
  { tmi: "11\u00a0%", total: "28,2\u00a0%", reste: "71,80\u00a0€" },
  { tmi: "30\u00a0%", total: "47,2\u00a0%", reste: "52,80\u00a0€" },
  { tmi: "41\u00a0%", total: "58,2\u00a0%", reste: "41,80\u00a0€" },
  { tmi: "45\u00a0%", total: "62,2\u00a0%", reste: "37,80\u00a0€" },
];

const verifications: string[] = [
  "La présence de la SCPI sur la liste officielle des fonds labellisés, et la date de son prochain audit.",
  "L'approche retenue : achat d'immeubles déjà bien notés, ou d'immeubles à améliorer avec un budget de travaux publié.",
  "La part du parc notée et les indicateurs physiques du rapport extra-financier, sur au moins deux exercices.",
  "Le taux d'occupation financier et la durée restante des baux.",
  "L'écart entre le prix de la part et la valeur de reconstitution.",
  "Le volume de parts en attente de retrait, rapporté à la capitalisation, sur les quatre derniers trimestres.",
  "L'endettement de la SCPI et ses réserves (report à nouveau, provision pour gros entretien).",
  "Le total des frais sur votre durée de détention prévue.",
];

const etapes: ReactNode[] = [
  <>
    Un premier échange, offert et sans engagement, en visioconférence. Nous regardons votre horizon,
    votre épargne disponible, votre tranche d'imposition et la part d'immobilier que vous détenez
    déjà. Si une SCPI ne convient pas, nous vous le disons à ce stade.
  </>,
  <>
    Le choix du mode de détention : en direct au comptant, à crédit, en nue-propriété, ou en unités
    de compte dans une assurance vie. À partir de la tranche à 30&nbsp;%, ce choix pèse souvent plus
    lourd que celui de la SCPI.
  </>,
  <>
    Vous répondez au questionnaire réglementaire : connaissances, situation financière, objectifs,
    préférences de durabilité.
  </>,
  <>
    Nous vous présentons des pistes, avec pour chaque SCPI le document d'informations clés, la note
    d'information, les statuts, le dernier rapport annuel, le dernier bulletin d'information et le
    rapport extra-financier. Si vous le souhaitez, un conseiller formule ensuite une recommandation
    écrite.
  </>,
  <>
    Vous signez le bulletin de souscription et fournissez les pièces : pièce d'identité,
    justificatif de domicile, relevé d'identité bancaire, justificatif de l'origine des fonds pour
    les sommes importantes.
  </>,
  <>Vous versez les fonds par virement, depuis un compte à votre nom, à la société de gestion.</>,
  <>
    La société de gestion enregistre vos parts et vous adresse une attestation. Le délai de
    jouissance commence ; le premier revenu arrive à son terme.
  </>,
  <>
    Un point chaque année, à la parution du rapport annuel : occupation, prix de part, parts en
    attente de retrait, indicateurs extra-financiers, renouvellement du label.
  </>,
];

const nonFaisons: string[] = [
  "Nous ne garantissons ni le revenu, ni le prix de la part, ni le délai de revente. Personne ne le peut.",
  "Nous ne rachetons pas vos parts et nous n'organisons pas leur revente : elle passe par la société de gestion.",
  "Nous ne publions pas de classement des SCPI par taux de distribution.",
  "Nous ne certifions pas qu'une SCPI est responsable. Nous lisons son rapport et nous vous disons ce qu'il permet d'affirmer.",
  "Nous ne remplissons pas votre déclaration de revenus fonciers ; la société de gestion vous envoie chaque année le relevé fiscal qui sert à la remplir.",
];

function Tableau({ children }: { children: ReactNode }) {
  return <div className="overflow-x-auto">{children}</div>;
}

/* ─────────────────────────── Page ─────────────────────────── */

function ScpiIsrPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Placements · SCPI"
        title={
          <>
            SCPI{" "}
            <span className="italic" style={{ color: "var(--grenat)" }}>
              ISR
            </span>{" "}
            : ce que le label vérifie, ce que les parts coûtent
          </>
        }
        lead="Une SCPI labellisée ISR reste une SCPI : environ 12&nbsp;% de frais d'entrée, des revenus imposés chaque année, une revente sans garantie de délai. Le label ajoute une méthode auditée sur les immeubles. Voici ce qu'il faut savoir avant de signer un bulletin de souscription."
      />

      <section className="pb-10 pt-6">
        <div className="container-prose max-w-3xl prose-article">
          <div className="callout callout-grenat">
            <p>
              Une SCPI convient à une somme que vous pouvez laisser investie huit à dix ans, avec
              une épargne disponible à côté. Par notre cabinet, les frais d'entrée sont d'environ
              12&nbsp;%, identiques en direct, dont environ 6&nbsp;% nous reviennent. Les revenus et
              le capital ne sont pas garantis, la revente des parts non plus.
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            Règles fiscales relues le {DROIT_AU} sur les sources officielles citées au fil du texte.
            La loi de finances pour 2027 n'était pas publiée à cette date sur les sources que nous
            avons pu consulter : la page décrit le droit applicable en 2026 et sera mise à jour.
          </p>

          <h2>Vous achetez des parts d'une société qui possède des immeubles loués</h2>
          <p>
            Une société civile de placement immobilier (SCPI) collecte l'argent de ses associés,
            achète des immeubles (bureaux, commerces, établissements de santé, entrepôts,
            logements), les loue et redistribue les loyers, nets de ses frais et de ses charges. Une
            société de gestion agréée par l'Autorité des marchés financiers décide des achats, des
            travaux et des ventes. Vous ne gérez rien et vous ne choisissez aucun immeuble.
          </p>
          <p>
            Trois éléments ne sont jamais garantis : le revenu distribué, qui suit les loyers
            encaissés ; le prix de la part, fixé par la société de gestion à partir des expertises
            des immeubles ; le délai de revente. Les parts de SCPI présentent un risque de perte en
            capital.
          </p>

          <h2>Ce que le label ISR immobilier couvre, et ce qu'il laisse de côté</h2>
          <p>
            Le label ISR est un label public. Sa version immobilière porte sur la gestion des
            immeubles : la société de gestion note chaque actif sur des critères environnementaux,
            sociaux et de gouvernance, fixe une note visée, et s'engage soit à maintenir un parc
            déjà bien noté, soit à améliorer un parc qui ne l'est pas. Un organisme certificateur
            indépendant contrôle la méthode. Le label est accordé pour une durée limitée.
          </p>
          <Tableau>
            <table>
              <thead>
                <tr>
                  <th>Le label couvre</th>
                  <th>Le label ne couvre pas</th>
                </tr>
              </thead>
              <tbody>
                {label.map((l) => (
                  <tr key={l.couvre}>
                    <td>{l.couvre}</td>
                    <td>{l.neCouvrePas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Tableau>
          <p>
            Le label s'est largement répandu parmi les SCPI ouvertes à la souscription. Il indique
            qu'une méthode existe et qu'elle est contrôlée ; il ne départage plus deux SCPI entre
            elles. Ce qui les départage est dans le rapport extra-financier : la part du parc notée,
            les consommations d'énergie et les émissions par mètre carré d'une année sur l'autre, le
            budget de travaux et son financement.
          </p>
          <p>
            Deux lectures du mot « responsable » s'opposent ici, et il faut choisir la vôtre avant
            d'acheter. Une SCPI qui n'achète que des immeubles récents et sobres affiche de bons
            indicateurs sans rien transformer. Une SCPI qui achète des immeubles médiocres pour les
            rénover affiche de moins bons chiffres au départ, et supporte des travaux qui pèsent sur
            le revenu. La première vous donne un parc propre, la seconde finance la rénovation.
          </p>
          <p>
            La liste des fonds labellisés est publiée sur{" "}
            <a href={LISTE_LABEL} target="_blank" rel="noreferrer">
              le site du label ISR
            </a>
            . Le référentiel immobilier est en cours de révision : demandez à la société de gestion
            sous quelle version la SCPI est labellisée et la date de son prochain audit. Nous
            suivons ce point dans le{" "}
            <Link to="/articles/$slug" params={{ slug: "guide-achat-scpi-isr" }}>
              guide d'achat SCPI ISR
            </Link>
            .
          </p>

          <h2>Pour qui, et pour qui ce n'est pas le bon placement</h2>
          <p>
            Une SCPI ISR répond à un besoin précis : détenir de l'immobilier professionnel géré par
            un tiers selon une méthode contrôlée, sur une longue durée, en acceptant que le revenu
            varie. Elle convient à un épargnant peu imposé qui cherche un complément de revenus, et
            à un épargnant plus imposé à condition de choisir le bon mode de détention (voir plus
            bas).
          </p>
          <p>Nous vous la déconseillons dans six situations :</p>
          <ul>
            {pasPourVous.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <h2>Les frais : environ 12&nbsp;% à l'entrée, dont la moitié pour nous</h2>
          <p>
            La commission de souscription est incluse dans le prix de la part. Pour
            20&#8239;000&nbsp;€ souscrits avec 12&nbsp;% de frais d'entrée, environ
            2&#8239;400&nbsp;€ partent en commission, dont environ 1&#8239;200&nbsp;€ sont
            rétrocédés à notre cabinet par la société de gestion. Si vous revendiez vos parts le
            lendemain, vous récupéreriez de l'ordre de 17&#8239;600&nbsp;€. C'est la raison
            arithmétique de la durée de détention : il faut plusieurs années de revenus pour
            retrouver sa mise.
          </p>
          <p>
            Ces chiffres sont ceux de notre <Link to="/tarifs">grille publiée</Link>. Ils sont
            arrondis : le taux exact de chaque SCPI figure dans sa note d'information. Le prix de la
            part est fixé par la société de gestion et vous paieriez la même chose en souscrivant
            sans intermédiaire.
          </p>
          <Tableau>
            <table className="min-w-[640px]">
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Combien</th>
                  <th>Qui l'encaisse</th>
                  <th>Où le lire</th>
                </tr>
              </thead>
              <tbody>
                {quiToucheQuoi.map((f) => (
                  <tr key={f.poste}>
                    <td>{f.poste}</td>
                    <td>{f.combien}</td>
                    <td>{f.qui}</td>
                    <td>{f.ou}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Tableau>
          <p>
            Notre rémunération sur une SCPI est perçue une seule fois, à la souscription. Elle est
            élevée en pourcentage, et elle nous donne un intérêt à ce que vous souscriviez plutôt
            qu'à ce que vous attendiez : vous devez le savoir avant de nous écouter. En
            contrepartie, nous n'avons aucun intérêt financier à vous faire changer de SCPI ensuite.
          </p>
          <p>
            Certaines SCPI récentes ne prélèvent pas de commission à l'entrée et se rémunèrent par
            une commission de gestion plus élevée ou par une pénalité en cas de sortie dans les
            premières années. Elles ne figurent pas dans la grille de notre page tarifs. Pour
            comparer les deux modèles, additionnez tous les frais sur la durée que vous prévoyez ;
            le calcul est détaillé dans{" "}
            <Link
              to="/articles/$slug"
              params={{ slug: "scpi-isr-rendement-net-reel-apres-frais-et-impots" }}
            >
              SCPI ISR : ce qui reste après frais et impôts
            </Link>
            .
          </p>
          <p>
            [À COMPLÉTER : liste des SCPI distribuées par le cabinet. Statut actuel : À VALIDER]
          </p>

          <h2>Le délai de jouissance : plusieurs mois sans revenu</h2>
          <p>
            Vos parts ne donnent pas droit aux revenus dès la souscription. Le délai de jouissance
            est la période d'attente entre l'enregistrement des parts et le premier revenu. Chaque
            SCPI fixe le sien dans sa note d'information, et il se compte en mois. La société de
            gestion s'en sert pour investir votre argent avant de vous servir un revenu.
          </p>
          <p>
            Deux conséquences pratiques. La première année ne produit qu'une fraction du revenu
            d'une année pleine. Et si vous achetez à crédit, vos mensualités commencent avant vos
            premiers revenus : prévoyez la trésorerie pour cette période.
          </p>

          <h2>Revendre : possible, sans garantie de délai ni de prix</h2>
          <p>
            Dans une SCPI à capital variable, le cas le plus courant, vous demandez le retrait de
            vos parts à la société de gestion, qui vous rembourse à la valeur de retrait : le prix
            de souscription diminué de la commission de souscription. Votre demande est servie quand
            une souscription nouvelle vient la compenser. Tant que la collecte est là, les retraits
            sont servis au fil des souscriptions. Quand elle se tarit, les demandes s'empilent dans
            un registre et attendent, parfois longtemps.
          </p>
          <p>
            Dans une SCPI à capital fixe, la vente passe par un marché secondaire tenu par la
            société de gestion : votre ordre de vente rencontre, ou non, un ordre d'achat, à un prix
            qui dépend de l'offre et de la demande.
          </p>
          <p>
            Le label ISR ne modifie aucun de ces mécanismes. Avant toute souscription, nous
            demandons le volume de parts en attente de retrait et son évolution sur quatre
            trimestres : c'est l'indicateur de liquidité le plus direct, et il figure dans le
            bulletin d'information de la SCPI.
          </p>

          <h2>Le prix de la part peut baisser</h2>
          <p>
            Le prix d'une part bouge rarement, ce qui donne une impression de sécurité. Il est fixé
            par la société de gestion, à partir de la valeur de reconstitution, elle-même tirée des
            expertises annuelles des immeubles. La loi encadre l'écart entre le prix de souscription
            et cette valeur (article L. 214-94 du Code monétaire et financier). Quand les expertises
            baissent, parce que les taux d'intérêt montent, que des locataires partent ou qu'un
            immeuble devient obsolète, la société de gestion abaisse le prix. La baisse s'applique
            en une fois, par décision, sans la progressivité d'un cours de bourse.
          </p>
          <p>
            Avant de souscrire, comparez le prix de la part à la valeur de reconstitution publiée
            dans le rapport annuel. Une part vendue au-dessus de cette valeur est plus exposée à une
            baisse qu'une part vendue en dessous. Une baisse passée ne disqualifie pas une SCPI :
            elle peut signaler une valorisation remise à niveau. Vous devez seulement la connaître.
          </p>
          <p>
            Un parc ancien et énergivore porte un risque supplémentaire : les obligations de
            rénovation des bâtiments tertiaires lui imposeront des travaux, ou une décote. Une
            démarche ISR sérieuse traite ce risque. Elle a aussi un coût, que le revenu distribué
            supporte.
          </p>

          <h2>La fiscalité des revenus, en direct</h2>
          <p>
            Les revenus d'une SCPI détenue en direct sont des{" "}
            <a href={SP_FONCIER} target="_blank" rel="noreferrer">
              revenus fonciers
            </a>
            . Ils s'ajoutent à vos autres revenus, sont imposés au barème de l'impôt sur le revenu
            et supportent{" "}
            <a href={SP_PS} target="_blank" rel="noreferrer">
              17,2&nbsp;% de prélèvements sociaux
            </a>
            . La hausse des prélèvements sociaux à 18,6&nbsp;%, entrée en vigueur en 2026, ne
            concerne pas les revenus fonciers. Vous êtes imposé sur votre quote-part du résultat de
            la SCPI, que vous l'ayez encaissée ou non.
          </p>
          <Tableau>
            <table>
              <thead>
                <tr>
                  <th>Votre tranche d'imposition</th>
                  <th>Impôt et prélèvements sociaux</th>
                  <th>Il vous reste, pour 100&nbsp;€ de revenu foncier net</th>
                </tr>
              </thead>
              <tbody>
                {fiscalite.map((f) => (
                  <tr key={f.tmi}>
                    <td>{f.tmi}</td>
                    <td>{f.total}</td>
                    <td>{f.reste}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Tableau>
          <p>
            Calcul simplifié, qui ne tient pas compte de la CSG déductible ni des revenus de source
            étrangère. Il suffit à poser le constat : à partir de la tranche à 30&nbsp;%, près de la
            moitié du revenu part en impôt, et la détention en pleine propriété en direct devient le
            mode le moins efficace.
          </p>
          <p>
            Le régime micro-foncier (abattement forfaitaire de 30&nbsp;% jusqu'à 15&#8239;000&nbsp;€
            de revenus fonciers bruts par an) n'est ouvert aux porteurs de parts que s'ils louent
            aussi un immeuble nu en direct (
            <a href={BOFIP_MICRO} target="_blank" rel="noreferrer">
              BOFiP, BOI-RFPI-DECLA-10
            </a>
            ). Si vos seuls revenus fonciers viennent de SCPI, vous relevez du régime réel, où les
            intérêts d'emprunt sont déductibles.
          </p>
          <p>
            À la revente, la plus-value suit le régime des{" "}
            <a href={SP_PV} target="_blank" rel="noreferrer">
              plus-values immobilières
            </a>{" "}
            : 19&nbsp;% d'impôt et 17,2&nbsp;% de prélèvements sociaux, après des abattements pour
            durée de détention qui exonèrent d'impôt au bout de 22 ans et de prélèvements sociaux au
            bout de 30 ans. Sur une durée de huit à dix ans, les frais d'entrée absorbent en général
            la plus-value : le sujet se pose peu.
          </p>
          <p>
            Les parts entrent dans l'assiette de l'
            <a href={SP_IFI_BIENS} target="_blank" rel="noreferrer">
              impôt sur la fortune immobilière
            </a>{" "}
            pour leur fraction représentative d'immeubles, y compris en unités de compte dans une
            assurance vie rachetable. L'IFI concerne les patrimoines immobiliers nets{" "}
            <a href={SP_IFI_CALCUL} target="_blank" rel="noreferrer">
              supérieurs à 1&#8239;300&#8239;000&nbsp;€
            </a>
            .
          </p>

          <h2>Quatre façons de détenir la même SCPI</h2>

          <h3>En direct, au comptant</h3>
          <p>
            Vous êtes associé de la SCPI, vous touchez l'intégralité des distributions sur votre
            compte, et vous les déclarez chaque année en revenus fonciers. C'est le mode le plus
            simple et celui qui donne accès à tout le marché. Il convient à un foyer non imposable
            ou dans la tranche à 11&nbsp;% qui cherche un complément de revenus.
          </p>

          <h3>En direct, à crédit</h3>
          <p>
            Vous empruntez pour acheter les parts, et les intérêts se déduisent de vos revenus
            fonciers au régime réel, ce qui réduit l'impôt pendant le remboursement. Le crédit
            amplifie le résultat dans les deux sens. Vos mensualités sont fixes, les revenus de la
            SCPI ne le sont pas, et le délai de jouissance crée un trou de trésorerie au départ. Si
            le prix de la part baisse, vous devez toujours le capital emprunté. Nous ne regardons ce
            montage que si vous pouvez payer la mensualité sans le revenu de la SCPI.
          </p>

          <h3>En nue-propriété</h3>
          <p>
            Vous achetez seulement la nue-propriété des parts, à un prix décoté, pour une durée
            fixée à l'avance. Pendant cette durée, un usufruitier perçoit les revenus : vous ne
            touchez rien et vous n'êtes pas imposé sur ces revenus. Au terme, vous devenez plein
            propriétaire sans rien payer de plus. Pour l'IFI, c'est en règle générale l'usufruitier
            qui déclare. Ce mode convient à un épargnant dans la tranche à 30&nbsp;% ou plus, qui
            n'a pas besoin de revenus aujourd'hui. Sa contrepartie est lourde : les parts sont quasi
            invendables avant le terme, et votre gain dépend du prix de la part ce jour-là.
          </p>

          <h3>En unités de compte, dans une assurance vie</h3>
          <p>
            L'assureur est l'associé de la SCPI ; vous détenez une unité de compte dans votre
            contrat. Les revenus sont réinvestis dans le contrat et ne sont pas imposés tant que
            vous ne rachetez pas. Au rachat, la fiscalité est celle de l'assurance vie. En échange,
            vous payez les frais du contrat, le choix se limite aux SCPI référencées par l'assureur,
            parfois avec un plafond, et certains assureurs ne reversent qu'une partie des loyers :
            demandez le chiffre par écrit. Vous disposez de{" "}
            <a href={SP_RENONCIATION} target="_blank" rel="noreferrer">
              30 jours calendaires
            </a>{" "}
            pour renoncer à un contrat que vous venez d'ouvrir, ce qui n'existe pas sous cette forme
            pour des parts achetées en direct.
          </p>
          <p>
            Les frais de nos deux contrats d'assurance vie s'ajoutent alors à ceux de la SCPI :
            jusqu'à {entreeAvMax} sur le versement, puis{" "}
            {fraisAv.map((c) => `${c.gestion} par an pour ${c.nom}`).join(" et ")}. [À COMPLÉTER :
            SCPI référencées en unités de compte dans ces deux contrats, frais d'entrée appliqués à
            ces supports, part des loyers reversée ; offre du cabinet en nue-propriété et
            accompagnement d'un achat à crédit]
          </p>
          <p>
            Pour comparer ces modes sur vos chiffres, le{" "}
            <Link to="/outils/comparateur-enveloppes">comparateur d'enveloppes</Link> donne une
            première piste.
          </p>

          <h2>Ce que nous vérifions avant de proposer une SCPI</h2>
          <p>
            Notre liste de SCPI est en cours de validation et n'est pas publiée : nous n'en nommons
            donc aucune ici. Les contrôles sont les mêmes pour toutes, et l'immobilier passe avant
            le label. Une SCPI aux comptes fragiles ne devient pas un bon placement parce que sa
            méthode ESG est sérieuse.
          </p>
          <ol>
            {verifications.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ol>
          <p>
            Tous ces éléments sont dans des documents publics : note d'information, rapport annuel,
            bulletin d'information, rapport extra-financier. La méthode de lecture détaillée est
            dans{" "}
            <Link to="/articles/$slug" params={{ slug: "scpi-isr-vs-scpi-classique" }}>
              SCPI ISR ou SCPI classique
            </Link>
            .
          </p>

          <h2>Souscrire avec nous, étape par étape</h2>
          <ol>
            {etapes.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ol>
          <p>
            Un bulletin de souscription signé et un virement émis vous engagent. Si la souscription
            fait suite à un démarchage ou s'accompagne d'un crédit affecté, des délais particuliers
            peuvent s'appliquer : faites-vous préciser par écrit, avant de signer, celui qui vous
            concerne.
          </p>

          <h2>Ce que nous ne faisons pas</h2>
          <ul>
            {nonFaisons.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <p>
            Placement-ethique.fr est édité par EXP Capital (SASU, RCS Versailles
            987&#8239;986&#8239;247, ORIAS n° 25005915, vérifiable sur{" "}
            <a href="https://www.orias.fr" target="_blank" rel="noreferrer">
              www.orias.fr
            </a>
            ). Les performances passées ne préjugent pas des performances futures.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section pt-4">
        <div className="container-prose max-w-3xl">
          <p className="eyebrow">Questions fréquentes</p>
          <h2 className="display-2 mt-4">Vos questions sur les SCPI ISR</h2>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border">
            {faqItems.map(({ q, a }) => (
              <details key={q} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  <h3 className="text-base font-medium">{q}</h3>
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-muted-foreground leading-relaxed">{a}</p>
              </details>
            ))}
          </div>

          <div className="prose-article mt-12">
            <h2>Pour aller plus loin</h2>
            <ul>
              <li>
                <Link to="/articles/$slug" params={{ slug: "guide-achat-scpi-isr" }}>
                  Guide d'achat SCPI ISR
                </Link>{" "}
                : les cinq filtres pour choisir, y compris parmi les SCPI que nous ne distribuons
                pas.
              </li>
              <li>
                <Link to="/articles/$slug" params={{ slug: "scpi-isr-environnementales-panorama" }}>
                  Panorama des SCPI ISR
                </Link>{" "}
                : les familles de SCPI labellisées.
              </li>
              <li>
                <Link
                  to="/articles/$slug"
                  params={{ slug: "foncieres-cotees-scpi-immobilier-durable-bourse" }}
                >
                  Foncières cotées ou SCPI
                </Link>{" "}
                : l'immobilier durable avec une revente quotidienne, et la volatilité qui va avec.
              </li>
              <li>
                <Link to="/articles/$slug" params={{ slug: "label-isr-que-garantit-il-vraiment" }}>
                  Label ISR : que garantit-il vraiment ?
                </Link>
              </li>
              <li>
                <Link to="/outils/type-investissement">Quel type d'investissement pour vous</Link>{" "}
                et <Link to="/outils/decodeur-label">décodeur de labels</Link> : deux outils, qui
                donnent des pistes.
              </li>
            </ul>
            <p>
              Les autres classes d'actifs sont sur la page <Link to="/placements">placements</Link>,
              et la détention en assurance vie ou en PER sur la page{" "}
              <Link to="/enveloppes">enveloppes</Link>.
            </p>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Cette page est informative et éducative. Elle ne constitue ni une recommandation ni un
            conseil en investissement : une recommandation est un avis écrit, formulé par un
            conseiller après échange avec vous.
          </p>
        </div>
      </section>

      <CTA
        eyebrow="Prochaine étape"
        title="Prendre rendez-vous"
        text="Un premier échange offert et sans engagement. Venez avec votre dernier avis d'imposition et, si vous en avez déjà une, la SCPI que vous envisagez : nous la passons aux mêmes contrôles."
      />
    </SiteLayout>
  );
}
