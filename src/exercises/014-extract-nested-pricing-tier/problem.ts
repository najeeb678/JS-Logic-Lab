        /**
         * Challenge metadata for the dashboard and detail page (challenge 014).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "014",
          slug: "extract-nested-pricing-tier",
          number: 14,
          title: "Extract active pricing tier from nested offer objects",
          category: "nested-extraction",
          difficulty: "intermediate",
          shortDescription: "Extract active pricing tier from nested offer objects from nested API payloads.",
          description: "Production APIs nest specifications, pricing, and metadata inconsistently. Extract a value with sensible fallbacks.",
          realWorldContext: "Server components and route handlers in Next.js often map messy third-party payloads into view models.",
          implementSummary: "Implement `extractPricingTier` using path-style access with fallbacks.",
          signatures: [
  "extractPricingTier(payload, path, fallback?): unknown"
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
          editFiles: ["src/exercises/014-extract-nested-pricing-tier/solution.ts"],
          testCommand: "npm run check -- 014",
        };
