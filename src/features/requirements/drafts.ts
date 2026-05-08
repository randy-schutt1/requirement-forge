import type { Requirement } from "./types";

export type RequirementFormValues = Omit<
  Requirement,
  "id" | "createdAt" | "updatedAt" | "qualityScore"
>;

export function toRequirementFormValues(
  requirement: Requirement,
): RequirementFormValues {
  return {
    title: requirement.title,
    description: requirement.description,
    type: requirement.type,
    priority: requirement.priority,
    userStory: requirement.userStory,
    acceptanceCriteria: requirement.acceptanceCriteria,
    inputs: requirement.inputs,
    outputs: requirement.outputs,
    dependencies: requirement.dependencies,
    edgeCases: requirement.edgeCases,
    errorStates: requirement.errorStates,
    notes: requirement.notes,
  };
}

export function createDuplicateRequirementValues(
  requirement: Requirement,
): RequirementFormValues {
  return {
    ...toRequirementFormValues(requirement),
    title: `${requirement.title} copy`,
  };
}

export function createRequirementValuesFromAssistantOutput({
  summary,
  output,
}: {
  summary: string;
  output: string;
}): RequirementFormValues {
  const title = summary.trim() || "AI-assisted requirement draft";

  return {
    title: title.length > 90 ? `${title.slice(0, 87)}...` : title,
    description: output.trim(),
    type: "Functional",
    priority: "Should have",
    userStory: "",
    acceptanceCriteria: "",
    inputs: "",
    outputs: "",
    dependencies: "",
    edgeCases: "",
    errorStates: "",
    notes: "Drafted from AI Assistant output.",
  };
}
