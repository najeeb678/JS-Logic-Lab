        /**
         * Challenge metadata for the dashboard and detail page (challenge 059).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "059",
          slug: "narrow-vehicle-discriminated-union",
          number: 59,
          title: "Narrow Vehicle Discriminated Union",
          category: "typescript-utilities",
          difficulty: "advanced",
          shortDescription: "TypeScript-heavy utility with narrowing and typed results.",
          description: "Mature codebases lean on typed helpers to keep API modules safe.",
          realWorldContext: "Shared `lib` folder utilities in Next.js apps reduce duplicate type guards.",
          implementSummary: "Implement `narrowVehicleListing` with proper runtime narrowing.",
          signatures: [
  "narrowVehicleListing(value): narrowed output"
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
          editFiles: ["src/exercises/059-narrow-vehicle-discriminated-union/solution.ts"],
          testCommand: "npm run check -- 059",
        };
