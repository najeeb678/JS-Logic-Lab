/**
 * Merge duplicate inventory rows by `serviceCode`.
 */
export type MergeStrategy = "last-wins" | "first-wins";

export interface MergeOptions {
  key: "serviceCode";
  arrayFields?: string[];
  mergeStrategy?: MergeStrategy;
}

export type InventoryRecord = Record<string, unknown> & { serviceCode?: string | null };

export function mergeRecordsByKey(
  records: InventoryRecord[],
  options: MergeOptions = { key: "serviceCode", mergeStrategy: "last-wins" }
): InventoryRecord[] {
  // TODO: Merge and dedupe records.
  void options;
  return records;
}
