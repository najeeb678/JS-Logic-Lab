import { describe, expect, it } from "vitest";
import { vehiclePayload } from "./data";
import { extractSpecValue } from "./solution";

describe("extractSpecValue", () => {
  it("reads nested object path", () => {
    expect(extractSpecValue(vehiclePayload, ["specs", "engine", "hp"])).toBe(325);
  });

  it("returns fallback for missing path", () => {
    expect(extractSpecValue(vehiclePayload, ["specs", "fuel", "type"], "unknown")).toBe("unknown");
  });

  it("reads array index", () => {
    expect(extractSpecValue(vehiclePayload, ["pricing", "tiers", 1, "amount"])).toBe(47999);
  });

  it("returns fallback on empty path miss", () => {
    expect(extractSpecValue({}, ["a"], null)).toBeNull();
  });

  it("does not throw on null root", () => {
    expect(extractSpecValue(null, ["a"], "x")).toBe("x");
  });

  it("handles undefined intermediate", () => {
    const partial = { specs: {} } as const;
    expect(extractSpecValue(partial, ["specs", "engine", "hp"], 0)).toBe(0);
  });
});
