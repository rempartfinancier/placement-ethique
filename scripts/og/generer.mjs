#!/usr/bin/env bun
/**
 * Génère les images de partage (1200×630) de toutes les pages, dans public/og/.
 *
 *   bun run og            seulement les pages nouvelles ou modifiées
 *   bun run og --tout     tout refaire
 *
 * À lancer après l'ajout d'une page ou le changement d'un titre, puis committer
 * public/og/ et scripts/og/manifeste.json. Il faut Google Chrome sur la machine
 * (variable CHROME_PATH sinon) et un accès à Google Fonts. Le script démarre
 * lui-même le site, lit le titre de chaque page du plan du site et vérifie à la
 * fin les balises og:image et twitter:image.
 */
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer as ouvrir } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createServer } from "vite";
import { photoArticle } from "../../src/content/photos-articles.ts";
import { PAGES, PAR_CHEMIN, POSITIONS, REMPLACEMENTS, mention } from "./regles.mjs";

const ICI = path.dirname(fileURLToPath(import.meta.url));
const RACINE = path.resolve(ICI, "../..");
const SITE = "https://placement-ethique.fr";
const CHROME =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const TOUT = process.argv.includes("--tout");
const abs = (...p) => path.join(RACINE, ...p);
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const empreinte = (x) => createHash("sha1").update(x).digest("hex").slice(0, 12);
const fichierOg = (chemin) => `${chemin === "/" ? "/accueil" : chemin}.jpg`;

// ── Auteurs des photos : tableau de docs/PHOTOS.md (licence Unsplash) ─────
const auteurs = new Map(
  [
    ...(await readFile(abs("docs/PHOTOS.md"), "utf8")).matchAll(
      /^\| `([a-z0-9-]+)\.webp` \|[^|]*\| ([^|]+?) \|/gm,
    ),
  ].map((m) => [m[1], m[2]]),
);

// ── Pages : titre réel, relevé sur le site démarré en local ───────────────
// Le fichier doit exister avant le démarrage : src/lib/og.ts l'importe.
const fichierManifeste = path.join(ICI, "manifeste.json");
if (!existsSync(fichierManifeste)) await writeFile(fichierManifeste, "{}\n");
const ancien = JSON.parse(await readFile(fichierManifeste, "utf8"));
// Port réservé au système : celui de vite.config peut être occupé par un autre
// site de la machine, et le script lirait alors les pages de ce serveur-là.
const port0 = await new Promise((ok) => {
  const s = ouvrir().listen(0, "127.0.0.1", () => {
    const { port } = s.address();
    s.close(() => ok(port));
  });
});
const cache = await mkdtemp(path.join(tmpdir(), "og-vite-"));
const serveur = await createServer({
  root: RACINE,
  cacheDir: cache,
  logLevel: "error",
  server: { host: "127.0.0.1", port: port0, strictPort: true },
});
await serveur.listen();
const base = `http://127.0.0.1:${serveur.httpServer.address().port}`;

const entites = (s) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const balises = (html, nom) =>
  [...html.matchAll(new RegExp(`<meta (?:property|name)="${nom}" content="([^"]*)"`, "g"))].map(
    (m) => entites(m[1]),
  );
