import { describe, expect, it } from "vitest";
import { sampleUrl, utm } from "./data";
import { sanitizeDisplayHtml } from "./solution";

describe("sanitizeDisplayHtml", () => {
  it("appends new params", () => {
    const result = sanitizeDisplayHtml(sampleUrl, utm);
    expect(result).toContain("utm_source=newsletter");
    expect(result).toContain("make=Ford");
  });

  it("skips null values", () => {
    const result = sanitizeDisplayHtml("https://dealer.example/", utm);
    expect(result).not.toContain("utm_medium=");
  });

  it("overrides existing keys", () => {
    const result = sanitizeDisplayHtml(sampleUrl, { make: "Toyota" });
    expect(result).toContain("make=Toyota");
    expect(result).not.toContain("make=Ford");
  });

  it("returns canonical string for empty params", () => {
    expect(sanitizeDisplayHtml("https://dealer.example/path", {})).toBe("https://dealer.example/path");
  });
});
