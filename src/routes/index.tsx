import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { CTA } from "@/components/CTA";
import { QuestionForm } from "@/components/QuestionForm";
import { LeadMagnetForm } from "@/components/LeadMagnetForm";
import { Photo } from "@/components/Photo";
import type { NomPhoto } from "@/content/photos";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Placement éthique : investir sans greenwashing | Placement-éthique.fr" },
      {
        name: "description",
        content:
          "Cabinet de gestion de patrimoine spécialisé en investissement responsable : nous vérifions ce que les labels ISR, Greenfin et SFDR garantissent vraiment avant de vous orienter. Assurance vie, PER, SCPI — sans greenwashing.",
      },
      {
        property: "og:title",
        content: "Placement éthique : investir sans greenwashing | Placement-éthique.fr",
      },
      { property: "og:url", content: "https://placement-ethique.fr/" },
    ],
    links: [{ rel: "canonical", href: "https://placement-ethique.fr/" }],
  }),
  component: HomePage,
});

/* ─────────────────────────── Données de la page ─────────────────────────── */

const conseillers = [
  {
    img: "/sebastien.jpeg",
    nom: "Sébastien Petrisot",
    role: "Responsable relations investisseurs",
  },
  {
    img: "/alexandre.jpg",
    nom: "Alexandre Pollet",
    role: "Communication, contenu et partenariats",
  },
];

const constats = [
  {
    chiffre: "Des centaines",
    label: "de fonds déclassés",
    body: "Fin 2022, plusieurs centaines de fonds européens ont été reclassés du niveau le plus exigeant de la réglementation SFDR (Article 9) vers un niveau inférieur, d'après les recensements de Morningstar.",
  },
  {
    chiffre: "3 labels",
    label: "aux promesses différentes",
    body: "Label ISR, Greenfin, Finansol : trois référentiels français qui ne mesurent pas la même chose et n'ont pas le même niveau d'exigence. Notre décodeur de labels détaille ce que chacun contrôle.",
  },
  {
    chiffre: "0 audit",
    label: "fait par les brochures",
    body: "Le document commercial d'un fonds n'est pas contrôlé comme son rapport réglementaire. Ce qui se vérifie figure dans le DIC, l'inventaire et le reporting SFDR : nous partons de ces trois documents.",
  },
];

const methode: { title: string; body: string; photo: NomPhoto }[] = [
  {
    title: "Vérifier",
    body: "Nous lisons les rapports réglementaires (SFDR, DIC, inventaires de portefeuille) avant les brochures commerciales. Un fonds « vert » n'entre dans nos pistes qu'une fois vérifié ce qu'il détient.",
    photo: "lecture-jardin",
  },
  {
    title: "Expliquer",
    body: "Label ISR, Greenfin, Finansol, Article 8 ou 9 : chacun garantit un point précis et laisse le reste de côté. Nous vous disons lequel, pour que vous jugiez par vous-même.",
    photo: "pile-de-livres",
  },
  {
    title: "Suivre chaque année",
    body: "Un fonds peut perdre son label, changer de stratégie ou être reclassé. Une fois par an, nous vérifions que vos supports correspondent encore à ce que vous aviez demandé.",
    photo: "grange-verger",
  },
];

const questions = [
  {
    q: "Le premier échange est-il gratuit, et pourquoi ?",
    a: "Oui, et il le restera. Les assureurs et les sociétés de gestion nous rémunèrent comme apporteurs d'affaires, sur les frais des contrats. Vous ne recevrez pas de facture pour un échange avec nous.",
    lien: { href: "#grille", label: "La grille est juste en dessous." },
  },
  {
    q: "Faut-il déjà avoir un capital à placer ?",
    a: "Non. Nous partons de ce que vous voulez faire de votre épargne. Certains placements imposent un minimum de versement : quand c'est le cas, nous le disons pendant l'échange.",
  },
  {
    q: "Vais-je être relancé ensuite ?",
    a: "Vous recevez un email qui récapitule les pistes évoquées, puis la décision vous appartient. Si vous ne donnez pas suite, nous n'insistons pas.",
  },
];

