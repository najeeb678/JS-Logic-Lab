import { describe, expect, it } from "vitest";
import { sampleUrl, utm } from "./data";
import { buildCanonicalVehicleUrl } from "./solution";

describe("buildCanonicalVehicleUrl", () => {
  it("appends new params", () => {
    const result = buildCanonicalVehicleUrl(sampleUrl, utm);
    expect(result).toContain("utm_source=newsletter");
    expect(result).toContain("make=Ford");
  });

  it("skips null values", () => {
    const result = buildCanonicalVehicleUrl("https://dealer.example/", utm);
    expect(result).not.toContain("utm_medium=");
  });

  it("overrides existing keys", () => {
    const result = buildCanonicalVehicleUrl(sampleUrl, { make: "Toyota" });
    expect(result).toContain("make=Toyota");
    expect(result).not.toContain("make=Ford");
  });

  it("returns canonical string for empty params", () => {
    expect(buildCanonicalVehicleUrl("https://dealer.example/path", {})).toBe("https://dealer.example/path");
  });
});
