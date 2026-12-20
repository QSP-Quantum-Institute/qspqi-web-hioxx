import type {
  WordLetterBreakdown,
  WordVibrationRow,
} from "../core/letterHomolog.types";

export type PitagoricoSectionId =
  | "section1"
  | "section2"
  | "espectros"
  | "destinos"
  | "pinaculos";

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

export interface PinaculoItem {
  ordinal: 1 | 2 | 3 | 4;
  value: number;
  display: string;
  ageFrom: number;
  ageTo: number | null;
  yearFrom: number;
  yearTo: number | null;
}

export interface PinaculosResult {
  keys: { day: number; month: number; year: number };
  items: PinaculoItem[];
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
  pinaculos: PinaculosResult;
  completedSections: PitagoricoSectionId[];
}
