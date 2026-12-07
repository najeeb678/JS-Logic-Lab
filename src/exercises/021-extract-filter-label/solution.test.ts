import { describe, expect, it } from "vitest";
import { vehiclePayload } from "./data";
import { extractFilterLabel } from "./solution";

describe("extractFilterLabel", () => {
  it("reads nested object path", () => {
    expect(extractFilterLabel(vehiclePayload, ["specs", "engine", "hp"])).toBe(325);
  });

  it("returns fallback for missing path", () => {
    expect(extractFilterLabel(vehiclePayload, ["specs", "fuel", "type"], "unknown")).toBe("unknown");
  });

  it("reads array index", () => {
    expect(extractFilterLabel(vehiclePayload, ["pricing", "tiers", 1, "amount"])).toBe(47999);
  });

  it("returns fallback on empty path miss", () => {
    expect(extractFilterLabel({}, ["a"], null)).toBeNull();
  });

  it("does not throw on null root", () => {
    expect(extractFilterLabel(null, ["a"], "x")).toBe("x");
  });

  it("handles undefined intermediate", () => {
    const partial = { specs: {} } as const;
    expect(extractFilterLabel(partial, ["specs", "engine", "hp"], 0)).toBe(0);
  });
});
