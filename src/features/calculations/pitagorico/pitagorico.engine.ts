import type { HioxxProfile } from "../core/types";
import {
  buildLetterBreakdown,
  parseNameWords,
  sumCellValues,
} from "../core/letterHomolog.utils";
import { PITAGORICO_HOMOLOG_MAP } from "./pitagorico.homolog";
import type {
  DestinosLookup,
  EspectrosCounts,
  PinaculoItem,
  PitagoricoResult,
} from "./pitagorico.types";

export type { PitagoricoResult } from "./pitagorico.types";

export interface PitagoricoOptions {
  calculationYear?: number;
}

function digitSum(value: number): number {
  return String(Math.trunc(Math.abs(value)))
    .split("")
    .reduce((acc, digit) => acc + Number(digit), 0);
}

/** Excel dias/meses: stop on 10, 11, 22; 12 → 3. */
function reduceDatePart(value: number): number {
  if (value <= 9) {
    return value;
  }
  if (value === 11 || value === 22) {
    return value;
  }
  if (value === 12) {
    return 3;
  }
  const sum = digitSum(value);
  if (sum === 10 || sum === 11 || sum === 22) {
    return sum;
  }
  return sum > 9 ? digitSum(sum) : sum;
}

export function reduceDay(day: number): number {
  return reduceDatePart(day);
}

export function reduceMonth(month: number): number {
  return reduceDatePart(month);
}

/** Excel años BG: contiguous 11/22 stay as compounds. */
export function yearFirstReduction(year: number): number {
  const digits = String(Math.trunc(Math.abs(year))).split("").map(Number);
  let sum = 0;
  let index = 0;
  while (index < digits.length) {
    const pair = (digits[index] ?? 0) * 10 + (digits[index + 1] ?? -1);
    if (pair === 11 || pair === 22) {
      sum += pair;
      index += 2;
    } else {
      sum += digits[index] ?? 0;
      index += 1;
    }
  }
  return sum;
}

/** Excel Destinos BR/BS. Compounds only for 10, 11, 22 (and sums that are 11). */
export function destinosLookup(raw: number): DestinosLookup {
  const n = Math.trunc(raw);
  if (n === 10) {
    return { display: "10/1", kept: 10 };
  }
  if (n === 11) {
    return { display: "11/2", kept: 11 };
  }
  if (n === 22) {
    return { display: "22/4", kept: 22 };
  }

  let reduced = n > 9 ? digitSum(n) : n;
  if (reduced === 12) {
    reduced = 3;
  }
  if (reduced === 11) {
    return { display: "11/2", kept: 11 };
  }
  if (reduced === 22) {
    return { display: "22/4", kept: 22 };
  }
  if (reduced === 10) {
    reduced = 1;
  }
  if (reduced > 9) {
    reduced = digitSum(reduced);
  }
  return { display: String(reduced), kept: reduced };
}

/** AJ4!AN37–AN39: keep 11 and 22; otherwise one digit-sum step. */
export function anIntermediate(value: number): number {
  if (value === 11 || value === 22) {
    return value;
  }
  return value > 9 ? digitSum(value) : value;
}

/**
 * dias AY / años BH (AJ53): keep 11 and 22; 12 → 3; 10 → 1.
 * Destinos AX keeps 10 (19→10); pináculos do not.
 */
export function pinnacleReduce(value: number): number {
  const n = Math.trunc(Math.abs(value));
  if (n <= 9) {
    return n;
  }
  if (n === 11 || n === 22) {
    return n;
  }
  if (n === 12) {
    return 3;
  }
  const sum = digitSum(n);
  if (sum === 11 || sum === 22) {
    return sum;
  }
  if (sum === 12) {
    return 3;
  }
  if (sum === 10) {
    return 1;
  }
  return sum > 9 ? pinnacleReduce(sum) : sum;
}

/** Excel CE–CH reconstructed: 1+1→11, 2+2→22, else pinnacleReduce(a+b). */
export function pinnacleAdd(a: number, b: number): number {
  if (a === 1 && b === 1) {
    return 11;
  }
  if (a === 2 && b === 2) {
    return 22;
  }
  return pinnacleReduce(a + b);
}

function pinaculoStage(
  ordinal: 1 | 2 | 3 | 4,
  value: number,
  ageFrom: number,
  ageTo: number | null,
  birthYear: number
): PinaculoItem {
  const lookup = destinosLookup(value);
  return {
    ordinal,
    value,
    display: lookup.display,
    ageFrom,
    ageTo,
    yearFrom: birthYear + ageFrom,
    yearTo: ageTo === null ? null : birthYear + ageTo,
  };
}

function parseBirthDateParts(birthDate: string): {
  year: number;
  month: number;
  day: number;
} {
  const [yearText, monthText, dayText] = birthDate.split("-");
  return {
    year: Number(yearText),
    month: Number(monthText),
    day: Number(dayText),
  };
}

/** Excel AJ4!L12:Q12 weights for A E I O U Ý. Accented vowels share the unaccented weight. */
const VOWEL_WEIGHTS: Record<string, number> = {
  A: 1,
  Á: 1,
  E: 5,
  É: 5,
  I: 9,
  Í: 9,
  O: 6,
  Ó: 6,
  U: 3,
  Ú: 3,
  Ý: 7,
};

