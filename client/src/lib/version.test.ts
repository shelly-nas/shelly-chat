import { describe, expect, it } from "vitest";
import { versionLabel } from "./version";

describe("versionLabel", () => {
  it("shows the release", () => {
    expect(versionLabel("1.2.0")).toBe("Versie 1.2.0");
  });

  it("says so when there is no version", () => {
    expect(versionLabel(null)).toBe("Versie onbekend");
    expect(versionLabel("  ")).toBe("Versie onbekend");
  });
});
