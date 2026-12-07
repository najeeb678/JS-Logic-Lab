        /**
         * Challenge metadata for the dashboard and detail page (challenge 047).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "047",
          slug: "validate-vehicle-filter-selections",
          number: 47,
          title: "Validate hierarchical vehicle filter selections",
          category: "business-validation",
          difficulty: "intermediate",
          shortDescription: "Sanitize user-selected make/model/trim filters against dealer inventory facets.",
          description: "Dealership inventory UIs let shoppers pick make, model, and trim filters. The API returns valid facet trees, but user selections can become invalid after navigation, deep links, or stale local storage.",
          realWorldContext: "Next.js inventory pages sync filters with the URL. Before fetching listings, you must drop invalid combinations so the API is not called with impossible filter states.",
          implementSummary: "Implement validateVehicleFilterSelections so returned filters only contain values allowed by the facet tree.",
          signatures: [
  "validateVehicleFilterSelections(selections, facetTree): ValidatedVehicleFilters"
],
          examples: [
  {
    "label": "Stale model",
    "input": "selections { make: ['Ford'], model: ['Civic'] } with Ford\u2192F-150 only",
    "output": "{ make: ['Ford'], model: [] }"
  }
] as ChallengeProblem["examples"],
          requirements: [
  "Remove selected makes not present in facetTree.makes",
  "Remove models not allowed for the remaining makes",
  "Remove trims not allowed for the remaining model nodes",
  "Preserve order of surviving selections where possible",
  "Return empty arrays when parent levels are empty"
],
          edgeCases: [
  "Missing facet branches",
  "Empty selections",
  "Duplicate values in input"
],
          acceptanceCriteria: [
  "Invalid makes/models/trims are stripped",
  "Valid partial selections still work",
  "Does not mutate the input objects"
],
          editFiles: ["src/exercises/047-validate-vehicle-filter-selections/solution.ts"],
          testCommand: "npm run check -- 047",
        };
