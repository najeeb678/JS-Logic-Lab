import { describe, expect, it } from "vitest";
import { entities } from "./data";
import { extractPathParams, isVehicle } from "./solution";

describe("extractPathParams", () => {
  it("formats vehicle label", () => {
    expect(extractPathParams(entities[0])).toContain("1HGCM82633A004352");
  });

  it("formats dealer label", () => {
    expect(extractPathParams(entities[1])).toContain("Metro Ford");
  });

  it("handles unknown kind", () => {
    expect(extractPathParams(entities[2])).toBe("Unknown entity");
  });

  it("isVehicle narrows correctly", () => {
    expect(isVehicle(entities[0])).toBe(true);
    expect(isVehicle(entities[1])).toBe(false);
  });
});
