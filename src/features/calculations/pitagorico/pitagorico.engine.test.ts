import { describe, it, expect } from "vitest";
import {
  calculatePitagorico,
  personalityUnit,
  neutronFromNucleoProtones,
  vowelWeight,
} from "./pitagorico.engine";
import type { HioxxProfile } from "../core/types";

const canonicalProfile: HioxxProfile = {
  fullName: "JULIO ERNESTO ARIAS BECERRA",
  birthDate: "1990-01-01",
  birthTime: "12:00",
  bloodType: "O+",
  country: "CO",
  state: "DC",
  city: "Bogota",
  latitude: 4.711,
  longitude: -74.0721,
};

describe("vowelWeight", () => {
  it("uses Excel vowel columns A E I O U Ý and accented vowels", () => {
    expect(vowelWeight("A")).toBe(1);
    expect(vowelWeight("Á")).toBe(1);
    expect(vowelWeight("E")).toBe(5);
    expect(vowelWeight("É")).toBe(5);
    expect(vowelWeight("I")).toBe(9);
    expect(vowelWeight("Í")).toBe(9);
    expect(vowelWeight("O")).toBe(6);
    expect(vowelWeight("Ó")).toBe(6);
    expect(vowelWeight("U")).toBe(3);
    expect(vowelWeight("Ú")).toBe(3);
    expect(vowelWeight("Ý")).toBe(7);
  });

  it("does not treat Y as a vowel", () => {
    expect(vowelWeight("Y")).toBeNull();
  });
});

describe("personalityUnit", () => {
  it("takes the second digit of a 2-digit value when that digit is not 0", () => {
    expect(personalityUnit(56)).toBe(6);
    expect(personalityUnit(54)).toBe(4);
  });

  it("takes the first digit when the second digit is 0", () => {
    expect(personalityUnit(10)).toBe(1);
    expect(personalityUnit(20)).toBe(2);
  });

  it("keeps 1-digit and 3-digit values", () => {
    expect(personalityUnit(8)).toBe(8);
    expect(personalityUnit(110)).toBe(110);
  });
});

describe("neutronFromNucleoProtones", () => {
  it("concatenates personality units when nucleo and protones differ and neither is 0", () => {
    expect(neutronFromNucleoProtones(56, 54)).toBe(64);
  });

  it("returns protones when nucleo equals protones", () => {
    expect(neutronFromNucleoProtones(22, 22)).toBe(22);
  });

  it("returns nucleo when protones is 0", () => {
    expect(neutronFromNucleoProtones(18, 0)).toBe(18);
  });

  it("returns protones when nucleo is 0", () => {
    expect(neutronFromNucleoProtones(0, 14)).toBe(14);
  });
});

describe("calculatePitagorico", () => {
  it("computes canonical case: JULIO ERNESTO ARIAS BECERRA", () => {
    const result = calculatePitagorico(canonicalProfile);

    expect(result.fullName).toBe("JULIO ERNESTO ARIAS BECERRA");
    expect(result.section2.words.map((w) => w.letterCount)).toEqual([
      5, 7, 5, 7,
    ]);
    expect(result.section2.words.map((w) => w.letterSum)).toEqual([
      22, 33, 21, 34,
    ]);
    expect(result.section2.totalSum).toBe(110);
    expect(result.section2.nucleo).toBe(56);
    expect(result.section2.protones).toBe(54);
    expect(result.section2.neutron).toBe(64);
    expect(result.espectros).toEqual([6, 2, 3, 0, 5, 2, 0, 0, 6]);
    expect(result.completedSections).toEqual([
      "section1",
      "section2",
      "espectros",
    ]);
  });

  it("maps JULIO letters correctly in section1", () => {
    const result = calculatePitagorico(canonicalProfile);
    const julio = result.section1.words.find((w) => w.word === "JULIO");
    expect(julio?.cells.map((c) => c.value)).toEqual([1, 3, 3, 9, 6]);
  });

  it("handles single word names", () => {
    const result = calculatePitagorico({
      ...canonicalProfile,
      fullName: "MARIA",
    });
    expect(result.section2.words).toHaveLength(1);
    expect(result.section2.words[0].letterCount).toBe(5);
    expect(result.section2.nucleo).toBe(1 + 9 + 1);
    expect(result.section2.protones).toBe(4 + 9);
  });

  it("treats digits as identity values", () => {
    const result = calculatePitagorico({
      ...canonicalProfile,
      fullName: "JULIO 7",
    });
    const second = result.section1.words.find((w) => w.word === "7");
    expect(second?.cells.map((c) => c.value)).toEqual([7]);
    expect(result.section2.words.map((w) => w.letterSum)).toEqual([22, 7]);
  });

  it("counts Y as a consonant, not a Núcleo vowel", () => {
    const result = calculatePitagorico({
      ...canonicalProfile,
      fullName: "YANET PEREZ",
    });
    // Y=7 consonant; A=1 E=5; E=5 E=5. Núcleo = 1+5+5+5 = 16
    expect(result.section2.nucleo).toBe(16);
  });

  it("counts Ý as a Núcleo vowel with weight 7", () => {
    const result = calculatePitagorico({
      ...canonicalProfile,
      fullName: "MA ÝA",
    });
    expect(result.section2.nucleo).toBe(1 + 7 + 1);
  });

  it("counts ÁÉÍÓÚ as Núcleo vowels with A E I O U weights", () => {
    const result = calculatePitagorico({
      ...canonicalProfile,
      fullName: "ÁÉ ÍÓÚ",
    });
    expect(result.section2.nucleo).toBe(1 + 5 + 9 + 6 + 3);
  });
});
