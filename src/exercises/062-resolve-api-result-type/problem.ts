        /**
         * Challenge metadata for the dashboard and detail page (challenge 062).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "062",
          slug: "resolve-api-result-type",
          number: 62,
          title: "Resolve Api Result Type",
          category: "typescript-utilities",
          difficulty: "advanced",
          shortDescription: "TypeScript-heavy utility with narrowing and typed results.",
          description: "Mature codebases lean on typed helpers to keep API modules safe.",
          realWorldContext: "Shared `lib` folder utilities in Next.js apps reduce duplicate type guards.",
          implementSummary: "Implement `resolveApiResult` with proper runtime narrowing.",
          signatures: [
  "resolveApiResult(value): narrowed output"
],
          examples: [
  {
    "label": "Union",
    "input": "{ kind: 'vehicle', vin: '...' }",
    "output": "vehicle branch"
  }
] as ChallengeProblem["examples"],
          requirements: [
  "Narrow discriminated unions",
  "Preserve literal types at runtime checks"
],
          edgeCases: [
  "Unknown input",
  "Partial objects"
],
          acceptanceCriteria: [
  "Correct branch outcomes",
  "Type predicates where applicable"
],
          editFiles: ["src/exercises/062-resolve-api-result-type/solution.ts"],
          testCommand: "npm run check -- 062",
        };
