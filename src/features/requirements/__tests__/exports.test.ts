import { describe, expect, it } from "vitest";
import {
  generateDeveloperPrompt,
  generateProjectBrief,
  generateTestingChecklist,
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
});
