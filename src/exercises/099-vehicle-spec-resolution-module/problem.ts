        /**
         * Challenge metadata for the dashboard and detail page (challenge 099).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "099",
          slug: "vehicle-spec-resolution-module",
          number: 99,
          title: "Vehicle Spec Resolution Module",
          category: "integrated",
          difficulty: "expert",
          shortDescription: "Multi-step module combining validation, normalization, and transformation.",
          description: "Larger utilities chain smaller helpers to prepare data for UI routes.",
          realWorldContext: "Mirrors a `lib/inventory` module used by multiple Next.js routes.",
          implementSummary: "Implement `vehicleSpecModule` orchestrating the steps described in tests.",
          signatures: [
  "vehicleSpecModule(raw): PipelineResult"
],
          examples: [
  {
    "label": "Happy path",
    "input": "valid raw listing batch",
    "output": "normalized + valid true"
  }
] as ChallengeProblem["examples"],
          requirements: [
  "Run steps in order",
  "Short-circuit on validation errors",
  "Return partial normalized data when invalid"
],
          edgeCases: [
  "Empty arrays",
  "Conflicting dealer codes"
],
          acceptanceCriteria: [
  "Pipeline flags and output match tests"
],
          editFiles: ["src/exercises/099-vehicle-spec-resolution-module/solution.ts"],
          testCommand: "npm run check -- 099",
        };
