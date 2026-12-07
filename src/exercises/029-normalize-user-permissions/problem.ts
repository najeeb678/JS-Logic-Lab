        /**
         * Challenge metadata for the dashboard and detail page (challenge 029).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "029",
          slug: "normalize-user-permissions",
          number: 29,
          title: "Normalize User Permissions",
          category: "normalization",
          difficulty: "advanced",
          shortDescription: "Normalize inconsistent API records into a stable app shape.",
          description: "Inbound records may use different property names, stringified numbers, and missing fields.",
          realWorldContext: "Normalization runs in Next.js server actions before Zod validation and database writes.",
          implementSummary: "Implement `normalizeUserPermissions` to return a normalized entity.",
          signatures: [
  "normalizeUserPermissions(raw): NormalizedRecord"
],
          examples: [
  {
    "label": "Legacy key",
    "input": "{ vehicle_price: '42000' }",
    "output": "{ price: 42000 }"
  }
] as ChallengeProblem["examples"],
          requirements: [
  "Coerce number strings",
  "Map legacy keys",
  "Apply defaults for optional fields"
],
          edgeCases: [
  "Null raw object",
  "Empty strings",
  "Unexpected types"
],
          acceptanceCriteria: [
  "Stable output keys",
  "No mutation of input"
],
          editFiles: ["src/exercises/029-normalize-user-permissions/solution.ts"],
          testCommand: "npm run check -- 029",
        };
