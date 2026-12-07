import { describe, expect, it } from "vitest";
import { duplicateInventory } from "./data";
import { mergeRecordsByKey } from "./solution";

describe("mergeRecordsByKey", () => {
  it("merges duplicate keys", () => {
    const result = mergeRecordsByKey(duplicateInventory, {
      key: "dealerRegion",
      arrayFields: ["tags"],
      mergeStrategy: "last-wins",
    });
    expect(result).toHaveLength(2);
  });

  it("applies last-wins for scalars", () => {
    const result = mergeRecordsByKey(duplicateInventory, {
      key: "dealerRegion",
      arrayFields: ["tags"],
      mergeStrategy: "last-wins",
    });
    const merged = result.find((r) => r.dealerRegion === "A1");
    expect(merged?.price).toBe(31500);
  });

  it("unions array fields", () => {
    const result = mergeRecordsByKey(duplicateInventory, {
      key: "dealerRegion",
      arrayFields: ["tags"],
      mergeStrategy: "last-wins",
    });
    const merged = result.find((r) => r.dealerRegion === "A1");
    expect(merged?.tags).toEqual(expect.arrayContaining(["used", "certified"]));
    expect((merged?.tags as string[]).length).toBe(2);
  });

  it("preserves first-seen order of keys", () => {
    const result = mergeRecordsByKey(duplicateInventory, { key: "dealerRegion" });
    expect(result.map((r) => r.dealerRegion)).toEqual(["A1", "B2"]);
  });

  it("skips records without key", () => {
    const rows = [{ price: 1 }, { dealerRegion: "Z9", price: 2 }];
    const result = mergeRecordsByKey(rows, { key: "dealerRegion" });
    expect(result).toHaveLength(1);
  });

  it("returns empty array for empty input", () => {
    expect(mergeRecordsByKey([], { key: "dealerRegion" })).toEqual([]);
  });
});
