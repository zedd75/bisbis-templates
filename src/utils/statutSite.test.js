import { describe, expect, it } from "vitest";
import { estHorsLigne, lireSiteHorsLigne } from "./statutSite.js";

const OPTIONS = { url: "https://base.exemple", cle: "cle-publique" };
const reponse = (ok, corps) => async () => ({ ok, json: async () => corps });

describe("estHorsLigne", () => {
  it("seul un true explicite met le site hors ligne", () => {
    expect(estHorsLigne(true)).toBe(true);
    for (const v of [false, null, undefined, "true", 1, {}, []]) expect(estHorsLigne(v)).toBe(false);
  });
});

describe("lireSiteHorsLigne", () => {
  it("demande le statut du bon restaurant, avec la clé publique", async () => {
    let appel;
    const faireFetch = async (adresse, init) => {
      appel = { adresse, init };
      return { ok: true, json: async () => false };
    };
    await lireSiteHorsLigne("chez-essai", { ...OPTIONS, faireFetch });
    expect(appel.adresse).toBe("https://base.exemple/rest/v1/rpc/site_hors_ligne");
    expect(appel.init.method).toBe("POST");
    expect(appel.init.headers.apikey).toBe("cle-publique");
    expect(JSON.parse(appel.init.body)).toEqual({ rid: "chez-essai" });
  });

  it("hors ligne quand la base répond true", async () => {
    expect(await lireSiteHorsLigne("a", { ...OPTIONS, faireFetch: reponse(true, true) })).toBe(true);
  });

  it("en ligne quand la base répond false", async () => {
    expect(await lireSiteHorsLigne("a", { ...OPTIONS, faireFetch: reponse(true, false) })).toBe(false);
  });

  it("reste en ligne si la base refuse ou si la fonction n'existe pas encore", async () => {
    expect(await lireSiteHorsLigne("a", { ...OPTIONS, faireFetch: reponse(false, { message: "introuvable" }) })).toBe(false);
  });

  it("reste en ligne si la base est injoignable", async () => {
    const enPanne = async () => { throw new Error("réseau coupé"); };
    expect(await lireSiteHorsLigne("a", { ...OPTIONS, faireFetch: enPanne })).toBe(false);
  });

  it("reste en ligne sans restaurant ni configuration", async () => {
    expect(await lireSiteHorsLigne("", { ...OPTIONS, faireFetch: reponse(true, true) })).toBe(false);
    expect(await lireSiteHorsLigne("a", { faireFetch: reponse(true, true) })).toBe(false);
  });
});
