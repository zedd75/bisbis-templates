import { describe, expect, it } from "vitest";
import { fondCss, prechargerImage, urlAffichable } from "./chargementImage.js";

// Faux constructeur d'image : réussit ou échoue juste après l'affectation de src.
function fausseImage(reussite) {
  return class {
    set src(valeur) {
      this._src = valeur;
      queueMicrotask(() => (reussite ? this.onload() : this.onerror()));
    }
  };
}

describe("urlAffichable", () => {
  it("garde une adresse, rejette le vide et les non-textes", () => {
    expect(urlAffichable(" https://x/a.jpg ")).toBe("https://x/a.jpg");
    expect(urlAffichable("")).toBeNull();
    expect(urlAffichable("   ")).toBeNull();
    expect(urlAffichable(null)).toBeNull();
    expect(urlAffichable(undefined)).toBeNull();
    expect(urlAffichable({})).toBeNull();
  });
});

describe("fondCss", () => {
  it("met l'adresse entre guillemets pour qu'une apostrophe ne la casse pas", () => {
    expect(fondCss("https://x/photo-d'accueil.jpg")).toBe(`url("https://x/photo-d'accueil.jpg")`);
  });

  it("neutralise les guillemets et les retours à la ligne", () => {
    expect(fondCss('https://x/a"b.jpg')).toBe('url("https://x/a%22b.jpg")');
    expect(fondCss("https://x/a\nb.jpg")).toBe('url("https://x/a%0Ab.jpg")');
  });

  it("ne pose aucun fond sans photo", () => {
    expect(fondCss("")).toBeUndefined();
    expect(fondCss(null)).toBeUndefined();
  });
});

describe("prechargerImage", () => {
  it("résout avec l'adresse une fois la photo chargée", async () => {
    await expect(prechargerImage("https://x/a.jpg", fausseImage(true))).resolves.toBe("https://x/a.jpg");
  });

  it("échoue si la photo ne se charge pas", async () => {
    await expect(prechargerImage("https://x/morte.jpg", fausseImage(false))).rejects.toThrow(/introuvable/);
  });

  it("échoue sans adresse, sans rien télécharger", async () => {
    await expect(prechargerImage("", fausseImage(true))).rejects.toThrow(/Aucune photo/);
  });

  it("sans constructeur d'image (rendu côté serveur), rend l'adresse telle quelle", async () => {
    await expect(prechargerImage("https://x/a.jpg", undefined)).resolves.toBe("https://x/a.jpg");
  });
});
