import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { CTA } from "@/components/CTA";
import { QuestionForm } from "@/components/QuestionForm";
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
    title: "Plus de 80 articles",
    body: "Labels, frais, fiscalité, transmission. Écrits et signés par nous.",
  },
] as const;

const placements = [
  {
    title: "Assurance vie responsable",
    body: "L'enveloppe la plus souple de l'épargne française, investie en supports ISR vérifiés, avec une fiscalité allégée après 8 ans.",
  },
  {
    title: "PER : retraite responsable",
    body: "Des versements déductibles de votre revenu imposable, un capital pour la retraite et des supports choisis selon vos critères.",
  },
  {
    title: "SCPI et immobilier durable",
    body: "Pierre-papier labellisée ISR, rénovation énergétique, immobilier de santé ou d'éducation : des immeubles identifiés, dont le rapport annuel donne la liste.",
  },
  {
    title: "Actions et ETF ISR",
    body: "Fonds indiciels et fonds actifs filtrés selon des critères ESG. Nous regardons la méthode de filtrage avant le nom du produit.",
  },
  {
    title: "Épargne solidaire",
    body: "Fonds de partage et finance solidaire labellisée Finansol : une partie du rendement finance des projets à impact social.",
  },
  {
    title: "Obligations vertes",
    body: "Elles financent des projets environnementaux identifiés, à condition de vérifier à quoi l'argent a servi.",
  },
];

/* ────────────────────────────────── Page ────────────────────────────────── */

function HomePage() {
  return (
    <SiteLayout>
      {/* Hero : la question d'abord, les deux conseillers en face */}
      <section className="container-prose flex flex-wrap items-start gap-x-14 gap-y-12 pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="min-w-0 flex-[7_1_31rem]">
          <h1 className="display-1">
            Posez-nous la question que votre banque{" "}
            <em style={{ color: "var(--grenat)" }}>esquive.</em>
          </h1>
          <p className="mt-7 max-w-[35rem] text-xl leading-normal text-muted-foreground">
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

      {/* Les placements */}
      <section className="container-prose">
        <div className="panneau">
          <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-5">
            <h2 className="display-2 max-w-[40rem]">
              Les placements que nous proposons, et ce que nous y vérifions
            </h2>
            <Link to="/placements" className="btn-ghost">
              Voir tous les placements
            </Link>
          </div>
          <div className="mt-9 grid gap-x-14 md:grid-cols-2">
            {placements.map((p) => (
              <div key={p.title} className="border-t border-border py-5">
                <h3 className="text-[1.2rem]">{p.title}</h3>
                <p className="mt-1.5 mb-0 text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 mb-0">
            Nouveau sur le sujet ? Lisez{" "}
            <Link to="/placement-ethique" className="font-medium underline underline-offset-4">
              le guide du placement éthique
            </Link>{" "}
            ou voyez{" "}
            <Link
              to="/cgp-investissement-responsable"
              className="font-medium underline underline-offset-4"
            >
              comment travaille un CGP en investissement responsable
            </Link>
            .
          </p>
        </div>
      </section>

      <CTA
        eyebrow=""
        title="De vive voix, c'est souvent plus simple."
        text="Un échange en visio avec Sébastien ou Alexandre. Vous repartez avec des pistes et la liste de ce qu'il reste à vérifier."
      />
    </SiteLayout>
  );
}
