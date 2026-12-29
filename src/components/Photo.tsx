import { photos, type NomPhoto } from "@/content/photos";

type Props = {
  nom: NomPhoto;
  /** Proportions du cadre, au format CSS (« 3/2 », « 4/5 », « 16/9 »…). Par défaut : celles du fichier.
   *  Pour des proportions qui changent selon l'écran, ne pas passer `ratio` et mettre des classes
   *  `aspect-[…]` dans `className`. */
  ratio?: string;
  /** Texte alternatif. Par défaut celui de la banque ; passer "" pour une photo purement décorative. */
  alt?: string;
  /** À réserver à la photo visible sans défilement : chargée en priorité. */
  prioritaire?: boolean;
  /** Attribut `sizes` : largeur occupée à l'écran. */
  sizes?: string;
  /** Classes ajoutées au cadre (largeur, marges, arrondi différent…). */
  className?: string;
  /** Cadrage dans le cadre, au format CSS `object-position`. */
  position?: string;
  /** Petite image de liste : ne sert que le fichier de 600 px, pour alléger les longues grilles. */
  vignette?: boolean;
};

/**
 * Photographie de la banque du site, dans un cadre arrondi.
 * Deux largeurs sont servies (900 px et grande) : le navigateur choisit.
 * Les listes demandent `vignette` (600 px).
 */
export function Photo({
  nom,
  ratio,
  alt,
  prioritaire = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
  position,
  vignette = false,
}: Props) {
  const p = photos[nom];
  return (
    <img
      src={`/images/photos/${nom}${vignette ? "-600" : ""}.webp`}
      srcSet={
        vignette
          ? undefined
          : `/images/photos/${nom}-900.webp 900w, /images/photos/${nom}.webp ${p.largeur}w`
      }
      sizes={vignette ? undefined : sizes}
      width={p.largeur}
      height={p.hauteur}
      alt={alt ?? p.alt}
      loading={prioritaire ? "eager" : "lazy"}
      fetchPriority={prioritaire ? "high" : undefined}
      decoding="async"
      className={`block w-full rounded-[1.25rem] object-cover ${className}`}
      style={{ aspectRatio: ratio, objectPosition: position }}
    />
  );
}
