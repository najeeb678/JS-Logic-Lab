/**
 * Normalize raw API record into a stable shape.
 */
export interface NormalizedRecord {
  id: string;
  price: number | null;
  status: "active" | "inactive" | "unknown";
  tags: string[];
}

export function normalizeDealerConfiguration(raw: Record<string, unknown> | null | undefined): NormalizedRecord {
  // TODO: Map and coerce fields.
  void raw;
  return { id: "", price: null, status: "unknown", tags: [] };
}
