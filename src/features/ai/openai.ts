import type { RequirementsAssistResponse } from "./types";

type OpenAiTextContent = {
  type?: string;
  text?: string;
};

type OpenAiOutputItem = {
  content?: OpenAiTextContent[];
};

type OpenAiResponseShape = {
  output_text?: string;
  output?: OpenAiOutputItem[];
};

export function extractOpenAiText(response: unknown): string {
  const shaped = response as OpenAiResponseShape;
  if (typeof shaped.output_text === "string") return shaped.output_text;

  const text = shaped.output
    ?.flatMap((item) => item.content ?? [])
    .find((content) => typeof content.text === "string")?.text;

  return text ?? "";
}

function stringArray(value: unknown) {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

export function parseAiJsonResponse(text: string): RequirementsAssistResponse {
  const parsed = JSON.parse(text) as Record<string, unknown>;
  const score =
    typeof parsed.qualityScore === "number"
      ? Math.max(0, Math.min(100, Math.round(parsed.qualityScore)))
      : null;

  return {
    summary:
      typeof parsed.summary === "string" ? parsed.summary : "AI response generated.",
    output: typeof parsed.output === "string" ? parsed.output : "",
    questions: stringArray(parsed.questions),
    qualityScore: score,
    missingItems: stringArray(parsed.missingItems),
    usedFallback: false,
  };
}

export async function callOpenAiResponsesApi({
  apiKey,
  model,
  prompt,
}: {
  apiKey: string;
  model: string;
  prompt: string;
}): Promise<RequirementsAssistResponse> {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      input: prompt,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed with status ${response.status}.`);
  }

  const data = await response.json();
  const text = extractOpenAiText(data);
  return parseAiJsonResponse(text);
}
