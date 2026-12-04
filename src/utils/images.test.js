// Tests de l'application des images pilotées depuis le back-office.
import { describe, it, expect } from "vitest";
import { appliquerImages } from "./images.js";

describe("appliquerImages", () => {
  it("pose logo, hero et apropos pour essentiel/signature", () => {
    const config = { template: "signature", logo: null, hero: { image: "a" }, apropos: { image: "b" } };
    const out = appliquerImages(config, { logo: "L", hero: "H", apropos: "A" });
    expect(out.logo).toBe("L");
    expect(out.hero.image).toBe("H");
    expect(out.apropos.image).toBe("A");
  });

  it("pose hero, story1, story2 et logo pour prestige", () => {
    const config = { template: "prestige", images: { hero: "a", story1: "b", story2: "c" } };
    const out = appliquerImages(config, { logo: "L", hero: "H", story1: "S1", story2: "S2" });
    expect(out.logo).toBe("L");
    expect(out.images.hero).toBe("H");
    expect(out.images.story1).toBe("S1");
    expect(out.images.story2).toBe("S2");
  });

  it("garde l'image d'origine si la valeur est vide, blanche ou absente", () => {
    const config = { template: "prestige", images: { hero: "origine" } };
    expect(appliquerImages(config, { hero: "" }).images.hero).toBe("origine");
    expect(appliquerImages(config, { hero: "   " }).images.hero).toBe("origine");
    expect(appliquerImages(config, {}).images.hero).toBe("origine");
  });

  it("renvoie la config inchangée si images est nul ou vide", () => {
    const config = { template: "prestige", images: { hero: "a" } };
    expect(appliquerImages(config, null)).toBe(config);
    expect(appliquerImages(config, {})).toBe(config);
  });

  it("ne mute pas la config d'origine", () => {
    const config = { template: "signature", hero: { image: "a" }, apropos: { image: "b" } };
    appliquerImages(config, { hero: "H" });
    expect(config.hero.image).toBe("a");
  });

  it("pose le bandeau seulement pour un design qui en declare un", () => {
    const avec = { template: "essentiel", design: "mords", hero: {}, apropos: {}, bandeau: { image: "/a.webp" } };
    expect(appliquerImages(avec, { bandeau: "https://x/b.jpg" }).bandeau.image).toBe("https://x/b.jpg");
    const sans = { template: "essentiel", hero: {}, apropos: {} };
    expect(appliquerImages(sans, { bandeau: "https://x/b.jpg" })).not.toHaveProperty("bandeau");
  });

  it("la demo Bonne Pate recoit sa pizza, sa photo « la maison » et son bandeau", async () => {
    const { default: config } = await import("../config/bonne-pate.config.js");
    const c = appliquerImages(config, {
      hero: "https://x/pizza.jpg", "cadrage.hero": "50% 40%",
      apropos: "https://x/mains.jpg", bandeau: "https://x/four.jpg",
    });
    expect(c.hero.image).toBe("https://x/pizza.jpg");
    expect(c.hero.cadrage).toBe("50% 40%");
    expect(c.apropos.image).toBe("https://x/mains.jpg");
    expect(c.bandeau.image).toBe("https://x/four.jpg");
    // Aucune photo dans le code de la demo : tout vient du back-office.
    expect([config.hero.image, config.apropos.image, config.bandeau.image]).toEqual(["", "", ""]);
  });

  it("la demo Bien Servi recoit la salle derriere le rideau et sa photo « la maison »", async () => {
    const { default: config } = await import("../config/bien-servi.config.js");
    const c = appliquerImages(config, { hero: "https://x/salle.jpg", apropos: "https://x/comptoir.jpg", "cadrage.hero": "50% 30%" });
    expect(c.hero.image).toBe("https://x/salle.jpg");
    expect(c.hero.cadrage).toBe("50% 30%");
    expect(c.apropos.image).toBe("https://x/comptoir.jpg");
    expect([config.hero.image, config.apropos.image]).toEqual(["", ""]);
  });

  it("pose le point de cadrage d'une image, et seulement s'il est bien forme", () => {
    const base = { template: "essentiel", hero: {}, apropos: {} };
    const c = appliquerImages(base, { hero: "https://x/h.jpg", "cadrage.hero": "30% 20%", apropos: "https://x/a.jpg", "cadrage.apropos": "url(x)" });
    expect(c.hero.cadrage).toBe("30% 20%");
    expect(c.apropos).not.toHaveProperty("cadrage");
    expect(appliquerImages(base, { "cadrage.hero": "30% 20%" })).toBe(base);
    expect(appliquerImages(base, { hero: "https://x/h.jpg", "cadrage.hero": "300% 20%" }).hero).not.toHaveProperty("cadrage");
  });

  it("pose le fond en matiere seulement pour un design qui en declare un", () => {
    const avec = { template: "signature", design: "routier", hero: {}, apropos: {}, fond: { image: "" } };
    const c = appliquerImages(avec, { fond: "https://x/marbre.jpg", "cadrage.fond": "50% 20%" });
    expect(c.fond).toEqual({ image: "https://x/marbre.jpg", cadrage: "50% 20%" });
    expect(appliquerImages({ template: "signature", hero: {}, apropos: {} }, { fond: "https://x/m.jpg" })).not.toHaveProperty("fond");
  });
});
