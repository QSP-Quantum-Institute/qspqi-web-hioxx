/**
 * Paleta QSP Quantum Institute, muestreada del lockup color
 * (`src/assets/logos/qsp-color.png`). Duplicada a propósito respecto al portal.
 * Roles: paper = page ground, plate = nested reading surface (white / lighter cream),
 * ink = type, gold = metal (primary CTA, 1px hairline, focus). dark is not a page fill.
 */
export const COLORS = {
  dark: {
    DEFAULT: "#0a0e1a",
    50: "#1a1f2e",
    100: "#2a2f3e",
    200: "#3a3f4e",
    300: "#4a4f5e",
  },
  ink: {
    DEFAULT: "#182038",
  },
  gold: {
    DEFAULT: "#d4b924",
    50: "#f0d878",
    100: "#e8c860",
    200: "#d4b924",
    300: "#b08010",
    400: "#8a640c",
  },
  red: {
    DEFAULT: "#e02020",
    50: "#f5c2c9",
    100: "#ee7a80",
    200: "#e02020",
    300: "#b81818",
    400: "#8c1212",
  },
  green: {
    DEFAULT: "#009040",
    50: "#8ad4a8",
    100: "#3fb06c",
    200: "#009040",
    300: "#006b30",
    400: "#004820",
  },
  paper: {
    DEFAULT: "#f2efe6",
  },
  plate: {
    DEFAULT: "#ffffff",
  },
} as const;

export type ColorKey = keyof typeof COLORS;
export type ColorShade = "DEFAULT" | "50" | "100" | "200" | "300" | "400";