const typo = (s) =>
  s
    .replace(/'/g, "’")
    .replace(/ (?=[:;?!%€»—–])/g, "\u00a0")
    .replace(/« /g, "«\u00a0")
    .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u202f")
    .replace(/(\d) (?=millions?\b|milliards?\b|ans\b)/g, "$1\u00a0");

async function lire(chemin) {
  const reponse = await fetch(base + chemin);
  if (reponse.status !== 200) throw new Error(`${chemin} répond ${reponse.status}`);
  return (await reponse.text()).replaceAll("\0", "");
}
const plan = await lire("/sitemap.xml");
const chemins = [...plan.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
// Pages publiques hors du plan du site.
chemins.push("/mentions-legales", "/confidentialite");

const defaut = balises(await lire("/espace/connexion"), "og:title")[0];
const pages = [];
for (const chemin of chemins) {
  const html = await lire(chemin);
  const onglet = entites(html.match(/<title>([^<]*)</)?.[1] ?? "");
  const og = balises(html, "og:title")[0];
  // Une page sans og:title hérite de celui de la racine : prendre alors <title>.
  const brut = og && (og !== defaut || chemin === "/") ? og : onglet;
  const titre = brut.replace(/\s*[—–|-]\s*Placement-[ée]thique(\.fr)?\s*$/i, "").trim();
  if (!titre) throw new Error(`${chemin} n'a pas de titre`);
  pages.push({ chemin, titre });
}

// ── Chrome piloté par le protocole de débogage (aucune dépendance) ────────
const travail = await mkdtemp(path.join(tmpdir(), "og-"));
const gabarit = await readFile(path.join(ICI, "gabarit.html"), "utf8");
const page = path.join(travail, "gabarit.html");
await writeFile(page, gabarit);

const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--allow-file-access-from-files",
    "--remote-debugging-port=0",
    `--user-data-dir=${path.join(travail, "profil")}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);
// Chrome ne doit pas survivre à une erreur.
process.on("exit", () => chrome.kill());
let port;
for (let i = 0; i < 150 && !port; i++) {
  await pause(100);
  port = await readFile(path.join(travail, "profil/DevToolsActivePort"), "utf8")
    .then((t) => t.split("\n")[0])
    .catch(() => undefined);
}
if (!port) throw new Error("Chrome n'a pas démarré");
const cibles = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const ws = new WebSocket(cibles.find((c) => c.type === "page").webSocketDebuggerUrl);
await new Promise((ok, ko) => ((ws.onopen = ok), (ws.onerror = ko)));
let numero = 0;
const enAttente = new Map();
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  const promesse = enAttente.get(m.id);
  if (!promesse) return;
  enAttente.delete(m.id);
  if (m.error) promesse.ko(new Error(m.error.message));
  else promesse.ok(m.result);
};
const cdp = (method, params = {}) =>
  new Promise((ok, ko) => {
    enAttente.set(++numero, { ok, ko });
    ws.send(JSON.stringify({ id: numero, method, params }));
  });
const evaluer = async (expression) => {
  const r = await cdp("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description);
  return r.result.value;
};
const format = (width, height) =>
  cdp("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: false,
  });
await format(1200, 630);
await cdp("Page.navigate", { url: pathToFileURL(page).href });
for (let i = 0; i < 100 && !(await evaluer("typeof window.rendre === 'function'")); i++)
  await pause(100);

const debordements = [];
async function dessiner(donnees, sortie) {
  const r = await evaluer(`window.rendre(${JSON.stringify(donnees)})`);
  if (!r.ok || r.hauteurPhoto < 300) debordements.push(path.relative(RACINE, sortie));
  const { data } = await cdp("Page.captureScreenshot", { format: "jpeg", quality: 72 });
  await mkdir(path.dirname(sortie), { recursive: true });
  await writeFile(sortie, Buffer.from(data, "base64"));
}

// ── Rendu ─────────────────────────────────────────────────────────────────
const manifeste = {};
const erreurs = [];
const choix = [];
let faites = 0;

const { articles } = await serveur.ssrLoadModule("/src/content/articles.ts");
for (const { chemin, titre } of pages) {
  const article = articles.find((a) => `/articles/${a.slug}` === chemin);
  const [voulue, rubrique] = article
    ? [photoArticle(article.slug, article.category), article.category]
    : (PAGES[chemin] ?? []);
  if (!voulue) throw new Error(`${chemin} : ajouter la page dans scripts/og/regles.mjs`);
  const photo = PAR_CHEMIN[chemin] ?? REMPLACEMENTS[voulue] ?? voulue;
  if (!auteurs.has(photo)) throw new Error(`${photo} : auteur absent de docs/PHOTOS.md`);
  const fichier = abs("public/images/photos", `${photo}.webp`);
  const droite = mention(chemin) || rubrique;
  const donnees = {
    titre: typo(titre),
    droite: typo(droite),
    credit: `${auteurs.get(photo)} (Unsplash)`,
    position: POSITIONS[photo] ?? "50% 50%",
  };
  choix.push([chemin, photo, titre, droite].join(" | "));
  manifeste[chemin] = empreinte(
    JSON.stringify([donnees, empreinte(await readFile(fichier)), gabarit]),
  );
  const sortie = abs("public/og", fichierOg(chemin));
  if (!TOUT && ancien[chemin] === manifeste[chemin] && existsSync(sortie)) continue;
  await dessiner({ ...donnees, src: pathToFileURL(fichier).href }, sortie);
  if (++faites % 30 === 0) console.log(`… ${faites} images`);
}
// Titre trop long : ne pas enregistrer, pour que l'alerte revienne au prochain passage.
for (const fichier of debordements) {
  const cle = pages.find((p) => fichier === path.join("public/og", fichierOg(p.chemin)))?.chemin;
  if (cle) erreurs.push(`${cle} : titre trop long pour l'image`);
}
// Pages supprimées : leur image part aussi.
for (const cle of Object.keys(ancien))
  if (!(cle in manifeste)) await rm(abs("public/og", fichierOg(cle)), { force: true });
await writeFile(
  fichierManifeste,
  JSON.stringify(Object.fromEntries(Object.entries(manifeste).sort()), null, 2) + "\n",
);
if (process.env.OG_CHOIX) await writeFile(process.env.OG_CHOIX, choix.join("\n") + "\n");

ws.close();
chrome.kill();
await new Promise((r) => chrome.once("exit", r));
await rm(travail, { recursive: true, force: true });

// ── Vérification des balises sur le rendu ─────────────────────────────────
function dimensionsJpeg(b) {
  for (let i = 2; i < b.length; i += 2 + b.readUInt16BE(i + 2))
    if (b[i + 1] >= 0xc0 && b[i + 1] <= 0xc2)
      return `${b.readUInt16BE(i + 7)}x${b.readUInt16BE(i + 5)}`;
}
// Nouveau démarrage : le manifeste a changé depuis la première lecture des pages.
await serveur.restart();
for (const { chemin } of pages) {
  const html = await lire(chemin);
  const url = `${SITE}/og${fichierOg(chemin)}?v=${manifeste[chemin]}`;
  for (const [nom, valeur] of [
    ["og:image", url],
    ["twitter:image", url],
    ["og:image:width", "1200"],
    ["og:image:height", "630"],
    ["twitter:card", "summary_large_image"],
  ]) {
    const vu = balises(html, nom);
    if (vu.length !== 1 || vu[0] !== valeur) erreurs.push(`${chemin} : ${nom} = ${vu.join(" + ")}`);
  }
  const servi = await fetch(`${base}/og${fichierOg(chemin)}`);
  if (servi.status !== 200) erreurs.push(`${chemin} : image ${servi.status}`);
  const dims = dimensionsJpeg(Buffer.from(await servi.arrayBuffer()));
  if (dims !== "1200x630") erreurs.push(`${chemin} : image ${dims}`);
}
await serveur.close();
await rm(cache, { recursive: true, force: true });

const distinctes = new Set(
  await Promise.all(
    pages.map(async (p) => empreinte(await readFile(abs("public/og", fichierOg(p.chemin))))),
  ),
);
console.log(`${pages.length} pages, ${distinctes.size} images distinctes, ${faites} (re)faites.`);
if (erreurs.length) {
  console.error(`${erreurs.length} erreurs :\n  ${erreurs.slice(0, 20).join("\n  ")}`);
  process.exit(1);
}
console.log("Balises vérifiées sur toutes les pages : og:image, twitter:image, 1200×630.");
process.exit(0);
