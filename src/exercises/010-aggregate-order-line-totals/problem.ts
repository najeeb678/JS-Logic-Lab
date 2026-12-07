        /**
         * Challenge metadata for the dashboard and detail page (challenge 010).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "010",
          slug: "aggregate-order-line-totals",
          number: 10,
          title: "Aggregate order line totals by order",
          category: "array-object",
          difficulty: "intermediate",
          shortDescription: "Deduplicate and merge listing records by `orderId` with field-level reconciliation.",
          description: "Inventory feeds often deliver duplicate orderId rows after imports. Merge them into one record while reconciling scalar fields and unioning array fields.",
          realWorldContext: "Dealer DMS exports land in your Next.js ingestion job. Before normalizing API responses, collapse duplicates deterministically.",
          implementSummary: "Implement mergeRecordsByKey to merge records sharing the same orderId.",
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
  "Group by orderId",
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
          editFiles: ["src/exercises/010-aggregate-order-line-totals/solution.ts"],
          testCommand: "npm run check -- 010",
        };
