        /**
         * Challenge metadata for the dashboard and detail page (challenge 015).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "015",
          slug: "extract-primary-dealer-contact",
          number: 15,
          title: "Pick the primary contact from dealer arrays",
          category: "nested-extraction",
          difficulty: "intermediate",
          shortDescription: "Pick the primary contact from dealer arrays from nested API payloads.",
          description: "Production APIs nest specifications, pricing, and metadata inconsistently. Extract a value with sensible fallbacks.",
          realWorldContext: "Server components and route handlers in Next.js often map messy third-party payloads into view models.",
          implementSummary: "Implement `extractPrimaryDealerContact` using path-style access with fallbacks.",
          signatures: [
  "extractPrimaryDealerContact(payload, path, fallback?): unknown"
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
          editFiles: ["src/exercises/015-extract-primary-dealer-contact/solution.ts"],
          testCommand: "npm run check -- 015",
        };
