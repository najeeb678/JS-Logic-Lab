        /**
         * Challenge metadata for the dashboard and detail page (challenge 083).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "083",
          slug: "hyphenate-inventory-slug",
          number: 83,
          title: "Hyphenate Inventory Slug",
          category: "url-regex-string",
          difficulty: "advanced",
          shortDescription: "String/URL/regex utility common in Next.js apps.",
          description: "Marketing and inventory apps manipulate URLs, slugs, and sanitized HTML fragments.",
          realWorldContext: "Used in metadata generators, canonical URL builders, and CTA link helpers.",
          implementSummary: "Implement `hyphenateInventorySlug`.",
          signatures: [
  "hyphenateInventorySlug(...): ..."
],
          examples: [
  {
    "label": "UTM",
    "input": "url + params",
    "output": "url with merged query"
  }
] as ChallengeProblem["examples"],
          requirements: [
  "Preserve existing query params unless overridden",
  "Handle relative base paths"
],
          edgeCases: [
  "Malformed URLs",
  "Empty strings"
],
          acceptanceCriteria: [
  "Matches expected outputs in tests"
],
          editFiles: ["src/exercises/083-hyphenate-inventory-slug/solution.ts"],
          testCommand: "npm run check -- 083",
        };
