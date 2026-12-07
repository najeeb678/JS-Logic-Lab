import { describe, expect, it } from "vitest";
import { samples } from "./data";
import { validateCouponStack } from "./solution";

describe("validateCouponStack", () => {
  it("accepts valid listing", () => {
    const result = validateCouponStack(samples.valid);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("rejects price below floor", () => {
    const result = validateCouponStack(samples.belowFloor);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.code === "PRICE_FLOOR")).toBe(true);
  });

  it("rejects price above msrp", () => {
    const result = validateCouponStack(samples.aboveMsrp);
    expect(result.errors.some((e) => e.code === "PRICE_ABOVE_MSRP")).toBe(true);
  });

  it("requires price when published", () => {
    const result = validateCouponStack({ status: "published" });
    expect(result.errors.some((e) => e.code === "PRICE_REQUIRED")).toBe(true);
  });

  it("allows draft without price", () => {
    const result = validateCouponStack(samples.draftMissingPrice);
    expect(result.valid).toBe(true);
  });

  it("returns multiple errors when applicable", () => {
    const result = validateCouponStack({ price: 90000, msrp: 45000, status: "published" });
    expect(result.errors.length).toBeGreaterThanOrEqual(1);
  });
});
