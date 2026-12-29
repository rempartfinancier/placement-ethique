import { Photo } from "@/components/Photo";
import type { ArticleMeta } from "@/content/article-types";
import { photoArticle } from "@/content/photos-articles";

type Props = {
  article: ArticleMeta;
  /** Petite image de liste : un seul fichier de 600 px, sans texte alternatif. */
  vignette?: boolean;
  prioritaire?: boolean;
  sizes?: string;
  className?: string;
};

/** Chemin, sans extension, des dérivés WebP d'une image propre à un article. */
const base = (image: string) => image.replace(/\.[a-z]+$/i, "");

/**
 * Image d'un article : la sienne (`meta.image`, avec ses dérivés `-600`, `-900`
 * et `-1600.webp`) ou, à défaut, la photo de la banque choisie pour lui.
 */
export function PhotoArticle({
  article,
  vignette = false,
  prioritaire = false,
  sizes,
  className = "",
}: Props) {
  if (!article.image) {
    return (
      <Photo
        nom={photoArticle(article.slug, article.category)}
        alt={vignette ? "" : undefined}
        vignette={vignette}
        prioritaire={prioritaire}
        sizes={sizes}
        className={className}
      />
    );
  }
  const nom = base(article.image);
  return (
    <img
      src={`${nom}-${vignette ? 600 : 1600}.webp`}
      srcSet={vignette ? undefined : `${nom}-900.webp 900w, ${nom}-1600.webp 1600w`}
      sizes={vignette ? undefined : sizes}
      width={article.imageWidth}
      height={article.imageHeight}
      alt={vignette ? "" : (article.imageAlt ?? "")}
      loading={prioritaire ? "eager" : "lazy"}
      fetchPriority={prioritaire ? "high" : undefined}
      decoding="async"
      className={`block w-full rounded-[1.25rem] object-cover ${className}`}
    />
  );
}
