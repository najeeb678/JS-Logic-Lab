import { describe, expect, it } from "vitest";
import { facetTree, staleSelections } from "./data";
import { validateVehicleFilterSelections } from "./solution";

describe("validateVehicleFilterSelections", () => {
  it("removes invalid makes", () => {
    const result = validateVehicleFilterSelections(staleSelections, facetTree);
    expect(result.make).toEqual(["Ford"]);
  });

  it("removes models not under selected makes", () => {
    const result = validateVehicleFilterSelections(staleSelections, facetTree);
    expect(result.model).toEqual(["F-150"]);
  });

  it("removes invalid trims", () => {
    const result = validateVehicleFilterSelections(staleSelections, facetTree);
    expect(result.trim).toEqual(["Lariat"]);
  });

  it("returns empty child arrays when make is empty", () => {
    const result = validateVehicleFilterSelections(
      { make: [], model: ["F-150"], trim: ["XLT"] },
      facetTree
    );
    expect(result).toEqual({ make: [], model: [], trim: [] });
  });

  it("keeps valid Toyota path", () => {
    const result = validateVehicleFilterSelections(
      { make: ["Toyota"], model: ["Camry"], trim: ["SE"] },
      facetTree
    );
    expect(result).toEqual({ make: ["Toyota"], model: ["Camry"], trim: ["SE"] });
  });

  it("does not mutate inputs", () => {
    const selections = { make: ["Ford"], model: ["F-150"], trim: ["XLT"] };
    const tree = JSON.parse(JSON.stringify(facetTree));
    validateVehicleFilterSelections(selections, facetTree);
    expect(selections).toEqual({ make: ["Ford"], model: ["F-150"], trim: ["XLT"] });
    expect(facetTree).toEqual(tree);
  });
});
