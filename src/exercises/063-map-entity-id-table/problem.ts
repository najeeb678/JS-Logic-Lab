        /**
         * Challenge metadata for the dashboard and detail page (challenge 063).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "063",
          slug: "map-entity-id-table",
          number: 63,
          title: "Map Entity Id Table",
          category: "typescript-utilities",
          difficulty: "advanced",
          shortDescription: "TypeScript-heavy utility with narrowing and typed results.",
          description: "Mature codebases lean on typed helpers to keep API modules safe.",
          realWorldContext: "Shared `lib` folder utilities in Next.js apps reduce duplicate type guards.",
          implementSummary: "Implement `mapEntityIdTable` with proper runtime narrowing.",
          signatures: [
  "mapEntityIdTable(value): narrowed output"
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
          editFiles: ["src/exercises/063-map-entity-id-table/solution.ts"],
          testCommand: "npm run check -- 063",
        };