// Mêmes chiffres que la grille détaillée de /tarifs (const `solutions` de
// src/routes/tarifs.tsx). Toute modification se fait aux deux endroits.
const grille = [
  {
    placement: "Assurance vie",
    entree: "1\u00a0%",
    entreeDetail:
      "jusqu'à 200\u00a0000\u00a0€, puis 0,50\u00a0% jusqu'à 400\u00a0000\u00a0€, puis 0\u00a0%.",
    annuel: "1,00 à 1,08\u00a0%",
    annuelDetail: "de frais de gestion, selon le contrat.",
  },
  {
    placement: "PER",
    entree: "1\u00a0%",
    entreeDetail: "avec les mêmes paliers que l'assurance vie.",
    annuel: "1,00\u00a0%",
    annuelDetail: "de frais de gestion.",
  },
  {
    placement: "SCPI",
    entree: "≈\u00a012\u00a0%",
    entreeDetail:
      "de frais de souscription, les mêmes qu'en direct. La moitié environ nous revient. À partir de 100\u00a0000\u00a0€ investis, nous vous reversons 2\u00a0%.",
    annuel: "0\u00a0%",
    annuelDetail:
      "pour le cabinet. Les frais de gestion de la SCPI figurent dans sa note d'information.",
  },
];

const outils = [
  {
    to: "/outils/decodeur-label",
    title: "Décodeur de labels",
    body: "Ce que garantit chaque label, ce qu'il laisse de côté, et comment vérifier qu'un fonds le détient.",
  },
  {
    to: "/outils/simulateur",
    title: "Projection d'épargne",
    body: "Année par année, frais et fiscalité de l'assurance vie et du PER compris.",
  },
  {
    to: "/outils/empreinte-carbone-epargne",
    title: "Empreinte carbone de votre épargne",
    body: "Un ordre de grandeur de ce que financent vos placements actuels.",
  },
  {
    to: "/guide",
    title: "Diagnostic de votre contrat «\u00a0ISR\u00a0»",
    body: "Huit documents à réunir, une grille notée sur 40. En PDF.",
  },
  {
    to: "/articles",
    title: "90 articles",
    body: "Labels, frais, fiscalité, transmission. Écrits et signés par nous.",
  },
] as const;

const placements: {
  title: string;
  body: string;
  photo: NomPhoto;
  /** Page dédiée ; à défaut, la carte mène à la liste des placements. */
  vers?: "/assurance-vie-ethique" | "/per-ethique" | "/scpi-isr";
}[] = [
  {
    title: "Assurance vie responsable",
    body: "L'enveloppe la plus souple de l'épargne française, investie en supports ISR vérifiés, avec une fiscalité allégée après 8 ans.",
    photo: "famille-plage",
    vers: "/assurance-vie-ethique",
  },
  {
    title: "PER : retraite responsable",
    body: "Des versements déductibles de votre revenu imposable, un capital pour la retraite et des supports choisis selon vos critères.",
    photo: "marcheur-horizon",
    vers: "/per-ethique",
  },
  {
    title: "SCPI et immobilier durable",
    body: "Pierre-papier labellisée ISR, rénovation énergétique, immobilier de santé ou d'éducation : des immeubles identifiés, dont le rapport annuel donne la liste.",
    photo: "paris-toits",
    vers: "/scpi-isr",
  },
  {
    title: "Actions et ETF ISR",
    body: "Fonds indiciels et fonds actifs filtrés selon des critères ESG. Nous regardons la méthode de filtrage avant le nom du produit.",
    photo: "eoliennes-horizon",
  },
  {
    title: "Épargne solidaire",
    body: "Fonds de partage et finance solidaire labellisée Finansol : une partie du rendement finance des projets à impact social.",
    photo: "fenaison",
  },
  {
    title: "Obligations vertes",
    body: "Elles financent des projets environnementaux identifiés, à condition de vérifier à quoi l'argent a servi.",
    photo: "foret-lumiere",
  },
];

/* ────────────────────────────────── Page ────────────────────────────────── */

const blancDoux = "color-mix(in oklch, white 82%, transparent)";

