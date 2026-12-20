import type { HioxxProfile } from "../core/types";
import {
  buildLetterBreakdown,
  parseNameWords,
  sumCellValues,
} from "../core/letterHomolog.utils";
import { PITAGORICO_HOMOLOG_MAP } from "./pitagorico.homolog";
import type { EspectrosCounts, PitagoricoResult } from "./pitagorico.types";

export type { PitagoricoResult } from "./pitagorico.types";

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

export function calculatePitagorico(profile: HioxxProfile): PitagoricoResult {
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

  return {
    fullName,
    section1: { words: wordBreakdowns },
    section2: { words: vibrationRows, totalSum, nucleo, protones, neutron },
    espectros: espectrosFromValues(homologValues),
    completedSections: ["section1", "section2", "espectros"],
  };
}
