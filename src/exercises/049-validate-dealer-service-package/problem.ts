        /**
         * Challenge metadata for the dashboard and detail page (challenge 049).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "049",
          slug: "validate-dealer-service-package",
          number: 49,
          title: "Validate Dealer Service Package",
          category: "business-validation",
          difficulty: "advanced",
          shortDescription: "Encode domain validation rules with detailed error reporting.",
          description: "Business rules combine multiple predicates\u2014price floors, package inclusions, and state transitions.",
          realWorldContext: "Validation utilities run before mutations in Next.js server actions to return field-level errors.",
          implementSummary: "Implement `validateServicePackage` returning { valid, errors }.",
          signatures: [
  "validateServicePackage(input): ValidationResult"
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
          editFiles: ["src/exercises/049-validate-dealer-service-package/solution.ts"],
          testCommand: "npm run check -- 049",
        };
