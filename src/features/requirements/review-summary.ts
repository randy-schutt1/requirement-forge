import { scoreRequirement } from "./score";
import type { Project, Requirement, RequirementFinding } from "./types";

export type ReviewFindingItem = {
  requirement: Requirement;
  finding: RequirementFinding;
  score: number;
  label: string;
};

export type FindingFilter = "all" | RequirementFinding["severity"];

export type ReviewSummary = {
  totalRequirements: number;
  averageQualityScore: number;
  buildReadyRequirements: number;
  needsWorkRequirements: number;
  criticalFindings: number;
  warningFindings: number;
  infoFindings: number;
  readinessLabel: "Ready for build" | "Strong draft" | "Needs refinement";
};

export function getReviewFindings(project: Project | null): ReviewFindingItem[] {
  if (!project) return [];
  return project.requirements.flatMap((requirement) => {
    const result = scoreRequirement(requirement);
    return result.findings.map((finding) => ({
      requirement,
      finding,
      score: result.score,
      label: result.label,
    }));
  });
}

export function getWeakRequirements(project: Project | null) {
  return (
    project?.requirements.filter(
      (requirement) => scoreRequirement(requirement).score < 75,
    ) ?? []
  );
}

export function filterReviewFindings(
  findings: ReviewFindingItem[],
  filter: FindingFilter,
) {
  if (filter === "all") return findings;
  return findings.filter((item) => item.finding.severity === filter);
}

export function getReviewSummary(project: Project | null): ReviewSummary {
  const totalRequirements = project?.requirements.length ?? 0;
  const scores = project?.requirements.map((requirement) => scoreRequirement(requirement)) ?? [];
  const totalScore = scores.reduce((sum, result) => sum + result.score, 0);
  const averageQualityScore = totalRequirements
    ? Math.round(totalScore / totalRequirements)
    : 0;
  const findings = getReviewFindings(project);
  const buildReadyRequirements = scores.filter((result) => result.score >= 75).length;
  const needsWorkRequirements = totalRequirements - buildReadyRequirements;

  return {
    totalRequirements,
    averageQualityScore,
    buildReadyRequirements,
    needsWorkRequirements,
    criticalFindings: findings.filter(
      (item) => item.finding.severity === "critical",
    ).length,
    warningFindings: findings.filter(
      (item) => item.finding.severity === "warning",
    ).length,
    infoFindings: findings.filter((item) => item.finding.severity === "info")
      .length,
    readinessLabel:
      averageQualityScore >= 85 && needsWorkRequirements === 0
        ? "Ready for build"
        : averageQualityScore >= 75
          ? "Strong draft"
          : "Needs refinement",
  };
}
