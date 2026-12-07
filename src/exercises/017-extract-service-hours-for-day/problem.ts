        /**
         * Challenge metadata for the dashboard and detail page (challenge 017).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "017",
          slug: "extract-service-hours-for-day",
          number: 17,
          title: "Extract service department hours for a weekday",
          category: "nested-extraction",
          difficulty: "advanced",
          shortDescription: "Extract service department hours for a weekday from nested API payloads.",
          description: "Production APIs nest specifications, pricing, and metadata inconsistently. Extract a value with sensible fallbacks.",
          realWorldContext: "Server components and route handlers in Next.js often map messy third-party payloads into view models.",
          implementSummary: "Implement `extractServiceHoursForDay` using path-style access with fallbacks.",
          signatures: [
  "extractServiceHoursForDay(payload, path, fallback?): unknown"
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
          editFiles: ["src/exercises/017-extract-service-hours-for-day/solution.ts"],
          testCommand: "npm run check -- 017",
        };
