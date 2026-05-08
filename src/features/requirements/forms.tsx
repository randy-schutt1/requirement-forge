"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MicrophoneControl } from "@/features/voice/microphone-control";
import { appendTranscript } from "@/features/voice/transcript";
import {
  FORGE_CATEGORIES,
  PROJECT_STATUSES,
  PROJECT_TYPES,
  REQUIREMENT_PRIORITIES,
  REQUIREMENT_TYPES,
} from "./constants";
import type { Project, Requirement } from "./types";
import type { RequirementFormValues } from "./drafts";

type ProjectFormValues = Omit<Project, "id" | "createdAt" | "updatedAt" | "requirements">;

const defaultProjectValues: ProjectFormValues = {
  applicationName: "",
  version: "0.1",
  owner: "",
  status: "Idea",
  projectType: "Web app",
  category: "Business / Client",
  purpose: "",
  targetUsers: "",
  problemSolved: "",
  desiredOutcome: "",
  notes: "",
};

const defaultRequirementValues: RequirementFormValues = {
  title: "",
  description: "",
  type: "Functional",
  priority: "Must have",
  userStory: "",
  acceptanceCriteria: "",
  inputs: "",
  outputs: "",
  dependencies: "",
  edgeCases: "",
  errorStates: "",
  notes: "",
};

function Field({
  id,
  label,
  children,
  required,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label} {required && <span className="text-red-700">*</span>}
      </Label>
      {children}
    </div>
  );
}

function VoiceTextarea({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <Textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <MicrophoneControl
        compact
        onTranscript={(transcript) =>
          onChange(appendTranscript(value, transcript))
        }
      />
    </div>
  );
}

