        /**
         * Challenge metadata for the dashboard and detail page (challenge 071).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "071",
          slug: "resolve-concurrent-dealer-fetches",
          number: 71,
          title: "Resolve Concurrent Dealer Fetches",
          category: "async-caching",
          difficulty: "advanced",
          shortDescription: "Async pattern: caching, retries, concurrency, or batching.",
          description: "Frontend services coordinate concurrent API calls with deduplication and resilience.",
          realWorldContext: "Data loaders in Next.js client hooks and server utilities wrap fetch with policies.",
          implementSummary: "Implement `resolveConcurrentDealerFetches` according to tests.",
          signatures: [
  "resolveConcurrentDealerFetches(...): Promise<...>"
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
          editFiles: ["src/exercises/071-resolve-concurrent-dealer-fetches/solution.ts"],
          testCommand: "npm run check -- 071",
        };
