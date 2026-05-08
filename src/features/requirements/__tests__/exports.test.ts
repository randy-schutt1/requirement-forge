import { describe, expect, it } from "vitest";
import {
  generateExportFileName,
  generateStructuredJsonExport,
  generateDeveloperPrompt,
  generateProjectBrief,
  generateTestingChecklist,
  summarizeProjectQuality,
} from "../exports";
import { sampleProjects } from "../sample-data";

const project = sampleProjects[0];

describe("export generators", () => {
  it("generates a project brief with core project context", () => {
    const markdown = generateProjectBrief(project);

    expect(markdown).toContain(project.applicationName);
    expect(markdown).toContain(project.purpose);
    expect(markdown).toContain(project.targetUsers);
    expect(markdown).toContain(project.desiredOutcome);
  });

  it("generates a developer prompt with required sections", () => {
    const markdown = generateDeveloperPrompt(project);

    expect(markdown).toContain("Build a professional web application called");
    expect(markdown).toContain("## Purpose");
    expect(markdown).toContain("## Requirements");
    expect(markdown).toContain("## Acceptance Criteria");
    expect(markdown).toContain("## Design Style");
    expect(markdown).toContain("## Tech Stack");
    expect(markdown).toContain("## Data Model");
    expect(markdown).toContain("## Testing Requirements");
  });

  it("generates one checklist item per requirement", () => {
    const markdown = generateTestingChecklist(project);

    for (const requirement of project.requirements) {
      expect(markdown).toContain(`Verify "${requirement.title}"`);
    }
  });

  it("summarizes project quality for structured exports", () => {
    const summary = summarizeProjectQuality(project);

    expect(summary.totalRequirements).toBe(project.requirements.length);
    expect(summary.averageQualityScore).toBe(67);
    expect(summary.buildReadyRequirements).toBe(2);
    expect(summary.weakRequirements).toBe(1);
  });

  it("generates structured JSON export with metadata and requirements", () => {
    const json = generateStructuredJsonExport(project, {
      generatedAt: "2026-05-08T16:00:00.000Z",
    });
    const parsed = JSON.parse(json);

    expect(parsed.metadata.format).toBe("Requirement Forge Structured JSON");
    expect(parsed.metadata.generatedAt).toBe("2026-05-08T16:00:00.000Z");
    expect(parsed.project.applicationName).toBe(project.applicationName);
    expect(parsed.qualitySummary.totalRequirements).toBe(project.requirements.length);
    expect(parsed.requirements[0].qualityScore).toBe(project.requirements[0].qualityScore);
    expect(json).toContain('\n  "metadata"');
  });

  it("generates safe export filenames", () => {
    expect(generateExportFileName(project, "Developer Build Prompt", "json")).toBe(
      "requirement-forge-developer-build-prompt.json",
    );
  });
});
