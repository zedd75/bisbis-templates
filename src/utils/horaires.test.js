import { describe, expect, it } from "vitest";
import { servicesHoraires } from "./horaires.js";

describe("servicesHoraires", () => {
  it("sépare le midi et le soir écrits avec un point médian", () => {
    expect(servicesHoraires("12 h – 14 h 30 · 19 h – 23 h")).toEqual(["12 h – 14 h 30", "19 h – 23 h"]);
  });

  it("accepte aussi la barre oblique, la barre verticale et le point-virgule", () => {
    expect(servicesHoraires("12h-14h / 19h-22h")).toEqual(["12h-14h", "19h-22h"]);
    expect(servicesHoraires("12h-14h | 19h-22h")).toEqual(["12h-14h", "19h-22h"]);
    expect(servicesHoraires("12h-14h ; 19h-22h")).toEqual(["12h-14h", "19h-22h"]);
  });

  it("garde un seul service tel quel, tirets compris", () => {
    expect(servicesHoraires("19 h – 23 h 30")).toEqual(["19 h – 23 h 30"]);
    expect(servicesHoraires("Fermé")).toEqual(["Fermé"]);
  });

  it("ignore les morceaux vides et les espaces en trop", () => {
    expect(servicesHoraires("  12 h – 15 h ·  · 19 h – 22 h  ")).toEqual(["12 h – 15 h", "19 h – 22 h"]);
  });

  it("rend une liste vide pour un texte vide ou absent", () => {
    expect(servicesHoraires("")).toEqual([]);
    expect(servicesHoraires(undefined)).toEqual([]);
    expect(servicesHoraires(null)).toEqual([]);
  });
});
