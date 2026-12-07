import { describe, expect, it } from "vitest";
import { batch } from "./data";
import { campaignAnalyticsModule } from "./solution";

describe("campaignAnalyticsModule", () => {
  it("returns valid true when all rows pass", () => {
    const result = campaignAnalyticsModule([
      { vin: "A", price: "1", dealerCode: "D" },
      { vin: "B", price: 2, dealerCode: "D" },
    ]);
    expect(result.valid).toBe(true);
    expect(result.normalized).toHaveLength(2);
  });

  it("collects errors for invalid rows", () => {
    const result = campaignAnalyticsModule(batch);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("normalizes price strings", () => {
    const result = campaignAnalyticsModule([{ vin: "X", price: "42000", dealerCode: "D" }]);
    expect(result.normalized[0].price).toBe(42000);
  });

  it("requires vin", () => {
    const result = campaignAnalyticsModule([{ vin: "", price: "1", dealerCode: "D" }]);
    expect(result.errors).toContain("VIN_REQUIRED");
  });

  it("requires dealer code", () => {
    const result = campaignAnalyticsModule([{ vin: "X", price: "1", dealerCode: "" }]);
    expect(result.errors).toContain("DEALER_REQUIRED");
  });
});
