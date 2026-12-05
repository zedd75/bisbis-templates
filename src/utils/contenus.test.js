// Blocs pilotes depuis le back-office (annonce, boutons d'action). Le site
// n'affiche que ce qui est sur : un lien dangereux ou une annonce perimee ne
// doit jamais apparaitre.
import { describe, it, expect } from "vitest";
import { annonceAffichee, boutonsAffiches, appliquerContenus, dateDuJour, privatisationAffichee, faqAffichee, presseAffichee, cuveesAffichees, pagePrivatiser } from "./contenus.js";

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

describe("blocs du design Prestige : privatisation, questions, presse, cave", () => {
  it("privatisation : seuls les espaces nommes, et un email valide", () => {
    const p = privatisationAffichee({ privatisation: {
      intro: "  Pour vos événements. ", salon1nom: "Le salon", salon1capacite: "14 convives", salon1texte: "Sous les voûtes.",
      salon2capacite: "70 debout", email: "pas-un-email",
    } });
    expect(p.intro).toBe("Pour vos événements.");
    expect(p.salons).toEqual([{ nom: "Le salon", capacite: "14 convives", texte: "Sous les voûtes." }]);
    expect(p.email).toBe("");
    expect(privatisationAffichee({ privatisation: { email: "a@b.fr" } }).email).toBe("a@b.fr");
    expect(privatisationAffichee({})).toBeNull();
  });

  it("questions frequentes : une question sans reponse, ou l'inverse, n'est pas affichee", () => {
    expect(faqAffichee({ faq: { question1: "Réserver ?", reponse1: "Conseillé.", question2: "Seule", reponse3: "Seule" } }))
      .toEqual([{ question: "Réserver ?", reponse: "Conseillé." }]);
    expect(faqAffichee({ faq: {} })).toEqual([]);
  });

  it("presse : une citation sans texte n'est pas affichee, la source est facultative", () => {
    expect(presseAffichee({ presse: { citation1: "Superbe.", source2: "Le Guide", citation3: "Parfait.", source3: "Le Journal" } }))
      .toEqual([{ citation: "Superbe.", source: "" }, { citation: "Parfait.", source: "Le Journal" }]);
  });

  it("cave : seules les cuvees nommees", () => {
    expect(cuveesAffichees({ cave: { cuvee1nom: "Savennières", cuvee1millesime: "2019", cuvee2millesime: "2018" } }))
      .toEqual([{ millesime: "2019", nom: "Savennières", region: "", prix: "" }]);
  });

  it("une fonctionnalite coupee masque son bloc", () => {
    const contenus = { faq: { question1: "Q", reponse1: "R" }, cave: { cuvee1nom: "X" } };
    const c = appliquerContenus({ sections: { faq: false, cave: true } }, contenus, JOUR);
    expect(c.faq).toEqual([]);
    expect(c.cuvees).toHaveLength(1);
  });
});

// Lien direct ou rechargement de /privatiser : les blocs arrivent APRES le
// premier affichage. Tant qu'ils sont en route, la page attend au lieu de
// renvoyer le visiteur a l'accueil (defaut constate en production le 5/12).
describe("page Privatiser", () => {
  const config = { sections: {}, privatisation: null };

  it("blocs en cours de chargement : la page attend, pas de renvoi", () => {
    const c = appliquerContenus(config, undefined, JOUR);
    expect(c.contenusEnAttente).toBe(true);
    expect(pagePrivatiser(c)).toBe("attendre");
  });

  it("blocs charges avec des espaces : la page s'affiche", () => {
    const c = appliquerContenus(config, { privatisation: { salon1nom: "Le salon" } }, JOUR);
    expect(pagePrivatiser(c)).toBe("afficher");
  });

  it("blocs charges sans privatisation, ou lecture en erreur : renvoi a l'accueil", () => {
    expect(pagePrivatiser(appliquerContenus(config, {}, JOUR))).toBe("renvoyer");
    expect(pagePrivatiser(appliquerContenus(config, null, JOUR))).toBe("renvoyer");
  });

  it("fonctionnalite coupee : renvoi, meme pendant le chargement", () => {
    const coupee = appliquerContenus({ ...config, sections: { privatisation: false } }, undefined, JOUR);
    expect(pagePrivatiser(coupee)).toBe("renvoyer");
  });
});
