        /**
         * Challenge metadata for the dashboard and detail page (challenge 033).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "033",
          slug: "normalize-service-appointment",
          number: 33,
          title: "Normalize Service Appointment",
          category: "normalization",
          difficulty: "advanced",
          shortDescription: "Normalize inconsistent API records into a stable app shape.",
          description: "Inbound records may use different property names, stringified numbers, and missing fields.",
          realWorldContext: "Normalization runs in Next.js server actions before Zod validation and database writes.",
          implementSummary: "Implement `normalizeServiceAppointment` to return a normalized entity.",
          signatures: [
  "normalizeServiceAppointment(raw): NormalizedRecord"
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
          editFiles: ["src/exercises/033-normalize-service-appointment/solution.ts"],
          testCommand: "npm run check -- 033",
        };
