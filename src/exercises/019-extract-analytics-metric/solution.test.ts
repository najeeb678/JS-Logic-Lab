import { describe, expect, it } from "vitest";
import { vehiclePayload } from "./data";
import { extractAnalyticsMetric } from "./solution";

describe("extractAnalyticsMetric", () => {
  it("reads nested object path", () => {
    expect(extractAnalyticsMetric(vehiclePayload, ["specs", "engine", "hp"])).toBe(325);
  });

  it("returns fallback for missing path", () => {
    expect(extractAnalyticsMetric(vehiclePayload, ["specs", "fuel", "type"], "unknown")).toBe("unknown");
  });

  it("reads array index", () => {
    expect(extractAnalyticsMetric(vehiclePayload, ["pricing", "tiers", 1, "amount"])).toBe(47999);
  });

  it("returns fallback on empty path miss", () => {
    expect(extractAnalyticsMetric({}, ["a"], null)).toBeNull();
  });

  it("does not throw on null root", () => {
    expect(extractAnalyticsMetric(null, ["a"], "x")).toBe("x");
  });

  it("handles undefined intermediate", () => {
    const partial = { specs: {} } as const;
    expect(extractAnalyticsMetric(partial, ["specs", "engine", "hp"], 0)).toBe(0);
  });
});
