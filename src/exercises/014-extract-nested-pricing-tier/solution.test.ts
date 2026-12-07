import { describe, expect, it } from "vitest";
import { vehiclePayload } from "./data";
import { extractPricingTier } from "./solution";

describe("extractPricingTier", () => {
  it("reads nested object path", () => {
    expect(extractPricingTier(vehiclePayload, ["specs", "engine", "hp"])).toBe(325);
  });

  it("returns fallback for missing path", () => {
    expect(extractPricingTier(vehiclePayload, ["specs", "fuel", "type"], "unknown")).toBe("unknown");
  });

  it("reads array index", () => {
    expect(extractPricingTier(vehiclePayload, ["pricing", "tiers", 1, "amount"])).toBe(47999);
  });

  it("returns fallback on empty path miss", () => {
    expect(extractPricingTier({}, ["a"], null)).toBeNull();
  });

  it("does not throw on null root", () => {
    expect(extractPricingTier(null, ["a"], "x")).toBe("x");
  });

  it("handles undefined intermediate", () => {
    const partial = { specs: {} } as const;
    expect(extractPricingTier(partial, ["specs", "engine", "hp"], 0)).toBe(0);
  });
});
