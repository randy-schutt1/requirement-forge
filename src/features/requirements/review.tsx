"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { AiAssistantPanel } from "@/features/ai/ai-assistant-panel";
import {
  filterReviewFindings,
  getReviewFindings,
  getReviewSummary,
  getWeakRequirements,
  type FindingFilter,
} from "./review-summary";
import { useRequirementStore } from "./store";
import type { Requirement } from "./types";

export function AiReviewPanel() {
  const { selectedProject } = useRequirementStore();
  const [findingFilter, setFindingFilter] = useState<FindingFilter>("all");
  const findings = useMemo(
    () => getReviewFindings(selectedProject),
    [selectedProject],
  );
  const filteredFindings = useMemo(
    () => filterReviewFindings(findings, findingFilter),
    [findingFilter, findings],
  );
  const weakRequirements = useMemo(
    () => getWeakRequirements(selectedProject),
    [selectedProject],
  );
  const summary = useMemo(
    () => getReviewSummary(selectedProject),
    [selectedProject],
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">
          Deterministic Review
        </p>
        <h1 className="text-3xl font-bold tracking-tight">AI Review</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Review project readiness, filter weak spots, and jump directly into
          requirement edits.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <ReviewMetric
          label="Readiness"
          value={summary.readinessLabel}
          compact
        />
        <ReviewMetric
          label="Average quality"
          value={`${summary.averageQualityScore}%`}
          compact
        />
        <ReviewMetric label="Weak requirements" value={weakRequirements.length} />
        <ReviewMetric label="Open findings" value={findings.length} />
        <ReviewMetric
          label="Total requirements"
          value={selectedProject?.requirements.length ?? 0}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Readiness Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${summary.averageQualityScore}%` }}
            />
          </div>
          <div className="grid gap-3 text-sm md:grid-cols-3">
            <SummaryItem
              label="Build-ready"
              value={summary.buildReadyRequirements}
            />
            <SummaryItem
              label="Need work"
              value={summary.needsWorkRequirements}
            />
            <SummaryItem
              label="Critical findings"
              value={summary.criticalFindings}
            />
          </div>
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
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <CardTitle>Requirement Findings</CardTitle>
            <Select
              value={findingFilter}
              onChange={(event) =>
                setFindingFilter(event.target.value as FindingFilter)
              }
              className="md:w-56"
              aria-label="Finding filter"
            >
              <option value="all">All findings</option>
              <option value="critical">Critical only</option>
              <option value="warning">Warnings only</option>
              <option value="info">Info only</option>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {filteredFindings.map(({ requirement, finding, score, label }, index) => (
            <FindingRow
              key={`${requirement.id}-${finding.field}-${index}`}
              requirement={requirement}
              message={finding.message}
              severity={finding.severity}
              score={score}
              label={label}
            />
          ))}
          {filteredFindings.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No findings match the selected filter.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ReviewMetric({
  label,
  value,
  compact,
}: {
  label: string;
  value: number | string;
  compact?: boolean;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-sm font-semibold text-muted-foreground">{label}</p>
        <p className={compact ? "mt-2 text-2xl font-bold" : "mt-2 text-3xl font-bold"}>
          {value}
        </p>
      </CardContent>
    </Card>
  );
}

function SummaryItem({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md border border-border p-3">
      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}

function FindingRow({
  requirement,
  message,
  severity,
  score,
  label,
}: {
  requirement: Requirement;
  message: string;
  severity: string;
  score: number;
  label: string;
}) {
  return (
    <div className="rounded-md border border-border p-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold">{requirement.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{message}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge
              tone={
                severity === "critical"
                  ? "red"
                  : severity === "warning"
                    ? "amber"
                    : "gray"
              }
            >
              {severity}
            </Badge>
            <Button asChild variant="outline" size="sm">
              <Link href={`/requirements?edit=${requirement.id}`}>
                Edit requirement
              </Link>
            </Button>
          </div>
        </div>
        <Badge tone={score >= 75 ? "green" : score >= 50 ? "amber" : "red"}>
          {score}% · {label}
        </Badge>
      </div>
    </div>
  );
}
