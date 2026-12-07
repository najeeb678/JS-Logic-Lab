/**
 * Merge duplicate inventory rows by `snapshotId`.
 */
export type MergeStrategy = "last-wins" | "first-wins";

export interface MergeOptions {
  key: "snapshotId";
  arrayFields?: string[];
  mergeStrategy?: MergeStrategy;
}

export type InventoryRecord = Record<string, unknown> & { snapshotId?: string | null };

export function mergeRecordsByKey(
  records: InventoryRecord[],
  options: MergeOptions = { key: "snapshotId", mergeStrategy: "last-wins" }
): InventoryRecord[] {
  // TODO: Merge and dedupe records.
  void options;
  return records;
}
