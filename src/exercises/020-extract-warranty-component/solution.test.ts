import { describe, expect, it } from "vitest";
import { vehiclePayload } from "./data";
import { extractWarrantyComponent } from "./solution";

describe("extractWarrantyComponent", () => {
  it("reads nested object path", () => {
    expect(extractWarrantyComponent(vehiclePayload, ["specs", "engine", "hp"])).toBe(325);
  });

  it("returns fallback for missing path", () => {
    expect(extractWarrantyComponent(vehiclePayload, ["specs", "fuel", "type"], "unknown")).toBe("unknown");
  });

  it("reads array index", () => {
    expect(extractWarrantyComponent(vehiclePayload, ["pricing", "tiers", 1, "amount"])).toBe(47999);
  });

  it("returns fallback on empty path miss", () => {
    expect(extractWarrantyComponent({}, ["a"], null)).toBeNull();
  });

  it("does not throw on null root", () => {
    expect(extractWarrantyComponent(null, ["a"], "x")).toBe("x");
  });

  it("handles undefined intermediate", () => {
    const partial = { specs: {} } as const;
    expect(extractWarrantyComponent(partial, ["specs", "engine", "hp"], 0)).toBe(0);
  });
});
