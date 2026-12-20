import { describe, expect, it } from "vitest";
import { routeFromSessionPhase } from "./sessionBootstrap";
import type { HioxxProfile } from "../features/calculations/core/types";
import { canAccessSummary } from "../features/calculations/core/guards";

const completeProfile: HioxxProfile = {
  fullName: "JULIO ERNESTO ARIAS BECERRA",
  birthDate: "1965-01-15",
  birthTime: "14:30",
  bloodType: "O+",
  country: "CO",
  state: "DC",
  city: "Bogotá D.C.",
  latitude: 4.711,
  longitude: -74.0721,
};

describe("routeFromSessionPhase", () => {
  it("restores the Pitagórico results route from a hydrated results session", () => {
    const store = {
      phase: "results" as const,
      selectedCalculation: "pitagorico" as const,
      profile: completeProfile,
    };

    expect(canAccessSummary(store.profile)).toBe(true);
    expect(
      routeFromSessionPhase({
        phase: store.phase,
        selectedCalculation: store.selectedCalculation,
        profileComplete: canAccessSummary(store.profile),
      })
    ).toBe("/calculo/pitagorico");
  });

  it("restores summary and type-select phases", () => {
    expect(
      routeFromSessionPhase({
        phase: "summary",
        selectedCalculation: null,
        profileComplete: true,
      })
    ).toBe("/resumen");

    expect(
      routeFromSessionPhase({
        phase: "calculation-select",
        selectedCalculation: null,
        profileComplete: true,
      })
    ).toBe("/calculo");
  });

  it("does not fight ProfileGuard when the profile is incomplete", () => {
    expect(
      routeFromSessionPhase({
        phase: "results",
        selectedCalculation: "pitagorico",
        profileComplete: false,
      })
    ).toBeNull();
  });

  it("leaves intake on the home route", () => {
    expect(
      routeFromSessionPhase({
        phase: "intake",
        selectedCalculation: null,
        profileComplete: true,
      })
    ).toBeNull();
  });
});
