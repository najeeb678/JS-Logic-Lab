import { describe, expect, it } from "vitest";
import { entities } from "./data";
import { mergeEntityPatch, isVehicle } from "./solution";

describe("mergeEntityPatch", () => {
  it("formats vehicle label", () => {
    expect(mergeEntityPatch(entities[0])).toContain("1HGCM82633A004352");
  });

  it("formats dealer label", () => {
    expect(mergeEntityPatch(entities[1])).toContain("Metro Ford");
  });

  it("handles unknown kind", () => {
    expect(mergeEntityPatch(entities[2])).toBe("Unknown entity");
  });

  it("isVehicle narrows correctly", () => {
    expect(isVehicle(entities[0])).toBe(true);
    expect(isVehicle(entities[1])).toBe(false);
  });
});
