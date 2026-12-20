import { describe, expect, it } from "vitest";
import { fullNameSchema } from "./stepperSchemas";

describe("fullNameSchema", () => {
  it("rejects accented names instead of stripping them", () => {
    expect(fullNameSchema.safeParse("JOSÉ MARÍA").success).toBe(false);
    expect(fullNameSchema.safeParse("NUÑEZ PEREZ").success).toBe(false);
  });

  it("accepts the canonical Pitagórico name", () => {
    expect(fullNameSchema.safeParse("JULIO ERNESTO ARIAS BECERRA").success).toBe(
      true
    );
  });

  it("still requires at least two words", () => {
    const result = fullNameSchema.safeParse("JULIO");
    expect(result.success).toBe(false);
  });
});
