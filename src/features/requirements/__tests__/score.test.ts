import { describe, expect, it } from "vitest";
import { sampleProjects } from "../sample-data";
import { scoreRequirement } from "../score";
import type { Requirement } from "../types";

const completeRequirement = sampleProjects[0].requirements[0];

describe("scoreRequirement", () => {
  it("scores a complete requirement as build-ready", () => {
    const result = scoreRequirement(completeRequirement);

    expect(result.score).toBeGreaterThanOrEqual(90);
    expect(result.label).toBe("Build-ready");
  });

  it("returns findings for missing acceptance criteria and edge cases", () => {
    const weakRequirement: Requirement = {
      ...completeRequirement,
      acceptanceCriteria: "",
      edgeCases: "",
    };

    const result = scoreRequirement(weakRequirement);

    expect(result.findings).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: "acceptanceCriteria" }),
        expect.objectContaining({ field: "edgeCases" }),
      ]),
    );
  });

  it("penalizes vague description language", () => {
    const vagueRequirement: Requirement = {
      ...completeRequirement,
      description:
        "The app should help people handle things and stuff in a simple way.",
    };

    const result = scoreRequirement(vagueRequirement);

    expect(result.findings).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: "vagueLanguage" }),
      ]),
    );
    expect(result.score).toBeLessThan(scoreRequirement(completeRequirement).score);
  });
});
