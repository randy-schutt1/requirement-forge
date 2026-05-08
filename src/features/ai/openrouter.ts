import type { RequirementsAssistResponse } from "./types";
import { parseAiJsonResponse } from "./openai";

type OpenRouterResponseShape = {
  choices?: {
    message?: {
      content?: string;
    };
  }[];
};

export function extractOpenRouterText(response: unknown): string {
  const shaped = response as OpenRouterResponseShape;
  return shaped.choices?.[0]?.message?.content ?? "";
}

export async function callOpenRouterChatCompletionsApi({
  apiKey,
  model,
  prompt,
}: {
  apiKey: string;
  model: string;
  prompt: string;
}): Promise<RequirementsAssistResponse> {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.OPENROUTER_SITE_URL || "http://localhost:3000",
      "X-Title": process.env.OPENROUTER_APP_NAME || "Requirement Forge",
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenRouter request failed with status ${response.status}.`);
  }

  const data = await response.json();
  const text = extractOpenRouterText(data);
  return parseAiJsonResponse(text);
}
