        /**
         * Challenge metadata for the dashboard and detail page (challenge 044).
         */
        import type { ChallengeProblem } from "@/types/challenge";

        export const problem: ChallengeProblem = {
          id: "044",
          slug: "build-org-unit-tree",
          number: 44,
          title: "Build Org Unit Tree",
          category: "hierarchy-recursion",
          difficulty: "advanced",
          shortDescription: "Build a hierarchical tree from flat parent/child records.",
          description: "Flat adjacency lists are common in dealer, catalog, and permissions APIs.",
          realWorldContext: "Category navigation and filter trees in Next.js layouts are built from flat API rows.",
          implementSummary: "Implement `buildOrgUnitTree` recursively linking children under parents.",
          signatures: [
  "buildOrgUnitTree(nodes): TreeNode[]"
],
          examples: [
  {
    "label": "Flat rows",
    "input": "3 nodes with parentId",
    "output": "nested tree"
  }
] as ChallengeProblem["examples"],
          requirements: [
  "Attach children arrays",
  "Return multiple roots",
  "Sort siblings by sortOrder"
],
          edgeCases: [
  "Orphan nodes",
  "Cycles should not infinite loop",
  "Missing parent id"
],
          acceptanceCriteria: [
  "Correct nesting",
  "Sorted siblings"
],
          editFiles: ["src/exercises/044-build-org-unit-tree/solution.ts"],
          testCommand: "npm run check -- 044",
        };
