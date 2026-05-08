import type { Project, Requirement } from "./types";

export type ExportFormat = "markdown" | "json";

export type ExportKind =
  | "Project Brief"
  | "PRD outline"
  | "Functional Requirements Document"
  | "User Stories"
  | "Acceptance Criteria"
  | "Developer Build Prompt"
  | "Testing Checklist"
  | "MVP Scope"
  | "Future Backlog";

export const EXPORT_KINDS: ExportKind[] = [
  "Project Brief",
  "PRD outline",
  "Functional Requirements Document",
  "User Stories",
  "Acceptance Criteria",
  "Developer Build Prompt",
  "Testing Checklist",
  "MVP Scope",
  "Future Backlog",
];

export type ProjectQualitySummary = {
  totalRequirements: number;
  averageQualityScore: number;
  buildReadyRequirements: number;
  weakRequirements: number;
};

export type StructuredProjectExport = {
  metadata: {
    format: "Requirement Forge Structured JSON";
    schemaVersion: "1.0";
    generatedAt: string;
    exportKind: ExportKind;
    source: "Requirement Forge";
  };
  project: Omit<Project, "requirements">;
  qualitySummary: ProjectQualitySummary;
  requirements: Requirement[];
};

export function summarizeProjectQuality(
  project: Project,
): ProjectQualitySummary {
  const totalRequirements = project.requirements.length;
  const totalScore = project.requirements.reduce(
    (sum, requirement) => sum + requirement.qualityScore,
    0,
  );

  return {
    totalRequirements,
    averageQualityScore: totalRequirements
      ? Math.round(totalScore / totalRequirements)
      : 0,
    buildReadyRequirements: project.requirements.filter(
      (requirement) => requirement.qualityScore >= 75,
    ).length,
    weakRequirements: project.requirements.filter(
      (requirement) => requirement.qualityScore < 50,
    ).length,
  };
}

function projectWithoutRequirements(project: Project): Omit<Project, "requirements"> {
  const { requirements: _requirements, ...projectDetails } = project;
  return projectDetails;
}

export function generateStructuredJsonExport(
  project: Project,
  options: {
    exportKind?: ExportKind;
    generatedAt?: string;
  } = {},
) {
  const structured: StructuredProjectExport = {
    metadata: {
      format: "Requirement Forge Structured JSON",
      schemaVersion: "1.0",
      generatedAt: options.generatedAt ?? new Date().toISOString(),
      exportKind: options.exportKind ?? "Project Brief",
      source: "Requirement Forge",
    },
    project: projectWithoutRequirements(project),
    qualitySummary: summarizeProjectQuality(project),
    requirements: project.requirements,
  };

  return JSON.stringify(structured, null, 2);
}

export function generateExportFileName(
  project: Project,
  kind: ExportKind,
  format: ExportFormat,
) {
  const slug = `${project.applicationName}-${kind}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${slug}.${format === "json" ? "json" : "md"}`;
}

function listRequirements(requirements: Requirement[]) {
  if (requirements.length === 0) return "- No requirements added yet.";

  return requirements
    .map(
      (requirement, index) =>
        `${index + 1}. **${requirement.title}** (${requirement.priority}, ${
          requirement.type
        })\n   ${requirement.description}`,
    )
    .join("\n\n");
}

export function generateProjectBrief(project: Project): string {
  return `# ${project.applicationName} Project Brief

## Overview

**Owner:** ${project.owner}
**Version:** ${project.version}
**Status:** ${project.status}
**Project Type:** ${project.projectType}
**Forge Category:** ${project.category}

## Purpose

${project.purpose || "No purpose captured yet."}

## Target Users

${project.targetUsers || "No target users captured yet."}

## Problem Solved

${project.problemSolved || "No problem statement captured yet."}

## Desired Outcome

${project.desiredOutcome || "No desired outcome captured yet."}

## Requirements

${listRequirements(project.requirements)}
`;
}

