import type {
  AssistMode,
  RequirementsAssistRequest,
  RequirementsAssistResponse,
} from "./types";

function fallbackOutputForMode(
  mode: AssistMode,
  request: RequirementsAssistRequest,
) {
  const name = request.projectName;

  switch (mode) {
    case "improve_requirement":
      return `Improved requirement for ${name}: The feature should describe the user, trigger, expected behavior, output, and measurable acceptance criteria. Replace vague words with specific workflow details from the project context.`;
    case "ask_clarifying_questions":
      return `Here are clarifying questions for ${name}: identify the primary user, the workflow trigger, required inputs, expected outputs, failure states, and what should be excluded from scope.`;
    case "generate_acceptance_criteria":
      return `Acceptance criteria for ${name}:\n- Given the user has valid inputs, when they complete the workflow, then the expected output is created.\n- Given required data is missing, when the user submits, then a clear validation message appears.\n- Given the workflow succeeds, when the user returns later, then the saved result remains available.`;
    case "generate_user_stories":
      return `User story for ${name}: As a target user, I want this requirement to produce a clear outcome so that I can complete the project workflow with less ambiguity.`;
    case "generate_edge_cases":
      return `Edge cases for ${name}:\n- Missing or incomplete input\n- Duplicate records\n- Empty state\n- Permission or unavailable service\n- Very long user-provided text`;
    case "generate_prd":
      return `PRD outline for ${name}: define the problem, target users, goals, non-goals, functional requirements, acceptance criteria, risks, MVP scope, and future backlog.`;
    case "generate_developer_prompt":
      return `Developer prompt for ${name}: Build the selected requirement with clear UI states, typed data structures, validation, local persistence where needed, and tests for core behavior.`;
    case "generate_test_plan":
      return `Test plan for ${name}:\n- Verify required fields\n- Verify successful workflow\n- Verify empty and error states\n- Verify persistence\n- Verify responsive layout`;
    case "score_requirement_quality":
      return `Quality review for ${name}: strengthen specificity, acceptance criteria, edge cases, inputs, outputs, and feasibility before marking this build-ready.`;
  }
}

export function createFallbackAssistResponse(
  request: RequirementsAssistRequest,
): RequirementsAssistResponse {
  const missingItems = [
    "Confirm the primary user.",
    "Add measurable acceptance criteria.",
    "Name edge cases and error states.",
  ];

  return {
    summary: "Generated local fallback guidance.",
    output: fallbackOutputForMode(request.assistMode, request),
    questions:
      request.assistMode === "ask_clarifying_questions"
        ? [
            "Who is the primary user?",
            "What event starts this workflow?",
            "What output proves the requirement is complete?",
          ]
        : [],
    qualityScore: request.assistMode === "score_requirement_quality" ? 68 : null,
    missingItems,
    usedFallback: true,
  };
}
