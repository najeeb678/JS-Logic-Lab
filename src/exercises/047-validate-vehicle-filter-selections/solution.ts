/**
 * Starter implementation — validate vehicle filter selections against facet data.
 */
export interface VehicleFacetTree {
  makes: Array<{
    id: string;
    models: Array<{
      id: string;
      trims: string[];
    }>;
  }>;
}

export interface VehicleFilterSelections {
  make?: string[];
  model?: string[];
  trim?: string[];
}

export interface ValidatedVehicleFilters {
  make: string[];
  model: string[];
  trim: string[];
}

/** Returns only selections that exist in the facet tree. */
export function validateVehicleFilterSelections(
  selections: VehicleFilterSelections,
  facetTree: VehicleFacetTree
): ValidatedVehicleFilters {
  // TODO: Implement hierarchical validation.
  void facetTree;
  return {
    make: selections.make ?? [],
    model: selections.model ?? [],
    trim: selections.trim ?? [],
  };
}
