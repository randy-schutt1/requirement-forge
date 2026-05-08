import type { Project } from "./types";

export const sampleProjects: Project[] = [
  {
    id: "project-requirement-forge",
    applicationName: "Requirement Forge",
    createdAt: "2026-05-08T12:00:00.000Z",
    updatedAt: "2026-05-08T12:00:00.000Z",
    version: "0.1",
    owner: "Randy Schutt",
    status: "Drafting",
    projectType: "Web app",
    category: "Amanah Capital",
    purpose:
      "Create a guided requirements workspace that turns rough app ideas into clear, build-ready project briefs before development begins.",
    targetUsers:
      "Solo builders, product owners, consultants, and operators who need stronger requirements before asking an AI coding tool or developer to build.",
    problemSolved:
      "Projects often begin with vague ideas, missing acceptance criteria, and unclear scope, which creates rework during development.",
    desiredOutcome:
      "A user can describe a project, organize requirements, identify weak spots, and export a developer-ready build prompt.",
    notes:
      "Section 1 focuses on a local-first MVP. AI and voice workflows are prepared in the UI but implemented in later sections.",
    requirements: [
      {
        id: "req-project-intake",
        title: "Guided project intake",
        description:
          "The app must capture the project's purpose, target users, problem solved, desired outcome, type, owner, status, and Forge category so every build starts with clear context.",
        type: "Functional",
        priority: "Must have",
        userStory:
          "As a builder, I want to capture project context in one structured intake form so that requirements are grounded before I add features.",
        acceptanceCriteria:
          "Given a new project form, when I fill required fields and save, then the project is stored locally and appears in the project list.",
        inputs: "Project name, owner, status, project type, category, purpose, users, problem, outcome, notes.",
        outputs: "A saved project record with created and updated dates.",
        dependencies: "Local project store and localStorage persistence.",
        edgeCases:
          "Required fields are blank, localStorage is unavailable, or the user refreshes after saving.",
        errorStates:
          "Show inline validation for missing required fields and a clear message if local storage cannot be read.",
        notes: "This is the first workflow in the Foundation MVP.",
        qualityScore: 100,
        createdAt: "2026-05-08T12:05:00.000Z",
        updatedAt: "2026-05-08T12:05:00.000Z",
      },
      {
        id: "req-quality-score",
        title: "Requirement quality score",
        description:
          "Each requirement should receive a transparent score that helps the user see whether it is specific, testable, and complete enough to build from.",
        type: "Functional",
        priority: "Must have",
        userStory:
          "As a project owner, I want weak requirements to be scored and explained so that I can improve them before exporting a build prompt.",
        acceptanceCriteria:
          "When a requirement is saved, the app calculates a score from 0 to 100 and lists missing or weak fields.",
        inputs: "Requirement title, description, user story, acceptance criteria, inputs, outputs, edge cases, priority.",
        outputs: "A numeric score, label, and findings list.",
        dependencies: "Scoring helper function.",
        edgeCases: "",
        errorStates: "",
        notes: "The first version uses deterministic local scoring.",
        qualityScore: 80,
        createdAt: "2026-05-08T12:10:00.000Z",
        updatedAt: "2026-05-08T12:10:00.000Z",
      },
      {
        id: "req-ai-helper",
        title: "AI helper",
        description: "Add AI to help with things.",
        type: "AI",
        priority: "Later",
        userStory: "",
        acceptanceCriteria: "",
        inputs: "",
        outputs: "",
        dependencies: "",
        edgeCases: "",
        errorStates: "",
        notes:
          "Intentionally weak sample requirement to demonstrate review findings.",
        qualityScore: 20,
        createdAt: "2026-05-08T12:15:00.000Z",
        updatedAt: "2026-05-08T12:15:00.000Z",
      },
    ],
  },
];
