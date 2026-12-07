        /**
         * Challenge metadata for the dashboard and detail page (challenge 013).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "013",
          slug: "extract-spec-value-by-path",
          number: 13,
          title: "Read a specification leaf from inconsistent API trees",
          category: "nested-extraction",
          difficulty: "intermediate",
          shortDescription: "Read a specification leaf from inconsistent API trees from nested API payloads.",
          description: "Production APIs nest specifications, pricing, and metadata inconsistently. Extract a value with sensible fallbacks.",
          realWorldContext: "Server components and route handlers in Next.js often map messy third-party payloads into view models.",
          implementSummary: "Implement `extractSpecValue` using path-style access with fallbacks.",
          signatures: [
  "extractSpecValue(payload, path, fallback?): unknown"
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
          editFiles: ["src/exercises/013-extract-spec-value-by-path/solution.ts"],
          testCommand: "npm run check -- 013",
        };
