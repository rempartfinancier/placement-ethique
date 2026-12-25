import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

// Bannière de consentement aux traceurs — affichée dès la première visite,
// AVANT tout chargement de Google Tag Manager : aucun traceur ne part sans
// accord explicite. « Continuer sans accepter » est aussi visible et aussi
// simple que « Accepter » (lignes directrices CNIL). Le choix est conservé
// 13 mois (localStorage) puis redemandé, et reste modifiable à tout moment
// via « Gérer les cookies » (footer) ou la politique de confidentialité —
// ces liens émettent l'évènement OUVRIR_COOKIES_EVENT.

export const OUVRIR_COOKIES_EVENT = "pe-cookies-ouvrir";

// Clé renommée quand le bandeau a annoncé le pixel Meta : l'accord est redemandé.
const STORAGE_KEY = "pe-consent-traceurs-2";
// Conteneur GTM dédié à placement-ethique.fr (GO-LIVE-CHECKLIST item 3,
// résolu). Le snippet <noscript>/<iframe> fourni par Google n'est
// délibérément pas repris : il se charge inconditionnellement (aucune
// exécution JS requise), donc rien ne peut le faire respecter le
// consentement — contrairement à chargerGtm() ci-dessous, qui ne s'exécute
// qu'après acceptation explicite.
const GTM_ID = "GTM-MP3Z8XWH";
const VALIDITE_MS = 13 * 30 * 24 * 60 * 60 * 1000; // ≈ 13 mois (CNIL)

type Choix = "accepte" | "refuse";

function lireChoix(): Choix | null {
  try {
    const brut = localStorage.getItem(STORAGE_KEY);
    if (!brut) return null;
    const stocke = JSON.parse(brut) as { choix?: Choix; date?: string };
    if (!stocke.choix || !stocke.date) return null;
    // Consentement (ou refus) expiré → on redemande.
    if (Date.now() - new Date(stocke.date).getTime() > VALIDITE_MS) return null;
    return stocke.choix;
  } catch {
    return null;
  }
}

function chargerGtm() {
  if (document.querySelector('script[src*="googletagmanager.com/gtm.js"]')) return;
  const w = window as Window & { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

// Efface les cookies de mesure et de publicité déjà posés.
function effacerCookies() {
  const domaines = ["", location.hostname, `.${location.hostname.replace(/^www\./, "")}`];
  for (const nom of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (!/^(_ga|_gid|_fbp|_fbc|_gcl)/.test(nom)) continue;
    for (const d of domaines) {
      document.cookie = `${nom}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const choix = lireChoix();
    if (choix === "accepte") chargerGtm();
    else {
      effacerCookies();
      if (choix === null) setVisible(true);
    }

    const ouvrir = () => setVisible(true);
    window.addEventListener(OUVRIR_COOKIES_EVENT, ouvrir);
    return () => window.removeEventListener(OUVRIR_COOKIES_EVENT, ouvrir);
  }, []);

  function decider(choix: Choix) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ choix, date: new Date().toISOString() }));
    } catch {
      /* stockage indisponible : le choix ne vaut que pour cette page */
    }
    setVisible(false);
    if (choix === "accepte") return chargerGtm();
    effacerCookies();
    // Retrait d'un accord : on recharge pour arrêter les traceurs déjà actifs.
    if (document.querySelector('script[src*="googletagmanager.com/gtm.js"]')) location.reload();
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Gestion des cookies"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background px-3 py-2"
      style={{ boxShadow: "var(--shadow-elevated)" }}
    >
      <div className="mx-auto flex max-w-4xl items-center gap-2">
        <p className="flex-1 text-xs leading-snug text-muted-foreground">
          Mesure d'audience et publicité (Google, Meta) après accord.{" "}
          <Link to="/confidentialite" className="underline">
            Détails
          </Link>
        </p>
        <button
          type="button"
          className="btn-ghost text-xs"
          style={{ padding: "0.6rem 0.8rem" }}
          onClick={() => decider("refuse")}
        >
          Refuser
        </button>
        <button
          type="button"
          className="btn-ghost text-xs"
          style={{ padding: "0.6rem 0.8rem" }}
          onClick={() => decider("accepte")}
        >
          Accepter
        </button>
      </div>
    </div>
  );
}
