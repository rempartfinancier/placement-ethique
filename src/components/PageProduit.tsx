import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";

/* Briques de mise en page des pages produits (/assurance-vie-ethique,
   /per-ethique, /scpi-isr) : en-tête, résumé chiffré, blocs de texte sur
   fond bleu ou en panneau blanc, photographies, FAQ. Aplats uniquement. */

export type PhotoProduit = {
  src: string;
  alt: string;
  largeur: number;
  hauteur: number;
  credit?: string;
};

/** Emplacement de photographie. Sans image fournie, rien n'est rendu. */
export function Photo({
  photo,
  format = "large",
}: {
  photo: PhotoProduit | null;
  format?: "tete" | "large";
}) {
  if (!photo) return null;
  return (
    <figure className="container-prose my-8 md:my-12">
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.largeur}
        height={photo.hauteur}
        loading={format === "tete" ? "eager" : "lazy"}
        decoding="async"
        className={`block w-full rounded-[1.75rem] object-cover ${
          format === "tete" ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/3] md:aspect-[16/7]"
        }`}
      />
      {photo.credit && (
        <figcaption className="mt-2 text-sm text-muted-foreground">{photo.credit}</figcaption>
      )}
    </figure>
  );
}

export function HeroProduit({
  rubrique,
  titre,
  chapo,
}: {
  rubrique: string;
  titre: ReactNode;
  chapo: ReactNode;
}) {
  return (
    <section className="container-prose pt-10 pb-10 md:pt-14 md:pb-14">
      <p className="eyebrow">
        <Link to="/placements" className="underline underline-offset-4">
          Placements
        </Link>
        <span aria-hidden>·</span>
        {rubrique}
      </p>
      <h1 className="display-1 mt-5 max-w-[60rem]">{titre}</h1>
      <p className="mt-7 max-w-[42rem] text-xl leading-normal text-muted-foreground">{chapo}</p>
    </section>
  );
}

/** Panneau blanc d'ouverture : le résumé en quelques lignes, les frais en grands chiffres. */
export function Resume({
  chiffres,
  note,
  children,
}: {
  chiffres: { libelle: string; valeur: string; detail: string }[];
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="container-prose">
      <div className="panneau">
        <p className="m-0 max-w-[46rem] text-xl leading-relaxed">{children}</p>
        <dl className="m-0 mt-9 grid gap-x-14 gap-y-8 md:grid-cols-2">
          {chiffres.map((c) => (
            <div key={c.libelle} className="border-t-[3px] border-foreground pt-4">
              <dt className="text-sm font-semibold">{c.libelle}</dt>
              <dd className="m-0 mt-1 font-display text-[clamp(3rem,5.5vw,4.75rem)] leading-none tabular-nums">
                {c.valeur}
              </dd>
              <dd className="m-0 mt-2.5 max-w-[26rem] text-muted-foreground">{c.detail}</dd>
            </div>
          ))}
        </dl>
        {note && <p className="mt-8 mb-0 text-sm text-muted-foreground">{note}</p>}
      </div>
    </section>
  );
}

export function Sommaire({ entrees }: { entrees: { id: string; label: string }[] }) {
  return (
    <nav aria-label="Sommaire" className="container-prose pt-10 md:pt-14">
      <div className="mx-auto max-w-[62rem]">
        <ol className="m-0 list-none gap-x-14 border-t border-foreground p-0 md:columns-2 md:border-t-0">
          {entrees.map((s, i) => (
            <li key={s.id} className="break-inside-avoid border-b border-input">
              <a href={`#${s.id}`} className="group flex gap-4 py-3">
                <span className="w-6 shrink-0 tabular-nums text-muted-foreground">{i + 1}</span>
                <span className="font-medium group-hover:underline group-hover:underline-offset-4">
                  {s.label}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

const PROSE =
  "prose-article mx-auto max-w-3xl [&>h2]:scroll-mt-24 [&>h2:first-child]:mt-0 [&>h3:first-child]:mt-0";

/** Texte courant, posé sur le fond bleu. */
export function Bloc({ children }: { children: ReactNode }) {
  return (
    <section className="container-prose py-10 md:py-14">
      <div className={PROSE}>{children}</div>
    </section>
  );
}

/** Texte courant dans un panneau blanc. */
export function BlocPanneau({ children }: { children: ReactNode }) {
  return (
    <section className="container-prose py-2">
      <div className="panneau mx-auto max-w-[62rem]">
        <div className={PROSE}>{children}</div>
      </div>
    </section>
  );
}

/** Liste des cas où le produit ne convient pas, en carte bordée. */
export function CarteListe({ titre, items }: { titre: string; items: ReactNode[] }) {
  return (
    <div className="card-paper">
      <h3 className="!mt-0">{titre}</h3>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function Tableau({ children }: { children: ReactNode }) {
  return <div className="overflow-x-auto hyphens-auto md:hyphens-manual">{children}</div>;
}

/** Panneau encre : les limites du cabinet, puis la mention de l'éditeur. */
export function Limites({
  id,
  items,
  children,
}: {
  id: string;
  items: ReactNode[];
  children: ReactNode;
}) {
  const filet = "color-mix(in oklch, white 28%, transparent)";
  return (
    <section className="container-prose py-2">
      <div className="panneau-encre">
        <h2 id={id} className="display-2 scroll-mt-24">
          Ce que nous ne faisons pas
        </h2>
        <ul className="m-0 mt-8 grid list-none gap-x-14 p-0 md:grid-cols-2">
          {items.map((item, i) => (
            <li key={i} className="border-t py-5 leading-relaxed" style={{ borderColor: filet }}>
              {item}
            </li>
          ))}
        </ul>
        <p
          className="m-0 border-t pt-5 text-sm leading-relaxed [&_a]:underline [&_a]:underline-offset-4"
          style={{ borderColor: filet, color: "color-mix(in oklch, white 84%, transparent)" }}
        >
          {children}
        </p>
      </div>
    </section>
  );
}

export function Faq({
  titre,
  items,
  children,
}: {
  titre: string;
  items: { q: string; a: string }[];
  children?: ReactNode;
}) {
  return (
    <section id="faq" className="container-prose scroll-mt-24 py-2">
      <div className="panneau">
        <h2 className="display-2 max-w-[40rem]">{titre}</h2>
        <div className="mt-8 border-t border-foreground">
          {items.map(({ q, a }) => (
            <details key={q} className="group border-b border-input py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[1.1rem] leading-snug">{q}</h3>
                <ChevronDown
                  size={20}
                  aria-hidden
                  className="mt-0.5 shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 mb-0 max-w-3xl leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
        {children && <p className="mt-6 mb-0 text-sm text-muted-foreground">{children}</p>}
      </div>
    </section>
  );
}
