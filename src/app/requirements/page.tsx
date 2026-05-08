"use client";

import { Trash2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AiAssistantPanel } from "@/features/ai/ai-assistant-panel";
import { RequirementForm } from "@/features/requirements/forms";
import { scoreRequirement } from "@/features/requirements/score";
import { useRequirementStore } from "@/features/requirements/store";

export default function RequirementsPage() {
  const { selectedProject, addRequirement, deleteRequirement } =
    useRequirementStore();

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
              <RequirementForm
                onSubmit={(values) => addRequirement(selectedProject.id, values)}
              />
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
            <AiAssistantPanel project={selectedProject} />
          </div>
        )}
      </div>
    </AppShell>
  );
}
