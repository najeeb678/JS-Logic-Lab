import { describe, expect, it } from "vitest";
import { vehiclePayload } from "./data";
import { extractServiceHoursForDay } from "./solution";

describe("extractServiceHoursForDay", () => {
  it("reads nested object path", () => {
    expect(extractServiceHoursForDay(vehiclePayload, ["specs", "engine", "hp"])).toBe(325);
  });

  it("returns fallback for missing path", () => {
    expect(extractServiceHoursForDay(vehiclePayload, ["specs", "fuel", "type"], "unknown")).toBe("unknown");
  });

  it("reads array index", () => {
    expect(extractServiceHoursForDay(vehiclePayload, ["pricing", "tiers", 1, "amount"])).toBe(47999);
  });

  it("returns fallback on empty path miss", () => {
    expect(extractServiceHoursForDay({}, ["a"], null)).toBeNull();
  });

  it("does not throw on null root", () => {
    expect(extractServiceHoursForDay(null, ["a"], "x")).toBe("x");
  });

  it("handles undefined intermediate", () => {
    const partial = { specs: {} } as const;
    expect(extractServiceHoursForDay(partial, ["specs", "engine", "hp"], 0)).toBe(0);
  });
});
