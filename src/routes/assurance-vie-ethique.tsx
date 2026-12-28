import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { CTA } from "@/components/CTA";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

const TITLE = "Assurance vie éthique : contrats, frais réels et méthode";
const DESCRIPTION =
  "Ce que contient une assurance vie éthique, les deux contrats que nous distribuons, leurs frais au total, la fiscalité, les risques et les étapes de souscription.";
const URL = "https://placement-ethique.fr/assurance-vie-ethique";

/* Sources officielles, consultées le 26 décembre 2026
   (détail : docs/contenu-2026-12/page-assurance-vie-ethique-sources.md). */
const SRC = {
  fiscalite: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414",
  fonctionnement: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15274",
  souscription: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15268",
  fgdr: "https://www.garantiedesdepots.fr/fr/connaitre-mes-garanties/je-detiens-des-comptes-et-des-livrets-bancaires-quelles-sont-mes-garanties",
  fgap: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006821576",
  hcsf: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000034386882",
  orias: "https://www.orias.fr",
};

/* ─────────────────────────── FAQ (aussi en JSON-LD) ─────────────────────────── */

const faqItems: { q: string; a: string }[] = [
  {
    q: "Qu'est-ce qu'une assurance vie éthique ?",
    a: "C'est une assurance vie ordinaire dont les supports ont été choisis pour leur démarche responsable : fonds labellisés ISR, Greenfin ou Finansol, fonds classés Article 8 ou 9 du règlement européen SFDR. Le contrat reste une enveloppe juridique et fiscale. Ce sont les supports logés dedans, vérifiés un par un, qui font la différence avec un contrat classique.",
  },
  {
    q: "Existe-t-il un contrat d'assurance vie labellisé ISR ?",
    a: "Non. Le Label ISR, Greenfin et Finansol sont attribués à des fonds, jamais à un contrat d'assurance vie. La loi impose seulement à chaque contrat multisupport de proposer au moins une unité de compte labellisée ISR, une labellisée Greenfin et une solidaire. Un contrat peut donc afficher ces trois supports et rester rempli, pour le reste, de fonds sans aucune démarche responsable.",
  },
  {
    q: "Combien coûtent les deux contrats que vous distribuez ?",
    a: "Les frais d'entrée sont de 1 % jusqu'à 200 000 € versés, 0,50 % de 200 000 à 400 000 € et 0 % au-delà. Les frais de gestion sur les unités de compte sont de 1,08 % par an pour Patrimoine Vie Plus et de 1,00 % par an pour Version Absolue 2. S'y ajoutent les frais courants de chaque support, indiqués dans son document d'informations clés. Nous ne facturons aucun honoraire par défaut.",
  },
  {
    q: "Vos contrats sont-ils plus chers qu'une assurance vie en ligne ?",
    a: "Oui. Des contrats en ligne sans conseil prélèvent des frais de gestion inférieurs de 0,4 à 0,5 point par an sur les unités de compte, sans frais d'entrée. Sur 100 000 € investis en unités de compte, l'écart représente 400 à 500 € par an. Si vous choisissez et surveillez vos supports vous-même, un contrat en ligne fait aussi bien pour moins cher.",
  },
  {
    q: "Le capital d'une assurance vie éthique est-il garanti ?",
    a: "Seule la part placée sur le fonds en euros est garantie, par l'assureur et dans les conditions du contrat. Les unités de compte, y compris les fonds labellisés, ne sont pas garanties : l'assureur garantit un nombre de parts et non leur valeur. Vous pouvez donc perdre une partie du capital investi en unités de compte.",
  },
  {
    q: "Peut-on retirer son argent avant 8 ans ?",
    a: "Oui, à tout moment, par un rachat partiel ou total. L'assureur dispose de deux mois au plus pour verser les sommes. Avant 8 ans, la part de gains comprise dans le retrait est imposée à 12,8 % (ou au barème sur option), plus 17,2 % de prélèvements sociaux. La part de capital n'est pas imposée.",
  },
  {
    q: "Quelle est la fiscalité d'un retrait après 8 ans ?",
    a: "Les gains retirés bénéficient chaque année d'un abattement de 4 600 € pour une personne seule et de 9 200 € pour un couple, tous contrats confondus. Au-delà, ils sont imposés à 7,5 % pour la part correspondant à 150 000 € de versements, puis à 12,8 %. Les prélèvements sociaux de 17,2 % restent dus sur la totalité des gains.",
  },
  {
    q: "Que se passe-t-il au décès du souscripteur ?",
    a: "Le capital est versé aux bénéficiaires désignés dans la clause bénéficiaire, hors succession. Pour les versements effectués avant 70 ans, chaque bénéficiaire est exonéré jusqu'à 152 500 €, puis taxé à 20 % jusqu'à 700 000 € et à 31,25 % au-delà. Pour les versements après 70 ans, l'exonération est limitée à 30 500 € de primes, tous bénéficiaires confondus. Le conjoint ou partenaire de Pacs est exonéré dans les deux cas.",
  },
  {
    q: "Peut-on transférer son assurance vie actuelle vers un contrat éthique ?",
    a: "Non, on ne peut pas transférer une assurance vie d'un assureur à un autre : il faut racheter l'ancien contrat, payer l'impôt sur les gains et repartir de zéro pour le délai de 8 ans. Avant d'ouvrir un nouveau contrat, regardez la liste des supports du vôtre. Un arbitrage vers des fonds responsables déjà référencés conserve la date d'ouverture du contrat.",
  },
  {
    q: "Comment savoir ce que financent les supports d'un contrat ?",
    a: "En lisant, pour chaque support, son document d'informations clés, son annexe précontractuelle SFDR et son inventaire de portefeuille, qui liste les titres détenus. Ces documents sont publics et gratuits. Le nom du fonds et la plaquette commerciale ne suffisent pas : deux fonds portant le même label peuvent détenir des entreprises très différentes.",
  },
  {
    q: "Peut-on renoncer après avoir signé ?",
    a: "Oui. Vous disposez de 30 jours calendaires à compter du moment où vous êtes informé de la conclusion du contrat, par lettre recommandée avec avis de réception ou recommandé électronique. L'assureur restitue alors l'intégralité des sommes versées dans un délai maximal de 30 jours calendaires.",
  },
  {
    q: "Faut-il passer par un conseiller pour ouvrir une assurance vie éthique ?",
    a: "Non. Un contrat en ligne en gestion libre permet de choisir soi-même des fonds labellisés, à condition de lire les documents de chaque support. Un conseiller devient utile quand vous ne voulez pas faire ce tri seul, ou quand le contrat s'inscrit dans un projet plus large : transmission, retraite, plusieurs contrats à réorganiser.",
  },
];

