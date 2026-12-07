import { describe, expect, it } from "vitest";
import { vehiclePayload } from "./data";
import { extractMarketIndicator } from "./solution";

describe("extractMarketIndicator", () => {
  it("reads nested object path", () => {
    expect(extractMarketIndicator(vehiclePayload, ["specs", "engine", "hp"])).toBe(325);
  });

  it("returns fallback for missing path", () => {
    expect(extractMarketIndicator(vehiclePayload, ["specs", "fuel", "type"], "unknown")).toBe("unknown");
  });

  it("reads array index", () => {
    expect(extractMarketIndicator(vehiclePayload, ["pricing", "tiers", 1, "amount"])).toBe(47999);
  });

  it("returns fallback on empty path miss", () => {
    expect(extractMarketIndicator({}, ["a"], null)).toBeNull();
  });

  it("does not throw on null root", () => {
    expect(extractMarketIndicator(null, ["a"], "x")).toBe("x");
  });

  it("handles undefined intermediate", () => {
    const partial = { specs: {} } as const;
    expect(extractMarketIndicator(partial, ["specs", "engine", "hp"], 0)).toBe(0);
  });
});
