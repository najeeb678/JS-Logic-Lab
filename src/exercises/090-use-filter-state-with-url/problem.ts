        /**
         * Challenge metadata for the dashboard and detail page (challenge 090).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "090",
          slug: "use-filter-state-with-url",
          number: 90,
          title: "Use Filter State With Url",
          category: "react-hooks",
          difficulty: "expert",
          shortDescription: "Custom React hook focused on reusable state/query logic.",
          description: "Encapsulate debouncing, URL sync, or cached fetch state without UI markup.",
          realWorldContext: "Client components in Next.js use hooks to isolate complex behavior from presentation.",
          implementSummary: "Implement `useFilterStateWithUrl` in solution.ts (exported for tests via @testing-library/react).",
          signatures: [
  "useFilterStateWithUrl(...): ..."
],
          examples: [
  {
    "label": "Debounce",
    "input": "fast typing",
    "output": "single commit after delay"
  }
] as ChallengeProblem["examples"],
          requirements: [
  "Honor debounce delay",
  "Expose stable API",
  "Clean up timers/subscriptions"
],
          edgeCases: [
  "Rapid value changes",
  "Unmounted component"
],
          acceptanceCriteria: [
  "Passes hook tests"
],
          editFiles: ["src/exercises/090-use-filter-state-with-url/solution.ts"],
          testCommand: "npm run check -- 090",
        };
