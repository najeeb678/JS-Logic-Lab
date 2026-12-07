import { describe, expect, it } from "vitest";
import { vehiclePayload } from "./data";
import { extractPrimaryDealerContact } from "./solution";

describe("extractPrimaryDealerContact", () => {
  it("reads nested object path", () => {
    expect(extractPrimaryDealerContact(vehiclePayload, ["specs", "engine", "hp"])).toBe(325);
  });

  it("returns fallback for missing path", () => {
    expect(extractPrimaryDealerContact(vehiclePayload, ["specs", "fuel", "type"], "unknown")).toBe("unknown");
  });

  it("reads array index", () => {
    expect(extractPrimaryDealerContact(vehiclePayload, ["pricing", "tiers", 1, "amount"])).toBe(47999);
  });

  it("returns fallback on empty path miss", () => {
    expect(extractPrimaryDealerContact({}, ["a"], null)).toBeNull();
  });

  it("does not throw on null root", () => {
    expect(extractPrimaryDealerContact(null, ["a"], "x")).toBe("x");
  });

  it("handles undefined intermediate", () => {
    const partial = { specs: {} } as const;
    expect(extractPrimaryDealerContact(partial, ["specs", "engine", "hp"], 0)).toBe(0);
  });
});
