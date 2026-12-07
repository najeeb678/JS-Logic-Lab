        /**
         * Challenge metadata for the dashboard and detail page (challenge 009).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "009",
          slug: "map-role-permissions-grid",
          number: 9,
          title: "Map role permissions from grid rows",
          category: "array-object",
          difficulty: "intermediate",
          shortDescription: "Deduplicate and merge listing records by `roleId` with field-level reconciliation.",
          description: "Inventory feeds often deliver duplicate roleId rows after imports. Merge them into one record while reconciling scalar fields and unioning array fields.",
          realWorldContext: "Dealer DMS exports land in your Next.js ingestion job. Before normalizing API responses, collapse duplicates deterministically.",
          implementSummary: "Implement mergeRecordsByKey to merge records sharing the same roleId.",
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
  "Group by roleId",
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
          editFiles: ["src/exercises/009-map-role-permissions-grid/solution.ts"],
          testCommand: "npm run check -- 009",
        };
