"use client";

import { useMemo, useState } from "react";
import { Loader2, Mic, Save, WandSparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildProjectContext } from "@/features/ai/ai-assistant-panel";
import type { RequirementsAssistResponse } from "@/features/ai/types";
import { useRequirementStore } from "@/features/requirements/store";
import type { Requirement } from "@/features/requirements/types";
import { MicrophoneControl } from "@/features/voice/microphone-control";
import { appendTranscript, buildVoiceAssistInput } from "@/features/voice/transcript";

type RequirementInput = Omit<
  Requirement,
  "id" | "createdAt" | "updatedAt" | "qualityScore"
>;

const emptyRequirement: RequirementInput = {
  title: "",
  description: "",
  type: "Voice",
  priority: "Should have",
  userStory: "",
  acceptanceCriteria: "",
  inputs: "",
  outputs: "",
  dependencies: "",
  edgeCases: "",
  errorStates: "",
  notes: "",
};

function titleFromTranscript(transcript: string) {
  const firstLine = transcript
    .split(/\n|\.|!|\?/)
    .find((line) => line.trim().length > 0)
    ?.trim();

  if (!firstLine) return "Voice-captured requirement";
  return firstLine.length > 80 ? `${firstLine.slice(0, 77)}...` : firstLine;
}

function draftRequirementFromTranscript(
  transcript: string,
  response: RequirementsAssistResponse | null,
): RequirementInput {
  const aiNotes = response
    ? [
        `AI summary: ${response.summary}`,
        response.output,
        response.questions.length
          ? `Questions:\n${response.questions.map((question) => `- ${question}`).join("\n")}`
          : "",
        response.missingItems.length
          ? `Missing items:\n${response.missingItems.map((item) => `- ${item}`).join("\n")}`
          : "",
      ]
        .filter(Boolean)
        .join("\n\n")
    : "";

  return {
    ...emptyRequirement,
    title: titleFromTranscript(transcript),
    description: response?.output.trim() || transcript.trim(),
    notes: [`Original voice transcript:\n${transcript.trim()}`, aiNotes]
      .filter(Boolean)
      .join("\n\n"),
  };
}

export default function VoiceNotesPage() {
  const { selectedProject, addRequirement } = useRequirementStore();
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState<RequirementsAssistResponse | null>(
    null,
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");
  const projectContext = useMemo(
    () => buildProjectContext(selectedProject),
    [selectedProject],
  );

  async function runVoiceAssist() {
    if (!selectedProject) {
      setError("Create or select a project before using voice-to-requirement.");
      return;
    }
    if (!transcript.trim()) {
      setError("Capture or type a transcript before generating a requirement.");
      return;
    }

    setLoading(true);
    setError("");
    setSavedMessage("");
    setResponse(null);

    try {
      const result = await fetch("/api/ai/requirements-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectName: selectedProject.applicationName,
          projectType: selectedProject.projectType,
          category: selectedProject.category,
          section: "Voice Notes",
          userInput: buildVoiceAssistInput({
            transcript,
            projectContext,
          }),
          assistMode: "improve_requirement",
          projectContext,
        }),
      });
      const json = await result.json();
      if (!result.ok) {
        setError(json.errors?.join(" ") || "Voice assist failed.");
        return;
      }
      setResponse(json as RequirementsAssistResponse);
    } catch {
      setError("Voice assist could not be reached. Try again after checking the server.");
    } finally {
      setLoading(false);
    }
  }

  function saveRequirement() {
    if (!selectedProject) {
      setError("Select a project before saving a voice requirement.");
      return;
    }
    if (!transcript.trim()) {
      setError("Capture or type a transcript before saving.");
      return;
    }

    const requirement = addRequirement(
      selectedProject.id,
      draftRequirementFromTranscript(transcript, response),
    );
    setSavedMessage(`Saved "${requirement.title}" to ${selectedProject.applicationName}.`);
    setError("");
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            Voice Notes
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            Voice-to-Requirement
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Capture rough spoken ideas, refine them with the existing assistant,
            then save a local requirement draft.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="h-5 w-5 text-accent" aria-hidden="true" />
                Capture Transcript
              </CardTitle>
              <CardDescription>
                Browser speech recognition stays local to the current session.
                You can edit the transcript before generating anything.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="voiceTranscript">Transcript</Label>
                <Textarea
                  id="voiceTranscript"
                  value={transcript}
                  onChange={(event) => {
                    setTranscript(event.target.value);
                    setSavedMessage("");
                  }}
                  className="min-h-56"
                  placeholder="Speak or type a rough requirement idea..."
                />
              </div>

              <MicrophoneControl
                onTranscript={(captured) =>
                  setTranscript((current) => appendTranscript(current, captured))
                }
              />

              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={runVoiceAssist}
                  disabled={loading || !selectedProject}
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <WandSparkles className="h-4 w-4" aria-hidden="true" />
                  )}
                  Generate Requirement Draft
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={saveRequirement}
                  disabled={!selectedProject || !transcript.trim()}
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  Save as Requirement
                </Button>
              </div>

              {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
              {savedMessage && (
                <p className="text-sm font-semibold text-emerald-700">
                  {savedMessage}
                </p>
              )}
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Selected Project</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {selectedProject ? (
                  <>
                    <div className="flex flex-wrap gap-2">
                      <Badge tone="blue">{selectedProject.projectType}</Badge>
                      <Badge tone="gray">{selectedProject.status}</Badge>
                      <Badge tone="teal">
                        {selectedProject.requirements.length} requirements
                      </Badge>
                    </div>
                    <div>
                      <p className="font-bold">{selectedProject.applicationName}</p>
                      <p className="mt-2 leading-6 text-muted-foreground">
                        {selectedProject.purpose}
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="text-muted-foreground">
                    Create or select a project before saving voice requirements.
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Assistant Output</CardTitle>
              </CardHeader>
              <CardContent>
                {response ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Badge tone={response.usedFallback ? "amber" : "green"}>
                        {response.usedFallback ? "Local fallback" : "AI response"}
                      </Badge>
                      {response.qualityScore !== null && (
                        <Badge tone="teal">{response.qualityScore}% quality</Badge>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{response.summary}</p>
                      <pre className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                        {response.output}
                      </pre>
                    </div>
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
                  </div>
                ) : (
                  <p className="text-sm leading-6 text-muted-foreground">
                    Generated requirement guidance will appear here after you run
                    voice assist.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
