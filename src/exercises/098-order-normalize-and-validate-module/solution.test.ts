import { describe, expect, it } from "vitest";
import { batch } from "./data";
import { orderNormalizeModule } from "./solution";

describe("orderNormalizeModule", () => {
  it("returns valid true when all rows pass", () => {
    const result = orderNormalizeModule([
      { vin: "A", price: "1", dealerCode: "D" },
      { vin: "B", price: 2, dealerCode: "D" },
    ]);
    expect(result.valid).toBe(true);
    expect(result.normalized).toHaveLength(2);
  });

  it("collects errors for invalid rows", () => {
    const result = orderNormalizeModule(batch);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("normalizes price strings", () => {
    const result = orderNormalizeModule([{ vin: "X", price: "42000", dealerCode: "D" }]);
    expect(result.normalized[0].price).toBe(42000);
  });

  it("requires vin", () => {
    const result = orderNormalizeModule([{ vin: "", price: "1", dealerCode: "D" }]);
    expect(result.errors).toContain("VIN_REQUIRED");
  });

  it("requires dealer code", () => {
    const result = orderNormalizeModule([{ vin: "X", price: "1", dealerCode: "" }]);
    expect(result.errors).toContain("DEALER_REQUIRED");
  });
});
