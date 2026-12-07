        /**
         * Challenge metadata for the dashboard and detail page (challenge 079).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "079",
          slug: "timeout-race-api-call",
          number: 79,
          title: "Timeout Race Api Call",
          category: "async-caching",
          difficulty: "advanced",
          shortDescription: "Async pattern: caching, retries, concurrency, or batching.",
          description: "Frontend services coordinate concurrent API calls with deduplication and resilience.",
          realWorldContext: "Data loaders in Next.js client hooks and server utilities wrap fetch with policies.",
          implementSummary: "Implement `timeoutRaceApiCall` according to tests.",
          signatures: [
  "timeoutRaceApiCall(...): Promise<...>"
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
          editFiles: ["src/exercises/079-timeout-race-api-call/solution.ts"],
          testCommand: "npm run check -- 079",
        };
