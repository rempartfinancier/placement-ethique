import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { CTA } from "@/components/CTA";
import { CONTRATS, GRILLE_FRAIS_ENTREE } from "@/lib/simulateur-placements/contrats";

const TITLE = "PER éthique : frais, fiscalité, sortie et souscription";
const DESCRIPTION =
  "Ce qu'est un PER éthique, pour quelle tranche d'imposition il tient, les frais des deux PER que nous distribuons, la fiscalité de sortie et le déroulé d'une souscription.";
const URL = "https://placement-ethique.fr/per-ethique";

/** Date à laquelle les règles fiscales de la page ont été relues sur les sources officielles. */
const DROIT_AU = "26 décembre 2026";

const SP_PER = "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982";
const SP_BAREME = "https://www.service-public.gouv.fr/particuliers/vosdroits/F1419";
const SP_PS = "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329";
const SP_PASS = "https://www.service-public.gouv.fr/particuliers/actualites/A15386";
const SP_RENONCIATION = "https://www.service-public.gouv.fr/particuliers/vosdroits/F15268";

/* ─────────────────────────── FAQ (aussi en JSON-LD) ─────────────────────────── */

const faqItems: { q: string; a: string }[] = [
  {
    q: "Le « PER éthique » est-il une catégorie officielle ?",
    a: "Non. Aucun texte ne définit le PER éthique, le PER ISR ou le PER responsable. Il s'agit d'un plan d'épargne retraite ordinaire dont les supports sont, en tout ou partie, labellisés (Label ISR, Greenfin, Finansol) ou classés Article 8 ou 9 au sens du règlement européen SFDR. Les labels sont attribués à des fonds, jamais à un contrat : la seule chose qui se vérifie est la liste des supports et la composition de la gestion pilotée.",
  },
  {
    q: "À partir de quelle tranche d'imposition un PER vaut-il la peine ?",
    a: "À partir de la tranche à 30\u00a0%, et à condition que vos revenus baissent à la retraite. La déduction à l'entrée rapporte votre taux marginal ; à la sortie en capital, les versements déduits sont imposés au barème, sans l'abattement de 10\u00a0%. À 0\u00a0% ou 11\u00a0%, le gain est nul ou mince pour une épargne bloquée jusqu'à la retraite : nous regardons alors l'assurance vie en premier.",
  },
  {
    q: "Combien peut-on déduire en 2027 ?",
    a: "Pour un salarié, 10\u00a0% des revenus d'activité de l'année précédente, nets de frais professionnels, retenus dans la limite de huit fois le plafond annuel de la sécurité sociale, avec un plancher égal à 10\u00a0% de ce plafond. Sur la base du plafond 2026 (48\u202f060\u00a0€), cela donne un plancher de 4\u202f806\u00a0€ et un maximum de 38\u202f448\u00a0€ pour les versements de 2027. Les plafonds non utilisés des années précédentes s'y ajoutent. Le montant exact figure sur votre avis d'imposition, rubrique « Plafond épargne retraite » : c'est lui qui fait foi.",
  },
  {
    q: "Peut-on récupérer son épargne avant la retraite ?",
    a: "Seulement dans sept cas prévus par la loi : achat de la résidence principale, décès du conjoint ou du partenaire de Pacs, invalidité de 2e ou 3e catégorie, affection grave ou handicap d'un enfant à charge, surendettement, fin des droits au chômage, liquidation judiciaire d'une activité non salariée. Un projet de travaux, les études d'un enfant ou une création d'entreprise n'en font pas partie.",
  },
  {
    q: "Comment la sortie en capital est-elle imposée ?",
    a: "En deux parts. Les versements que vous avez déduits s'ajoutent à vos revenus de l'année de sortie et sont imposés au barème, sans abattement de 10\u00a0% et sans prélèvements sociaux. Les gains subissent le prélèvement forfaitaire unique de 31,4\u00a0% depuis le 1er janvier 2026 (12,8\u00a0% d'impôt et 18,6\u00a0% de prélèvements sociaux). Fractionner le capital sur plusieurs années évite de faire monter une année entière dans la tranche supérieure.",
  },
  {
    q: "Et la sortie en rente ?",
    a: "La rente issue de versements déduits est imposée comme une pension de retraite, au barème après l'abattement de 10\u00a0%. Les prélèvements sociaux de 18,6\u00a0% s'appliquent sur une fraction de la rente fixée selon votre âge au premier versement : 40\u00a0% entre 60 et 69 ans, 30\u00a0% au-delà de 69 ans. La rente est versée à vie, et le capital qui la finance n'est plus récupérable.",
  },
  {
    q: "Quels sont les frais des PER que vous distribuez ?",
    a: "Frais d'entrée de 1\u00a0% jusqu'à 200\u202f000\u00a0€ versés, 0,50\u00a0% de 200\u202f000\u00a0€ à 400\u202f000\u00a0€, 0\u00a0% au-delà. Frais de gestion du contrat de 1,00\u00a0% par an sur les unités de compte, pour les deux PER. S'y ajoutent les frais courants de chaque support, qui figurent dans son document d'informations clés. Les frais d'arbitrage, de gestion pilotée et de rente sont ceux de la notice de chaque contrat, que nous vous remettons avant toute signature.",
  },
  {
    q: "Comment le cabinet est-il rémunéré sur un PER ?",
    a: "Par les assureurs, sur les frais que vous payez déjà : une part des frais d'entrée, une part des frais de gestion annuels et, sur les fonds les plus chargés, une part de leurs frais courants. Vous ne réglez aucun honoraire par défaut. Un fonds indiciel ISR nous rétrocède peu ou rien, un fonds actif davantage : ce conflit d'intérêts est décrit sur notre page tarifs.",
  },
  {
    q: "Peut-on transférer un PERP ou un contrat Madelin vers un PER ?",
    a: "Oui. Le transfert d'un ancien contrat (PERP, Madelin, Préfon, Perco, article 83) vers un PER est prévu par la loi. Si vous détenez le contrat depuis moins de dix ans, les frais de transfert peuvent atteindre 5\u00a0% de l'épargne ; le transfert doit être réalisé dans un délai maximal de quatre mois. Entre deux PER, les frais sont plafonnés à 1\u00a0% et nuls après cinq ans de détention.",
  },
  {
    q: "Peut-on encore verser sur un PER après 70 ans ?",
    a: "Oui, mais depuis le 1er janvier 2026 les versements effectués après 70 ans ne sont plus déductibles du revenu imposable. L'intérêt fiscal du PER disparaît donc pour les nouveaux versements à cet âge.",
  },
  {
    q: "La gestion pilotée d'un PER est-elle responsable par défaut ?",
    a: "Non. La gestion pilotée est le mode de gestion appliqué par défaut, avec le profil « équilibré horizon retraite », mais rien n'oblige un PER individuel à la composer de fonds labellisés. La part responsable se mesure sur la grille de votre profil, support par support, y compris sur les supports de sécurisation utilisés à l'approche de la retraite.",
  },
  {
    q: "Que devient le PER en cas de décès ?",
    a: "Le plan est clôturé et l'épargne revient aux bénéficiaires désignés. Pour un PER d'assurance, si le décès survient avant 70 ans, chaque bénéficiaire profite d'un abattement de 152\u202f500\u00a0€, puis d'un prélèvement de 20\u00a0% jusqu'à 700\u202f000\u00a0€ et de 31,25\u00a0% au-delà. Après 70 ans, les sommes sont soumises aux droits de succession après un abattement global de 30\u202f500\u00a0€. Le critère est l'âge au décès.",
  },
];

