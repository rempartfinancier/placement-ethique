import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PhotoLarge } from "@/components/PageProduit";
import { PageHero } from "@/components/PageHero";
import { CartePhoto } from "@/components/PhotoBlocs";
import { Photo } from "@/components/Photo";
import { CTA } from "@/components/CTA";
import {
  ArrowRight,
  CalendarCheck,
  Eye,
  Link2,
  Scale,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      {
        title: "Qui sommes-nous ? Le cabinet qui vérifie avant d'affirmer | Placement-éthique.fr",
      },
      {
        name: "description",
        content:
          "Deux conseillers indépendants, un cabinet né d'un ras-le-bol du greenwashing : notre histoire, nos valeurs et notre rémunération publiée en clair — sans vernis.",
      },
      {
        property: "og:title",
        content: "Notre cabinet — Placement-éthique.fr",
      },
      {
        property: "og:url",
        content: "https://placement-ethique.fr/a-propos",
      },
    ],
    links: [{ rel: "canonical", href: "https://placement-ethique.fr/a-propos" }],
  }),
  component: AProposPage,
});

/* ─────────────────────────── Données de la page ─────────────────────────── */

const conseillers = [
  {
    img: "/sebastien.jpeg",
    fallback: "Sebastien+Petrisot",
    nom: "Sébastien Petrisot",
    role: "Responsable relations investisseurs",
    linkedin: "https://www.linkedin.com/in/s%C3%A9bastien-p%C3%A9trisot-a94832111/",
    bio: "Sébastien fait ce métier pour aider les épargnants à prendre de meilleures décisions. D'un placement responsable, il attend des règles claires et des actifs tangibles : une méthodologie écrite noir sur blanc et des critères que l'on retrouve dans le portefeuille.",
  },
  {
    img: "/alexandre.jpg",
    fallback: "Alexandre+Pollet",
    nom: "Alexandre Pollet",
    role: "Communication, contenu et partenariats",
    linkedin: "https://www.linkedin.com/in/alexandre-pollet-98704ba1/",
    bio: "Alexandre lit les offres du marché (méthodologies des labels, documents réglementaires, reportings) et en tire nos comparatifs. Il s'assure aussi que nos partenaires acceptent ce que nous exigeons ici : des frais publiés et des réponses nettes aux questions qui fâchent.",
  },
];

const valeurs = [
  {
    icon: SearchCheck,
    titre: "Vérification",
    phrase: "Nous cherchons la source avant d'écrire une affirmation.",
  },
  {
    icon: Eye,
    titre: "Transparence sur la rémunération",
    phrase: "Qui nous paie et combien : notre grille est publiée, chiffre par chiffre.",
  },
  {
    icon: Scale,
    titre: "Exigence sans dogmatisme",
    phrase:
      "Aucune posture absolutiste sur un label ou une stratégie : quand un débat existe, nous l'exposons au lieu de le trancher à votre place.",
  },
  {
    icon: CalendarCheck,
    titre: "Constance dans la durée",
    phrase:
      "Après la signature, nous vérifions dans le temps que vos placements correspondent encore à vos exigences.",
  },
];

/* ────────────────────────────────── Page ────────────────────────────────── */