export function generateDeveloperPrompt(project: Project): string {
  return `# Developer Build Prompt

Build a professional web application called ${project.applicationName}.

## Purpose

${project.purpose || "Clarify the project purpose before building."}

## Target Users

${project.targetUsers || "Clarify target users before building."}

## Core Features

${project.requirements
  .map((requirement) => `- ${requirement.title}: ${requirement.description}`)
  .join("\n") || "- Add requirements before building."}

## Pages

- Dashboard
- Project intake
- Requirement builder
- AI review
- Export center
- Settings

## Requirements

${listRequirements(project.requirements)}

## Acceptance Criteria

${project.requirements
  .map(
    (requirement) =>
      `### ${requirement.title}\n${
        requirement.acceptanceCriteria || "Acceptance criteria not captured."
      }`,
  )
  .join("\n\n")}

## Design Style

Use a polished SaaS-style interface with a left sidebar, compact dashboard cards, clear typography, quality score badges, and professional spacing.

## Tech Stack

Use Next.js, TypeScript, Tailwind CSS, shadcn/ui-compatible components, and local storage for the MVP.

## Data Model

Use Project records with nested Requirement records. Each requirement includes title, description, type, priority, user story, acceptance criteria, inputs, outputs, dependencies, edge cases, error states, notes, and quality score.

## Testing Requirements

Verify project creation, requirement creation, quality scoring, local persistence, Markdown export generation, and responsive layout behavior.
`;
}

export function generateTestingChecklist(project: Project): string {
  const checks = project.requirements.length
    ? project.requirements
        .map(
          (requirement) =>
            `- [ ] Verify "${requirement.title}" meets its acceptance criteria.`,
        )
        .join("\n")
    : "- [ ] Add requirements before creating the final test plan.";

  return `# ${project.applicationName} Testing Checklist

${checks}
`;
}

function generateFunctionalRequirements(project: Project) {
  return `# ${project.applicationName} Functional Requirements

${project.requirements
  .map(
    (requirement) => `## ${requirement.title}

- **Type:** ${requirement.type}
- **Priority:** ${requirement.priority}
- **Description:** ${requirement.description || "No description captured."}
- **Inputs:** ${requirement.inputs || "Not captured."}
- **Outputs:** ${requirement.outputs || "Not captured."}
- **Dependencies:** ${requirement.dependencies || "Not captured."}
- **Edge Cases:** ${requirement.edgeCases || "Not captured."}
- **Error States:** ${requirement.errorStates || "Not captured."}
`,
  )
  .join("\n")}
`;
}

function generateUserStories(project: Project) {
  return `# ${project.applicationName} User Stories

${project.requirements
  .map(
    (requirement) =>
      `- **${requirement.title}:** ${
        requirement.userStory || "User story not captured."
      }`,
  )
  .join("\n")}
`;
}

function generateAcceptanceCriteria(project: Project) {
  return `# ${project.applicationName} Acceptance Criteria

${project.requirements
  .map(
    (requirement) => `## ${requirement.title}

${requirement.acceptanceCriteria || "Acceptance criteria not captured."}
`,
  )
  .join("\n")}
`;
}

function generatePrdOutline(project: Project) {
  return `# ${project.applicationName} PRD Outline

## Summary

${project.purpose}

## Users

${project.targetUsers}

## Goals

${project.desiredOutcome}

## Functional Scope

${listRequirements(project.requirements)}

## Risks And Open Questions

- Review weak requirements before build.
- Confirm whether AI, voice, auth, database, and document export features belong in this release.
`;
}

function generateMvpScope(project: Project) {
  const mustHave = project.requirements.filter(
    (requirement) => requirement.priority === "Must have",
  );
  return `# ${project.applicationName} MVP Scope

${listRequirements(mustHave.length ? mustHave : project.requirements)}
`;
}

function generateFutureBacklog(project: Project) {
  const backlog = project.requirements.filter(
    (requirement) => requirement.priority !== "Must have",
  );
  return `# ${project.applicationName} Future Backlog

${listRequirements(backlog)}
`;
}

export function generateExport(project: Project, kind: ExportKind): string {
  switch (kind) {
    case "Project Brief":
      return generateProjectBrief(project);
    case "PRD outline":
      return generatePrdOutline(project);
    case "Functional Requirements Document":
      return generateFunctionalRequirements(project);
    case "User Stories":
      return generateUserStories(project);
    case "Acceptance Criteria":
      return generateAcceptanceCriteria(project);
    case "Developer Build Prompt":
      return generateDeveloperPrompt(project);
    case "Testing Checklist":
      return generateTestingChecklist(project);
    case "MVP Scope":
      return generateMvpScope(project);
    case "Future Backlog":
      return generateFutureBacklog(project);
  }
}
