        /**
         * Challenge metadata for the dashboard and detail page (challenge 092).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "092",
          slug: "use-cached-fetch-resource",
          number: 92,
          title: "Use Cached Fetch Resource",
          category: "react-hooks",
          difficulty: "expert",
          shortDescription: "Custom React hook focused on reusable state/query logic.",
          description: "Encapsulate debouncing, URL sync, or cached fetch state without UI markup.",
          realWorldContext: "Client components in Next.js use hooks to isolate complex behavior from presentation.",
          implementSummary: "Implement `useCachedFetchResource` in solution.ts (exported for tests via @testing-library/react).",
          signatures: [
  "useCachedFetchResource(...): ..."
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
          editFiles: ["src/exercises/092-use-cached-fetch-resource/solution.ts"],
          testCommand: "npm run check -- 092",
        };
