export type ProjectStatus =
  | "Idea"
  | "Drafting"
  | "Requirements Review"
  | "Ready for Build"
  | "In Development"
  | "Completed";

export type ProjectType =
  | "Website"
  | "Web app"
  | "Mobile app"
  | "Dashboard"
  | "AI agent"
  | "Automation workflow"
  | "Internal tool"
  | "Client project"
  | "Learning platform";

export type ForgeCategory =
  | "Taqwa"
  | "Amanah Capital"
  | "Jasad Discipline"
  | "Usrah Leadership"
  | "Ilm & Mastery"
  | "Wilayah Stewardship"
  | "Business / Client"
  | "Other";

export type RequirementType =
  | "Functional"
  | "Non-functional"
  | "UI/UX"
  | "Data"
  | "Security"
  | "Integration"
  | "AI"
  | "Voice"
  | "Reporting"
  | "Admin";

export type RequirementPriority =
  | "Must have"
  | "Should have"
  | "Could have"
  | "Later";

export type QualityLabel =
  | "Build-ready"
  | "Strong"
  | "Needs refinement"
  | "Weak requirement";

export type RequirementFinding = {
  field: keyof Requirement | "descriptionSpecificity" | "vagueLanguage";
  message: string;
  severity: "info" | "warning" | "critical";
};

export type Requirement = {
  id: string;
  title: string;
  description: string;
  type: RequirementType;
  priority: RequirementPriority;
  userStory: string;
  acceptanceCriteria: string;
  inputs: string;
  outputs: string;
  dependencies: string;
  edgeCases: string;
  errorStates: string;
  notes: string;
  qualityScore: number;
  createdAt: string;
  updatedAt: string;
};

export type Project = {
  id: string;
  applicationName: string;
  createdAt: string;
  updatedAt: string;
  version: string;
  owner: string;
  status: ProjectStatus;
  projectType: ProjectType;
  category: ForgeCategory;
  purpose: string;
  targetUsers: string;
  problemSolved: string;
  desiredOutcome: string;
  notes: string;
  requirements: Requirement[];
};
