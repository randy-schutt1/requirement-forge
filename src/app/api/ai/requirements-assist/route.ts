import { NextResponse } from "next/server";
import { createFallbackAssistResponse } from "@/features/ai/fallback";
import { callOpenAiResponsesApi } from "@/features/ai/openai";
import { callOpenRouterChatCompletionsApi } from "@/features/ai/openrouter";
import { buildAssistPrompt } from "@/features/ai/prompts";
import { validateAssistRequest } from "@/features/ai/validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { errors: ["Request body must be valid JSON."] },
      { status: 400 },
    );
  }

  const validation = validateAssistRequest(body);
  if (!validation.ok) {
    return NextResponse.json({ errors: validation.errors }, { status: 400 });
  }

  const assistRequest = validation.value;
  const openRouterApiKey = process.env.OPENROUTER_API_KEY;
  const legacyOpenAiApiKey = process.env.OPENAI_API_KEY;
  const prompt = buildAssistPrompt(assistRequest);

  if (!openRouterApiKey && !legacyOpenAiApiKey) {
    return NextResponse.json(createFallbackAssistResponse(assistRequest));
  }

  try {
    if (openRouterApiKey) {
      const response = await callOpenRouterChatCompletionsApi({
        apiKey: openRouterApiKey,
        model: process.env.OPENROUTER_MODEL || "openrouter/auto",
        prompt,
      });
      return NextResponse.json(response);
    }

    const response = await callOpenAiResponsesApi({
      apiKey: legacyOpenAiApiKey as string,
      model: process.env.OPENAI_MODEL || "gpt-5.2",
      prompt,
    });
    return NextResponse.json(response);
  } catch {
    return NextResponse.json(createFallbackAssistResponse(assistRequest));
  }
}
