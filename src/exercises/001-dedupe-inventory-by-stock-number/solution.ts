/**
 * Merge duplicate inventory rows by `stockNumber`.
 */
export type MergeStrategy = "last-wins" | "first-wins";

export interface MergeOptions {
  key: "stockNumber";
  arrayFields?: string[];
  mergeStrategy?: MergeStrategy;
}

export type InventoryRecord = Record<string, unknown> & { stockNumber?: string | null };

export function mergeRecordsByKey(
  records: InventoryRecord[],
  options: MergeOptions = { key: "stockNumber", mergeStrategy: "last-wins" }
): InventoryRecord[] {
  // TODO: Merge and dedupe records.
  void options;
  return records;
}
