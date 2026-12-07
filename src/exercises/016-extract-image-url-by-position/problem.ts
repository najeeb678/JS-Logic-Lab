        /**
         * Challenge metadata for the dashboard and detail page (challenge 016).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "016",
          slug: "extract-image-url-by-position",
          number: 16,
          title: "Resolve gallery image URL for a numeric position",
          category: "nested-extraction",
          difficulty: "advanced",
          shortDescription: "Resolve gallery image URL for a numeric position from nested API payloads.",
          description: "Production APIs nest specifications, pricing, and metadata inconsistently. Extract a value with sensible fallbacks.",
          realWorldContext: "Server components and route handlers in Next.js often map messy third-party payloads into view models.",
          implementSummary: "Implement `extractImageUrlByPosition` using path-style access with fallbacks.",
          signatures: [
  "extractImageUrlByPosition(payload, path, fallback?): unknown"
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
          editFiles: ["src/exercises/016-extract-image-url-by-position/solution.ts"],
          testCommand: "npm run check -- 016",
        };
