import type {
  WordLetterBreakdown,
  WordVibrationRow,
} from "../core/letterHomolog.types";

export type PitagoricoSectionId = "section1" | "section2" | "espectros";

export type EspectrosCounts = [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];

export interface PitagoricoResult {
  fullName: string;
  section1: {
    words: WordLetterBreakdown[];
  };
  section2: {
    words: WordVibrationRow[];
    totalSum: number;
    nucleo: number;
    protones: number;
    neutron: number;
  };
  espectros: EspectrosCounts;
  completedSections: PitagoricoSectionId[];
}