export function ProjectForm({
  onSubmit,
  submitLabel = "Save Draft",
}: {
  onSubmit: (values: ProjectFormValues) => void;
  submitLabel?: string;
}) {
  const [values, setValues] = useState<ProjectFormValues>(defaultProjectValues);
  const [error, setError] = useState("");

  function update<K extends keyof ProjectFormValues>(
    key: K,
    value: ProjectFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const required = [
      values.applicationName,
      values.owner,
      values.purpose,
      values.targetUsers,
      values.problemSolved,
      values.desiredOutcome,
    ];
    if (required.some((value) => value.trim().length === 0)) {
      setError("Complete the required project fields before continuing.");
      return;
    }
    setError("");
    onSubmit(values);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Intake</CardTitle>
        <CardDescription>
          Capture the context that every later requirement should answer to.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-5" onSubmit={submit}>
          <div className="grid gap-4 md:grid-cols-2">
            <Field id="applicationName" label="Application name" required>
              <Input
                id="applicationName"
                value={values.applicationName}
                onChange={(event) => update("applicationName", event.target.value)}
              />
            </Field>
            <Field id="owner" label="Owner" required>
              <Input
                id="owner"
                value={values.owner}
                onChange={(event) => update("owner", event.target.value)}
              />
            </Field>
            <Field id="version" label="Version">
              <Input
                id="version"
                value={values.version}
                onChange={(event) => update("version", event.target.value)}
              />
            </Field>
            <Field id="status" label="Status">
              <Select
                id="status"
                value={values.status}
                onChange={(event) =>
                  update("status", event.target.value as ProjectFormValues["status"])
                }
              >
                {PROJECT_STATUSES.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </Select>
            </Field>
            <Field id="projectType" label="Project type">
              <Select
                id="projectType"
                value={values.projectType}
                onChange={(event) =>
                  update("projectType", event.target.value as ProjectFormValues["projectType"])
                }
              >
                {PROJECT_TYPES.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </Select>
            </Field>
            <Field id="category" label="Forge/category">
              <Select
                id="category"
                value={values.category}
                onChange={(event) =>
                  update("category", event.target.value as ProjectFormValues["category"])
                }
              >
                {FORGE_CATEGORIES.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </Select>
            </Field>
          </div>
          {[
            ["purpose", "Purpose"],
            ["targetUsers", "Target users"],
            ["problemSolved", "Problem solved"],
            ["desiredOutcome", "Desired outcome"],
            ["notes", "Notes"],
          ].map(([key, label]) => (
            <Field key={key} id={key} label={label} required={key !== "notes"}>
              <VoiceTextarea
                id={key}
                value={String(values[key as keyof ProjectFormValues])}
                onChange={(value) =>
                  update(key as keyof ProjectFormValues, value)
                }
              />
            </Field>
          ))}
          {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
          <Button type="submit">{submitLabel}</Button>
        </form>
      </CardContent>
    </Card>
  );
}

export function RequirementForm({
  onSubmit,
  submitLabel = "Add Requirement",
  title = "Add Requirement",
  description = "Capture enough detail for a developer or AI coding tool to build from.",
  initialValues = defaultRequirementValues,
  resetOnSubmit = true,
  onCancel,
}: {
  onSubmit: (values: RequirementFormValues) => void;
  submitLabel?: string;
  title?: string;
  description?: string;
  initialValues?: RequirementFormValues;
  resetOnSubmit?: boolean;
  onCancel?: () => void;
}) {
  const [values, setValues] =
    useState<RequirementFormValues>(initialValues);
  const [error, setError] = useState("");

  useEffect(() => {
    setValues(initialValues);
    setError("");
  }, [initialValues]);

  function update<K extends keyof RequirementFormValues>(
    key: K,
    value: RequirementFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (
      !values.title.trim() ||
      !values.description.trim() ||
      !values.type ||
      !values.priority
    ) {
      setError("Add a title, description, type, and priority.");
      return;
    }
    setError("");
    onSubmit(values);
    if (resetOnSubmit) setValues(defaultRequirementValues);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-5" onSubmit={submit}>
          <div className="grid gap-4 md:grid-cols-2">
            <Field id="title" label="Requirement title" required>
              <Input
                id="title"
                value={values.title}
                onChange={(event) => update("title", event.target.value)}
              />
            </Field>
            <Field id="type" label="Requirement type" required>
              <Select
                id="type"
                value={values.type}
                onChange={(event) =>
                  update("type", event.target.value as RequirementFormValues["type"])
                }
              >
                {REQUIREMENT_TYPES.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </Select>
            </Field>
            <Field id="priority" label="Priority" required>
              <Select
                id="priority"
                value={values.priority}
                onChange={(event) =>
                  update("priority", event.target.value as RequirementFormValues["priority"])
                }
              >
                {REQUIREMENT_PRIORITIES.map((priority) => (
                  <option key={priority}>{priority}</option>
                ))}
              </Select>
            </Field>
          </div>
          {[
            ["description", "Description"],
            ["userStory", "User story"],
            ["acceptanceCriteria", "Acceptance criteria"],
            ["inputs", "Inputs"],
            ["outputs", "Outputs"],
            ["dependencies", "Dependencies"],
            ["edgeCases", "Edge cases"],
            ["errorStates", "Error states"],
            ["notes", "Notes"],
          ].map(([key, label]) => (
            <Field key={key} id={key} label={label} required={key === "description"}>
              {["description", "userStory", "acceptanceCriteria", "notes"].includes(
                key,
              ) ? (
                <VoiceTextarea
                  id={key}
                  value={String(values[key as keyof RequirementFormValues])}
                  onChange={(value) =>
                    update(key as keyof RequirementFormValues, value)
                  }
                />
              ) : (
                <Textarea
                  id={key}
                  value={String(values[key as keyof RequirementFormValues])}
                  onChange={(event) =>
                    update(key as keyof RequirementFormValues, event.target.value)
                  }
                />
              )}
            </Field>
          ))}
          {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
          <div className="flex flex-wrap gap-2">
            <Button type="submit">{submitLabel}</Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
