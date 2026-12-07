        /**
         * Challenge metadata for the dashboard and detail page (challenge 024).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "024",
          slug: "extract-config-feature-flag",
          number: 24,
          title: "Read feature flag from dealer configuration",
          category: "nested-extraction",
          difficulty: "advanced",
          shortDescription: "Read feature flag from dealer configuration from nested API payloads.",
          description: "Production APIs nest specifications, pricing, and metadata inconsistently. Extract a value with sensible fallbacks.",
          realWorldContext: "Server components and route handlers in Next.js often map messy third-party payloads into view models.",
          implementSummary: "Implement `extractFeatureFlag` using path-style access with fallbacks.",
          signatures: [
  "extractFeatureFlag(payload, path, fallback?): unknown"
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
          editFiles: ["src/exercises/024-extract-config-feature-flag/solution.ts"],
          testCommand: "npm run check -- 024",
        };
