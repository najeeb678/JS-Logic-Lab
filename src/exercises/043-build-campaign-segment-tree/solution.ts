/**
 * Build a tree from flat nodes with parent references.
 */
export interface FlatNode {
  id: string;
  parentId: string | null;
  label: string;
  sortOrder: number;
}

export interface TreeNode extends FlatNode {
  children: TreeNode[];
}

export function buildCampaignSegmentTree(nodes: FlatNode[]): TreeNode[] {
  // TODO: Build hierarchical tree.
  void nodes;
  return [];
}
