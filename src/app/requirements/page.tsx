"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Copy, Edit3, Trash2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AiAssistantPanel } from "@/features/ai/ai-assistant-panel";
import { RequirementForm } from "@/features/requirements/forms";
import {
  createRequirementValuesFromAssistantOutput,
  createDuplicateRequirementValues,
  toRequirementFormValues,
  type RequirementFormValues,
} from "@/features/requirements/drafts";
import { scoreRequirement } from "@/features/requirements/score";
import { useRequirementStore } from "@/features/requirements/store";
import type { Requirement } from "@/features/requirements/types";

export default function RequirementsPage() {
  const {
    selectedProject,
    addRequirement,
    updateRequirement,
    deleteRequirement,
  } =
    useRequirementStore();
  const [editingRequirementId, setEditingRequirementId] = useState<string | null>(
    null,
  );
  const [expandedRequirementId, setExpandedRequirementId] = useState<string | null>(
    null,
  );
  const [assistantDraft, setAssistantDraft] =
    useState<RequirementFormValues | null>(null);

  const editingRequirement =
    selectedProject?.requirements.find(
      (requirement) => requirement.id === editingRequirementId,
    ) ?? null;

  useEffect(() => {
    if (!selectedProject || typeof window === "undefined") return;

    const editId = new URLSearchParams(window.location.search).get("edit");
    if (
      editId &&
      selectedProject.requirements.some((requirement) => requirement.id === editId)
    ) {
      setEditingRequirementId(editId);
    }
  }, [selectedProject]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            Requirement Builder
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            {selectedProject?.applicationName ?? "No project selected"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Add specific, testable requirements and watch the quality score move.
          </p>
        </div>

        {!selectedProject ? (
          <Card>
            <CardContent className="p-5 text-sm text-muted-foreground">
              Create or select a project before adding requirements.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
            <div className="space-y-4">
              {editingRequirement ? (
                <RequirementForm
                  key={editingRequirement.id}
                  title="Edit Requirement"
                  description="Refine the saved requirement and keep its quality score current."
                  submitLabel="Save Changes"
                  initialValues={toRequirementFormValues(editingRequirement)}
                  resetOnSubmit={false}
                  onCancel={() => setEditingRequirementId(null)}
                  onSubmit={(values) => {
                    updateRequirement(
                      selectedProject.id,
                      editingRequirement.id,
                      values,
                    );
                    setEditingRequirementId(null);
                  }}
                />
              ) : (
                <RequirementForm
                  initialValues={assistantDraft ?? undefined}
                  onSubmit={(values) => {
                    addRequirement(selectedProject.id, values);
                    setAssistantDraft(null);
                  }}
                />
              )}
              <Card>
                <CardHeader>
                  <CardTitle>Requirements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {selectedProject.requirements.map((requirement) => {
                    const result = scoreRequirement(requirement);
                    return (
                      <div
                        key={requirement.id}
                        className="rounded-md border border-border p-4"
                      >
                        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                          <div>
                            <h2 className="font-bold">{requirement.title}</h2>
                            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                              {requirement.description}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <Badge tone="gray">{requirement.type}</Badge>
                              <Badge tone="blue">{requirement.priority}</Badge>
                              <Badge
                                tone={
                                  result.score >= 75
                                    ? "green"
                                    : result.score >= 50
                                      ? "amber"
                                      : "red"
                                }
                              >
                                {result.score}% · {result.label}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                setExpandedRequirementId((current) =>
                                  current === requirement.id ? null : requirement.id,
                                )
                              }
                              aria-expanded={
                                expandedRequirementId === requirement.id
                              }
                            >
                              {expandedRequirementId === requirement.id ? (
                                <ChevronUp className="h-4 w-4" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="h-4 w-4" aria-hidden="true" />
                              )}
                              Details
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setEditingRequirementId(requirement.id)}
                            >
                              <Edit3 className="h-4 w-4" aria-hidden="true" />
                              Edit
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                addRequirement(
                                  selectedProject.id,
                                  createDuplicateRequirementValues(requirement),
                                )
                              }
                            >
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              Duplicate
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() =>
                                deleteRequirement(selectedProject.id, requirement.id)
                              }
                              aria-label={`Delete ${requirement.title}`}
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </Button>
                          </div>
                        </div>
                        {expandedRequirementId === requirement.id && (
                          <RequirementDetails requirement={requirement} />
                        )}
                        {result.findings.length > 0 && (
                          <ul className="mt-4 space-y-1 border-t border-border pt-3 text-sm text-muted-foreground">
                            {result.findings.slice(0, 4).map((finding) => (
                              <li key={`${finding.field}-${finding.message}`}>
                                {finding.message}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
            <AiAssistantPanel
              project={selectedProject}
              onUseOutput={(response) => {
                setEditingRequirementId(null);
                setAssistantDraft(
                  createRequirementValuesFromAssistantOutput(response),
                );
              }}
            />
          </div>
        )}
      </div>
    </AppShell>
  );
}

function RequirementDetails({ requirement }: { requirement: Requirement }) {
  const details = [
    ["User story", requirement.userStory],
    ["Acceptance criteria", requirement.acceptanceCriteria],
    ["Inputs", requirement.inputs],
    ["Outputs", requirement.outputs],
    ["Dependencies", requirement.dependencies],
    ["Edge cases", requirement.edgeCases],
    ["Error states", requirement.errorStates],
    ["Notes", requirement.notes],
  ];

  return (
    <div className="mt-4 grid gap-3 border-t border-border pt-4 md:grid-cols-2">
      {details.map(([label, value]) => (
        <div key={label} className="rounded-md bg-slate-50 p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
            {label}
          </p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-foreground">
            {value || "Not captured."}
          </p>
        </div>
      ))}
    </div>
  );
}
