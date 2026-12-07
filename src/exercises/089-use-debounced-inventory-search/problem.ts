        /**
         * Challenge metadata for the dashboard and detail page (challenge 089).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "089",
          slug: "use-debounced-inventory-search",
          number: 89,
          title: "Use Debounced Inventory Search",
          category: "react-hooks",
          difficulty: "advanced",
          shortDescription: "Custom React hook focused on reusable state/query logic.",
          description: "Encapsulate debouncing, URL sync, or cached fetch state without UI markup.",
          realWorldContext: "Client components in Next.js use hooks to isolate complex behavior from presentation.",
          implementSummary: "Implement `useDebouncedInventorySearch` in solution.ts (exported for tests via @testing-library/react).",
          signatures: [
  "useDebouncedInventorySearch(...): ..."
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
          editFiles: ["src/exercises/089-use-debounced-inventory-search/solution.ts"],
          testCommand: "npm run check -- 089",
        };
