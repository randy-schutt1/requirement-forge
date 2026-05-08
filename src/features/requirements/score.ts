import type {
  QualityLabel,
  Requirement,
  RequirementFinding,
} from "./types";

const VAGUE_WORDS = ["help", "stuff", "things", "simple", "easy"];

function hasText(value: string) {
  return value.trim().length > 0;
}

function hasVagueLanguage(description: string) {
  const lower = description.toLowerCase();
  return VAGUE_WORDS.some((word) =>
    new RegExp(`\\b${word}\\b`, "i").test(lower),
  );
}

function getLabel(score: number): QualityLabel {
  if (score >= 90) return "Build-ready";
  if (score >= 75) return "Strong";
  if (score >= 50) return "Needs refinement";
  return "Weak requirement";
}

export function scoreRequirement(requirement: Requirement): {
  score: number;
  label: QualityLabel;
  findings: RequirementFinding[];
} {
  let score = 0;
  const findings: RequirementFinding[] = [];
  const description = requirement.description.trim();

  if (hasText(requirement.title)) {
    score += 10;
  } else {
    findings.push({
      field: "title",
      message: "Add a clear requirement title.",
      severity: "critical",
    });
  }

  if (description.length >= 40) {
    score += 15;
  } else {
    findings.push({
      field: "descriptionSpecificity",
      message: "Make the description more specific and build-oriented.",
      severity: "critical",
    });
  }

  if (hasText(requirement.type)) score += 5;
  if (hasText(requirement.priority)) score += 5;

  if (hasText(requirement.userStory)) {
    score += 10;
  } else {
    findings.push({
      field: "userStory",
      message: "Add a user story that names the user and value.",
      severity: "warning",
    });
  }

  if (hasText(requirement.acceptanceCriteria)) {
    score += 15;
  } else {
    findings.push({
      field: "acceptanceCriteria",
      message: "Add acceptance criteria so this can be tested.",
      severity: "critical",
    });
  }

  if (hasText(requirement.inputs)) {
    score += 8;
  } else {
    findings.push({
      field: "inputs",
      message: "Identify the inputs this requirement depends on.",
      severity: "warning",
    });
  }

  if (hasText(requirement.outputs)) {
    score += 8;
  } else {
    findings.push({
      field: "outputs",
      message: "Identify the expected output or result.",
      severity: "warning",
    });
  }

  if (hasText(requirement.edgeCases)) {
    score += 8;
  } else {
    findings.push({
      field: "edgeCases",
      message: "Add edge cases before this is build-ready.",
      severity: "warning",
    });
  }

  if (hasText(requirement.errorStates)) {
    score += 6;
  } else {
    findings.push({
      field: "errorStates",
      message: "Describe the error states or failure behavior.",
      severity: "info",
    });
  }

  if (hasText(requirement.dependencies) || hasText(requirement.notes)) {
    score += 5;
  } else {
    findings.push({
      field: "dependencies",
      message: "Consider dependencies, assumptions, or implementation notes.",
      severity: "info",
    });
  }

  if (!hasVagueLanguage(description)) {
    score += 5;
  } else {
    findings.push({
      field: "vagueLanguage",
      message: "Replace vague wording with specific behavior.",
      severity: "warning",
    });
  }

  return {
    score: Math.max(0, Math.min(100, score)),
    label: getLabel(score),
    findings,
  };
}

export function getAverageRequirementScore(requirements: Requirement[]) {
  if (requirements.length === 0) return 0;
  const total = requirements.reduce(
    (sum, requirement) => sum + scoreRequirement(requirement).score,
    0,
  );
  return Math.round(total / requirements.length);
}
