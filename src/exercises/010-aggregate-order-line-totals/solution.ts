/**
 * Merge duplicate inventory rows by `orderId`.
 */
export type MergeStrategy = "last-wins" | "first-wins";

export interface MergeOptions {
  key: "orderId";
  arrayFields?: string[];
  mergeStrategy?: MergeStrategy;
}

export type InventoryRecord = Record<string, unknown> & { orderId?: string | null };

export function mergeRecordsByKey(
  records: InventoryRecord[],
  options: MergeOptions = { key: "orderId", mergeStrategy: "last-wins" }
): InventoryRecord[] {
  // TODO: Merge and dedupe records.
  void options;
  return records;
}
