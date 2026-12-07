        /**
         * Challenge metadata for the dashboard and detail page (challenge 004).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "004",
          slug: "index-specs-by-attribute-key",
          number: 4,
          title: "Index specification attributes by key",
          category: "array-object",
          difficulty: "intermediate",
          shortDescription: "Deduplicate and merge listing records by `attributeKey` with field-level reconciliation.",
          description: "Inventory feeds often deliver duplicate attributeKey rows after imports. Merge them into one record while reconciling scalar fields and unioning array fields.",
          realWorldContext: "Dealer DMS exports land in your Next.js ingestion job. Before normalizing API responses, collapse duplicates deterministically.",
          implementSummary: "Implement mergeRecordsByKey to merge records sharing the same attributeKey.",
          signatures: [
  "mergeRecordsByKey(records, options?): MergedRecord[]"
],
          examples: [
  {
    "label": "Duplicate VIN",
    "input": "two rows with same key, different price",
    "output": "single row with last price"
  }
] as ChallengeProblem["examples"],
          requirements: [
  "Group by attributeKey",
  "Later records override scalar conflicts when mergeStrategy is 'last-wins'",
  "Union array fields without duplicates",
  "Skip records with missing key"
],
          edgeCases: [
  "Empty input",
  "Mixed casing in keys",
  "Null array fields"
],
          acceptanceCriteria: [
  "Stable ordering by first appearance",
  "Arrays deduped"
],
          editFiles: ["src/exercises/004-index-specs-by-attribute-key/solution.ts"],
          testCommand: "npm run check -- 004",
        };