export const Route = createFileRoute("/per-ethique")({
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
            { "@type": "ListItem", position: 3, name: "PER éthique", item: URL },
          ],
        }),
      },
    ],
  }),
  component: PerEthiquePage,
});

/* ─────────────────────────── Données de la page ─────────────────────────── */

const pct = (n: number) => `${n.toFixed(2).replace(".", ",")}\u00a0%`;
const eur = (n: number) => `${n.toLocaleString("fr-FR")} €`;

/** Libellé d'une tranche de la grille d'entrée, à partir de `contrats.ts`. */
const tranchesEntree = GRILLE_FRAIS_ENTREE.map((t, i) => {
  const plancher = i === 0 ? null : GRILLE_FRAIS_ENTREE[i - 1].jusquA;
  const libelle =
    plancher === null
      ? `Jusqu'à ${eur(t.jusquA ?? 0)} versés`
      : t.jusquA === null
        ? `Au-delà de ${eur(plancher)}`
        : `De ${eur(plancher)} à ${eur(t.jusquA)}`;
  return { libelle, taux: t.tauxPct === 0 ? "0\u00a0%" : pct(t.tauxPct) };
});

const persDistribues = Object.values(CONTRATS)
  .filter((c) => c.frais.per !== undefined)
  .map((c) => ({
    id: c.id,
    assureur: c.assureur,
    distribution: c.distribution,
    gestionUc: pct(c.frais.per?.gestionUcPct ?? 0),
  }));

/** Pour 1&#8239;000&nbsp;€ versés : économie à l'entrée, impôt de sortie sur ces mêmes 1&#8239;000&nbsp;€. */
const tranches: { tmi: string; entree: string; lecture: string }[] = [
  {
    tmi: "0\u00a0%",
    entree: "0\u00a0€",
    lecture:
      "Non. Vous ne gagnez rien à l'entrée et vous risquez un impôt à la sortie. Si vous tenez au cadre du PER, renoncez à la déduction.",
  },
  {
    tmi: "11\u00a0%",
    entree: "110\u00a0€",
    lecture:
      "Rarement. Le gain est faible pour une épargne bloquée, et il s'annule si vous restez à 11\u00a0% à la retraite.",
  },
  {
    tmi: "30\u00a0%",
    entree: "300\u00a0€",
    lecture:
      "Oui si vos revenus baissent à la retraite. À tranche inchangée, le PER se résume à un impôt payé plus tard.",
  },
  {
    tmi: "41\u00a0%",
    entree: "410\u00a0€",
    lecture: "Oui. La plupart des retraités sortent dans une tranche inférieure.",
  },
  {
    tmi: "45\u00a0%",
    entree: "450\u00a0€",
    lecture: "Oui, dans la limite de votre plafond, souvent vite atteint à ce niveau de revenus.",
  },
];

