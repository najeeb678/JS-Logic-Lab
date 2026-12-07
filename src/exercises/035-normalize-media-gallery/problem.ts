        /**
         * Challenge metadata for the dashboard and detail page (challenge 035).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "035",
          slug: "normalize-media-gallery",
          number: 35,
          title: "Normalize Media Gallery",
          category: "normalization",
          difficulty: "advanced",
          shortDescription: "Normalize inconsistent API records into a stable app shape.",
          description: "Inbound records may use different property names, stringified numbers, and missing fields.",
          realWorldContext: "Normalization runs in Next.js server actions before Zod validation and database writes.",
          implementSummary: "Implement `normalizeMediaGallery` to return a normalized entity.",
          signatures: [
  "normalizeMediaGallery(raw): NormalizedRecord"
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
          editFiles: ["src/exercises/035-normalize-media-gallery/solution.ts"],
          testCommand: "npm run check -- 035",
        };
