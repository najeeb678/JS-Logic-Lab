import { describe, expect, it } from "vitest";
import { sampleUrl, utm } from "./data";
import { normalizePhoneE164 } from "./solution";

describe("normalizePhoneE164", () => {
  it("appends new params", () => {
    const result = normalizePhoneE164(sampleUrl, utm);
    expect(result).toContain("utm_source=newsletter");
    expect(result).toContain("make=Ford");
  });

  it("skips null values", () => {
    const result = normalizePhoneE164("https://dealer.example/", utm);
    expect(result).not.toContain("utm_medium=");
  });

  it("overrides existing keys", () => {
    const result = normalizePhoneE164(sampleUrl, { make: "Toyota" });
    expect(result).toContain("make=Toyota");
    expect(result).not.toContain("make=Ford");
  });

  it("returns canonical string for empty params", () => {
    expect(normalizePhoneE164("https://dealer.example/path", {})).toBe("https://dealer.example/path");
  });
});
