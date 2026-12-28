import type { CSSProperties, ReactNode } from "react";
import { Photo } from "@/components/Photo";
import type { NomPhoto } from "@/content/photos";

/** Sur fond encre, l'accent grenat passe en version claire pour rester lisible. */
const accentClair = { "--grenat": "var(--grenat-clair)" } as CSSProperties;

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  photo,
  position,
  enfantsSurPanneau = false,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  children?: ReactNode;
  /** Avec une photographie : en-tête sur fond encre, texte à gauche, image à droite. */
  photo?: NomPhoto;
  /** Cadrage de la photographie (`object-position`). */
  position?: string;
  /** Pose `children` (formulaire, liste) sur un panneau blanc, lisible sur fond encre. */
  enfantsSurPanneau?: boolean;
}) {
  if (!photo) {
    return (
      <section
        className="pt-16 md:pt-24 pb-12 md:pb-16"
        style={{ background: "var(--gradient-paper)" }}
      >
        <div className="container-prose">
          <p className="eyebrow fade-up">{eyebrow}</p>
          <h1 className="display-1 mt-5 max-w-4xl fade-up">{title}</h1>
          <p className="lead mt-6 max-w-2xl fade-up">{lead}</p>
          {children && <div className="mt-8 fade-up">{children}</div>}
        </div>
      </section>
    );
  }
  return (
    <section style={{ background: "var(--ink)" }} className="text-white">
      <div className="container-prose grid items-center gap-x-14 gap-y-10 pt-12 pb-14 md:pt-16 md:pb-20 lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0">
          <p className="eyebrow" style={accentClair}>
            {eyebrow}
          </p>
          <h1
            className="display-1 mt-5 text-white !text-[clamp(2.6rem,4.6vw,4.25rem)]"
            style={accentClair}
          >
            {title}
          </h1>
          <p
            className="mt-6 max-w-[36rem] text-lg leading-relaxed md:text-xl"
            style={{ color: "color-mix(in oklch, white 82%, transparent)" }}
          >
            {lead}
          </p>
          {children && (
            <div
              className={
                enfantsSurPanneau
                  ? "mt-8 rounded-[1.25rem] bg-card p-5 text-foreground"
                  : "mt-8 [&_.badge-a-valider]:!bg-card [&_.badge-verifie]:!bg-card"
              }
            >
              {children}
            </div>
          )}
        </div>
        <Photo
          nom={photo}
          position={position}
          prioritaire
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="aspect-[3/2] lg:aspect-[4/5]"
        />
      </div>
    </section>
  );
}
