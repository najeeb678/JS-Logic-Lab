/**
 * Merge duplicate inventory rows by `vin`.
 */
export type MergeStrategy = "last-wins" | "first-wins";

export interface MergeOptions {
  key: "vin";
  arrayFields?: string[];
  mergeStrategy?: MergeStrategy;
}

export type InventoryRecord = Record<string, unknown> & { vin?: string | null };

export function mergeRecordsByKey(
  records: InventoryRecord[],
  options: MergeOptions = { key: "vin", mergeStrategy: "last-wins" }
): InventoryRecord[] {
  // TODO: Merge and dedupe records.
  void options;
  return records;
}
