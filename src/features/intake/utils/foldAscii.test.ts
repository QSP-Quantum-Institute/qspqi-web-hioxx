import { describe, expect, it } from "vitest";
import {
  filterOptionsByFoldedSearch,
  foldForSearch,
  hasForbiddenNameChars,
} from "./foldAscii";

describe("foldForSearch", () => {
  it("folds accents so Bogota matches Bogotá D.C.", () => {
    expect(foldForSearch("Bogotá D.C.").includes(foldForSearch("Bogota"))).toBe(
      true
    );
  });
});

describe("hasForbiddenNameChars", () => {
  it("rejects accents and Ñ", () => {
    expect(hasForbiddenNameChars("JOSÉ MARÍA")).toBe(true);
    expect(hasForbiddenNameChars("NUÑEZ")).toBe(true);
  });

  it("allows A-Z, digits and spaces", () => {
    expect(hasForbiddenNameChars("JULIO ERNESTO ARIAS BECERRA")).toBe(false);
    expect(hasForbiddenNameChars("JULIO 7")).toBe(false);
  });
});

describe("filterOptionsByFoldedSearch", () => {
  const options = [
    { value: "bogota", label: "Bogotá D.C." },
    { value: "medellin", label: "Medellín" },
  ];

  it("returns Bogotá D.C. for query Bogota", () => {
    expect(filterOptionsByFoldedSearch(options, "Bogota")).toEqual([
      { value: "bogota", label: "Bogotá D.C." },
    ]);
  });
});
