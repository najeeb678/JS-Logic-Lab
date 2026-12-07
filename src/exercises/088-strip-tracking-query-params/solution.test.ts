import { describe, expect, it } from "vitest";
import { sampleUrl, utm } from "./data";
import { stripTrackingQueryParams } from "./solution";

describe("stripTrackingQueryParams", () => {
  it("appends new params", () => {
    const result = stripTrackingQueryParams(sampleUrl, utm);
    expect(result).toContain("utm_source=newsletter");
    expect(result).toContain("make=Ford");
  });

  it("skips null values", () => {
    const result = stripTrackingQueryParams("https://dealer.example/", utm);
    expect(result).not.toContain("utm_medium=");
  });

  it("overrides existing keys", () => {
    const result = stripTrackingQueryParams(sampleUrl, { make: "Toyota" });
    expect(result).toContain("make=Toyota");
    expect(result).not.toContain("make=Ford");
  });

  it("returns canonical string for empty params", () => {
    expect(stripTrackingQueryParams("https://dealer.example/path", {})).toBe("https://dealer.example/path");
  });
});
