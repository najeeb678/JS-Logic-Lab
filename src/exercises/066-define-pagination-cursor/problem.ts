        /**
         * Challenge metadata for the dashboard and detail page (challenge 066).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "066",
          slug: "define-pagination-cursor",
          number: 66,
          title: "Define Pagination Cursor",
          category: "typescript-utilities",
          difficulty: "advanced",
          shortDescription: "TypeScript-heavy utility with narrowing and typed results.",
          description: "Mature codebases lean on typed helpers to keep API modules safe.",
          realWorldContext: "Shared `lib` folder utilities in Next.js apps reduce duplicate type guards.",
          implementSummary: "Implement `definePaginationCursor` with proper runtime narrowing.",
          signatures: [
  "definePaginationCursor(value): narrowed output"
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
          editFiles: ["src/exercises/066-define-pagination-cursor/solution.ts"],
          testCommand: "npm run check -- 066",
        };
