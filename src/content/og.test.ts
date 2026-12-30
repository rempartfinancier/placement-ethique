import { expect, test } from "bun:test";
import { existsSync, readdirSync } from "node:fs";
import manifeste from "../../scripts/og/manifeste.json";

test("chaque article a son image de partage (sinon : bun run og)", () => {
  const absents = readdirSync("src/content/articles")
    .filter((f) => !["faq.tsx", "lien.tsx"].includes(f))
    .map((f) => `/articles/${f.replace(".tsx", "")}`)
    .filter((c) => !(c in manifeste) || !existsSync(`public/og${c}.jpg`));
  expect(absents).toEqual([]);
});
