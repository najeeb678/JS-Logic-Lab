        /**
         * Challenge metadata for the dashboard and detail page (challenge 082).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "082",
          slug: "sanitize-display-html",
          number: 82,
          title: "Sanitize Display Html",
          category: "url-regex-string",
          difficulty: "advanced",
          shortDescription: "String/URL/regex utility common in Next.js apps.",
          description: "Marketing and inventory apps manipulate URLs, slugs, and sanitized HTML fragments.",
          realWorldContext: "Used in metadata generators, canonical URL builders, and CTA link helpers.",
          implementSummary: "Implement `sanitizeDisplayHtml`.",
          signatures: [
  "sanitizeDisplayHtml(...): ..."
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
          editFiles: ["src/exercises/082-sanitize-display-html/solution.ts"],
          testCommand: "npm run check -- 082",
        };
