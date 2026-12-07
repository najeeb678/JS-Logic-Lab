/**
 * Integrated pipeline across listing validation and normalization.
 */
export interface RawListing {
  vin?: string | null;
  price?: string | number | null;
  dealerCode?: string | null;
}

export interface PipelineResult {
  valid: boolean;
  normalized: Array<{ vin: string; price: number | null; dealerCode: string }>;
  errors: string[];
}

export function normalizeListing(raw: RawListing): {
  vin: string;
  price: number | null;
  dealerCode: string;
} {
  // TODO: Coerce fields (used by pipeline).
  return {
    vin: String(raw.vin ?? ""),
    price: typeof raw.price === "number" ? raw.price : Number(raw.price) || null,
    dealerCode: String(raw.dealerCode ?? ""),
  };
}

export function validateListing(raw: RawListing): string[] {
  // TODO: Return error codes for invalid listings.
  void raw;
  return ["NOT_IMPLEMENTED"];
}

export function permissionsFeatureModule(rows: RawListing[]): PipelineResult {
  // TODO: Validate then normalize valid rows.
  void rows;
  return { valid: false, normalized: [], errors: ["NOT_IMPLEMENTED"] };
}
