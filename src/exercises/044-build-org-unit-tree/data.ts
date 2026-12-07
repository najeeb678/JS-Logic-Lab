import type { FlatNode } from "./solution";

export const flatNodes: FlatNode[] = [
  { id: "1", parentId: null, label: "Vehicles", sortOrder: 0 },
  { id: "2", parentId: "1", label: "SUV", sortOrder: 1 },
  { id: "3", parentId: "1", label: "Truck", sortOrder: 0 },
  { id: "4", parentId: "2", label: "3-row", sortOrder: 0 },
];
