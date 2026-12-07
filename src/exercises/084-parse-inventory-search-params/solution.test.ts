import { describe, expect, it } from "vitest";
import { sampleUrl, utm } from "./data";
import { parseInventorySearchParams } from "./solution";

describe("parseInventorySearchParams", () => {
  it("appends new params", () => {
    const result = parseInventorySearchParams(sampleUrl, utm);
    expect(result).toContain("utm_source=newsletter");
    expect(result).toContain("make=Ford");
  });

  it("skips null values", () => {
    const result = parseInventorySearchParams("https://dealer.example/", utm);
    expect(result).not.toContain("utm_medium=");
  });

  it("overrides existing keys", () => {
    const result = parseInventorySearchParams(sampleUrl, { make: "Toyota" });
    expect(result).toContain("make=Toyota");
    expect(result).not.toContain("make=Ford");
  });

  it("returns canonical string for empty params", () => {
    expect(parseInventorySearchParams("https://dealer.example/path", {})).toBe("https://dealer.example/path");
  });
});
