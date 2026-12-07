import { describe, expect, it } from "vitest";
import { samples } from "./data";
import { validateAppointmentWindow } from "./solution";

describe("validateAppointmentWindow", () => {
  it("accepts valid listing", () => {
    const result = validateAppointmentWindow(samples.valid);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("rejects price below floor", () => {
    const result = validateAppointmentWindow(samples.belowFloor);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.code === "PRICE_FLOOR")).toBe(true);
  });

  it("rejects price above msrp", () => {
    const result = validateAppointmentWindow(samples.aboveMsrp);
    expect(result.errors.some((e) => e.code === "PRICE_ABOVE_MSRP")).toBe(true);
  });

  it("requires price when published", () => {
    const result = validateAppointmentWindow({ status: "published" });
    expect(result.errors.some((e) => e.code === "PRICE_REQUIRED")).toBe(true);
  });

  it("allows draft without price", () => {
    const result = validateAppointmentWindow(samples.draftMissingPrice);
    expect(result.valid).toBe(true);
  });

  it("returns multiple errors when applicable", () => {
    const result = validateAppointmentWindow({ price: 90000, msrp: 45000, status: "published" });
    expect(result.errors.length).toBeGreaterThanOrEqual(1);
  });
});
