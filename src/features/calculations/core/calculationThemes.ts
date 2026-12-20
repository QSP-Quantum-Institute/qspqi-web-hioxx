import type { CalculationType } from "./types";

export interface CalculationTheme {
  id: CalculationType;
  label: string;
  primaryClass: string;
  bgSoftClass: string;
  borderClass: string;
  textAccentClass: string;
  hoverBgClass: string;
  gradientFrom: string;
}

export const CALCULATION_THEMES: Record<CalculationType, CalculationTheme> = {
  pitagorico: {
    id: "pitagorico",
    label: "Pitagórico",
    primaryClass: "text-ink",
    bgSoftClass: "bg-plate",
    borderClass: "border-gold/20",
    textAccentClass: "text-ink",
    hoverBgClass: "hover:bg-ink/5",
    gradientFrom: "from-ink/5",
  },
  "estudio-cuantico": {
    id: "estudio-cuantico",
    label: "Estudio Cuántico",
    primaryClass: "text-ink",
    bgSoftClass: "bg-plate",
    borderClass: "border-gold/20",
    textAccentClass: "text-ink",
    hoverBgClass: "hover:bg-ink/5",
    gradientFrom: "from-ink/5",
  },
  hebreo: {
    id: "hebreo",
    label: "Hebreo",
    primaryClass: "text-ink",
    bgSoftClass: "bg-plate",
    borderClass: "border-gold/20",
    textAccentClass: "text-ink",
    hoverBgClass: "hover:bg-ink/5",
    gradientFrom: "from-ink/5",
  },
  caldeo: {
    id: "caldeo",
    label: "Caldeo",
    primaryClass: "text-ink",
    bgSoftClass: "bg-plate",
    borderClass: "border-gold/20",
    textAccentClass: "text-ink",
    hoverBgClass: "hover:bg-ink/5",
    gradientFrom: "from-ink/5",
  },
};

export function getCalculationTheme(type: CalculationType): CalculationTheme {
  return CALCULATION_THEMES[type];
}
