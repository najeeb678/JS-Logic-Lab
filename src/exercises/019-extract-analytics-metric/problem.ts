        /**
         * Challenge metadata for the dashboard and detail page (challenge 019).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "019",
          slug: "extract-analytics-metric",
          number: 19,
          title: "Read a metric from nested analytics payloads",
          category: "nested-extraction",
          difficulty: "advanced",
          shortDescription: "Read a metric from nested analytics payloads from nested API payloads.",
          description: "Production APIs nest specifications, pricing, and metadata inconsistently. Extract a value with sensible fallbacks.",
          realWorldContext: "Server components and route handlers in Next.js often map messy third-party payloads into view models.",
          implementSummary: "Implement `extractAnalyticsMetric` using path-style access with fallbacks.",
          signatures: [
  "extractAnalyticsMetric(payload, path, fallback?): unknown"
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
          editFiles: ["src/exercises/019-extract-analytics-metric/solution.ts"],
          testCommand: "npm run check -- 019",
        };
