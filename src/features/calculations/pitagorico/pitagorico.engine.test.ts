import { describe, it, expect } from "vitest";
import {
  calculatePitagorico,
  personalityUnit,
  neutronFromNucleoProtones,
  vowelWeight,
  reduceDay,
  reduceMonth,
  yearFirstReduction,
  destinosLookup,
  anIntermediate,
  pinnacleReduce,
  pinnacleAdd,
} from "./pitagorico.engine";
import type { HioxxProfile } from "../core/types";

const canonicalProfile: HioxxProfile = {
  fullName: "JULIO ERNESTO ARIAS BECERRA",
  birthDate: "1965-03-15",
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
      "destinos",
      "pinaculos",
    ]);
    expect(result.destinos).toEqual({
      dayReduced: 6,
      monthReduced: 3,
      yearFirstReduction: 21,
      raw: 30,
      display: "3",
      kept: 3,
    });
    expect(result.pinaculos.keys).toEqual({ day: 6, month: 3, year: 3 });
    expect(result.pinaculos.items.map((item) => item.value)).toEqual([
      9, 9, 9, 6,
    ]);
    expect(result.pinaculos.items.map((item) => item.display)).toEqual([
      "9",
      "9",
      "9",
      "6",
    ]);
    expect(result.pinaculos.items.map((item) => [item.ageFrom, item.ageTo])).toEqual([
      [0, 33],
      [34, 42],
      [43, 51],
      [52, null],
    ]);
    expect(result.pinaculos.items.map((item) => [item.yearFrom, item.yearTo])).toEqual([
      [1965, 1998],
      [1999, 2007],
      [2008, 2016],
      [2017, null],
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

describe("reduceDay (Excel dias AX)", () => {
  it("keeps 10, 11 and 22 as results; 12 reduces to 3", () => {
    expect(reduceDay(10)).toBe(1);
    expect(reduceDay(11)).toBe(11);
    expect(reduceDay(12)).toBe(3);
    expect(reduceDay(19)).toBe(10);
    expect(reduceDay(22)).toBe(22);
    expect(reduceDay(28)).toBe(10);
    expect(reduceDay(29)).toBe(11);
    expect(reduceDay(15)).toBe(6);
    expect(reduceDay(31)).toBe(4);
  });
});

describe("reduceMonth (Excel meses BC)", () => {
  it("keeps 11; 10→1; 12→3", () => {
    expect(reduceMonth(3)).toBe(3);
    expect(reduceMonth(10)).toBe(1);
    expect(reduceMonth(11)).toBe(11);
    expect(reduceMonth(12)).toBe(3);
  });
});

describe("yearFirstReduction (Excel años BG)", () => {
  it("sums digits and keeps contiguous 11 and 22", () => {
    expect(yearFirstReduction(1965)).toBe(21);
    expect(yearFirstReduction(2011)).toBe(13);
    expect(yearFirstReduction(2022)).toBe(24);
    expect(yearFirstReduction(1911)).toBe(21);
    expect(yearFirstReduction(1922)).toBe(32);
    expect(yearFirstReduction(1990)).toBe(19);
    expect(yearFirstReduction(2025)).toBe(9);
  });
});

describe("destinosLookup (Excel Destinos BR/BS)", () => {
  it("displays compounds 10/1, 11/2, 22/4", () => {
    expect(destinosLookup(10)).toEqual({ display: "10/1", kept: 10 });
    expect(destinosLookup(11)).toEqual({ display: "11/2", kept: 11 });
    expect(destinosLookup(22)).toEqual({ display: "22/4", kept: 22 });
  });

  it("reduces 12 to 3 and 30 to 3; 19 is 1 not 10", () => {
    expect(destinosLookup(12)).toEqual({ display: "3", kept: 3 });
    expect(destinosLookup(30)).toEqual({ display: "3", kept: 3 });
    expect(destinosLookup(19)).toEqual({ display: "1", kept: 1 });
    expect(destinosLookup(29)).toEqual({ display: "11/2", kept: 11 });
  });
});

describe("anIntermediate", () => {
  it("preserves 11 and 22 in personal/universal cycle intermediates", () => {
    expect(anIntermediate(11)).toBe(11);
    expect(anIntermediate(22)).toBe(22);
    expect(anIntermediate(13)).toBe(4);
    expect(anIntermediate(24)).toBe(6);
    expect(anIntermediate(30)).toBe(3);
  });
});

describe("pinnacleReduce (dias AY / años BH)", () => {
  it("keeps 11 and 22; 12→3; does not keep 10", () => {
    expect(pinnacleReduce(11)).toBe(11);
    expect(pinnacleReduce(22)).toBe(22);
    expect(pinnacleReduce(12)).toBe(3);
    expect(pinnacleReduce(10)).toBe(1);
    expect(pinnacleReduce(15)).toBe(6);
    expect(pinnacleReduce(19)).toBe(1);
    expect(pinnacleReduce(28)).toBe(1);
    expect(pinnacleReduce(29)).toBe(11);
    expect(pinnacleReduce(21)).toBe(3);
  });

  it("differs from destinos AX on 19 and 28", () => {
    expect(reduceDay(19)).toBe(10);
    expect(pinnacleReduce(19)).toBe(1);
    expect(reduceDay(28)).toBe(10);
    expect(pinnacleReduce(28)).toBe(1);
  });
});

describe("pinnacleAdd", () => {
  it("forms 11 from 1+1 and 22 from 2+2", () => {
    expect(pinnacleAdd(1, 1)).toBe(11);
    expect(pinnacleAdd(2, 2)).toBe(22);
  });

  it("keeps 11 and 22; reduces 10 to 1; 12 to 3", () => {
    expect(pinnacleAdd(5, 6)).toBe(11);
    expect(pinnacleAdd(11, 11)).toBe(22);
    expect(pinnacleAdd(1, 9)).toBe(1);
    expect(pinnacleAdd(3, 9)).toBe(3);
    expect(pinnacleAdd(9, 9)).toBe(9);
  });
});

describe("pinaculos 15/3/1965", () => {
  it("uses year BH (3) not BG (21) and matches AJ4 030603", () => {
    const result = calculatePitagorico(canonicalProfile);
    expect(result.destinos.yearFirstReduction).toBe(21);
    expect(result.pinaculos.keys.year).toBe(3);
    expect(result.pinaculos.items.map((item) => item.value)).toEqual([
      9, 9, 9, 6,
    ]);
  });

  it("keeps JULIO name totals 110 / 56 / 54 / 64", () => {
    const result = calculatePitagorico(canonicalProfile);
    expect(result.section2.totalSum).toBe(110);
    expect(result.section2.nucleo).toBe(56);
    expect(result.section2.protones).toBe(54);
    expect(result.section2.neutron).toBe(64);
  });

  it("uses day 19 as pináculo key 1, not destinos 10", () => {
    const result = calculatePitagorico({
      ...canonicalProfile,
      birthDate: "1965-03-19",
    });
    expect(result.pinaculos.keys.day).toBe(1);
    expect(result.destinos.dayReduced).toBe(10);
    expect(result.pinaculos.items.map((item) => item.value)).toEqual([
      4, 4, 8, 6,
    ]);
  });

  it("displays 11/2 when 1+1 forms a compound pináculo", () => {
    const result = calculatePitagorico({
      ...canonicalProfile,
      birthDate: "2000-01-01",
    });
    expect(result.pinaculos.keys).toEqual({ day: 1, month: 1, year: 2 });
    expect(result.pinaculos.items.map((item) => item.display)).toEqual([
      "11/2",
      "3",
      "5",
      "3",
    ]);
  });
});

describe("ciclos", () => {
  it("builds personal year from day+month+calc year first reduction", () => {
    const result = calculatePitagorico(canonicalProfile, {
      calculationYear: 2025,
    });
    expect(result.ciclos.calculationYear).toBe(2025);
    expect(result.ciclos.personalYear).toEqual({
      raw: 18,
      display: "9",
      kept: 9,
    });
    expect(result.ciclos.universalYear).toEqual({
      firstReduction: 9,
      kept: 9,
      display: "9",
    });
  });

  it("keeps 22 in the 2022 year first reduction for universal cycle", () => {
    const result = calculatePitagorico(canonicalProfile, {
      calculationYear: 2022,
    });
    expect(result.ciclos.universalYear.firstReduction).toBe(24);
    expect(result.ciclos.universalYear.kept).toBe(6);
    expect(result.ciclos.personalYear.raw).toBe(33);
    expect(result.ciclos.personalYear.display).toBe("6");
  });
});
