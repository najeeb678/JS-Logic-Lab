        /**
         * Challenge metadata for the dashboard and detail page (challenge 087).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "087",
          slug: "normalize-phone-e164",
          number: 87,
          title: "Normalize Phone E164",
          category: "url-regex-string",
          difficulty: "advanced",
          shortDescription: "String/URL/regex utility common in Next.js apps.",
          description: "Marketing and inventory apps manipulate URLs, slugs, and sanitized HTML fragments.",
          realWorldContext: "Used in metadata generators, canonical URL builders, and CTA link helpers.",
          implementSummary: "Implement `normalizePhoneE164`.",
          signatures: [
  "normalizePhoneE164(...): ..."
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
          editFiles: ["src/exercises/087-normalize-phone-e164/solution.ts"],
          testCommand: "npm run check -- 087",
        };
