import { describe, expect, it } from "vitest";
import { entities } from "./data";
import { narrowVehicleListing, isVehicle } from "./solution";

describe("narrowVehicleListing", () => {
  it("formats vehicle label", () => {
    expect(narrowVehicleListing(entities[0])).toContain("1HGCM82633A004352");
  });

  it("formats dealer label", () => {
    expect(narrowVehicleListing(entities[1])).toContain("Metro Ford");
  });

  it("handles unknown kind", () => {
    expect(narrowVehicleListing(entities[2])).toBe("Unknown entity");
  });

  it("isVehicle narrows correctly", () => {
    expect(isVehicle(entities[0])).toBe(true);
    expect(isVehicle(entities[1])).toBe(false);
  });
});
