import { describe, expect, it } from "vitest";
import { samples } from "./data";
import { validateFinancingTerms } from "./solution";

describe("validateFinancingTerms", () => {
  it("accepts valid listing", () => {
    const result = validateFinancingTerms(samples.valid);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("rejects price below floor", () => {
    const result = validateFinancingTerms(samples.belowFloor);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.code === "PRICE_FLOOR")).toBe(true);
  });

  it("rejects price above msrp", () => {
    const result = validateFinancingTerms(samples.aboveMsrp);
    expect(result.errors.some((e) => e.code === "PRICE_ABOVE_MSRP")).toBe(true);
  });

  it("requires price when published", () => {
    const result = validateFinancingTerms({ status: "published" });
    expect(result.errors.some((e) => e.code === "PRICE_REQUIRED")).toBe(true);
  });

  it("allows draft without price", () => {
    const result = validateFinancingTerms(samples.draftMissingPrice);
    expect(result.valid).toBe(true);
  });

  it("returns multiple errors when applicable", () => {
    const result = validateFinancingTerms({ price: 90000, msrp: 45000, status: "published" });
    expect(result.errors.length).toBeGreaterThanOrEqual(1);
  });
});
