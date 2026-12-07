import { describe, expect, it } from "vitest";
import { rawRecords } from "./data";
import { normalizeMediaGallery } from "./solution";

describe("normalizeMediaGallery", () => {
  it("maps legacy keys and coerces price", () => {
    const result = normalizeMediaGallery(rawRecords.legacy);
    expect(result.id).toBe("v1");
    expect(result.price).toBe(42000);
    expect(result.status).toBe("active");
    expect(result.tags).toEqual(["suv", "new"]);
  });

  it("applies defaults for sparse records", () => {
    const result = normalizeMediaGallery(rawRecords.sparse);
    expect(result.id).toBe("v2");
    expect(result.price).toBeNull();
    expect(result.status).toBe("unknown");
    expect(result.tags).toEqual([]);
  });

  it("handles null input", () => {
    const result = normalizeMediaGallery(null);
    expect(result).toEqual({ id: "", price: null, status: "unknown", tags: [] });
  });

  it("lowercases inactive status", () => {
    const result = normalizeMediaGallery({ id: "x", state: "inactive" });
    expect(result.status).toBe("inactive");
  });

  it("does not mutate raw input", () => {
    const raw = { ...rawRecords.legacy };
    normalizeMediaGallery(raw);
    expect(raw).toEqual(rawRecords.legacy);
  });
});
