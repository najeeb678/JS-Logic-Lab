        /**
         * Challenge metadata for the dashboard and detail page (challenge 093).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "093",
          slug: "use-stable-filter-memo",
          number: 93,
          title: "Use Stable Filter Memo",
          category: "react-hooks",
          difficulty: "expert",
          shortDescription: "Custom React hook focused on reusable state/query logic.",
          description: "Encapsulate debouncing, URL sync, or cached fetch state without UI markup.",
          realWorldContext: "Client components in Next.js use hooks to isolate complex behavior from presentation.",
          implementSummary: "Implement `useStableFilterMemo` in solution.ts (exported for tests via @testing-library/react).",
          signatures: [
  "useStableFilterMemo(...): ..."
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
          editFiles: ["src/exercises/093-use-stable-filter-memo/solution.ts"],
          testCommand: "npm run check -- 093",
        };
