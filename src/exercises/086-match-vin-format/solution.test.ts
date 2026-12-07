import { describe, expect, it } from "vitest";
import { sampleUrl, utm } from "./data";
import { matchVinFormat } from "./solution";

describe("matchVinFormat", () => {
  it("appends new params", () => {
    const result = matchVinFormat(sampleUrl, utm);
    expect(result).toContain("utm_source=newsletter");
    expect(result).toContain("make=Ford");
  });

  it("skips null values", () => {
    const result = matchVinFormat("https://dealer.example/", utm);
    expect(result).not.toContain("utm_medium=");
  });

  it("overrides existing keys", () => {
    const result = matchVinFormat(sampleUrl, { make: "Toyota" });
    expect(result).toContain("make=Toyota");
    expect(result).not.toContain("make=Ford");
  });

  it("returns canonical string for empty params", () => {
    expect(matchVinFormat("https://dealer.example/path", {})).toBe("https://dealer.example/path");
  });
});