const pasPourVous: string[] = [
  "Vous n'êtes pas imposable, ou vous êtes dans la tranche à 11\u00a0%.",
  "Vous n'avez pas d'épargne de précaution disponible en dehors du plan.",
  "Vous avez un projet à moyen terme autre que l'achat de votre résidence principale.",
  "Vous avez 70 ans ou plus : vos nouveaux versements ne sont plus déductibles.",
  "Vos revenus seront plus élevés à la retraite qu'aujourd'hui, par exemple en début de carrière.",
  "Votre objectif principal est de transmettre : l'assurance vie y répond mieux dans la plupart des cas.",
];

const deblocages: string[] = [
  "Achat de la résidence principale (les sommes issues de versements obligatoires restent bloquées).",
  "Décès de votre époux, de votre épouse ou de votre partenaire de Pacs.",
  "Invalidité de 2e ou 3e catégorie : la vôtre, celle de vos enfants, de votre conjoint ou de votre partenaire de Pacs.",
  "Affection grave, handicap ou accident d'une particulière gravité d'un enfant à votre charge.",
  "Surendettement, sur demande de la commission de surendettement.",
  "Expiration de vos droits à l'assurance chômage, ou cessation d'un mandat social depuis au moins deux ans sans contrat de travail ni pension de retraite.",
  "Cessation d'une activité non salariée à la suite d'un jugement de liquidation judiciaire.",
];

const fluxFrais: { poste: string; combien: ReactNode; qui: string; ou: string }[] = [
  {
    poste: "Frais d'entrée",
    combien: (
      <>
        {tranchesEntree[0].taux} de chaque versement jusqu'à{" "}
        {eur(GRILLE_FRAIS_ENTREE[0].jusquA ?? 0)}, dégressifs ensuite
      </>
    ),
    qui: "Partagés entre l'assureur et notre cabinet",
    ou: "Bulletin de versement, tableau des frais du contrat",
  },
  {
    poste: "Frais de gestion du contrat",
    combien: <>{persDistribues[0]?.gestionUc ?? ""} par an de l'épargne en unités de compte</>,
    qui: "L'assureur en majorité ; une part nous est rétrocédée",
    ou: "Relevé annuel, notice du contrat",
  },
  {
    poste: "Frais courants des supports",
    combien: "Propres à chaque fonds, déduits de sa valeur",
    qui: "La société de gestion du fonds ; sur les fonds les plus chargés, une part nous est rétrocédée",
    ou: "Document d'informations clés (DIC) de chaque support",
  },
  {
    poste: "Frais d'arbitrage, de gestion pilotée, de rente",
    combien: "[À COMPLÉTER : barème de la notice de chacun des deux contrats]",
    qui: "L'assureur",
    ou: "Notice du contrat, remise avant la signature",
  },
  {
    poste: "Frais de transfert sortant",
    combien: "1\u00a0% au maximum, 0\u00a0% après cinq ans de détention (plafond légal)",
    qui: "L'assureur que vous quittez",
    ou: "Notice du contrat",
  },
];

const verifications: { quoi: string; comment: string }[] = [
  {
    quoi: "Le label",
    comment:
      "Présence du fonds sur la liste officielle du label, à la date du jour, et date du prochain audit de renouvellement. Une plaquette ne suffit pas.",
  },
  {
    quoi: "La classification SFDR",
    comment:
      "Article 8 ou 9, et ce que l'annexe précontractuelle engage : part minimale d'investissements durables, exclusions écrites.",
  },
  {
    quoi: "Le portefeuille",
    comment:
      "Les premières lignes de l'inventaire publié, comparées aux exclusions affichées. C'est là que les écarts se voient.",
  },
  {
    quoi: "Le vote et le dialogue",
    comment:
      "Rapport d'engagement de la société de gestion : résolutions votées, sujets portés, résultats obtenus.",
  },
  {
    quoi: "Les frais",
    comment:
      "Frais courants du DIC, additionnés aux frais du contrat. Un fonds labellisé cher reste un fonds cher.",
  },
  {
    quoi: "La sécurisation",
    comment:
      "Les supports vers lesquels la gestion pilotée déplace l'épargne à l'approche de la retraite, et ce que l'assureur publie sur son fonds en euros.",
  },
];

const etapes: ReactNode[] = [
  <>
    Un premier échange, offert et sans engagement, en visioconférence. Nous vérifions d'abord que le
    PER est la bonne enveloppe : tranche d'imposition, épargne de précaution, horizon, contrats de
    retraite déjà détenus. Si ce n'est pas le cas, nous vous le disons à ce stade.
  </>,
  <>
    Vous nous transmettez votre dernier avis d'imposition (plafond disponible, tranche marginale) et
    les relevés de vos contrats existants : PER d'entreprise, PERP, Madelin, article 83.
  </>,
  <>
    Vous répondez au questionnaire réglementaire : situation, connaissances, tolérance au risque et
    préférences de durabilité. Écrivez-y ce que vous refusez de financer ; c'est sur cette base que
    la proposition se construit.
  </>,
  <>
    Nous vous présentons des pistes chiffrées : contrat, mode de gestion, supports, total des frais.
    Vous recevez la notice, le tableau des frais et le DIC de chaque support. Si vous le souhaitez,
    un conseiller formule ensuite une recommandation écrite.
  </>,
  <>
    Vous signez le bulletin d'adhésion en rendez-vous (ces contrats ne s'ouvrent pas en ligne), avec
    le choix du mode de gestion, de la répartition, de la clause bénéficiaire et, pour chaque
    versement, de la déduction ou de la renonciation à la déduction.
  </>,
  <>
    L'assureur vous adresse les conditions particulières. Vous disposez alors de 30 jours
    calendaires pour renoncer au contrat par lettre recommandée (
    <a href={SP_RENONCIATION} target="_blank" rel="noreferrer">
      service-public.gouv.fr
    </a>
    ). Vérifiez que les supports et le mode de gestion correspondent à ce que vous avez demandé.
  </>,
  <>
    Un point de suivi chaque année : les fonds portent-ils toujours le label annoncé, la grille de
    gestion pilotée a-t-elle changé, les frais prélevés correspondent-ils au relevé, la clause
    bénéficiaire est-elle à jour.
  </>,
];

