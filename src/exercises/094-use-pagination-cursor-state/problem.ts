        /**
         * Challenge metadata for the dashboard and detail page (challenge 094).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "094",
          slug: "use-pagination-cursor-state",
          number: 94,
          title: "Use Pagination Cursor State",
          category: "react-hooks",
          difficulty: "expert",
          shortDescription: "Custom React hook focused on reusable state/query logic.",
          description: "Encapsulate debouncing, URL sync, or cached fetch state without UI markup.",
          realWorldContext: "Client components in Next.js use hooks to isolate complex behavior from presentation.",
          implementSummary: "Implement `usePaginationCursorState` in solution.ts (exported for tests via @testing-library/react).",
          signatures: [
  "usePaginationCursorState(...): ..."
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
          editFiles: ["src/exercises/094-use-pagination-cursor-state/solution.ts"],
          testCommand: "npm run check -- 094",
        };
