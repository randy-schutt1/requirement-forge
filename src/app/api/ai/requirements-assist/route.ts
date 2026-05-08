import { NextResponse } from "next/server";
import { createFallbackAssistResponse } from "@/features/ai/fallback";
import { callOpenAiResponsesApi } from "@/features/ai/openai";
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
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-5.2";

  if (!apiKey) {
    return NextResponse.json(createFallbackAssistResponse(assistRequest));
  }

  try {
    const response = await callOpenAiResponsesApi({
      apiKey,
      model,
      prompt: buildAssistPrompt(assistRequest),
    });
    return NextResponse.json(response);
  } catch {
    return NextResponse.json(createFallbackAssistResponse(assistRequest));
  }
}
