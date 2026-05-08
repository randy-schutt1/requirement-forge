import type { RequirementsAssistRequest } from "./types";

const modeDescriptions: Record<RequirementsAssistRequest["assistMode"], string> = {
  improve_requirement: "Improve a rough requirement into clear build-ready language.",
  ask_clarifying_questions: "Ask targeted clarifying questions.",
  generate_acceptance_criteria: "Generate measurable acceptance criteria.",
  generate_user_stories: "Generate user stories.",
  generate_edge_cases: "Identify missing edge cases and error states.",
  generate_prd: "Generate a structured PRD section.",
  generate_developer_prompt: "Generate a developer-ready build prompt.",
  generate_test_plan: "Generate a practical testing checklist.",
  score_requirement_quality: "Score requirement quality and explain missing items.",
};

export function buildAssistPrompt(request: RequirementsAssistRequest) {
  return `You are Requirement Forge, a senior requirements coach.

Task: ${modeDescriptions[request.assistMode]}
Assist mode: ${request.assistMode}

Project:
- Name: ${request.projectName}
- Type: ${request.projectType}
- Forge/category: ${request.category}
- Active section: ${request.section}

Project context:
${request.projectContext || "No additional project context provided."}

User input:
${request.userInput}

Return only valid JSON matching this TypeScript type:
{
  "summary": "short summary",
  "output": "main generated content as Markdown-friendly plain text",
  "questions": ["question strings"],
  "qualityScore": 0,
  "missingItems": ["missing item strings"]
}

Use null for qualityScore unless the assist mode is score_requirement_quality.`;
}
