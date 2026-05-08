"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AiAssistantPanel } from "@/features/ai/ai-assistant-panel";
import { scoreRequirement } from "./score";
import { useRequirementStore } from "./store";
import type { Project, Requirement } from "./types";

export function getReviewFindings(project: Project | null) {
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

export function AiReviewPanel() {
  const { selectedProject } = useRequirementStore();
  const findings = getReviewFindings(selectedProject);
  const weakRequirements =
    selectedProject?.requirements.filter(
      (requirement) => scoreRequirement(requirement).score < 75,
    ) ?? [];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">
          Deterministic Review
        </p>
        <h1 className="text-3xl font-bold tracking-tight">AI Review</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Section 1 uses local scoring and missing-field analysis. AI-powered
          review arrives in Section 2.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <ReviewMetric label="Weak requirements" value={weakRequirements.length} />
        <ReviewMetric label="Open findings" value={findings.length} />
        <ReviewMetric
          label="Total requirements"
          value={selectedProject?.requirements.length ?? 0}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Scope Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-6 text-muted-foreground">
            The future AI scope review will detect broad requirements,
            duplicate features, and missing edge cases. For now, tighten any
            requirement below 75 before exporting the final build prompt.
          </p>
        </CardContent>
      </Card>

      <AiAssistantPanel
        project={selectedProject}
        defaultMode="score_requirement_quality"
        title="Project-Level AI Review"
        description="Ask the backend assistant to evaluate the selected project and requirement set."
      />

      <Card>
        <CardHeader>
          <CardTitle>Requirement Findings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {findings.map(({ requirement, finding, score, label }, index) => (
            <FindingRow
              key={`${requirement.id}-${finding.field}-${index}`}
              requirement={requirement}
              message={finding.message}
              score={score}
              label={label}
            />
          ))}
          {findings.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No review findings for the selected project.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ReviewMetric({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-sm font-semibold text-muted-foreground">{label}</p>
        <p className="mt-2 text-3xl font-bold">{value}</p>
      </CardContent>
    </Card>
  );
}

function FindingRow({
  requirement,
  message,
  score,
  label,
}: {
  requirement: Requirement;
  message: string;
  score: number;
  label: string;
}) {
  return (
    <div className="rounded-md border border-border p-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold">{requirement.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{message}</p>
        </div>
        <Badge tone={score >= 75 ? "green" : score >= 50 ? "amber" : "red"}>
          {score}% · {label}
        </Badge>
      </div>
    </div>
  );
}
