import { describe, expect, it } from "vitest";
import { buildAssistPrompt } from "../prompts";
import type { RequirementsAssistRequest } from "../types";

describe("buildAssistPrompt", () => {
  it("includes project context, assist mode, input, and JSON instructions", () => {
    const prompt = buildAssistPrompt({
      projectName: "Requirement Forge",
      projectType: "Web app",
      category: "Amanah Capital",
      section: "Feature Requirements",
      userInput: "Generate acceptance criteria.",
      assistMode: "generate_acceptance_criteria",
      projectContext: "Project context goes here.",
    } satisfies RequirementsAssistRequest);

    expect(prompt).toContain("Requirement Forge");
    expect(prompt).toContain("generate_acceptance_criteria");
    expect(prompt).toContain("Project context goes here.");
    expect(prompt).toContain("Return only valid JSON");
  });
});