function HomePage() {
  return (
    <SiteLayout>
      {/* Hero : fond encre, la question qui dérange, deux photos */}
      <section style={{ background: "var(--ink)" }} className="text-white">
        <div className="container-prose grid items-center gap-x-16 gap-y-12 pt-12 pb-16 md:pt-16 md:pb-24 lg:grid-cols-[1.08fr_1fr]">
          <div className="min-w-0">
            <h1 className="display-1 text-white">
              Votre épargne finance quelque chose.{" "}
              <em style={{ color: "var(--grenat-clair)" }}>Savez-vous quoi ?</em>
            </h1>
            <p className="mt-7 max-w-[34rem] text-xl leading-normal" style={{ color: blancDoux }}>
              Nous sommes un cabinet de gestion de patrimoine. Avant de proposer un support dit
              responsable, nous lisons son rapport réglementaire et la liste de ce qu'il détient.
              Vous savez ce que vous achetez, ce que cela coûte et ce que nous touchons.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-grenat">
                Réserver un premier échange offert <ArrowRight size={16} aria-hidden />
              </Link>
              <a
                href="#question"
                className="btn-ghost"
                style={{
                  color: "white",
                  borderColor: "color-mix(in oklch, white 40%, transparent)",
                }}
              >
                Poser une question par écrit
              </a>
            </div>
            <ul
              className="mt-10 flex flex-wrap gap-x-7 gap-y-2 text-[0.95rem]"
              style={{ color: "color-mix(in oklch, white 70%, transparent)" }}
            >
              <li>EXP Capital · ORIAS n° 25005915</li>
              <li>Rémunération publiée, ligne par ligne</li>
              <li>Aucun fonds « maison » à défendre</li>
            </ul>
          </div>

          <div className="relative min-w-0 pb-10 pl-6 sm:pl-12">
            <Photo
              nom="campagne-vallee"
              ratio="5/6"
              prioritaire
              sizes="(min-width: 1024px) 40vw, 90vw"
            />
            <Photo
              nom="eoliennes-tournesols"
              ratio="4/3"
              prioritaire
              sizes="(min-width: 1024px) 20vw, 45vw"
              className="absolute bottom-0 left-0 !w-[48%] border-[6px] border-[var(--ink)]"
            />
          </div>
        </div>
      </section>

      {/* Le constat */}
      <section className="container-prose grid items-center gap-x-16 gap-y-10 py-16 md:py-24 lg:grid-cols-[0.85fr_1fr]">
        <Photo nom="champ-laboure" ratio="4/5" sizes="(min-width: 1024px) 38vw, 100vw" />
        <div className="min-w-0">
          <h2 className="display-2">Le greenwashing est un risque documenté</h2>
          <p className="mt-5 max-w-[36rem] text-lg text-muted-foreground">
            Beaucoup d'épargnants qui veulent que leur argent serve leurs valeurs finissent par
            renoncer, faute de savoir à qui se fier. Trois faits donnent raison à leur méfiance.
          </p>
          <div className="mt-8 border-t border-foreground">
            {constats.map((c) => (
              <div
                key={c.label}
                className="grid gap-x-8 gap-y-2 border-b border-input py-6 sm:grid-cols-[11.5rem_1fr]"
              >
                <p className="m-0">
                  <span
                    className="block font-display text-4xl leading-none"
                    style={{ color: "var(--grenat)" }}
                  >
                    {c.chiffre}
                  </span>
                  <span className="mt-1.5 block font-semibold">{c.label}</span>
                </p>
                <p className="m-0 text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* La question par écrit, les deux conseillers en face */}
      <section id="question" className="container-prose scroll-mt-24">
        <div className="panneau flex flex-wrap items-start gap-x-14 gap-y-12">
          <div className="min-w-0 flex-[7_1_31rem]">
            <h2 className="display-2">
              Posez-nous la question que votre banque{" "}
              <em style={{ color: "var(--grenat)" }}>esquive.</em>
            </h2>
            <p className="mt-5 max-w-[35rem] text-lg text-muted-foreground">
              Écrivez-la ci-dessous. Sébastien et Alexandre, les deux conseillers du cabinet, la
              lisent et vous répondent par email sous 48 heures ouvrées.
            </p>
            <QuestionForm />
          </div>
          <div className="flex min-w-0 flex-[4_1_20rem] items-start gap-4 lg:pt-3">
            {conseillers.map((c, i) => (
              <figure key={c.nom} className={`min-w-0 flex-1 ${i === 1 ? "mt-14" : ""}`}>
                <img
                  src={c.img}
                  alt={c.nom}
                  width={420}
                  height={560}
                  loading="lazy"
                  className="block aspect-[3/4] w-full rounded-[1.15rem] object-cover"
                />
                <figcaption className="mt-3 text-[0.95rem] leading-snug">
                  <strong className="font-semibold">{c.nom}</strong>
                  <br />
                  {c.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* La méthode */}
      <section className="container-prose py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-5">
          <h2 className="display-2">Comment nous travaillons</h2>
          <p className="max-w-[30rem] text-muted-foreground">
            Nous appliquons aux critères extra-financiers d'un placement la rigueur qu'un
            gestionnaire de patrimoine met dans la fiscalité ou l'allocation d'actifs.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {methode.map((m, i) => (
            <article key={m.title} className="overflow-hidden rounded-[1.25rem] bg-card">
              <Photo
                nom={m.photo}
                ratio="3/2"
                sizes="(min-width: 768px) 33vw, 100vw"
                className="!rounded-none"
              />
              <div className="p-7">
                <h3 className="font-display text-3xl">
                  <span style={{ color: "var(--grenat)" }}>{i + 1}.</span> {m.title}
                </h3>
                <p className="mt-3 mb-0 text-muted-foreground">{m.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Les placements */}
      <section style={{ background: "var(--ink)" }} className="text-white">
        <div className="container-prose py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-5">
            <h2 className="display-2 max-w-[40rem] text-white">
              Les placements que nous proposons, et ce que nous y vérifions
            </h2>
            <Link
              to="/placements"
              className="btn-ghost"
              style={{ color: "white", borderColor: "color-mix(in oklch, white 40%, transparent)" }}
            >
              Voir tous les placements
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {placements.map((p) => (
              <Link
                key={p.title}
                to={p.vers ?? "/placements"}
                className="group flex flex-col overflow-hidden rounded-[1.25rem] bg-card text-foreground"
              >
                <Photo
                  nom={p.photo}
                  ratio="3/2"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  className="!rounded-none"
                />
                <span className="flex flex-1 flex-col p-6">
                  <strong className="text-[1.2rem] font-semibold group-hover:underline group-hover:underline-offset-4">
                    {p.title}
                  </strong>
                  <span className="mt-2 flex-1 text-muted-foreground">{p.body}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.95rem] font-semibold">
                    En savoir plus <ArrowRight size={15} aria-hidden />
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 mb-0" style={{ color: blancDoux }}>
            Nouveau sur le sujet ? Lisez{" "}
            <Link
              to="/placement-ethique"
              className="font-medium text-white underline underline-offset-4"
            >
              le guide du placement éthique
            </Link>{" "}
            ou voyez{" "}
            <Link
              to="/cgp-investissement-responsable"
              className="font-medium text-white underline underline-offset-4"
            >
              comment travaille un CGP en investissement responsable
            </Link>
            .
          </p>
        </div>
      </section>

      {/* La grille de frais, en grand */}
      <section id="grille" className="container-prose scroll-mt-24 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-5">
          <h2 className="display-2 max-w-[33rem]">Ce que vous payez, et ce qui nous revient</h2>
          <p className="max-w-[27rem] text-muted-foreground">
            Nos rendez-vous ne sont pas facturés. Les assureurs et les sociétés de gestion nous
            rémunèrent comme apporteurs d'affaires, sur les frais ci-dessous.
          </p>
        </div>

        <div className="mt-10" role="table" aria-label="Frais par placement">
          <div
            role="row"
            className="hidden border-b-[3px] border-foreground pb-3 text-sm font-semibold md:grid md:grid-cols-[1.1fr_2fr_2fr] md:gap-x-8"
          >
            <span role="columnheader">Placement</span>
            <span role="columnheader">À l'entrée</span>
            <span role="columnheader">Chaque année</span>
          </div>
          {grille.map((ligne, i) => (
            <div
              key={ligne.placement}
              role="row"
              className={`grid gap-x-8 gap-y-5 border-foreground py-7 md:grid-cols-[1.1fr_2fr_2fr] ${
                i === 0 ? "border-t-[3px] md:border-t-0" : ""
              } ${i === grille.length - 1 ? "border-b-[3px]" : "border-b"}`}
            >
              <p role="rowheader" className="m-0 font-display text-3xl md:pt-2">
                {ligne.placement}
              </p>
              <div role="cell">
                <p className="m-0 text-sm font-semibold md:hidden">À l'entrée</p>
                <p className="m-0 font-display text-[clamp(3rem,5.5vw,4.75rem)] leading-none tabular-nums">
                  {ligne.entree}
                </p>
                <p className="mt-2.5 mb-0 text-muted-foreground">{ligne.entreeDetail}</p>
              </div>
              <div role="cell">
                <p className="m-0 text-sm font-semibold md:hidden">Chaque année</p>
                <p className="m-0 font-display text-[clamp(3rem,5.5vw,4.75rem)] leading-none tabular-nums">
                  {ligne.annuel}
                </p>
                <p className="mt-2.5 mb-0 text-muted-foreground">{ligne.annuelDetail}</p>
              </div>
            </div>
          ))}
        </div>
        <Link
          to="/tarifs"
          className="mt-7 inline-flex items-center gap-2 py-2 font-semibold underline underline-offset-4"
        >
          La grille complète, ligne par ligne
        </Link>
      </section>

      {/* Les outils en accès libre */}
      <section className="container-prose flex flex-wrap gap-x-16 gap-y-10 pb-16 md:pb-24">
        <div className="min-w-0 flex-[5_1_22rem]">
          <h2 className="display-2">Vous préférez vérifier seul d'abord ?</h2>
          <p className="mt-5 text-muted-foreground">
            Rien ne vous oblige à nous parler. Les outils du site sont en accès libre et donnent des
            pistes. La lecture de votre situation complète se fait ensuite de vive voix, si vous le
            souhaitez.
          </p>
          <Link to="/outils" className="btn-ghost mt-7">
            Voir tous les outils
          </Link>
          <Photo
            nom="carnet-stylo"
            ratio="3/2"
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="mt-9"
          />
        </div>
        <div className="min-w-0 flex-[6_1_26rem] border-t border-foreground">
          {outils.map((o, i) => (
            <Link
              key={o.to}
              to={o.to}
              className={`group flex items-start justify-between gap-6 py-5 ${
                i === outils.length - 1 ? "border-b border-foreground" : "border-b border-input"
              }`}
            >
              <span>
                <strong className="text-[1.2rem] font-semibold group-hover:underline group-hover:underline-offset-4">
                  {o.title}
                </strong>
                <br />
                <span className="text-muted-foreground">{o.body}</span>
              </span>
              <ArrowRight size={20} className="mt-1 shrink-0" aria-hidden />
            </Link>
          ))}
        </div>
      </section>

      {/* Le guide gratuit */}
      <section className="container-prose pb-16 md:pb-24">
        <div
          className="grid items-center gap-x-12 gap-y-9 rounded-[1.75rem] border p-7 md:p-10 lg:grid-cols-[0.8fr_1.2fr]"
          style={{
            borderColor: "var(--grenat)",
            background: "color-mix(in oklch, var(--grenat) 5%, var(--card))",
          }}
        >
          <Photo nom="livre-the" ratio="4/3" sizes="(min-width: 1024px) 32vw, 100vw" />
          <div className="min-w-0">
            <p className="eyebrow">Guide gratuit, en PDF</p>
            <h2 className="display-3 mt-3 max-w-xl">
              Le diagnostic documentaire noté sur 40 pour votre contrat « ISR »
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              En 30 minutes, vérifiez si votre assurance vie ou votre PER étiqueté « ISR » publie ce
              qu'il devrait. Le guide contient la liste des 8 documents à réunir, un modèle d'email
              pour les demander, la grille de notation et la façon de lire votre score.
            </p>
            <LeadMagnetForm className="mt-6 max-w-xl" />
            <Link
              to="/guide"
              className="mt-4 inline-flex items-center gap-1.5 py-2 font-semibold underline underline-offset-4"
            >
              Voir le sommaire complet du guide
            </Link>
          </div>
        </div>
      </section>

      {/* Les questions d'avant rendez-vous */}
      <section className="container-prose">
        <div className="panneau">
          <h2 className="display-2 max-w-[44rem]">
            Ce qu'on nous demande avant un premier rendez-vous
          </h2>
          <div className="mt-9 flex flex-col gap-7">
            {questions.map((item) => (
              <div key={item.q} className="flex flex-wrap gap-x-7 gap-y-3.5">
                <p className="m-0 flex-[4_1_17.5rem] self-start rounded-[1.15rem_1.15rem_1.15rem_0.25rem] bg-background px-5 py-4 font-medium">
                  {item.q}
                </p>
                <p className="m-0 flex-[6_1_24rem] py-1">
                  {item.a}
                  {item.lien && (
                    <>
                      {" "}
                      <a href={item.lien.href} className="font-medium underline underline-offset-4">
                        {item.lien.label}
                      </a>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
          <Link
            to="/questions"
            className="mt-8 inline-flex items-center gap-2 py-2 font-semibold underline underline-offset-4"
          >
            Toutes les questions, avec nos réponses
          </Link>
        </div>
      </section>

      {/* Une respiration avant l'appel */}
      <section className="container-prose pt-16 md:pt-24">
        <Photo nom="cretes-brume" sizes="100vw" className="aspect-[4/3] md:aspect-[21/8]" />
      </section>

      <CTA
        eyebrow=""
        title="De vive voix, c'est souvent plus simple."
        text="Un échange en visio avec Sébastien ou Alexandre. Vous repartez avec des pistes et la liste de ce qu'il reste à vérifier."
      />
    </SiteLayout>
  );
}
