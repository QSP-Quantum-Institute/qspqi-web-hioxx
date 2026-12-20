import { describe, it, expect } from "vitest";
import { hioxxProfileSchema } from "./profileSchemas";

const valid = {
  fullName: "JULIO ERNESTO",
  birthDate: "1990-01-15",
  birthTime: "08:30",
  bloodType: "O+",
  country: "CO",
  state: "DC",
  city: "Bogota",
  latitude: 4.711,
  longitude: -74.0721,
};

describe("hioxxProfileSchema", () => {
  it("rejects null coordinates", () => {
    const result = hioxxProfileSchema.safeParse({
      ...valid,
      latitude: null,
      longitude: null,
    });
    expect(result.success).toBe(false);
  });

  it("accepts finite coordinates", () => {
    expect(hioxxProfileSchema.safeParse(valid).success).toBe(true);
  });
});