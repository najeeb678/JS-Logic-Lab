import { describe, expect, it } from "vitest";
import { rawRecords } from "./data";
import { normalizeServiceAppointment } from "./solution";

describe("normalizeServiceAppointment", () => {
  it("maps legacy keys and coerces price", () => {
    const result = normalizeServiceAppointment(rawRecords.legacy);
    expect(result.id).toBe("v1");
    expect(result.price).toBe(42000);
    expect(result.status).toBe("active");
    expect(result.tags).toEqual(["suv", "new"]);
  });

  it("applies defaults for sparse records", () => {
    const result = normalizeServiceAppointment(rawRecords.sparse);
    expect(result.id).toBe("v2");
    expect(result.price).toBeNull();
    expect(result.status).toBe("unknown");
    expect(result.tags).toEqual([]);
  });

  it("handles null input", () => {
    const result = normalizeServiceAppointment(null);
    expect(result).toEqual({ id: "", price: null, status: "unknown", tags: [] });
  });

  it("lowercases inactive status", () => {
    const result = normalizeServiceAppointment({ id: "x", state: "inactive" });
    expect(result.status).toBe("inactive");
  });

  it("does not mutate raw input", () => {
    const raw = { ...rawRecords.legacy };
    normalizeServiceAppointment(raw);
    expect(raw).toEqual(rawRecords.legacy);
  });
});
