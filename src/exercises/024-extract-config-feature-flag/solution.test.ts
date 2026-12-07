import { describe, expect, it } from "vitest";
import { vehiclePayload } from "./data";
import { extractFeatureFlag } from "./solution";

describe("extractFeatureFlag", () => {
  it("reads nested object path", () => {
    expect(extractFeatureFlag(vehiclePayload, ["specs", "engine", "hp"])).toBe(325);
  });

  it("returns fallback for missing path", () => {
    expect(extractFeatureFlag(vehiclePayload, ["specs", "fuel", "type"], "unknown")).toBe("unknown");
  });

  it("reads array index", () => {
    expect(extractFeatureFlag(vehiclePayload, ["pricing", "tiers", 1, "amount"])).toBe(47999);
  });

  it("returns fallback on empty path miss", () => {
    expect(extractFeatureFlag({}, ["a"], null)).toBeNull();
  });

  it("does not throw on null root", () => {
    expect(extractFeatureFlag(null, ["a"], "x")).toBe("x");
  });

  it("handles undefined intermediate", () => {
    const partial = { specs: {} } as const;
    expect(extractFeatureFlag(partial, ["specs", "engine", "hp"], 0)).toBe(0);
  });
});