export const Route = createFileRoute("/assurance-vie-ethique")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Accueil",
              item: "https://placement-ethique.fr/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Placements",
              item: "https://placement-ethique.fr/placements",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Assurance vie éthique",
              item: URL,
            },
          ],
        }),
      },
    ],
  }),
  component: AssuranceVieEthiquePage,
});

/* ─────────────────────────── Données de la page ─────────────────────────── */

const sommaire: { id: string; label: string }[] = [
  { id: "ce-que-vous-achetez", label: "Ce que vous achetez" },
  { id: "pour-qui", label: "Pour qui, et pour qui non" },
  { id: "contrats", label: "Les deux contrats que nous distribuons" },
  { id: "frais", label: "Ce que vous payez, et à qui" },
  { id: "methode", label: "Comment nous vérifions un support" },
  { id: "fiscalite", label: "La fiscalité avant de verser" },
  { id: "risques", label: "Les risques" },
  { id: "souscription", label: "Souscrire avec nous, étape par étape" },
  { id: "limites", label: "Ce que nous ne faisons pas" },
  { id: "variantes", label: "Capitalisation, Luxembourg, gestion pilotée, enfant" },
  { id: "faq", label: "Questions fréquentes" },
];

/* Frais : repris de /tarifs et de src/lib/simulateur-placements/contrats.ts,
   seule source autorisée. Toute révision de la grille se répercute ici. */
const contrats: { ligne: string; pvp: string; uaf: string }[] = [
  {
    ligne: "Assureur",
    pvp: "Suravenir (groupe Crédit Mutuel Arkéa)",
    uaf: "Spirica (groupe Crédit Agricole)",
  },
  { ligne: "Distribué par", pvp: "Vie Plus", uaf: "UAF Life Patrimoine" },
  {
    ligne: "Formes disponibles",
    pvp: "Assurance vie, contrat de capitalisation",
    uaf: "Assurance vie, contrat de capitalisation",
  },
  {
    ligne: "Frais d'entrée (notre grille)",
    pvp: "1 % jusqu'à 200 000 €, 0,50 % de 200 000 à 400 000 €, 0 % au-delà",
    uaf: "Identiques",
  },
  {
    ligne: "Frais de gestion, unités de compte",
    pvp: "1,08 % par an",
    uaf: "1,00 % par an",
  },
  {
    ligne: "Frais de gestion, fonds en euros",
    pvp: "[À COMPLÉTER : taux en cours de confirmation]",
    uaf: "[À COMPLÉTER : taux en cours de confirmation]",
  },
  {
    ligne: "Frais d'arbitrage et de rachat",
    pvp: "[À COMPLÉTER : barème des conditions générales]",
    uaf: "[À COMPLÉTER : barème des conditions générales]",
  },
  {
    ligne: "Souscription",
    pvp: "En rendez-vous avec le cabinet, pas d'ouverture en ligne",
    uaf: "En rendez-vous avec le cabinet",
  },
];

const couches: { poste: string; montant: string; qui: string }[] = [
  {
    poste: "Frais d'entrée",
    montant: "1 %, 0,50 % ou 0 % selon le montant versé, à chaque versement",
    qui: "Prélevés par l'assureur. Ils rémunèrent le distributeur, donc notre cabinet.",
  },
  {
    poste: "Frais de gestion du contrat",
    montant: "1,08 % ou 1,00 % par an sur les unités de compte, selon le contrat",
    qui: "L'assureur, qui en reverse une fraction au cabinet tant que le contrat est ouvert.",
  },
  {
    poste: "Frais courants de chaque support",
    montant: "Variables d'un fonds à l'autre, indiqués dans son DIC",
    qui: "La société de gestion du fonds. Les fonds à gestion active en reversent une part au distributeur ; les fonds indiciels, presque rien.",
  },
];

