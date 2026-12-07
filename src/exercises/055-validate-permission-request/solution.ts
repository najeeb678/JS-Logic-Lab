/**
 * Validate business input and collect error codes.
 */
export interface ValidationResult {
  valid: boolean;
  errors: Array<{ code: string; field?: string; message: string }>;
}

export interface ListingInput {
  price?: number | null;
  msrp?: number | null;
  status?: string;
}

export function validatePermissionRequest(input: ListingInput): ValidationResult {
  // TODO: Apply business validation rules.
  void input;
  return { valid: false, errors: [{ code: "NOT_IMPLEMENTED", message: "Not implemented" }] };
}
