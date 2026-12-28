// ============================================================
// REGISTRE DES ARTICLES — un fichier par article dans ./articles/
// ------------------------------------------------------------
// Chaque module exporte `meta` (ArticleMeta) et `Corps` (JSX de
// l'article). Ce registre lit tout le dossier : pour ajouter un article,
// il suffit de créer son fichier.
// ============================================================

import type { ArticleMeta } from "./article-types";
import { createElement, lazy, Suspense, type ComponentType } from "react";

// Deux lectures du même dossier. `?meta` ne garde que les métadonnées, chargées
// partout (listes, liens, plan du site). Le texte de chaque article reste dans
// son propre fichier JavaScript, téléchargé seulement quand on l'ouvre.
// `faq.tsx` et `lien.tsx` sont des composants d'article, pas des articles.
const metas = import.meta.glob<ArticleMeta>(["./articles/*.tsx", "!**/faq.tsx", "!**/lien.tsx"], {
  eager: true,
  query: "?meta",
  import: "meta",
});
const corps = import.meta.glob<ComponentType>(["./articles/*.tsx", "!**/faq.tsx", "!**/lien.tsx"], {
  import: "Corps",
});

/** Tous les articles, triés par date de publication décroissante. */
export const articles: ArticleMeta[] = Object.values(metas).sort((a, b) =>
  a.date < b.date ? 1 : -1,
);

const chemins = new Map(Object.entries(metas).map(([chemin, meta]) => [meta.slug, chemin]));
const charges = new Map<string, ComponentType>();
const differes = new Map<string, ComponentType>();

/** Charge le texte d'un article avant son affichage (loader de la route). */
export async function chargerCorps(slug: string): Promise<void> {
  const chemin = chemins.get(slug);
  if (chemin) charges.set(slug, await corps[chemin]());
}

/** Texte de l'article. À l'hydratation, le HTML du serveur reste affiché pendant le chargement. */
export function CorpsArticle({ slug }: { slug: string }) {
  let Corps = charges.get(slug) ?? differes.get(slug);
  if (!Corps) {
    const chemin = chemins.get(slug);
    if (!chemin) return null;
    Corps = lazy(async () => ({ default: await corps[chemin]() }));
    differes.set(slug, Corps);
  }
  return createElement(Suspense, { fallback: null }, createElement(Corps));
}

export function getArticle(slug: string): ArticleMeta | undefined {
  return articles.find((a) => a.slug === slug);
}

export type { ArticleMeta } from "./article-types";
