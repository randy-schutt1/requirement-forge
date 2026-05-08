export type AiStatus = {
  provider: "OpenAI";
  configured: boolean;
  model: string;
  fallbackActive: boolean;
};
