/** Fixture facet tree and selections for tests. */
import type { VehicleFacetTree, VehicleFilterSelections } from "./solution";

export const facetTree: VehicleFacetTree = {
  makes: [
    {
      id: "Ford",
      models: [
        { id: "F-150", trims: ["XLT", "Lariat"] },
        { id: "Explorer", trims: ["ST", "Limited"] },
      ],
    },
    {
      id: "Toyota",
      models: [{ id: "Camry", trims: ["SE", "XSE"] }],
    },
  ],
};

export const staleSelections: VehicleFilterSelections = {
  make: ["Ford", "Honda"],
  model: ["Civic", "F-150"],
  trim: ["Lariat", "Phantom"],
};
