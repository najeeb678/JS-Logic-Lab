        /**
         * Challenge metadata for the dashboard and detail page (challenge 052).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "052",
          slug: "validate-coupon-stack",
          number: 52,
          title: "Validate Coupon Stack",
          category: "business-validation",
          difficulty: "advanced",
          shortDescription: "Encode domain validation rules with detailed error reporting.",
          description: "Business rules combine multiple predicates\u2014price floors, package inclusions, and state transitions.",
          realWorldContext: "Validation utilities run before mutations in Next.js server actions to return field-level errors.",
          implementSummary: "Implement `validateCouponStack` returning { valid, errors }.",
          signatures: [
  "validateCouponStack(input): ValidationResult"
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
          editFiles: ["src/exercises/052-validate-coupon-stack/solution.ts"],
          testCommand: "npm run check -- 052",
        };
