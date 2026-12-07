        /**
         * Challenge metadata for the dashboard and detail page (challenge 073).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "073",
          slug: "cached-dealer-config-loader",
          number: 73,
          title: "Cached Dealer Config Loader",
          category: "async-caching",
          difficulty: "advanced",
          shortDescription: "Async pattern: caching, retries, concurrency, or batching.",
          description: "Frontend services coordinate concurrent API calls with deduplication and resilience.",
          realWorldContext: "Data loaders in Next.js client hooks and server utilities wrap fetch with policies.",
          implementSummary: "Implement `cachedDealerConfigLoader` according to tests.",
          signatures: [
  "cachedDealerConfigLoader(...): Promise<...>"
],
          examples: [
  {
    "label": "Retry",
    "input": "fails twice",
    "output": "resolves on third attempt"
  }
] as ChallengeProblem["examples"],
          requirements: [
  "Honor concurrency limits",
  "Cache within TTL",
  "Retry transient failures"
],
          edgeCases: [
  "Rejected promises",
  "TTL expiry"
],
          acceptanceCriteria: [
  "Deterministic test doubles",
  "No duplicate network fn calls when cached"
],
          editFiles: ["src/exercises/073-cached-dealer-config-loader/solution.ts"],
          testCommand: "npm run check -- 073",
        };
