import { describe, expect, it } from "vitest";
import { flatNodes } from "./data";
import { buildCampaignSegmentTree } from "./solution";

describe("buildCampaignSegmentTree", () => {
  it("returns a single root", () => {
    const tree = buildCampaignSegmentTree(flatNodes);
    expect(tree).toHaveLength(1);
    expect(tree[0].id).toBe("1");
  });

  it("nests children", () => {
    const tree = buildCampaignSegmentTree(flatNodes);
    expect(tree[0].children.map((c) => c.id)).toEqual(["3", "2"]);
  });

  it("nests grandchildren", () => {
    const tree = buildCampaignSegmentTree(flatNodes);
    const suv = tree[0].children.find((c) => c.id === "2");
    expect(suv?.children[0].id).toBe("4");
  });

  it("returns empty array for empty input", () => {
    expect(buildCampaignSegmentTree([])).toEqual([]);
  });

  it("treats orphans as roots", () => {
    const nodes = [
      ...flatNodes,
      { id: "9", parentId: "missing", label: "Orphan", sortOrder: 0 },
    ];
    const tree = buildCampaignSegmentTree(nodes);
    expect(tree.some((r) => r.id === "9")).toBe(true);
  });
});
