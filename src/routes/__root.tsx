import { IMAGE_PARTAGE, ORGANISATION_JSON_LD, filAriane } from "@/lib/seo";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { rejouerEnvoisEnAttente } from "../lib/envoi-fiable";
import "../lib/leads-fiable";
import "../components/LeadGate";
import { CookieConsent } from "../components/CookieConsent";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page introuvable</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Cette page n'a pas pu se charger
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Une erreur est survenue de notre côté. Vous pouvez réessayer ou revenir à l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Réessayer
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Retour à l'accueil
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Placement-éthique.fr — L'investissement éthique, sans le vernis" },
      {
        name: "description",
        content:
          "Cabinet de gestion de patrimoine spécialisé en investissement éthique et responsable : ISR, ESG, labels décodés, assurance vie, PER, SCPI — sans greenwashing.",
      },
      { name: "author", content: "Placement-éthique.fr" },
      { property: "og:site_name", content: "Placement-éthique.fr" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMAGE_PARTAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: IMAGE_PARTAGE },
      {
        property: "og:title",
        content: "Placement-éthique.fr — L'investissement éthique, sans le vernis",
      },
      {
        property: "og:description",
        content:
          "Cabinet de gestion de patrimoine spécialisé en investissement éthique et responsable : ISR, ESG, labels décodés, assurance vie, PER, SCPI — sans greenwashing.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Placement-éthique.fr — L'investissement éthique, sans le vernis",
      },
      {
        name: "twitter:description",
        content:
          "Cabinet de gestion de patrimoine spécialisé en investissement éthique et responsable : ISR, ESG, labels décodés, assurance vie, PER, SCPI — sans greenwashing.",
      },
    ],
    links: [
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&family=Inter:wght@300;400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
    ],
    scripts: [ORGANISATION_JSON_LD, filAriane(matches[matches.length - 1]?.pathname ?? "")]
      .filter(Boolean)
      .map((d) => ({ type: "application/ld+json", children: JSON.stringify(d) })),
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
        {/* Google Tag Manager n'est pas chargé ici : il est injecté par
            CookieConsent, uniquement après consentement explicite (CNIL). */}
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // Rejeu des envois restés en attente (réseau coupé, onglet fermé en plein envoi).
  useEffect(() => {
    void rejouerEnvoisEnAttente();
    const onOnline = () => void rejouerEnvoisEnAttente();
    window.addEventListener("online", onOnline);
    const timer = window.setInterval(() => void rejouerEnvoisEnAttente(), 60_000);
    return () => {
      window.removeEventListener("online", onOnline);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Obligatoire : les routes enfants se rendent ici. Retirer <Outlet /> casse tout. */}
      <Outlet />
      {/* Bannière cookies globale : demandée dès la première visite, sur
          toutes les pages — GTM ne se charge qu'après acceptation. */}
      <CookieConsent />
    </QueryClientProvider>
  );
}