const nonFaisons: string[] = [
  "Nous ne distribuons pas de PER compte-titres ni de PER d'entreprise : uniquement deux PER individuels d'assurance.",
  "Nous n'ouvrons pas de PER en ligne et nous ne promettons aucune performance, y compris en gestion pilotée.",
  "Nous ne publions pas de classement des PER du marché : nous distribuons des contrats, un palmarès signé par nous ne vaudrait rien.",
  "Nous ne certifions pas qu'un fonds est éthique. Nous lisons ses documents et nous vous disons ce qu'ils permettent d'affirmer.",
  "Nous ne remplissons pas votre déclaration de revenus et nous ne remplaçons ni un avocat fiscaliste ni un notaire.",
];

function Tableau({ children }: { children: ReactNode }) {
  return <div className="overflow-x-auto">{children}</div>;
}

/* ─────────────────────────── Page ─────────────────────────── */

function PerEthiquePage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Placements · PER"
        title={
          <>
            PER{" "}
            <span className="italic" style={{ color: "var(--grenat)" }}>
              éthique
            </span>{" "}
            : ce que vous achetez, ce qu'il coûte, pour qui il tient
          </>
        }
        lead="Un plan d'épargne retraite investi en supports responsables se juge sur quatre points : votre tranche d'imposition, la composition de la gestion, le total des frais et la fiscalité de sortie. Les voici, avec la grille des deux PER que nous distribuons."
      />

      <section className="pb-10 pt-6">
        <div className="container-prose max-w-3xl prose-article">
          <div className="callout callout-grenat">
            <p>
              Un PER fait gagner de l'impôt à l'entrée et en fait payer à la sortie. Il tient à
              partir de la tranche à 30&nbsp;%, pour une somme dont vous n'aurez pas besoin avant la
              retraite. Nous distribuons deux PER d'assurance : 1&nbsp;% de frais d'entrée jusqu'à
              200 000&nbsp;€ versés, 1,00&nbsp;% de frais de gestion par an, plus les frais de
              chaque support. Les unités de compte présentent un risque de perte en capital.
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            Règles fiscales relues le {DROIT_AU} sur les sources officielles citées au fil du texte.
            La loi de finances pour 2027 n'était pas publiée à cette date sur les sources que nous
            avons pu consulter : la page décrit le droit applicable en 2026 et sera mise à jour.
          </p>

          <h2>Un PER éthique est un PER ordinaire, rempli de supports vérifiés</h2>
          <p>
            Le plan d'épargne retraite (PER) existe depuis le 1er octobre 2019. Vous versez pendant
            votre vie active, vos versements sont déductibles de votre revenu imposable dans la
            limite d'un plafond, l'épargne reste bloquée jusqu'à la retraite et vous la récupérez en
            capital, en rente ou en combinant les deux (
            <a href={SP_PER} target="_blank" rel="noreferrer">
              service-public.gouv.fr, fiche PER
            </a>
            ).
          </p>
          <p>
            Aucun texte ne définit le « PER éthique », le « PER ISR » ou le « PER responsable ». Les
            labels publics (Label ISR, Greenfin) et le label Finansol sont attribués à des fonds,
            jamais à un contrat. Un établissement peut appeler « responsable » un plan qui référence
            trois fonds labellisés au milieu de deux cents supports classiques. Ce qui se vérifie
            tient en deux documents : la liste des supports du contrat et la grille de la gestion
            pilotée.
          </p>
          <p>
            Les deux PER que nous distribuons sont des PER d'assurance : vous adhérez à un contrat
            d'assurance de groupe, qui donne accès à des unités de compte (des fonds, dont la valeur
            monte et baisse) et, selon le contrat, à un fonds en euros garanti par l'assureur. Vous
            y désignez des bénéficiaires en cas de décès. L'autre forme, le PER compte-titres, ne
            comporte pas de fonds en euros et entre dans la succession.
          </p>

          <h2>La déduction à l'entrée et l'impôt à la sortie se lisent ensemble</h2>
          <p>
            Chaque euro versé et déduit réduit votre impôt de votre taux marginal d'imposition, la
            tranche la plus haute du{" "}
            <a href={SP_BAREME} target="_blank" rel="noreferrer">
              barème de l'impôt sur le revenu
            </a>{" "}
            que vos revenus atteignent : 0&nbsp;%, 11&nbsp;%, 30&nbsp;%, 41&nbsp;% ou 45&nbsp;%. À
            la sortie en capital, ces mêmes versements s'ajoutent à vos revenus de l'année et sont
            imposés au barème, sans l'abattement de 10&nbsp;% des pensions. Les gains, eux,
            subissent le prélèvement forfaitaire unique : 31,4&nbsp;% depuis le 1er janvier 2026,
            soit 12,8&nbsp;% d'impôt et 18,6&nbsp;% de{" "}
            <a href={SP_PS} target="_blank" rel="noreferrer">
              prélèvements sociaux
            </a>
            .
          </p>
          <p>
            Pour 1&#8239;000&nbsp;€ versés et déduits, vous paierez donc à la sortie 110&nbsp;€ si
            vous êtes alors dans la tranche à 11&nbsp;%, 300&nbsp;€ dans la tranche à 30&nbsp;%. Le
            tableau met en face l'économie d'entrée, tranche par tranche, et notre lecture. C'est
            une arithmétique, qui suppose que le versement tient dans votre plafond et ne vous fait
            pas changer de tranche.
          </p>
          <Tableau>
            <table>
              <thead>
                <tr>
                  <th>Votre tranche aujourd'hui</th>
                  <th>Économie pour 1&#8239;000&nbsp;€ versés</th>
                  <th>Le calcul tient-il ?</th>
                </tr>
              </thead>
              <tbody>
                {tranches.map((t) => (
                  <tr key={t.tmi}>
                    <td>{t.tmi}</td>
                    <td>{t.entree}</td>
                    <td>{t.lecture}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Tableau>
          <p>
            À tranche identique à l'entrée et à la sortie, il reste un avantage : l'impôt économisé
            travaille pendant toute la durée du plan. Il est réel sur vingt ans, mince sur cinq, et
            il se paie par le blocage et par des prélèvements sociaux de 18,6&nbsp;% sur les gains,
            contre 17,2&nbsp;% en assurance vie. Dans ce cas, nous regardons d'abord l'assurance
            vie. Le face-à-face complet est dans{" "}
            <Link to="/articles/$slug" params={{ slug: "per-vs-assurance-vie-isr" }}>
              PER ou assurance vie ISR
            </Link>
            , et le <Link to="/outils/per-isr">simulateur PER ISR</Link> donne une piste chiffrée à
            partir de vos propres données.
          </p>
          <p>
            Vous pouvez aussi renoncer à la déduction, versement par versement. Vous ne gagnez rien
            à l'entrée, mais la part du capital correspondant à ces versements sort sans impôt ;
            seuls les gains sont taxés. Ce choix est définitif pour le versement concerné.
          </p>

          <h3>Ce n'est pas le bon produit dans six situations</h3>
          <ul>
            {pasPourVous.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <h2>Combien vous pouvez déduire</h2>
          <p>
            Pour un salarié, le plafond annuel est égal à 10&nbsp;% des revenus d'activité de
            l'année précédente, nets de frais professionnels, retenus dans la limite de huit fois le
            plafond annuel de la sécurité sociale (PASS), avec un plancher de 10&nbsp;% de ce
            plafond. Pour les versements de 2026, le plancher est de 4&#8239;710&nbsp;€. Pour ceux
            de 2027, le calcul se fait sur le{" "}
            <a href={SP_PASS} target="_blank" rel="noreferrer">
              PASS de 2026, soit 48&#8239;060&nbsp;€
            </a>{" "}
            : plancher de 4&#8239;806&nbsp;€, maximum de 38&#8239;448&nbsp;€. Les cotisations de
            retraite supplémentaire de votre entreprise et l'abondement de votre employeur à un PER
            collectif viennent en déduction de ce plafond.
          </p>
          <p>
            Les plafonds non utilisés se reportent. Depuis 2026, le report court sur cinq ans pour
            les plafonds constitués à partir de 2026 ; ceux de 2024 et de 2025 restent utilisables
            trois ans, donc jusqu'en 2027 et 2028. Le total, reports compris, figure sur votre avis
            d'imposition à la rubrique « Plafond épargne retraite ». Nous partons toujours de ce
            document, jamais d'une estimation.
          </p>
          <p>
            Depuis le 1er janvier 2026, les versements effectués après 70 ans restent possibles mais
            ne sont plus déductibles.
          </p>

          <h3>Salariés : commencez par le plan de votre entreprise</h3>
          <p>
            Si votre employeur propose un PER collectif avec abondement, saturez-le avant d'ouvrir
            un plan individuel : l'abondement est de l'argent versé par l'entreprise, qu'aucun
            contrat individuel ne reproduit. Sa gamme est imposée, et la loi y prévoit un socle de
            fonds solidaire et labellisé. Le PER individuel vient ensuite, pour la part d'épargne
            que vous voulez investir selon vos propres critères. Les deux se cumulent, mais
            partagent le même plafond de déduction. Voir{" "}
            <Link
              to="/articles/$slug"
              params={{ slug: "epargne-salariale-solidaire-isr-pee-per-collectif" }}
            >
              épargne salariale ISR et solidaire
            </Link>
            .
          </p>

          <h3>Indépendants : un plafond calculé sur le bénéfice</h3>
          <p>
            Les travailleurs non salariés disposent d'un plafond propre, calculé sur leur bénéfice
            imposable et plus élevé que celui des salariés (article 154 bis du Code général des
            impôts). Son montant dépend de votre résultat de l'année : demandez le calcul à votre
            expert-comptable avant un versement important, c'est lui qui connaît le bénéfice de
            l'exercice en cours. Les contrats Madelin ne sont plus commercialisés depuis le 1er
            octobre 2020 ; ceux qui existent continuent de fonctionner et peuvent être transférés
            vers un PER. Deux cas de sortie anticipée concernent directement les indépendants : la
            liquidation judiciaire, et la cessation d'un mandat social depuis au moins deux ans.
          </p>

          <h2>Une épargne bloquée, sauf dans sept cas</h2>
          <p>
            Le PER se débloque au plus tôt à la liquidation de votre pension de retraite ou à l'âge
            légal de départ. Avant cette date, la loi n'ouvre que sept cas de sortie, en un
            versement unique :
          </p>
          <ul>
            {deblocages.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p>
            La fiscalité dépend du motif. Pour les six cas d'accident de la vie, les versements
            ressortent sans impôt sur le revenu et seuls les gains supportent les prélèvements
            sociaux. Pour l'achat de la résidence principale, la sortie est imposée comme une sortie
            en capital à la retraite : versements déduits au barème, gains au prélèvement
            forfaitaire unique.
          </p>
          <p>
            Tout ce qui ne figure pas dans cette liste attend la retraite. C'est la raison pour
            laquelle nous demandons toujours quelle épargne reste disponible à côté du plan.
          </p>

          <h2>À la retraite : capital, rente, ou les deux</h2>
          <p>
            Vous choisissez au moment de la sortie, sauf si vous avez opté pour la rente de façon
            irrévocable à l'ouverture, ce que nous déconseillons. Le capital peut être versé en une
            ou plusieurs fois. Rien n'oblige à sortir dès la retraite : le plan peut rester ouvert.
          </p>
          <Tableau>
            <table>
              <thead>
                <tr>
                  <th>Sortie</th>
                  <th>Versements déduits</th>
                  <th>Gains</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Capital</td>
                  <td>
                    Barème de l'impôt sur le revenu, sans abattement de 10&nbsp;%, sans prélèvements
                    sociaux
                  </td>
                  <td>Prélèvement forfaitaire unique de 31,4&nbsp;% (12,8&nbsp;% + 18,6&nbsp;%)</td>
                </tr>
                <tr>
                  <td>Rente viagère</td>
                  <td colSpan={2}>
                    Barème après abattement de 10&nbsp;%, comme une pension. Prélèvements sociaux de
                    18,6&nbsp;% sur une fraction de la rente fixée selon votre âge au premier
                    versement : 50&nbsp;% entre 50 et 59 ans, 40&nbsp;% entre 60 et 69 ans,
                    30&nbsp;% au-delà.
                  </td>
                </tr>
                <tr>
                  <td>Capital, versements non déduits</td>
                  <td>Exonérés</td>
                  <td>Prélèvement forfaitaire unique de 31,4&nbsp;%</td>
                </tr>
              </tbody>
            </table>
          </Tableau>
          <p>
            Un capital sorti en une fois s'ajoute aux revenus d'une seule année et peut faire monter
            une partie de la somme dans la tranche supérieure. Le fractionner sur plusieurs années
            fiscales est le premier réglage que nous regardons. La rente convient à qui veut un
            revenu à vie et accepte que le capital ne soit plus récupérable ; ses conditions (taux
            de conversion, réversion, frais sur chaque versement) se lisent dans la notice avant
            d'adhérer. Les chiffres détaillés sont dans{" "}
            <Link to="/articles/$slug" params={{ slug: "retraite-capital-ou-rente-per-ethique" }}>
              sortie en capital ou en rente
            </Link>
            .
          </p>
          <p>
            En cas de décès avant la sortie, l'épargne d'un PER d'assurance revient aux
            bénéficiaires désignés. Avant 70 ans, chacun profite d'un abattement de
            152&#8239;500&nbsp;€, puis d'un prélèvement de 20&nbsp;% jusqu'à 700&#8239;000&nbsp;€ et
            de 31,25&nbsp;% au-delà. Après 70 ans, l'abattement tombe à 30&#8239;500&nbsp;€, partagé
            entre tous les bénéficiaires, et le reste supporte les droits de succession. C'est l'âge
            au décès qui compte, à la différence de l'assurance vie. Le sujet est traité dans{" "}
            <Link to="/articles/$slug" params={{ slug: "per-protection-familiale" }}>
              PER et protection de la famille
            </Link>
            .
          </p>

          <h2>Ce que nous distribuons, et à quels frais</h2>
          <p>
            Nous distribuons deux PER individuels d'assurance, les mêmes pour tous nos clients :
          </p>
          <ul>
            {persDistribues.map((c) => (
              <li key={c.id}>
                un PER assuré par {c.assureur}, distribué par {c.distribution} ;
              </li>
            ))}
          </ul>
          <p>
            [À COMPLÉTER : intitulé commercial exact des deux PER, disponibilité et frais de gestion
            du fonds en euros dans chacun]
          </p>
          <p>
            Les frais ci-dessous sont ceux de notre{" "}
            <Link to="/tarifs">grille publiée sur la page tarifs</Link>. Les frais d'entrée sont le
            seul poste que nous avons le pouvoir de moduler : nous appliquons la même grille
            dégressive à tous, sans négociation au cas par cas.
          </p>
          <Tableau>
            <table>
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Taux</th>
                </tr>
              </thead>
              <tbody>
                {tranchesEntree.map((t) => (
                  <tr key={t.libelle}>
                    <td>Frais d'entrée · {t.libelle.toLowerCase()}</td>
                    <td>{t.taux}</td>
                  </tr>
                ))}
                {persDistribues.map((c) => (
                  <tr key={c.id}>
                    <td>
                      Frais de gestion annuels, unités de compte · PER {c.assureur.split(" (")[0]}
                    </td>
                    <td>{c.gestionUc} par an</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Tableau>

          <h3>Ce que vous payez au total, et à qui</h3>
          <p>
            Vous ne nous réglez aucun honoraire. Notre rémunération est prélevée par l'assureur sur
            des frais que vous payez de toute façon, et que voici dans l'ordre où vous les
            rencontrez.
          </p>
          <Tableau>
            <table className="min-w-[640px]">
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Combien</th>
                  <th>Qui l'encaisse</th>
                  <th>Où le lire</th>
                </tr>
              </thead>
              <tbody>
                {fluxFrais.map((f) => (
                  <tr key={f.poste}>
                    <td>{f.poste}</td>
                    <td>{f.combien}</td>
                    <td>{f.qui}</td>
                    <td>{f.ou}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Tableau>
          <p>
            Exemple pour un versement de 10&#8239;000&nbsp;€ : 100&nbsp;€ de frais d'entrée,
            9&#8239;900&nbsp;€ investis, puis 1,00&nbsp;% par an de l'épargne en unités de compte,
            soit environ 99&nbsp;€ la première année, auxquels s'ajoutent les frais courants des
            fonds choisis. Ces derniers pèsent souvent autant que les frais du contrat : nous les
            additionnons devant vous, support par support.
          </p>
          <p>
            Un point que vous devez connaître avant de nous écouter : un fonds indiciel ISR, peu
            chargé en frais, ne nous rétrocède presque rien ; un fonds à gestion active nous
            rétrocède davantage. Ce conflit d'intérêts existe dans tout cabinet rémunéré par les
            partenaires. Nous le détaillons sur la <Link to="/tarifs">page tarifs</Link>, et vous
            pouvez nous demander, pour chaque support proposé, ce qu'il nous rapporte.
          </p>

          <h2>Gestion pilotée ou gestion libre : où se loge la part responsable</h2>
          <p>
            Si vous ne précisez rien, votre épargne est investie en gestion pilotée, avec le profil
            « équilibré horizon retraite ». Il en existe quatre : prudent, équilibré, dynamique,
            offensif. Le principe est le même pour tous : beaucoup d'actions quand la retraite est
            loin, puis un déplacement progressif vers des supports moins risqués. La gestion pilotée
            ne garantit pas le capital.
          </p>
          <p>
            C'est ici qu'un PER est responsable ou ne l'est pas. Rien n'oblige un PER individuel à
            composer sa grille pilotée de fonds labellisés, et un plan peut afficher une gamme ISR
            fournie en gestion libre tout en investissant par défaut dans des fonds classiques. Nous
            regardons donc la grille de votre profil, support par support, puis les supports de
            sécurisation : un plan responsable à 35 ans peut ne plus l'être à 60, quand l'épargne a
            glissé vers un fonds en euros ou un fonds monétaire dont personne n'a vérifié le
            contenu.
          </p>
          <p>
            La gestion libre vous laisse choisir chaque support. Elle convient si vous avez des
            exclusions précises, à condition de consacrer un point par an au plan et de le sécuriser
            vous-même à l'approche de la retraite. Notre comparaison :{" "}
            <Link
              to="/articles/$slug"
              params={{ slug: "gestion-pilotee-ou-gestion-libre-assurance-vie-isr" }}
            >
              gestion pilotée ou gestion libre
            </Link>
            .
          </p>
          <p>
            [À COMPLÉTER : composition des grilles de gestion pilotée des deux PER et part de
            supports labellisés par profil. Statut actuel : À VALIDER]
          </p>

          <h2>Comment nous vérifions un support avant de le proposer</h2>
          <p>
            Notre liste de supports pour ces deux PER est en cours de validation et n'est pas encore
            publiée. Nous ne citons donc aucun fonds sur cette page. La méthode, elle, ne change pas
            : six contrôles, tous faits sur des documents publics que vous pouvez relire.
          </p>
          <Tableau>
            <table>
              <thead>
                <tr>
                  <th>Ce que nous regardons</th>
                  <th>Sur quel document, et pour y lire quoi</th>
                </tr>
              </thead>
              <tbody>
                {verifications.map((v) => (
                  <tr key={v.quoi}>
                    <td>{v.quoi}</td>
                    <td>{v.comment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Tableau>
          <p>
            Un label atteste une méthode auditée. Il ne dit pas que le fonds exclut ce que vous
            voulez exclure : un fonds labellisé ISR reste généraliste et peut détenir des
            entreprises que vous n'auriez pas choisies. Pour refaire ces contrôles vous-même, le{" "}
            <Link to="/outils/decodeur-label">décodeur de labels</Link> et notre{" "}
            <Link to="/articles/$slug" params={{ slug: "reperer-greenwashing-fonds-vert-methode" }}>
              méthode pour repérer un fonds vert de façade
            </Link>{" "}
            suffisent.
          </p>

          <h2>Transférer un ancien contrat : 5&nbsp;% avant dix ans, 1&nbsp;% entre deux PER</h2>
          <p>
            Deux plafonds légaux coexistent, et on les confond souvent. Pour un ancien contrat
            (PERP, Madelin, Préfon, Perco, article 83) transféré vers un PER, les frais peuvent
            atteindre 5&nbsp;% de l'épargne si vous détenez le contrat depuis moins de dix ans, et
            le transfert doit être réalisé dans un délai maximal de quatre mois. Entre deux PER, les
            frais sont plafonnés à 1&nbsp;% de l'épargne et nuls après cinq ans de détention ; le
            gestionnaire que vous quittez dispose de deux mois pour transmettre le dossier (
            <a href={SP_PER} target="_blank" rel="noreferrer">
              service-public.gouv.fr, rubrique transfert
            </a>
            ).
          </p>
          <p>
            Avant de demander un transfert, nous relisons l'ancien contrat pour y chercher ce que le
            nouveau ne reprendra pas : un taux garanti sur le fonds en euros, une table de mortalité
            figée pour le calcul de la rente. Quand l'un des deux existe, garder l'ancien contrat et
            ouvrir un PER à côté est souvent le meilleur choix. La sortie en capital d'un PERP ou
            d'un Madelin est limitée ; le transfert vers un PER l'ouvre.
          </p>

          <h2>Les risques</h2>
          <p>
            Les unités de compte ne sont pas garanties : leur valeur peut baisser et vous pouvez
            récupérer moins que vos versements. Seul le fonds en euros porte une garantie de
            l'assureur. L'épargne est indisponible hors des sept cas légaux. La fiscalité de sortie
            sera celle du jour de votre retraite, que personne ne connaît : en 2026, la déduction a
            été supprimée après 70 ans et les prélèvements sociaux sur les gains sont passés de
            17,2&nbsp;% à 18,6&nbsp;%. Un portefeuille thématique, centré sur la transition
            énergétique par exemple, varie plus fort qu'un portefeuille généraliste. Un fonds peut
            perdre son label ou changer de classification, d'où le point annuel. Les performances
            passées ne préjugent pas des performances futures.
          </p>

          <h2>Souscrire avec nous, étape par étape</h2>
          <ol>
            {etapes.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ol>
          <p>
            Un versement n'est déductible des revenus d'une année que s'il est enregistré par
            l'assureur avant le 31 décembre. Les assureurs fixent leur propre date limite en
            décembre : un versement de fin d'année se prépare à l'automne.
          </p>

          <h2>Ce que nous ne faisons pas</h2>
          <ul>
            {nonFaisons.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <p>
            Placement-ethique.fr est édité par EXP Capital (SASU, RCS Versailles
            987&#8239;986&#8239;247, ORIAS n° 25005915, vérifiable sur{" "}
            <a href="https://www.orias.fr" target="_blank" rel="noreferrer">
              www.orias.fr
            </a>
            ).
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section pt-4">
        <div className="container-prose max-w-3xl">
          <p className="eyebrow">Questions fréquentes</p>
          <h2 className="display-2 mt-4">Vos questions sur le PER éthique</h2>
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

          <div className="prose-article mt-12">
            <h2>Pour aller plus loin</h2>
            <p>Deux outils, qui donnent des pistes à partir de vos chiffres :</p>
            <ul>
              <li>
                <Link to="/outils/per-isr">Simulateur PER ISR</Link> : économie d'impôt et capital à
                la retraite selon votre tranche et vos versements.
              </li>
              <li>
                <Link to="/outils/retraite">Combien épargner pour ma retraite</Link> : l'effort
                mensuel pour un revenu visé.
              </li>
            </ul>
            <p>Et les articles qui développent ce que cette page résume :</p>
            <ul>
              <li>
                <Link to="/articles/$slug" params={{ slug: "guide-achat-per-isr" }}>
                  PER ISR : le guide d'achat
                </Link>
                , pour comparer les contrats du marché, y compris ceux que nous ne distribuons pas.
              </li>
              <li>
                <Link
                  to="/articles/$slug"
                  params={{ slug: "quel-per-choisir-investir-ethique-criteres" }}
                >
                  Quel PER choisir : les critères
                </Link>
                .
              </li>
              <li>
                <Link
                  to="/articles/$slug"
                  params={{ slug: "per-isr-simulation-20-ans-frais-contre-avantage-fiscal" }}
                >
                  PER ISR sur 20 ans : les frais contre l'avantage fiscal
                </Link>
                .
              </li>
              <li>
                <Link to="/articles/$slug" params={{ slug: "per-ethique-optimiser-retraite" }}>
                  Optimiser sa retraite avec un PER éthique
                </Link>
                .
              </li>
            </ul>
            <p>
              La même épargne peut se loger ailleurs : voir{" "}
              <Link to="/enveloppes">les enveloppes</Link> et{" "}
              <Link to="/placements">les placements, classe par classe</Link>.
            </p>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Cette page est informative et éducative. Elle ne constitue ni une recommandation ni un
            conseil en investissement : une recommandation est un avis écrit, formulé par un
            conseiller après échange avec vous.
          </p>
        </div>
      </section>

      <CTA
        eyebrow="Prochaine étape"
        title="Échanger avec un conseiller"
        text="Un premier échange offert et sans engagement. Venez avec votre dernier avis d'imposition et les relevés de vos contrats de retraite : nous commençons par vérifier que le PER est la bonne enveloppe."
      />
    </SiteLayout>
  );
}
