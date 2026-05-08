"use client";

import { useEffect, useMemo, useState } from "react";
import { Bot, ClipboardCheck, Loader2, WandSparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ASSIST_MODES, type AssistMode, type RequirementsAssistResponse } from "./types";
import type { AiStatus } from "./status";
import type { Project } from "@/features/requirements/types";

const modeLabels: Record<AssistMode, string> = {
  improve_requirement: "Improve requirement",
  ask_clarifying_questions: "Ask clarifying questions",
  generate_acceptance_criteria: "Generate acceptance criteria",
  generate_user_stories: "Generate user stories",
  generate_edge_cases: "Generate edge cases",
  generate_prd: "Generate PRD",
  generate_developer_prompt: "Generate developer prompt",
  generate_test_plan: "Generate test plan",
  score_requirement_quality: "Score requirement quality",
};

export function buildProjectContext(project: Project | null) {
  if (!project) return "";
  return [
    `Purpose: ${project.purpose}`,
    `Target users: ${project.targetUsers}`,
    `Problem solved: ${project.problemSolved}`,
    `Desired outcome: ${project.desiredOutcome}`,
    `Requirements:\n${project.requirements
      .map(
        (requirement) =>
          `- ${requirement.title}: ${requirement.description}\n  Acceptance criteria: ${
            requirement.acceptanceCriteria || "Not captured"
          }`,
      )
      .join("\n")}`,
  ].join("\n\n");
}

export function AiAssistantPanel({
  project,
  defaultMode = "improve_requirement",
  title = "AI Assistant",
  description = "Send project context to the backend assistant route.",
  onUseOutput,
}: {
  project: Project | null;
  defaultMode?: AssistMode;
  title?: string;
  description?: string;
  onUseOutput?: (response: RequirementsAssistResponse) => void;
}) {
  const [assistMode, setAssistMode] = useState<AssistMode>(defaultMode);
  const initialContext = useMemo(() => buildProjectContext(project), [project]);
  const [userInput, setUserInput] = useState(initialContext);
  const [response, setResponse] = useState<RequirementsAssistResponse | null>(
    null,
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiStatus, setAiStatus] = useState<AiStatus | null>(null);

  useEffect(() => {
    setUserInput((current) => (current.trim() ? current : initialContext));
  }, [initialContext]);

  useEffect(() => {
    let active = true;

    async function loadStatus() {
      try {
        const result = await fetch("/api/ai/status");
        if (!result.ok) return;
        const json = (await result.json()) as AiStatus;
        if (active) setAiStatus(json);
      } catch {
        if (active) setAiStatus(null);
      }
    }

    loadStatus();
    return () => {
      active = false;
    };
  }, []);

  async function runAssist() {
    if (!project) {
      setError("Select or create a project before using AI assist.");
      return;
    }
    if (!userInput.trim()) {
      setError("Add requirement or project context before using AI assist.");
      return;
    }

    setLoading(true);
    setError("");
    setResponse(null);

    try {
      const result = await fetch("/api/ai/requirements-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectName: project.applicationName,
          projectType: project.projectType,
          category: project.category,
          section: "Requirement Builder",
          userInput,
          assistMode,
          projectContext: buildProjectContext(project),
        }),
      });
      const json = await result.json();
      if (!result.ok) {
        setError(json.errors?.join(" ") || "AI assist failed.");
        return;
      }
      setResponse(json as RequirementsAssistResponse);
    } catch {
      setError("AI assist could not be reached. Try again after checking the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-accent" aria-hidden="true" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {aiStatus && (
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={aiStatus.fallbackActive ? "amber" : "green"}>
              {aiStatus.fallbackActive
                ? "Local fallback active"
                : `${aiStatus.provider} configured`}
            </Badge>
            <Badge tone="gray">{aiStatus.model}</Badge>
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="assistMode">Assist mode</Label>
          <Select
            id="assistMode"
            value={assistMode}
            onChange={(event) => setAssistMode(event.target.value as AssistMode)}
          >
            {ASSIST_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {modeLabels[mode]}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="aiUserInput">Context or rough requirement</Label>
          <Textarea
            id="aiUserInput"
            value={userInput}
            onChange={(event) => setUserInput(event.target.value)}
            className="min-h-44"
          />
        </div>
        <Button onClick={runAssist} disabled={loading || !project}>
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <WandSparkles className="h-4 w-4" aria-hidden="true" />
          )}
          Run AI Assist
        </Button>
        {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
        {response && (
          <div className="space-y-4 rounded-md border border-border bg-slate-50 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={response.usedFallback ? "amber" : "green"}>
                {response.usedFallback ? "Local fallback" : "AI response"}
              </Badge>
              {response.qualityScore !== null && (
                <Badge tone="teal">{response.qualityScore}% quality</Badge>
              )}
            </div>
            <div>
              <p className="text-sm font-bold">{response.summary}</p>
              <pre className="mt-2 whitespace-pre-wrap text-sm leading-6 text-foreground">
                {response.output}
              </pre>
            </div>
            {response.questions.length > 0 && (
              <div>
                <p className="text-sm font-bold">Questions</p>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {response.questions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ul>
              </div>
            )}
            {response.missingItems.length > 0 && (
              <div>
                <p className="text-sm font-bold">Missing items</p>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {response.missingItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
            {onUseOutput && (
              <Button
                type="button"
                variant="outline"
                onClick={() => onUseOutput(response)}
              >
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                Use Output
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
