import { describe, expect, it } from "vitest";
import { vehiclePayload } from "./data";
import { extractShipmentTracking } from "./solution";

describe("extractShipmentTracking", () => {
  it("reads nested object path", () => {
    expect(extractShipmentTracking(vehiclePayload, ["specs", "engine", "hp"])).toBe(325);
  });

  it("returns fallback for missing path", () => {
    expect(extractShipmentTracking(vehiclePayload, ["specs", "fuel", "type"], "unknown")).toBe("unknown");
  });

  it("reads array index", () => {
    expect(extractShipmentTracking(vehiclePayload, ["pricing", "tiers", 1, "amount"])).toBe(47999);
  });

  it("returns fallback on empty path miss", () => {
    expect(extractShipmentTracking({}, ["a"], null)).toBeNull();
  });

  it("does not throw on null root", () => {
    expect(extractShipmentTracking(null, ["a"], "x")).toBe("x");
  });

  it("handles undefined intermediate", () => {
    const partial = { specs: {} } as const;
    expect(extractShipmentTracking(partial, ["specs", "engine", "hp"], 0)).toBe(0);
  });
});
