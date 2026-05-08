import {
  ASSIST_MODES,
  type AssistMode,
  type RequirementsAssistRequest,
  type ValidationResult,
} from "./types";

function requiredString(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}

function isAssistMode(value: unknown): value is AssistMode {
  return typeof value === "string" && ASSIST_MODES.includes(value as AssistMode);
}

export function validateAssistRequest(
  body: unknown,
): ValidationResult<RequirementsAssistRequest> {
  const errors: string[] = [];
  const value = body && typeof body === "object" ? body : {};
  const record = value as Record<string, unknown>;

  for (const field of [
    "projectName",
    "projectType",
    "category",
    "section",
    "userInput",
  ]) {
    if (!requiredString(record[field])) errors.push(`${field} is required.`);
  }

  if (!isAssistMode(record.assistMode)) {
    errors.push("assistMode is invalid.");
  }

  if (errors.length > 0) return { ok: false, errors };

  return {
    ok: true,
    value: {
      projectName: String(record.projectName).trim(),
      projectType: String(record.projectType).trim(),
      category: String(record.category).trim(),
      section: String(record.section).trim(),
      userInput: String(record.userInput).trim(),
      assistMode: record.assistMode as AssistMode,
      projectContext: requiredString(record.projectContext)
        ? String(record.projectContext).trim()
        : undefined,
    },
  };
}