export function vowelWeight(char: string): number | null {
  const upper = char.toUpperCase();
  if (upper in VOWEL_WEIGHTS) {
    return VOWEL_WEIGHTS[upper];
  }
  return null;
}

export function nucleoFromName(fullName: string): number {
  let sum = 0;
  for (const char of fullName) {
    const weight = vowelWeight(char);
    if (weight !== null) {
      sum += weight;
    }
  }
  return sum;
}

/** AJ4!A12/A13 when Núcleo ≠ Protones: 2-digit → last digit, or first if last is 0. */
export function personalityUnit(value: number): number {
  const digits = String(Math.trunc(Math.abs(value)));
  if (digits.length === 2) {
    const second = Number(digits[1]);
    return second === 0 ? Number(digits[0]) : second;
  }
  return value;
}

/**
 * Coaching Cuántico!M25. N24 is empty, so Núcleo==Protones returns Protones.
 */
export function neutronFromNucleoProtones(
  nucleo: number,
  protones: number
): number {
  if (nucleo === protones) {
    return protones;
  }
  if (protones === 0) {
    return nucleo;
  }
  if (nucleo === 0) {
    return protones;
  }
  const a12 = personalityUnit(nucleo);
  const a13 = personalityUnit(protones);
  return Number(`${a12}${a13}`);
}

export function espectrosFromValues(values: number[]): EspectrosCounts {
  const counts: EspectrosCounts = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (const value of values) {
    if (value >= 1 && value <= 9) {
      counts[value - 1] += 1;
    }
  }
  return counts;
}

export function calculatePitagorico(
  profile: HioxxProfile,
  options: PitagoricoOptions = {}
): PitagoricoResult {
  const fullName = profile.fullName.trim().toUpperCase();
  const words = parseNameWords(fullName);

  const wordBreakdowns = words.map((word) =>
    buildLetterBreakdown(word, PITAGORICO_HOMOLOG_MAP)
  );

  const vibrationRows = wordBreakdowns.map(({ word, cells }) => ({
    word,
    letterCount: cells.length,
    letterSum: sumCellValues(cells),
  }));

  const totalSum = vibrationRows.reduce((acc, row) => acc + row.letterSum, 0);
  const nucleo = nucleoFromName(fullName);
  const protones = totalSum - nucleo;
  const neutron = neutronFromNucleoProtones(nucleo, protones);
  const homologValues = wordBreakdowns.flatMap((row) =>
    row.cells.map((cell) => cell.value)
  );

  const { year, month, day } = parseBirthDateParts(profile.birthDate);
  const dayReduced = reduceDay(day);
  const monthReduced = reduceMonth(month);
  const yearReduced = yearFirstReduction(year);
  const destinoRaw = dayReduced + monthReduced + yearReduced;
  const destino = destinosLookup(destinoRaw);

  const calculationYear =
    options.calculationYear ?? new Date().getFullYear();
  const calcYearFirst = yearFirstReduction(calculationYear);
  const personalRaw = dayReduced + monthReduced + calcYearFirst;
  const personalAn = anIntermediate(personalRaw);
  const personal = destinosLookup(
    personalAn === 11 || personalAn === 22 ? personalAn : personalRaw
  );
  const universalKept = anIntermediate(calcYearFirst);
  const universal = destinosLookup(
    universalKept === 11 || universalKept === 22 ? universalKept : calcYearFirst
  );

  const dayP = pinnacleReduce(day);
  const monthP = reduceMonth(month);
  const yearP = pinnacleReduce(yearReduced);
  const p1 = pinnacleAdd(monthP, dayP);
  const p2 = pinnacleAdd(dayP, yearP);
  const p3 = pinnacleAdd(p1, p2);
  const p4 = pinnacleAdd(monthP, yearP);
  const firstEndAge = 36 - destino.kept;

  return {
    fullName,
    section1: { words: wordBreakdowns },
    section2: { words: vibrationRows, totalSum, nucleo, protones, neutron },
    espectros: espectrosFromValues(homologValues),
    destinos: {
      dayReduced,
      monthReduced,
      yearFirstReduction: yearReduced,
      raw: destinoRaw,
      display: destino.display,
      kept: destino.kept,
    },
    ciclos: {
      calculationYear,
      personalYear: {
        raw: personalRaw,
        display: personal.display,
        kept: personal.kept,
      },
      universalYear: {
        firstReduction: calcYearFirst,
        kept: universalKept,
        display: universal.display,
      },
    },
    pinaculos: {
      keys: { day: dayP, month: monthP, year: yearP },
      items: [
        pinaculoStage(1, p1, 0, firstEndAge, year),
        pinaculoStage(2, p2, firstEndAge + 1, firstEndAge + 9, year),
        pinaculoStage(3, p3, firstEndAge + 10, firstEndAge + 18, year),
        pinaculoStage(4, p4, firstEndAge + 19, null, year),
      ],
    },
    completedSections: [
      "section1",
      "section2",
      "espectros",
      "destinos",
      "pinaculos",
    ],
  };
}
