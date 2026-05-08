import { describe, expect, it } from "vitest";
import { validateAssistRequest } from "../validation";

describe("validateAssistRequest", () => {
  it("accepts a valid assist request", () => {
    const result = validateAssistRequest({
      projectName: "Requirement Forge",
      projectType: "Web app",
      category: "Amanah Capital",
      section: "Feature Requirements",
      userInput: "Improve this requirement.",
      assistMode: "improve_requirement",
      projectContext: "A project context.",
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.assistMode).toBe("improve_requirement");
    }
  });

  it("rejects missing required fields", () => {
    const result = validateAssistRequest({
      projectName: "",
      projectType: "Web app",
      category: "Amanah Capital",
      section: "Feature Requirements",
      userInput: "",
      assistMode: "improve_requirement",
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors).toContain("projectName is required.");
      expect(result.errors).toContain("userInput is required.");
    }
  });

  it("rejects unknown assist modes", () => {
    const result = validateAssistRequest({
      projectName: "Requirement Forge",
      projectType: "Web app",
      category: "Amanah Capital",
      section: "Feature Requirements",
      userInput: "Improve this requirement.",
      assistMode: "unknown_mode",
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors).toContain("assistMode is invalid.");
    }
  });
});
