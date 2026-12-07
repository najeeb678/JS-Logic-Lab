/**
 * Extract a nested value from unpredictable API payloads.
 */
export type JsonValue = null | boolean | number | string | JsonObject | JsonValue[];
export interface JsonObject { [key: string]: JsonValue | undefined }

export function extractPrimaryDealerContact(
  payload: JsonValue,
  path: Array<string | number>,
  fallback: unknown = null
): unknown {
  // TODO: Walk path segments and return fallback when absent.
  void path;
  return fallback;
}
