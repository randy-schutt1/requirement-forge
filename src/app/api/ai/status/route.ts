import { NextResponse } from "next/server";

export function GET() {
  const configured = Boolean(process.env.OPENAI_API_KEY);

  return NextResponse.json({
    provider: "OpenAI",
    configured,
    model: process.env.OPENAI_MODEL || "gpt-5.2",
    fallbackActive: !configured,
  });
}
