// Garde-fou : plus aucune image de remplacement dans les sites.
// Elle s'affichait une fraction de seconde à chaque chargement (« 1920 × 1080 »,
// « Photo d'accueil »), avant la vraie photo venue du back-office.
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import * as essentiel from "../../scripts/modeles/essentiel.mjs";
import * as signature from "../../scripts/modeles/signature.mjs";
import * as prestige from "../../scripts/modeles/prestige.mjs";
import { mapsEmbed } from "../../scripts/modeles/commun.mjs";

const DEMOS = ["client.config.js", "casa-palma.config.js", "le-doric.config.js", "mords.config.js", "relais-n7.config.js", "bonne-pate.config.js", "bien-servi.config.js", "clos-vermeil.config.js", "la-madrugada.config.js", "le-vaisselier.config.js"];
const MODELES = { essentiel, signature, prestige };
const donnees = {
  nom: "Chez Essai", slug: "chez-essai", restaurantId: "chez-essai", slogan: "Slogan",
  primaire: "#8B2E2E", secondaire: "#C9A24B", fond: "#FDF8F0",
  adresse: "", telephone: "", email: "", instagram: "",
};

describe("aucune image de remplacement", () => {
  it.each(DEMOS)("dans la démo %s", (fichier) => {
    const texte = readFileSync(join(process.cwd(), "src", "config", fichier), "utf8");
    expect(texte).not.toMatch(/placehold\.co/);
  });

  it.each(Object.keys(MODELES))("dans un site %s tout juste généré", (nom) => {
    expect(MODELES[nom].construire(donnees)).not.toMatch(/placehold\.co/);
  });
});

describe("générateur sans fausses coordonnées", () => {
  it("ne fabrique pas de carte Google sans adresse", () => {
    expect(mapsEmbed("")).toBe("");
    expect(mapsEmbed("   ")).toBe("");
    expect(mapsEmbed(undefined)).toBe("");
  });

  it("garde la carte quand l'adresse est donnée", () => {
    expect(mapsEmbed("3 rue d'Essai, Paris")).toMatch(/^https:\/\/maps\.google\.com\/maps\?q=3%20rue/);
  });

  it("le script ne propose plus d'adresse ni de numéro inventés", () => {
    const script = readFileSync(join(process.cwd(), "scripts", "nouveau-client.mjs"), "utf8");
    expect(script).not.toMatch(/1 rue de Paris/);
    expect(script).not.toMatch(/01 40 00 00 00/);
  });
});
