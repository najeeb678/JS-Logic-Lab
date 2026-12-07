import { describe, expect, it } from "vitest";
import { vehiclePayload } from "./data";
import { extractImageUrlByPosition } from "./solution";

describe("extractImageUrlByPosition", () => {
  it("reads nested object path", () => {
    expect(extractImageUrlByPosition(vehiclePayload, ["specs", "engine", "hp"])).toBe(325);
  });

  it("returns fallback for missing path", () => {
    expect(extractImageUrlByPosition(vehiclePayload, ["specs", "fuel", "type"], "unknown")).toBe("unknown");
  });

  it("reads array index", () => {
    expect(extractImageUrlByPosition(vehiclePayload, ["pricing", "tiers", 1, "amount"])).toBe(47999);
  });

  it("returns fallback on empty path miss", () => {
    expect(extractImageUrlByPosition({}, ["a"], null)).toBeNull();
  });

  it("does not throw on null root", () => {
    expect(extractImageUrlByPosition(null, ["a"], "x")).toBe("x");
  });

  it("handles undefined intermediate", () => {
    const partial = { specs: {} } as const;
    expect(extractImageUrlByPosition(partial, ["specs", "engine", "hp"], 0)).toBe(0);
  });
});
