import { AppRoutes } from "../common/enums";
import type {
  AppPhase,
  CalculationType,
} from "../features/calculations/core/types";

export function routeFromSessionPhase(input: {
  phase: AppPhase;
  selectedCalculation: CalculationType | null;
  profileComplete: boolean;
}): string | null {
  if (!input.profileComplete) {
    return null;
  }

  if (input.phase === "results" && input.selectedCalculation) {
    return `${AppRoutes.CALCULATION}/${input.selectedCalculation}`;
  }

  if (input.phase === "summary") {
    return AppRoutes.SUMMARY;
  }

  if (input.phase === "calculation-select") {
    return AppRoutes.CALCULATION_SELECT;
  }

  return null;
}
