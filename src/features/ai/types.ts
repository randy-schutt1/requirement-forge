export const ASSIST_MODES = [
  "improve_requirement",
  "ask_clarifying_questions",
  "generate_acceptance_criteria",
  "generate_user_stories",
  "generate_edge_cases",
  "generate_prd",
  "generate_developer_prompt",
  "generate_test_plan",
  "score_requirement_quality",
] as const;

export type AssistMode = (typeof ASSIST_MODES)[number];

export type RequirementsAssistRequest = {
  projectName: string;
  projectType: string;
  category: string;
  section: string;
  userInput: string;
  assistMode: AssistMode;
  projectContext?: string;
};

export type RequirementsAssistResponse = {
  summary: string;
  output: string;
  questions: string[];
  qualityScore: number | null;
  missingItems: string[];
  usedFallback: boolean;
};

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: string[] };