function AProposPage() {
  return (
    <SiteLayout>
      <PageHero
        photo="mains-argile"
        eyebrow="Notre cabinet"
        title={
          <>
            Deux conseillers, une règle :{" "}
            <span className="italic" style={{ color: "var(--grenat)" }}>
              vérifier avant d'affirmer
            </span>
            .
          </>
        }
        lead="Ce site est tenu par deux conseillers en gestion de patrimoine. Nous jugeons un placement responsable sur ses documents, et nous montrons les nôtres : qui nous sommes, comment nous sommes payés, pour qui nous travaillons."
      />

      {/* 1. Qui sommes-nous ? */}
      <section className="section text-white" style={{ background: "var(--ink)" }}>
        <div className="container-prose">
          <div className="text-center mb-14">
            <p className="eyebrow justify-center" style={{ color: "var(--grenat-clair)" }}>
              Qui sommes-nous ?
            </p>
            <h2 className="display-2 mt-4">
              Deux personnes joignables, qui signent ce qu'elles écrivent
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 md:gap-12">
            {conseillers.map((c) => (
              <article
                key={c.nom}
                className="card-paper flex flex-col items-center text-center text-foreground"
              >
                <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-background bg-muted shadow-md">
                  <img
                    src={c.img}
                    alt={c.nom}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = `https://ui-avatars.com/api/?name=${c.fallback}&background=random`;
                    }}
                  />
                </div>
                <h3 className="font-display text-2xl mt-6">{c.nom}</h3>
                <p className="mt-1 text-sm font-medium" style={{ color: "var(--grenat)" }}>
                  {c.role}
                </p>
                <p className="mt-5 text-[15px] leading-relaxed text-foreground/80">{c.bio}</p>
                <a
                  href={c.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 text-sm font-medium underline underline-offset-4 transition-colors hover:text-[var(--grenat)]"
                >
                  Profil LinkedIn
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Récit d'origine + encadré d'humilité + valeurs */}
      <section
        className="section border-b border-border/40"
        style={{ background: "var(--gradient-paper)" }}
      >
        <div className="container-prose">
          <div className="grid items-start gap-12 md:grid-cols-12 lg:gap-16">
            {/* Récit */}
            <div className="md:col-span-7">
              <p className="eyebrow">D'où vient ce cabinet</p>
              <h2 className="display-3 mt-4 font-display">
                Né d'un constat : l'éthique est devenue un argument de vente avant d'être une
                méthode
              </h2>
              <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-foreground/80">
                <p>
                  Labels qui se multiplient, fonds reclassés du jour au lendemain vers des
                  catégories réglementaires moins exigeantes, promesses d'impact rarement vérifiées
                  : l'investissement responsable a un problème de confiance, et il l'a mérité.
                  Beaucoup d'épargnants qui veulent que leur argent serve leurs valeurs finissent
                  par renoncer, faute de savoir à qui se fier.
                </p>
                <p>
                  Placement-ethique.fr répond à cette défiance avec la rigueur qu'un gestionnaire de
                  patrimoine applique à la fiscalité ou à l'allocation d'actifs. Nous lisons les
                  documents réglementaires avant les brochures, et nous écrivons publiquement ce que
                  nous en concluons.
                </p>
                <div className="my-6 border-l-2 py-1 pl-6" style={{ borderColor: "var(--grenat)" }}>
                  <p className="text-[15px] leading-relaxed text-foreground/85">
                    Nous ne prétendons pas savoir mieux que vous ce qui est éthique. Il n'existe pas
                    de référentiel unique et incontesté, et quiconque affirme le contraire cherche
                    surtout à vous vendre le sien. Notre métier est de vérifier des faits : ce qu'un
                    label garantit, ce qu'un fonds détient, ce qu'un reporting publie. Quand
                    plusieurs lectures se défendent (exclure les secteurs controversés ou y rester
                    pour peser comme actionnaire, se satisfaire d'un label ou exiger davantage),
                    nous vous présentons les options sans imposer la nôtre.
                  </p>
                </div>
                <p>
                  Nous n'avons aucun fonds « maison » à défendre, et aucune banque ni société de
                  gestion n'est actionnaire de notre structure. Nous avons en revanche des liens
                  commerciaux : ils sont décrits plus bas et chiffrés sur notre page de tarifs.
                </p>
              </div>
            </div>

            {/* Valeurs */}
            <div className="md:col-span-5 card-paper">
              <p className="eyebrow" style={{ color: "var(--grenat)" }}>
                Nos valeurs
              </p>
              <ul className="mt-7 space-y-7">
                {valeurs.map(({ icon: Icon, titre, phrase }) => (
                  <li key={titre} className="flex gap-4">
                    <span
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                      style={{ background: "var(--accent)", color: "var(--grenat)" }}
                    >
                      <Icon size={18} aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-sans font-semibold text-lg">{titre}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{phrase}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <PhotoLarge nom="sentier-foret" />

      {/* 3. Approche éditoriale */}
      <section className="section border-b border-border/40">
        <div className="container-prose grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Photo nom="livre-feuille-morte" ratio="4/3" />
          <div>
            <p className="eyebrow">Notre approche éditoriale</p>
            <h2 className="display-2 mt-4">Ce que nous publions, et pourquoi</h2>
            <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-foreground/80">
              <p>
                Nous publions les réponses aux questions que les épargnants nous posent : ce que
                coûte un placement, ce qu'un label garantit et ce qu'il laisse de côté, les limites
                d'un produit, les comparaisons que le secteur évite. Ce que d'autres réservent à un
                rendez-vous commercial est ici en ligne.
              </p>
              <p>
                Un épargnant bien informé décide mieux, et nous préférons des clients qui savent ce
                qu'ils signent. On ne peut pas non plus reprocher au marché son opacité et cultiver
                la sienne.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/articles" className="btn-ghost">
                Parcourir nos articles <ArrowRight size={15} />
              </Link>
              <Link to="/questions" className="btn-ghost">
                Lire nos réponses <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Rémunération */}
      <section className="section border-b border-border/40">
        <div className="container-prose">
          <CartePhoto nom="collines-toscane">
            <p className="eyebrow" style={{ color: "var(--grenat)" }}>
              Notre rémunération
            </p>
            <h2 className="display-3 mt-3 font-display">Comment sommes-nous rémunérés ?</h2>
            <div className="mt-6 space-y-5 text-[16px] leading-relaxed text-foreground/85">
              <p>
                C'est la première question que nous posons aux acteurs que nous examinons ; elle
                vaut aussi pour nous. Nos rendez-vous sont offerts et sans engagement.
              </p>
              <p>
                Si vous décidez d'investir par notre intermédiaire, nous sommes rémunérés par les
                partenaires dont nous distribuons les solutions (assureurs, sociétés de gestion,
                plateformes), sous forme de commissions et de rétrocessions sur les frais. C'est le
                modèle habituel du courtage et de l'apport d'affaires.
              </p>
              <p className="font-medium text-foreground">
                Notre grille de rémunération est publiée, solution par solution et chiffre par
                chiffre.
              </p>
            </div>
            <Link to="/tarifs" className="btn-primary mt-8">
              Consulter notre grille complète <ArrowRight size={15} />
            </Link>
          </CartePhoto>
        </div>
      </section>

      <PhotoLarge nom="cretes-brume" />

      {/* 5. Le Réseau EXP Capital */}
      <section
        className="section relative overflow-hidden text-primary-foreground"
        style={{ background: "var(--gradient-encre)" }}
      >
        <div className="pointer-events-none absolute top-0 right-0 p-12 opacity-5" aria-hidden>
          <ShieldCheck size={400} />
        </div>
        <div className="container-prose relative z-10 max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4" style={{ color: "var(--grenat-clair)" }}>
              <ShieldCheck size={32} aria-hidden />
              <p className="eyebrow" style={{ color: "var(--grenat-clair)" }}>
                Notre cadre juridique
              </p>
            </div>
            <div className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 shadow-md backdrop-blur-sm">
              <span className="font-sans font-semibold text-xl uppercase tracking-widest text-white">
                EXP Capital
              </span>
            </div>
          </div>

          <h2 className="display-2 text-white">Le Réseau EXP Capital</h2>
          <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-white/80">
            <p>
              Nous vous demandons de vérifier qui se trouve derrière chaque promesse. Voici qui se
              trouve derrière ce site.
            </p>
            <ul className="mt-4 space-y-4">
              <li className="flex gap-3">
                <Link2
                  className="mt-1 shrink-0"
                  size={18}
                  style={{ color: "var(--grenat-clair)" }}
                  aria-hidden
                />
                <span>
                  <strong className="text-white">Placement-ethique.fr</strong> est notre identité et
                  notre philosophie de conseil.
                </span>
              </li>
              <li className="flex gap-3">
                <Link2
                  className="mt-1 shrink-0"
                  size={18}
                  style={{ color: "var(--grenat-clair)" }}
                  aria-hidden
                />
                <span>
                  <strong className="text-white">EXP Capital</strong> (SASU au capital de 1 000 €,
                  RCS Versailles 987 986 247) est l'entité qui édite ce site : elle est inscrite à
                  l'ORIAS sous le n° 25005915 (
                  <a
                    href="https://www.orias.fr"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                    style={{ color: "var(--grenat-clair)" }}
                  >
                    www.orias.fr
                  </a>
                  ) et nous fournit le cadre et les outils sécurisés pour exercer notre métier.
                </span>
              </li>
              <li className="flex gap-3">
                <Link2
                  className="mt-1 shrink-0"
                  size={18}
                  style={{ color: "var(--grenat-clair)" }}
                  aria-hidden
                />
                <span>
                  Les contenus de ce site sont informatifs et éducatifs : ils ne constituent pas un
                  conseil en investissement. Tout ce qui touche à votre situation personnelle se
                  décide de vive voix, avec votre conseiller, et jamais depuis une page web.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. CTA final */}
      <CTA
        eyebrow="Faisons connaissance"
        title="Vérifions ensemble ce que votre épargne finance"
        text="Un premier échange offert, sans engagement, pour faire le point sur vos placements actuels, vos objectifs et vos exigences. Vous repartez avec des pistes expliquées et sourcées."
      />
    </SiteLayout>
  );
}
