export type AiStatus = {
  provider: "OpenRouter" | "OpenAI";
  configured: boolean;
  model: string;
  fallbackActive: boolean;
};
