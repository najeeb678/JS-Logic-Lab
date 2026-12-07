import type { InventoryRecord } from "./solution";

export const duplicateInventory: InventoryRecord[] = [
  { orderId: "A1", price: 32000, tags: ["used"] },
  { orderId: "A1", price: 31500, tags: ["certified"] },
  { orderId: "B2", price: 41000, tags: ["new"] },
];
