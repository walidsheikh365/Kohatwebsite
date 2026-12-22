import { describe, expect, it } from "vitest";
import { estimateBags } from "./calculator";

describe("estimateBags", () => {
  it("estimates a 1,000 sq ft, 5 inch roof slab at about 75 bags", () => {
    expect(estimateBags("slab", 1000, 5)).toBe(75);
  });

  it("needs fewer bags for a lean floor mix than a slab of the same size", () => {
    expect(estimateBags("floor", 1000, 5)).toBeLessThan(estimateBags("slab", 1000, 5));
  });

  it("scales with thickness", () => {
    expect(estimateBags("slab", 1000, 6)).toBeGreaterThan(estimateBags("slab", 1000, 4));
  });

  it("ignores thickness for jobs with a fixed thickness", () => {
    expect(estimateBags("plaster", 500, 99)).toBe(estimateBags("plaster", 500));
  });

  it("returns 0 for empty, negative or invalid input", () => {
    expect(estimateBags("slab", 0, 5)).toBe(0);
    expect(estimateBags("wall", -10)).toBe(0);
    expect(estimateBags("slab", Number.NaN, 5)).toBe(0);
    expect(estimateBags("slab", 100, Number.NaN)).toBe(0);
  });
});
