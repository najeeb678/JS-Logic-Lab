import { describe, expect, it } from "vitest";
import { sampleUrl, utm } from "./data";
import { appendUtmParams } from "./solution";

describe("appendUtmParams", () => {
  it("appends new params", () => {
    const result = appendUtmParams(sampleUrl, utm);
    expect(result).toContain("utm_source=newsletter");
    expect(result).toContain("make=Ford");
  });

  it("skips null values", () => {
    const result = appendUtmParams("https://dealer.example/", utm);
    expect(result).not.toContain("utm_medium=");
  });

  it("overrides existing keys", () => {
    const result = appendUtmParams(sampleUrl, { make: "Toyota" });
    expect(result).toContain("make=Toyota");
    expect(result).not.toContain("make=Ford");
  });

  it("returns canonical string for empty params", () => {
    expect(appendUtmParams("https://dealer.example/path", {})).toBe("https://dealer.example/path");
  });
});
