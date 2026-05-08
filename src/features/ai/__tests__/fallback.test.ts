import { describe, expect, it } from "vitest";
import { createFallbackAssistResponse } from "../fallback";
import type { RequirementsAssistRequest } from "../types";

const baseRequest: RequirementsAssistRequest = {
  projectName: "Requirement Forge",
  projectType: "Web app",
  category: "Amanah Capital",
  section: "Feature Requirements",
  userInput: "The app should help with things.",
  assistMode: "improve_requirement",
  projectContext: "Local-first requirements builder.",
};

describe("createFallbackAssistResponse", () => {
  it("returns structured fallback output for improve mode", () => {
    const response = createFallbackAssistResponse(baseRequest);

    expect(response.usedFallback).toBe(true);
    expect(response.output).toContain("Requirement Forge");
    expect(response.missingItems.length).toBeGreaterThan(0);
  });

  it("returns questions for clarifying question mode", () => {
    const response = createFallbackAssistResponse({
      ...baseRequest,
      assistMode: "ask_clarifying_questions",
    });

    expect(response.questions.length).toBeGreaterThan(0);
    expect(response.output).toContain("clarifying");
  });
});
