        /**
         * Challenge metadata for the dashboard and detail page (challenge 055).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "055",
          slug: "validate-permission-request",
          number: 55,
          title: "Validate Permission Request",
          category: "business-validation",
          difficulty: "advanced",
          shortDescription: "Encode domain validation rules with detailed error reporting.",
          description: "Business rules combine multiple predicates\u2014price floors, package inclusions, and state transitions.",
          realWorldContext: "Validation utilities run before mutations in Next.js server actions to return field-level errors.",
          implementSummary: "Implement `validatePermissionRequest` returning { valid, errors }.",
          signatures: [
  "validatePermissionRequest(input): ValidationResult"
],
          examples: [
  {
    "label": "Invalid price",
    "input": "price below floor",
    "output": "valid false with PRICE_FLOOR error"
  }
] as ChallengeProblem["examples"],
          requirements: [
  "Collect all errors",
  "Use stable error codes",
  "Treat missing required fields as errors"
],
          edgeCases: [
  "Partial input",
  "Boundary values"
],
          acceptanceCriteria: [
  "Never throws",
  "valid true only when errors empty"
],
          editFiles: ["src/exercises/055-validate-permission-request/solution.ts"],
          testCommand: "npm run check -- 055",
        };
