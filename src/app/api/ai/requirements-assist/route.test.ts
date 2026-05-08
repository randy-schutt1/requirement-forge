import { describe, expect, it, vi } from "vitest";
import { POST } from "./route";

function request(body: unknown) {
  return new Request("http://localhost/api/ai/requirements-assist", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

describe("POST /api/ai/requirements-assist", () => {
  it("returns fallback output when no API key is configured", async () => {
    vi.stubEnv("OPENAI_API_KEY", "");

    const response = await POST(
      request({
        projectName: "Requirement Forge",
        projectType: "Web app",
        category: "Amanah Capital",
        section: "Feature Requirements",
        userInput: "Improve this rough requirement.",
        assistMode: "improve_requirement",
      }),
    );
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.usedFallback).toBe(true);
    expect(json.output).toContain("Requirement Forge");
  });

  it("returns validation errors for invalid requests", async () => {
    const response = await POST(
      request({
        projectName: "",
        assistMode: "not-real",
      }),
    );
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.errors).toContain("projectName is required.");
    expect(json.errors).toContain("assistMode is invalid.");
  });
});
