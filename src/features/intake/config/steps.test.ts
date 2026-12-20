import { describe, it, expect } from "vitest";
import { INTAKE_STEPS } from "./steps";
import type { StepperData } from "../types/stepper";

function emptyData(): StepperData {
  return {
    fullName: "",
    birthDate: null,
    birthTime: null,
    bloodType: null,
    bloodTypeOther: null,
    country: null,
    state: null,
    city: null,
    countryName: null,
    stateName: null,
    latitude: null,
    longitude: null,
  };
}

describe("INTAKE_STEPS order", () => {
  it("asks for location before birth time", () => {
    expect(INTAKE_STEPS.map((s) => s.id)).toEqual([
      "name",
      "birthdate",
      "location",
      "birthtime",
      "bloodtype",
    ]);
  });
});

describe("INTAKE_STEPS bloodtype", () => {
  it("uses RH-oriented label and description", () => {
    const blood = INTAKE_STEPS.find((s) => s.id === "bloodtype")!;
    expect(blood.label).toBe("RH");
    expect(blood.description).toBe("Selecciona tu RH");
  });
});

describe("INTAKE_STEPS location", () => {
  const location = () => INTAKE_STEPS.find((s) => s.id === "location")!;

  it("does not proceed with city but missing coordinates", () => {
    const data = {
      ...emptyData(),
      country: "CO",
      state: "DC",
      city: "Bogota",
      latitude: null,
      longitude: null,
    };
    expect(location().canProceed(data, {})).toBe(false);
  });

  it("proceeds when city and coordinates are present", () => {
    const data = {
      ...emptyData(),
      country: "CO",
      state: "DC",
      city: "Bogota",
      latitude: 4.711,
      longitude: -74.0721,
    };
    expect(location().canProceed(data, {})).toBe(true);
  });
});