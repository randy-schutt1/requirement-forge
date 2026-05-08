import { afterEach, describe, expect, it, vi } from "vitest";
import { callOpenRouterChatCompletionsApi, extractOpenRouterText } from "../openrouter";

describe("extractOpenRouterText", () => {
  it("reads chat completion message content", () => {
    const text = extractOpenRouterText({
      choices: [
        {
          message: {
            content: "hello from openrouter",
          },
        },
      ],
    });

    expect(text).toBe("hello from openrouter");
  });
});

describe("callOpenRouterChatCompletionsApi", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("calls the OpenRouter chat completions endpoint", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                summary: "Done",
                output: "Output",
                questions: [],
                qualityScore: null,
                missingItems: [],
              }),
            },
          },
        ],
      }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const response = await callOpenRouterChatCompletionsApi({
      apiKey: "sk-or-test",
      model: "openrouter/auto",
      prompt: "Return JSON",
    });

    expect(response.usedFallback).toBe(false);
    expect(response.summary).toBe("Done");
    expect(fetchMock).toHaveBeenCalledWith(
      "https://openrouter.ai/api/v1/chat/completions",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Authorization: "Bearer sk-or-test",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "Requirement Forge",
        }),
      }),
    );
  });
});
