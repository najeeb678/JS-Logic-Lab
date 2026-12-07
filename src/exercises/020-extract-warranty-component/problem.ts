        /**
         * Challenge metadata for the dashboard and detail page (challenge 020).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "020",
          slug: "extract-warranty-component",
          number: 20,
          title: "Extract warranty component by code",
          category: "nested-extraction",
          difficulty: "advanced",
          shortDescription: "Extract warranty component by code from nested API payloads.",
          description: "Production APIs nest specifications, pricing, and metadata inconsistently. Extract a value with sensible fallbacks.",
          realWorldContext: "Server components and route handlers in Next.js often map messy third-party payloads into view models.",
          implementSummary: "Implement `extractWarrantyComponent` using path-style access with fallbacks.",
          signatures: [
  "extractWarrantyComponent(payload, path, fallback?): unknown"
],
          examples: [
  {
    "label": "Deep path",
    "input": "path ['specs','engine','hp']",
    "output": "numeric horsepower or fallback"
  }
] as ChallengeProblem["examples"],
          requirements: [
  "Traverse objects and arrays safely",
  "Return fallback when path missing",
  "Never throw on nullish roots"
],
          edgeCases: [
  "Empty path",
  "Array indices",
  "Missing intermediate nodes"
],
          acceptanceCriteria: [
  "Correct leaf values",
  "Fallback behavior"
],
          editFiles: ["src/exercises/020-extract-warranty-component/solution.ts"],
          testCommand: "npm run check -- 020",
        };
