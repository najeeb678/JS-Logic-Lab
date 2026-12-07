import { describe, expect, it } from "vitest";
import { sampleUrl, utm } from "./data";
import { hyphenateInventorySlug } from "./solution";

describe("hyphenateInventorySlug", () => {
  it("appends new params", () => {
    const result = hyphenateInventorySlug(sampleUrl, utm);
    expect(result).toContain("utm_source=newsletter");
    expect(result).toContain("make=Ford");
  });

  it("skips null values", () => {
    const result = hyphenateInventorySlug("https://dealer.example/", utm);
    expect(result).not.toContain("utm_medium=");
  });

  it("overrides existing keys", () => {
    const result = hyphenateInventorySlug(sampleUrl, { make: "Toyota" });
    expect(result).toContain("make=Toyota");
    expect(result).not.toContain("make=Ford");
  });

  it("returns canonical string for empty params", () => {
    expect(hyphenateInventorySlug("https://dealer.example/path", {})).toBe("https://dealer.example/path");
  });
});
