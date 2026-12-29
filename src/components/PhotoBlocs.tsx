import type { ReactNode } from "react";
import { Photo } from "@/components/Photo";
import type { NomPhoto } from "@/content/photos";

/** Deux photos décalées en hauteur, l'une plus large que l'autre. */
export function PhotoDuo({ gauche, droite }: { gauche: NomPhoto; droite: NomPhoto }) {
  return (
    <div className="container-prose my-8 grid grid-cols-[1.35fr_1fr] items-start gap-3 md:my-12 md:gap-6">
      <Photo nom={gauche} ratio="3/2" sizes="(min-width: 1200px) 640px, 58vw" />
      <Photo
        nom={droite}
        ratio="4/5"
        sizes="(min-width: 1200px) 460px, 42vw"
        className="mt-8 md:mt-16"
      />
    </div>
  );
}

/** Carte pleine largeur : texte d'un côté, photo bord à bord de l'autre (dessous sur téléphone). */
export function CartePhoto({
  nom,
  position,
  encre = false,
  className = "",
  children,
}: {
  nom: NomPhoto;
  position?: string;
  /** Fond encre et texte blanc, au lieu du fond blanc. */
  encre?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`grid overflow-hidden rounded-[1.75rem] lg:grid-cols-[1.45fr_1fr] ${encre ? "text-white" : "bg-card"} ${className}`}
      style={encre ? { background: "var(--ink)" } : undefined}
    >
      <div className="min-w-0 p-7 md:p-12">{children}</div>
      <div className="relative min-h-60 lg:min-h-0">
        <Photo
          nom={nom}
          position={position}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="absolute inset-0 h-full !rounded-none"
        />
      </div>
    </div>
  );
}