const exemples: { poste: string; a: string; b: string }[] = [
  {
    poste: "Frais d'entrée, une fois",
    a: "200 € (1 %)",
    b: "2 500 € (1 % sur 200 000 €, 0,50 % sur 100 000 €)",
  },
  {
    poste: "Frais de gestion du contrat à 1,00 % par an",
    a: "200 € par an",
    b: "3 000 € par an",
  },
  {
    poste: "Frais de gestion du contrat à 1,08 % par an",
    a: "216 € par an",
    b: "3 240 € par an",
  },
  {
    poste: "Frais courants des supports",
    a: "Selon les fonds retenus (DIC)",
    b: "Selon les fonds retenus (DIC)",
  },
  { poste: "Honoraires du cabinet", a: "0 €", b: "0 €" },
];

const rachat: { cas: string; impot: string; social: string }[] = [
  {
    cas: "Contrat de moins de 8 ans",
    impot: "12,8 %, ou barème de l'impôt sur le revenu sur option",
    social: "17,2 %",
  },
  {
    cas: "Contrat de 8 ans ou plus",
    impot:
      "Abattement annuel de 4 600 € (personne seule) ou 9 200 € (couple), puis 7,5 % sur les gains correspondant à 150 000 € de versements et 12,8 % au-delà",
    social: "17,2 %",
  },
];

const deces: { cas: string; regle: string }[] = [
  {
    cas: "Versements effectués avant 70 ans",
    regle:
      "Exonération jusqu'à 152 500 € par bénéficiaire, puis 20 % jusqu'à 700 000 € et 31,25 % au-delà",
  },
  {
    cas: "Versements effectués après 70 ans",
    regle:
      "Exonération jusqu'à 30 500 € de primes, pour l'ensemble des contrats et des bénéficiaires ; droits de succession au-delà",
  },
];

/* ─────────────────────────── Page ─────────────────────────── */

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function Article({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link to="/articles/$slug" params={{ slug }}>
      {children}
    </Link>
  );
}

