import { describe, expect, it } from "vitest";
import { sampleProjects } from "../sample-data";
import {
  filterReviewFindings,
  getReviewFindings,
  getReviewSummary,
  getWeakRequirements,
} from "../review-summary";

const project = sampleProjects[0];

describe("review summary helpers", () => {
  it("summarizes project readiness from requirement scores", () => {
    const summary = getReviewSummary(project);

    expect(summary.totalRequirements).toBe(3);
    expect(summary.averageQualityScore).toBe(70);
    expect(summary.buildReadyRequirements).toBe(2);
    expect(summary.needsWorkRequirements).toBe(1);
    expect(summary.readinessLabel).toBe("Needs refinement");
  });

  it("returns weak requirements below the build-ready threshold", () => {
    const weakRequirements = getWeakRequirements(project);

    expect(weakRequirements).toHaveLength(1);
    expect(weakRequirements[0].title).toBe("AI helper");
  });

  it("filters findings by severity", () => {
    const findings = getReviewFindings(project);
    const critical = filterReviewFindings(findings, "critical");

    expect(critical.length).toBeGreaterThan(0);
    expect(critical.every((item) => item.finding.severity === "critical")).toBe(
      true,
    );
    expect(filterReviewFindings(findings, "all")).toHaveLength(findings.length);
  });
});
