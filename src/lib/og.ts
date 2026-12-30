/**
 * Image de partage d'une page : public/og/<chemin>.jpg (« accueil » pour la
 * racine), produite par `bun run og` (scripts/og/generer.mjs). Une page sans
 * image générée (espace client, article ajouté depuis le dernier passage)
 * reçoit celle de l'accueil : jamais d'adresse introuvable.
 */
import manifeste from "../../scripts/og/manifeste.json";

export function imagePartage(chemin: string): string {
  const propre = chemin.replace(/\/+$/, "") || "/";
  const empreintes: Record<string, string> = manifeste;
  const cle = propre in empreintes ? propre : "/";
  // ?v= : les réseaux gardent une image en cache tant que son adresse ne change pas.
  return `https://placement-ethique.fr/og${cle === "/" ? "/accueil" : cle}.jpg?v=${empreintes[cle]}`;
}

/** Balises Open Graph et Twitter de l'image, posées une seule fois par la route racine. */
export function balisesImagePartage(chemin: string) {
  const url = imagePartage(chemin);
  return [
    { property: "og:image", content: url },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:image", content: url },
  ];
}
