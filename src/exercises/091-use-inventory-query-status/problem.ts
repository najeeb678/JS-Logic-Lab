        /**
         * Challenge metadata for the dashboard and detail page (challenge 091).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "091",
          slug: "use-inventory-query-status",
          number: 91,
          title: "Use Inventory Query Status",
          category: "react-hooks",
          difficulty: "expert",
          shortDescription: "Custom React hook focused on reusable state/query logic.",
          description: "Encapsulate debouncing, URL sync, or cached fetch state without UI markup.",
          realWorldContext: "Client components in Next.js use hooks to isolate complex behavior from presentation.",
          implementSummary: "Implement `useInventoryQueryStatus` in solution.ts (exported for tests via @testing-library/react).",
          signatures: [
  "useInventoryQueryStatus(...): ..."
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
          editFiles: ["src/exercises/091-use-inventory-query-status/solution.ts"],
          testCommand: "npm run check -- 091",
        };