function AssuranceVieEthiquePage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Assurance vie"
        title={
          <>
            Assurance vie{" "}
            <span className="italic" style={{ color: "var(--grenat)" }}>
              éthique
            </span>{" "}
            : ce que vous achetez, ce que vous payez
          </>
        }
        lead="Les deux contrats que nous distribuons, leurs frais au total, la façon dont nous vérifions les supports, la fiscalité, les risques et le déroulé d'une souscription. Avec les cas où un contrat en ligne moins cher vous servira aussi bien."
      />

      <section className="pb-10 pt-6">
        <div className="container-prose max-w-3xl prose-article">
          <div className="callout callout-grenat">
            <p>
              Une assurance vie éthique est une assurance vie ordinaire, remplie de supports
              responsables vérifiés un par un. Nous en distribuons deux :{" "}
              <strong>Patrimoine Vie Plus</strong> (Suravenir) et <strong>Version Absolue 2</strong>{" "}
              (Spirica). Frais d'entrée de <strong>1 %</strong> jusqu'à 200 000 €, frais de gestion
              de <strong>1,08 %</strong> et <strong>1,00 %</strong> par an sur les unités de compte.
              Ce ne sont pas les moins chers du marché. Les unités de compte présentent un risque de
              perte en capital.
            </p>
          </div>

          <p className="text-sm text-muted-foreground">
            Page mise à jour le 26 décembre 2026. Les chiffres fiscaux et légaux ont été vérifiés ce
            jour-là sur les sources officielles liées dans le texte.
          </p>

          <nav aria-label="Sommaire">
            <ul>
              {sommaire.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* ───────── 1. Ce que vous achetez ───────── */}
          <h2 id="ce-que-vous-achetez" className="scroll-mt-24">
            Ce que vous achetez : un contrat ordinaire, des supports choisis un par un
          </h2>
          <p>
            Aucun contrat d'assurance vie n'est « éthique » ou « ISR ». Les labels (Label ISR,
            Greenfin, Finansol) et la classification européenne SFDR (Article 8 ou 9) s'attachent à
            des fonds. Le contrat, lui, est une enveloppe juridique et fiscale : il fixe les frais,
            la liste des supports accessibles, les règles de retrait et de transmission.
          </p>
          <p>
            Dans cette enveloppe, votre argent se répartit entre deux familles de supports. Le{" "}
            <strong>fonds en euros</strong> est garanti par l'assureur, dans les conditions du
            contrat. Les <strong>unités de compte</strong> (fonds actions, obligataires,
            immobiliers, indiciels) suivent les marchés : l'assureur garantit un nombre de parts,
            pas leur valeur, et vous pouvez perdre une partie du capital investi (
            <Ext href={SRC.fonctionnement}>service-public.gouv.fr, fonctionnement du contrat</Ext>
            ).
          </p>
          <p>
            La loi oblige tout contrat multisupport à proposer au moins une unité de compte
            labellisée ISR, une labellisée Greenfin et une solidaire. Trois supports sur plusieurs
            centaines suffisent donc à respecter le texte. La mention « gamme responsable » sur une
            plaquette ne dit rien de plus : il faut compter les supports, puis ouvrir leurs
            documents. Nous expliquons les écarts avec un contrat classique dans{" "}
            <Article slug="assurance-vie-ethique-ou-classique-differences">
              assurance vie éthique ou classique : quelles différences
            </Article>
            , et la façon de retrouver ce que finance un contrat existant dans{" "}
            <Article slug="que-finance-votre-assurance-vie-comment-le-savoir">
              que finance votre assurance vie
            </Article>
            .
          </p>

          {/* ───────── 2. Pour qui ───────── */}
          <h2 id="pour-qui" className="scroll-mt-24">
            Pour qui c'est le bon produit, et pour qui non
          </h2>
          <p>
            L'assurance vie convient à une épargne que vous n'aurez pas besoin de mobiliser avant
            plusieurs années, que vous voulez garder disponible en cas d'imprévu, et que vous
            souhaitez un jour transmettre hors succession. Avec 20 000 € comme avec 300 000 €, le
            raisonnement est le même ; ce qui change, c'est le poids des frais d'entrée et l'intérêt
            de répartir entre plusieurs assureurs.
          </p>
          <h3>Les cas où nous vous orientons ailleurs</h3>
          <ul>
            <li>
              Vous aurez besoin de cette somme d'ici deux ou trois ans. Les frais d'entrée et les
              variations des unités de compte n'ont pas le temps de s'amortir : un livret ou un
              fonds en euros seul fait mieux l'affaire.
            </li>
            <li>
              Vous n'avez pas encore d'épargne de précaution. Elle passe avant tout placement,
              responsable ou non.
            </li>
            <li>
              Votre objectif premier est de réduire votre impôt sur le revenu de l'année.
              L'assurance vie ne donne aucune déduction à l'entrée ; c'est le rôle du PER, que nous
              comparons dans{" "}
              <Article slug="per-vs-assurance-vie-isr">PER ou assurance vie ISR</Article>.
            </li>
            <li>
              Vous voulez détenir des actions ou des ETF en direct, aux frais les plus bas. Le PEA
              et le compte-titres sont faits pour cela (voir{" "}
              <Link to="/enveloppes">le comparatif des enveloppes</Link>).
            </li>
          </ul>
          <h3>Quand un contrat en ligne moins cher fait aussi bien</h3>
          <p>
            Si vous savez lire un document d'informations clés, si vous êtes prêt à trier vous-même
            les fonds labellisés et à refaire ce tri chaque année, un contrat en ligne en gestion
            libre vous suffit. Les mieux placés prélèvent des frais de gestion inférieurs de{" "}
            <strong>0,4 à 0,5 point par an</strong> aux nôtres, sans frais d'entrée (relevé publié
            dans{" "}
            <Article slug="avis-patrimoine-vie-plus-uaf-life-version-absolue">
              notre avis sur nos deux contrats
            </Article>
            ). Sur 100 000 € en unités de compte, cela fait 400 à 500 € par an.
          </p>
          <p>
            Cet écart paie un travail : la vérification des supports avant de vous les présenter, le
            bilan patrimonial, la rédaction de la clause bénéficiaire, le suivi quand un fonds perd
            son label ou change de stratégie. Si vous ne comptez pas vous en servir, prenez le
            contrat en ligne. Le comparatif complet des circuits est dans{" "}
            <Article slug="ou-souscrire-assurance-vie-isr-banque-courtier-en-ligne-cgp">
              où souscrire une assurance vie ISR
            </Article>
            .
          </p>

          {/* ───────── 3. Les deux contrats ───────── */}
          <h2 id="contrats" className="scroll-mt-24">
            Les deux contrats que nous distribuons
          </h2>
          <p>
            Nous travaillons avec deux contrats, parce que notre cabinet a des accords de
            distribution avec ces deux partenaires. Nous n'avons pas passé en revue tous les
            contrats du marché pour retenir ceux-là, et nous sommes rémunérés quand vous y
            souscrivez. Lisez donc ce qui suit comme l'avis de professionnels qui utilisent ces
            contrats tous les jours.
          </p>
          <div className="overflow-x-auto hyphens-auto md:hyphens-manual">
            <table>
              <thead>
                <tr>
                  <th scope="col">&nbsp;</th>
                  <th scope="col">Patrimoine Vie Plus</th>
                  <th scope="col">Version Absolue 2</th>
                </tr>
              </thead>
              <tbody>
                {contrats.map((c) => (
                  <tr key={c.ligne}>
                    <th scope="row">{c.ligne}</th>
                    <td>{c.pvp}</td>
                    <td>{c.uaf}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground">
            Grille identique à celle de la page <Link to="/tarifs">tarifs</Link>. Les lignes
            marquées « à compléter » seront renseignées dès confirmation écrite ; en attendant, ces
            frais se lisent dans les conditions générales que nous vous remettons avant toute
            signature.
          </p>
          <h3>Les points de vigilance que nous assumons</h3>
          <p>
            Ces deux contrats coûtent plus cher que les meilleurs contrats en ligne, sur les frais
            de gestion comme sur les frais d'entrée jusqu'à 400 000 €.
          </p>
          <p>
            Leur grille contractuelle autorise des frais d'entrée plus élevés que ceux que nous
            appliquons. C'est courant pour les contrats vendus par des conseillers. Chez nous comme
            ailleurs, demandez par écrit la grille qui vous sera appliquée, avant de signer.
          </p>
          <p>
            Par défaut, leur gamme contient aussi des fonds sans aucune démarche responsable. Rien
            n'est filtré automatiquement : la sélection se fait support par support.
          </p>
          <p>
            Le fonds en euros est le support le moins documenté des deux contrats sur le plan
            extra-financier. Nous regardons avec vous ce que l'assureur publie sur la composition de
            son actif et sur sa classification SFDR, sans en déduire plus que ce qui est écrit.
          </p>
          <p>
            Le détail, avec la comparaison aux contrats en ligne, est dans{" "}
            <Article slug="avis-patrimoine-vie-plus-uaf-life-version-absolue">
              Patrimoine Vie Plus et Version Absolue 2 : avis et frais
            </Article>
            .
          </p>

          {/* ───────── 4. Frais ───────── */}
          <h2 id="frais" className="scroll-mt-24">
            Ce que vous payez au total, et à qui
          </h2>
          <p>
            Vous payez trois étages de frais, tous prélevés sur votre contrat. Vous ne nous versez
            rien directement : nous sommes rémunérés par l'assureur et par les sociétés de gestion,
            sur ces mêmes frais.
          </p>
          <div className="overflow-x-auto hyphens-auto md:hyphens-manual">
            <table>
              <thead>
                <tr>
                  <th scope="col">Poste</th>
                  <th scope="col">Montant</th>
                  <th scope="col">Qui l'encaisse</th>
                </tr>
              </thead>
              <tbody>
                {couches.map((c) => (
                  <tr key={c.poste}>
                    <th scope="row">{c.poste}</th>
                    <td>{c.montant}</td>
                    <td>{c.qui}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Le troisième étage crée un conflit d'intérêts : un fonds à gestion active, plus chargé
            en frais, nous rapporte davantage qu'un fonds indiciel. Notre garde-fou : un support est
            retenu sur ses documents (label, classification SFDR, inventaire, frais courants),
            jamais sur ce qu'il nous reverse. Les arbitrages, eux, ne nous rapportent rien. Ce
            garde-fou a des limites, exposées avec le mécanisme complet sur la page{" "}
            <Link to="/tarifs">Comment nous sommes rémunérés</Link>.
          </p>
          <h3>Deux exemples de calcul</h3>
          <p>
            Pour un versement unique entièrement investi en unités de compte, à encours constant. Ce
            tableau applique nos taux à deux montants ; il ne projette aucun rendement.
          </p>
          <div className="overflow-x-auto hyphens-auto md:hyphens-manual">
            <table>
              <thead>
                <tr>
                  <th scope="col">Poste</th>
                  <th scope="col">20 000 € versés</th>
                  <th scope="col">300 000 € versés</th>
                </tr>
              </thead>
              <tbody>
                {exemples.map((e) => (
                  <tr key={e.poste}>
                    <th scope="row">{e.poste}</th>
                    <td>{e.a}</td>
                    <td>{e.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Sur quinze ans, ce sont les frais annuels qui pèsent, bien plus que les frais d'entrée.
            Additionnez toujours les frais de gestion du contrat et les frais courants du support :
            c'est ce total qui est retiré chaque année de la valeur de votre épargne. Pour mesurer
            l'effet de cet empilement sur votre propre cas, utilisez{" "}
            <Link to="/outils/simulateur">le simulateur</Link>, ou lisez{" "}
            <Article slug="assurance-vie-isr-frais-reels-combien-ca-coute">
              combien coûtent les frais d'une assurance vie ISR
            </Article>
            .
          </p>

          {/* ───────── 5. Méthode ───────── */}
          <h2 id="methode" className="scroll-mt-24">
            Comment nous vérifions un support avant de le proposer
          </h2>
          <p>
            Nous lisons les documents réglementaires du fonds, dans le même ordre à chaque fois. Un
            support qui échoue à une étape ne figure pas dans nos pistes.
          </p>
          <ol>
            <li>
              Le document d'informations clés (DIC) : l'indicateur de risque, noté de 1 à 7, et les
              frais courants, que nous comparons à ceux de fonds équivalents.
            </li>
            <li>
              L'annexe précontractuelle SFDR : la classification Article 8 ou 9 compte moins que les
              engagements chiffrés que la société de gestion y prend, comme la part minimale
              d'investissements durables. Voir{" "}
              <Article slug="sfdr-article-8-ou-9-ce-que-ca-garantit">
                ce que garantit un fonds Article 8 ou 9
              </Article>
              .
            </li>
            <li>
              Le label, sa date d'obtention et la version du référentiel appliquée. Notre{" "}
              <Link to="/outils/decodeur-label">décodeur de labels</Link> résume ce que chacun exige
              et ce qu'il laisse passer.
            </li>
            <li>
              L'inventaire du portefeuille : les titres détenus, ligne par ligne. C'est là qu'on
              voit si un fonds « climat » détient des entreprises que vous vouliez exclure.
            </li>
            <li>
              La politique d'exclusion et le rapport d'engagement actionnarial : ce que le gérant
              s'interdit, comment il vote, ce qu'il a obtenu.
            </li>
          </ol>
          <p>
            Cette vérification décrit ce qu'un fonds fait. Elle ne certifie pas qu'il est éthique au
            sens où vous l'entendez : vos exclusions personnelles se confrontent à l'inventaire,
            avec nous, en rendez-vous. La méthode complète, à appliquer seul si vous le préférez,
            est dans{" "}
            <Article slug="reperer-greenwashing-fonds-vert-methode">
              repérer le greenwashing d'un fonds
            </Article>
            .
          </p>
          <p>
            Nous ne citons aucun fonds sur cette page. La liste des supports responsables
            accessibles dans nos deux contrats est en cours de validation ; nous ne publierons pas
            de nom avant d'avoir relu les documents de chaque fonds. En rendez-vous, vous recevez la
            liste à jour, avec le DIC de chaque support retenu. Tous ces supports sont des unités de
            compte : ils présentent un risque de perte en capital, label ou non.
          </p>

          {/* ───────── 6. Fiscalité ───────── */}
          <h2 id="fiscalite" className="scroll-mt-24">
            La fiscalité à connaître avant de verser
          </h2>
          <p>
            Tant que vous ne retirez rien, vous ne payez pas d'impôt sur le revenu. Lors d'un
            retrait (un « rachat »), seule la part de gains comprise dans la somme retirée est
            imposée ; la part de capital ne l'est pas. Les règles ci-dessous valent pour un contrat
            ouvert aujourd'hui (
            <Ext href={SRC.fiscalite}>
              service-public.gouv.fr, imposition des revenus d'un contrat d'assurance vie
            </Ext>
            ).
          </p>
          <div className="overflow-x-auto hyphens-auto md:hyphens-manual">
            <table>
              <thead>
                <tr>
                  <th scope="col">Au moment du retrait</th>
                  <th scope="col">Impôt sur les gains</th>
                  <th scope="col">Prélèvements sociaux</th>
                </tr>
              </thead>
              <tbody>
                {rachat.map((r) => (
                  <tr key={r.cas}>
                    <th scope="row">{r.cas}</th>
                    <td>{r.impot}</td>
                    <td>{r.social}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            L'abattement de 4 600 € ou 9 200 € vaut pour l'ensemble de vos contrats et se
            reconstitue chaque année. Le seuil de 150 000 € s'apprécie sur le total de vos
            versements, tous contrats confondus. Ouvrir tôt, même avec un petit versement, fait
            courir le délai de huit ans : c'est la date d'ouverture du contrat qui compte.
          </p>
          <h3>Au décès, le capital sort de la succession</h3>
          <p>
            Les sommes sont versées aux bénéficiaires que vous avez désignés, selon une fiscalité
            propre qui dépend de votre âge au moment de chaque versement (
            <Ext href={SRC.fiscalite}>service-public.gouv.fr</Ext>).
          </p>
          <div className="overflow-x-auto hyphens-auto md:hyphens-manual">
            <table>
              <thead>
                <tr>
                  <th scope="col">Versements</th>
                  <th scope="col">Imposition du bénéficiaire</th>
                </tr>
              </thead>
              <tbody>
                {deces.map((d) => (
                  <tr key={d.cas}>
                    <th scope="row">{d.cas}</th>
                    <td>{d.regle}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Le conjoint marié ou le partenaire de Pacs est exonéré dans les deux cas. Si aucun
            bénéficiaire n'est désigné, le capital retombe dans la succession et cet avantage est
            perdu (<Ext href={SRC.souscription}>service-public.gouv.fr, souscription</Ext>) : la
            clause bénéficiaire se rédige à l'ouverture et se relit à chaque changement familial.
            Passé 70 ans, l'argument successoral s'éteint vite, puisque l'exonération se limite à 30
            500 € de versements au total.
          </p>
          <p>
            <strong>Loi de finances pour 2027.</strong> Le texte adopté par le Parlement le 18
            décembre 2026 a été déféré au Conseil constitutionnel et n'était pas promulgué le 26
            décembre 2026. Il comporte un article qui modifie les conditions d'accès au régime
            fiscal de l'assurance vie. Les chiffres de cette section sont ceux du droit en vigueur à
            cette date ; nous relirons la page à la publication de la loi au Journal officiel.
          </p>

          {/* ───────── 7. Risques ───────── */}
          <h2 id="risques" className="scroll-mt-24">
            Les risques
          </h2>
          <p>
            Le premier est la <strong>perte en capital</strong> sur les unités de compte. Un fonds
            labellisé baisse avec les marchés comme les autres, et ses frais continuent d'être
            prélevés pendant la baisse. Les performances passées ne préjugent pas des performances
            futures.
          </p>
          <p>
            Le fonds en euros est garanti par l'assureur, pas par l'État. En cas de défaillance de
            la compagnie, un fonds de garantie des assurances de personnes (FGAP) indemnise les
            assurés dans la limite d'un plafond par assuré et par assureur, fixé par l'
            <Ext href={SRC.fgap}>article R. 423-7 du Code des assurances</Ext>. La garantie des
            dépôts bancaires ne s'applique pas à l'assurance vie (
            <Ext href={SRC.fgdr}>garantiedesdepots.fr</Ext>). Pour un montant élevé, répartir son
            épargne entre deux assureurs a du sens.
          </p>
          <p>
            Votre épargne reste disponible, avec deux réserves. L'assureur a jusqu'à deux mois pour
            verser un rachat (<Ext href={SRC.fonctionnement}>service-public.gouv.fr</Ext>). Et en
            cas de crise financière grave, le Haut Conseil de stabilité financière peut limiter
            temporairement les rachats et les arbitrages sur tous les contrats (
            <Ext href={SRC.hcsf}>article L. 631-2-1 du Code monétaire et financier</Ext>).
          </p>
          <p>
            Il existe enfin un risque propre aux supports responsables : un fonds peut perdre son
            label, être reclassé d'Article 9 en Article 8, ou changer de gérant et de méthode. Ce
            que vous avez vérifié à la souscription n'est plus forcément vrai trois ans plus tard.
            D'où la revue annuelle. Les autres limites sont détaillées dans{" "}
            <Article slug="pieges-inconvenients-investissement-ethique">
              les pièges de l'investissement éthique
            </Article>
            .
          </p>

          {/* ───────── 8. Souscription ───────── */}
          <h2 id="souscription" className="scroll-mt-24">
            Souscrire avec nous, étape par étape
          </h2>
          <ol>
            <li>
              Un premier échange en visioconférence, offert et sans engagement. Vous nous dites ce
              que vous voulez financer, ce que vous refusez de financer, et à quoi servira cet
              argent.
            </li>
            <li>
              Le bilan patrimonial. Nous relisons vos contrats existants avant de parler d'en ouvrir
              un nouveau : il arrive qu'un arbitrage dans un contrat déjà ancien soit préférable,
              parce qu'il conserve son antériorité fiscale.
            </li>
            <li>
              Les questionnaires réglementaires : connaissances, situation financière, tolérance au
              risque, préférences de durabilité. Ce dernier filtre les supports que l'on a le droit
              de vous présenter ; nous expliquons{" "}
              <Article slug="questionnaire-durabilite-assurance-vie-comment-repondre">
                comment y répondre
              </Article>
              .
            </li>
            <li>
              Des pistes chiffrées, avec pour chaque support son DIC, ses frais et son niveau de
              risque. Si vous souhaitez aller plus loin, un conseiller vous remet une recommandation
              écrite.
            </li>
            <li>
              La remise des documents : projet de contrat ou note d'information, conditions
              générales, compte rendu écrit de vos besoins, grille de frais appliquée. Prenez le
              temps de les lire avant de signer.
            </li>
            <li>
              Le dossier et la signature : pièce d'identité, justificatif de domicile, RIB, origine
              des fonds pour les montants importants, clause bénéficiaire rédigée. Le versement se
              fait par virement depuis un compte à votre nom.
            </li>
            <li>
              Trente jours calendaires pour renoncer, à compter du moment où vous êtes informé de la
              conclusion du contrat. L'assureur restitue alors la totalité des sommes versées (
              <Ext href={SRC.souscription}>service-public.gouv.fr</Ext>).
            </li>
            <li>
              Le suivi : une revue annuelle des supports, et un contact à chaque événement qui
              change la donne (héritage, naissance, départ à la retraite).
            </li>
          </ol>
          <p>
            Le parcours complet, pièces et documents compris, est décrit dans{" "}
            <Article slug="souscrire-assurance-vie-isr-etapes-documents-delais">
              souscrire une assurance vie ISR : étapes et documents
            </Article>
            . Pour commencer, vous pouvez <Link to="/contact">prendre rendez-vous</Link>.
          </p>

          {/* ───────── 9. Limites ───────── */}
          <h2 id="limites" className="scroll-mt-24">
            Ce que nous ne faisons pas
          </h2>
          <ul>
            <li>
              Nous ne certifions pas qu'un fonds est éthique. Nous vérifions ce que disent ses
              documents et nous vous le montrons.
            </li>
            <li>Nous ne garantissons ni rendement ni absence de perte.</li>
            <li>
              Nous ne comparons pas tous les contrats du marché : nous distribuons les deux
              présentés plus haut, tous deux de droit français.
            </li>
            <li>
              Nous n'ouvrons pas de contrat en ligne et nous ne gérons pas votre contrat à votre
              place : aucun arbitrage n'est passé sans votre accord.
            </li>
            <li>
              Nous ne facturons pas d'honoraires par défaut. Une lettre de mission tarifée n'existe
              que si vous la demandez, pour un audit ponctuel.
            </li>
            <li>
              Nos outils en ligne donnent des pistes. Le mot « recommandation » désigne uniquement
              l'avis écrit d'un conseiller, après échange.
            </li>
          </ul>
          <p>
            Placement-ethique.fr est édité par EXP Capital (SASU, RCS Versailles 987 986 247, ORIAS
            n° 25005915, vérifiable sur <Ext href={SRC.orias}>www.orias.fr</Ext>).
          </p>

          {/* ───────── 10. Variantes ───────── */}
          <h2 id="variantes" className="scroll-mt-24">
            Les variantes que l'on nous demande souvent
          </h2>
          <h3>Le contrat de capitalisation</h3>
          <p>
            Nos deux contrats existent aussi en version capitalisation, aux mêmes frais. Les
            supports et la fiscalité des retraits sont ceux de l'assurance vie. La différence est
            successorale : sans assuré ni clause bénéficiaire, le contrat ne se dénoue pas au décès
            et entre dans la succession. Il intéresse surtout ceux qui ont déjà utilisé leurs
            abattements d'assurance vie, ou qui envisagent de donner le contrat de leur vivant. Ce
            choix se fait avec un notaire ; la comparaison détaillée est dans{" "}
            <Article slug="contrat-de-capitalisation-ou-assurance-vie-differences">
              contrat de capitalisation ou assurance vie
            </Article>
            .
          </p>
          <h3>L'assurance vie luxembourgeoise</h3>
          <p>
            Pour un résident fiscal français, elle est imposée comme un contrat français. Sa
            protection renforcée couvre le risque de défaillance de l'assureur, sans rendre le
            portefeuille plus responsable. Son intérêt pour une démarche éthique tient aux supports
            personnalisés, où vos exclusions peuvent être écrites au contrat, ce qui suppose des
            montants élevés. C'est aussi le type de contrat que vise en partie l'article de la loi
            de finances pour 2027 cité plus haut : attendez sa promulgation avant de décider. Nos
            deux articles :{" "}
            <Article slug="assurance-vie-luxembourgeoise-investissement-responsable">
              atouts et limites pour l'ISR
            </Article>{" "}
            et{" "}
            <Article slug="guide-achat-assurance-vie-luxembourgeoise-responsable">
              le guide d'achat
            </Article>
            .
          </p>
          <h3>Gestion pilotée ou gestion libre</h3>
          <p>
            En gestion libre, vous choisissez chaque support et vous pouvez viser un contrat composé
            uniquement de fonds vérifiés. En gestion pilotée, un gérant arbitre selon un profil
            (prudent, équilibré ou dynamique), et la part responsable dépend d'une grille que vous
            n'avez pas écrite, avec des frais supplémentaires. Avant d'accepter une gestion pilotée
            dite responsable, demandez sa grille ligne par ligne. Le comparatif :{" "}
            <Article slug="gestion-pilotee-ou-gestion-libre-assurance-vie-isr">
              gestion pilotée ou gestion libre
            </Article>
            .
          </p>
          <h3>Un contrat pour un enfant</h3>
          <p>
            Un mineur ne peut pas souscrire lui-même ; ses parents le font en son nom (
            <Ext href={SRC.souscription}>service-public.gouv.fr</Ext>). L'argent versé lui
            appartient définitivement et il en dispose à sa majorité, sauf aménagement prévu à
            l'avance. Ouvrir tôt fait courir le délai fiscal de huit ans avant ses études. Les
            règles de donation et les précautions à prendre sont dans{" "}
            <Article slug="assurance-vie-enfants-transmettre-valeurs">
              assurance vie pour un enfant mineur
            </Article>
            .
          </p>

          {/* ───────── Outils ───────── */}
          <h2>Pour avancer seul avant de nous parler</h2>
          <ul>
            <li>
              <Link to="/outils/simulateur">Le simulateur de projection</Link> : votre épargne année
              par année, avec les frais de nos contrats ou ceux que vous saisissez.
            </li>
            <li>
              <Link to="/outils/comparateur-enveloppes">Le comparateur d'enveloppes</Link> :
              assurance vie, PER, PEA et compte-titres, nets d'impôt selon votre horizon.
            </li>
            <li>
              <Link to="/guide">Le guide gratuit</Link> : la grille de diagnostic pour passer au
              crible un contrat que vous détenez déjà.
            </li>
          </ul>
          <p>
            Les résultats de ces outils sont des pistes fondées sur des hypothèses illustratives.
            Pour le choix du contrat lui-même, lisez aussi{" "}
            <Article slug="guide-achat-assurance-vie-isr">
              le guide d'achat de l'assurance vie ISR
            </Article>
            .
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section pt-4 scroll-mt-24">
        <div className="container-prose max-w-3xl">
          <p className="eyebrow">Questions fréquentes</p>
          <h2 className="display-2 mt-4">Vos questions sur l'assurance vie éthique</h2>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border">
            {faqItems.map(({ q, a }) => (
              <details key={q} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  <h3 className="text-base font-medium">{q}</h3>
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-muted-foreground leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Cette page est informative et éducative. Les supports en unités de compte présentent un
            risque de perte en capital.
          </p>
        </div>
      </section>

      <CTA
        eyebrow="Prochaine étape"
        title="Échanger avec un conseiller"
        text="Un premier échange offert et sans engagement, pour regarder votre situation, vos contrats existants et ce que vous voulez que votre épargne finance."
      />
    </SiteLayout>
  );
}
