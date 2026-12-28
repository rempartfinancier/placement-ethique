import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { photos } from "./photos";

test("chaque photo de la banque a ses trois tailles", () => {
  const absentes = Object.keys(photos).flatMap((nom) =>
    ["", "-900", "-600"]
      .map((taille) => `public/images/photos/${nom}${taille}.webp`)
      .filter((fichier) => !existsSync(fichier)),
  );
  expect(absentes).toEqual([]);
});
