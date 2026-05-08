import { describe, expect, it, vi } from "vitest";
import { GET } from "./route";

describe("GET /api/ai/status", () => {
  it("reports fallback mode when no provider API key is configured", async () => {
    vi.stubEnv("OPENROUTER_API_KEY", "");
    vi.stubEnv("OPENROUTER_MODEL", "");
    vi.stubEnv("OPENAI_API_KEY", "");
    vi.stubEnv("OPENAI_MODEL", "");

    const response = await GET();
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json).toEqual({
      provider: "OpenRouter",
      configured: false,
      model: "openrouter/auto",
      fallbackActive: true,
    });
  });

  it("reports OpenRouter configured mode without exposing the API key", async () => {
    vi.stubEnv("OPENROUTER_API_KEY", "sk-or-test-secret");
    vi.stubEnv("OPENROUTER_MODEL", "anthropic/claude-3.5-sonnet");
    vi.stubEnv("OPENAI_API_KEY", "");
    vi.stubEnv("OPENAI_MODEL", "");

    const response = await GET();
    const json = await response.json();

    expect(json.provider).toBe("OpenRouter");
    expect(json.configured).toBe(true);
    expect(json.fallbackActive).toBe(false);
    expect(json.model).toBe("anthropic/claude-3.5-sonnet");
    expect(JSON.stringify(json)).not.toContain("sk-or-test-secret");
  });
});
