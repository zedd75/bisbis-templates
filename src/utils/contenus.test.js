// Blocs pilotes depuis le back-office (annonce, boutons d'action). Le site
// n'affiche que ce qui est sur : un lien dangereux ou une annonce perimee ne
// doit jamais apparaitre.
import { describe, it, expect } from "vitest";
import { annonceAffichee, boutonsAffiches, appliquerContenus, dateDuJour } from "./contenus.js";

const JOUR = "2026-12-20";

describe("annonce", () => {
  it("texte seul : affichee", () => {
    expect(annonceAffichee({ annonce: { texte: "Fermé le 25" } }, JOUR)).toEqual({ texte: "Fermé le 25", lien: "" });
  });

  it("avant ou le jour de la date de fin : affichee", () => {
    expect(annonceAffichee({ annonce: { texte: "x", fin: "2026-12-20" } }, JOUR)).not.toBeNull();
    expect(annonceAffichee({ annonce: { texte: "x", fin: "2026-12-31" } }, JOUR)).not.toBeNull();
  });

  it("apres la date de fin : masquee", () => {
    expect(annonceAffichee({ annonce: { texte: "x", fin: "2026-12-19" } }, JOUR)).toBeNull();
  });

  it("date de fin illisible : affichee (on ne cache pas une annonce par erreur)", () => {
    expect(annonceAffichee({ annonce: { texte: "x", fin: "bientot" } }, JOUR)).not.toBeNull();
  });

  it("sans texte : rien", () => {
    expect(annonceAffichee({ annonce: { lien: "https://exemple.fr" } }, JOUR)).toBeNull();
    expect(annonceAffichee({ annonce: { texte: "   " } }, JOUR)).toBeNull();
    expect(annonceAffichee({}, JOUR)).toBeNull();
    expect(annonceAffichee(null, JOUR)).toBeNull();
  });

  it("lien dangereux ou incomplet : texte garde, lien retire", () => {
    expect(annonceAffichee({ annonce: { texte: "x", lien: "javascript:alert(1)" } }, JOUR).lien).toBe("");
    expect(annonceAffichee({ annonce: { texte: "x", lien: "exemple.fr" } }, JOUR).lien).toBe("");
    expect(annonceAffichee({ annonce: { texte: "x", lien: "https://exemple.fr/a" } }, JOUR).lien).toBe("https://exemple.fr/a");
  });

  it("texte trop long coupe a 160 caracteres", () => {
    expect(annonceAffichee({ annonce: { texte: "a".repeat(300) } }, JOUR).texte).toHaveLength(160);
  });
});

describe("boutons d'action", () => {
  it("dans un ordre fixe, avec leur libelle, seulement les liens surs", () => {
    const boutons = boutonsAffiches({
      actions: {
        recrutement: "https://emploi.exemple.fr",
        commander: "https://commande.exemple.fr",
        livraison: "javascript:alert(1)",
        cadeaux: "",
        inconnu: "https://exemple.fr",
      },
    });
    expect(boutons).toEqual([
      { id: "commander", libelle: "Commander", url: "https://commande.exemple.fr" },
      { id: "recrutement", libelle: "Recrutement", url: "https://emploi.exemple.fr" },
    ]);
  });

  it("aucun bloc : liste vide", () => {
    expect(boutonsAffiches(null)).toEqual([]);
    expect(boutonsAffiches({ actions: "x" })).toEqual([]);
  });
});

describe("application a la config", () => {
  const config = { nom: "X", sections: {} };

  it("contenus absents (base ancienne ou erreur) : config inchangee", () => {
    expect(appliquerContenus(config, null, JOUR)).toBe(config);
  });

  it("pose l'annonce et les boutons", () => {
    const c = appliquerContenus(config, { annonce: { texte: "Ouvert dimanche" }, actions: { commander: "https://c.fr" } }, JOUR);
    expect(c.annonce.texte).toBe("Ouvert dimanche");
    expect(c.boutons).toHaveLength(1);
  });

  it("fonctionnalite coupee par l'admin : rien d'affiche", () => {
    const coupee = { ...config, sections: { annonce: false, actions: false } };
    const c = appliquerContenus(coupee, { annonce: { texte: "x" }, actions: { commander: "https://c.fr" } }, JOUR);
    expect(c.annonce).toBeNull();
    expect(c.boutons).toEqual([]);
  });
});

describe("date du jour", () => {
  it("au format AAAA-MM-JJ, en heure locale", () => {
    expect(dateDuJour(new Date(2026, 0, 5, 23, 30))).toBe("2026-01-05");
  });
});
