import { NextResponse } from "next/server";

export function GET() {
  const hasOpenRouter = Boolean(process.env.OPENROUTER_API_KEY);
  const hasLegacyOpenAi = Boolean(process.env.OPENAI_API_KEY);
  const provider = hasOpenRouter ? "OpenRouter" : hasLegacyOpenAi ? "OpenAI" : "OpenRouter";
  const configured = hasOpenRouter || hasLegacyOpenAi;

  return NextResponse.json({
    provider,
    configured,
    model: hasOpenRouter
      ? process.env.OPENROUTER_MODEL || "openrouter/auto"
      : hasLegacyOpenAi
        ? process.env.OPENAI_MODEL || "gpt-5.2"
        : "openrouter/auto",
    fallbackActive: !configured,
  });
}
