import { describe, expect, it } from "vitest";
import { flatNodes } from "./data";
import { buildPermissionTree } from "./solution";

describe("buildPermissionTree", () => {
  it("returns a single root", () => {
    const tree = buildPermissionTree(flatNodes);
    expect(tree).toHaveLength(1);
    expect(tree[0].id).toBe("1");
  });

  it("nests children", () => {
    const tree = buildPermissionTree(flatNodes);
    expect(tree[0].children.map((c) => c.id)).toEqual(["3", "2"]);
  });

  it("nests grandchildren", () => {
    const tree = buildPermissionTree(flatNodes);
    const suv = tree[0].children.find((c) => c.id === "2");
    expect(suv?.children[0].id).toBe("4");
  });

  it("returns empty array for empty input", () => {
    expect(buildPermissionTree([])).toEqual([]);
  });

  it("treats orphans as roots", () => {
    const nodes = [
      ...flatNodes,
      { id: "9", parentId: "missing", label: "Orphan", sortOrder: 0 },
    ];
    const tree = buildPermissionTree(nodes);
    expect(tree.some((r) => r.id === "9")).toBe(true);
  });
});
