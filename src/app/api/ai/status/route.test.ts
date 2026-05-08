import { describe, expect, it, vi } from "vitest";
import { GET } from "./route";

describe("GET /api/ai/status", () => {
  it("reports fallback mode when no OpenAI API key is configured", async () => {
    vi.stubEnv("OPENAI_API_KEY", "");
    vi.stubEnv("OPENAI_MODEL", "");

    const response = await GET();
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json).toEqual({
      provider: "OpenAI",
      configured: false,
      model: "gpt-5.2",
      fallbackActive: true,
    });
  });

  it("reports configured mode without exposing the API key", async () => {
    vi.stubEnv("OPENAI_API_KEY", "sk-test-secret");
    vi.stubEnv("OPENAI_MODEL", "gpt-5.2-test");

    const response = await GET();
    const json = await response.json();

    expect(json.configured).toBe(true);
    expect(json.fallbackActive).toBe(false);
    expect(json.model).toBe("gpt-5.2-test");
    expect(JSON.stringify(json)).not.toContain("sk-test-secret");
  });
});
