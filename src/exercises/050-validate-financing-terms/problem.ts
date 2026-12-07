        /**
         * Challenge metadata for the dashboard and detail page (challenge 050).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "050",
          slug: "validate-financing-terms",
          number: 50,
          title: "Validate Financing Terms",
          category: "business-validation",
          difficulty: "advanced",
          shortDescription: "Encode domain validation rules with detailed error reporting.",
          description: "Business rules combine multiple predicates\u2014price floors, package inclusions, and state transitions.",
          realWorldContext: "Validation utilities run before mutations in Next.js server actions to return field-level errors.",
          implementSummary: "Implement `validateFinancingTerms` returning { valid, errors }.",
          signatures: [
  "validateFinancingTerms(input): ValidationResult"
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
          editFiles: ["src/exercises/050-validate-financing-terms/solution.ts"],
          testCommand: "npm run check -- 050",
        };
