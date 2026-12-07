        /**
         * Challenge metadata for the dashboard and detail page (challenge 012).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "012",
          slug: "stable-sort-multi-key-inventory",
          number: 12,
          title: "Stable sort inventory by multi-key ranking",
          category: "array-object",
          difficulty: "intermediate",
          shortDescription: "Deduplicate and merge listing records by `vin` with field-level reconciliation.",
          description: "Inventory feeds often deliver duplicate vin rows after imports. Merge them into one record while reconciling scalar fields and unioning array fields.",
          realWorldContext: "Dealer DMS exports land in your Next.js ingestion job. Before normalizing API responses, collapse duplicates deterministically.",
          implementSummary: "Implement mergeRecordsByKey to merge records sharing the same vin.",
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
  "Group by vin",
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
          editFiles: ["src/exercises/012-stable-sort-multi-key-inventory/solution.ts"],
          testCommand: "npm run check -- 012",
        };
