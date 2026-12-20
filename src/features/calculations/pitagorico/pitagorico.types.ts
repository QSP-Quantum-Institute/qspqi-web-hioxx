import type {
  WordLetterBreakdown,
  WordVibrationRow,
} from "../core/letterHomolog.types";

export type PitagoricoSectionId =
  | "section1"
  | "section2"
  | "espectros"
  | "destinos";

export interface DestinosLookup {
  display: string;
  kept: number;
}

export interface DestinosResult {
  dayReduced: number;
  monthReduced: number;
  yearFirstReduction: number;
  raw: number;
  display: string;
  kept: number;
}

export interface CiclosResult {
  calculationYear: number;
  personalYear: { raw: number; display: string; kept: number };
  universalYear: {
    firstReduction: number;
    kept: number;
    display: string;
  };
}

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
  destinos: DestinosResult;
  ciclos: CiclosResult;
  completedSections: PitagoricoSectionId[];
}
