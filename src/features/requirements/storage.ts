import { sampleProjects } from "./sample-data";
import type { Project } from "./types";

export const STORAGE_KEY = "requirement-forge-projects";

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== "object") return false;
  const project = value as Partial<Project>;

  return Boolean(
    project.id &&
      project.applicationName &&
      project.createdAt &&
      project.updatedAt &&
      project.version &&
      project.owner &&
      project.status &&
      project.projectType &&
      project.category &&
      Array.isArray(project.requirements),
  );
}

export function parseStoredProjects(raw: string | null): Project[] {
  if (!raw) return sampleProjects;

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isProject)) {
      return sampleProjects;
    }
    return parsed;
  } catch {
    return sampleProjects;
  }
}

export function loadProjects(): Project[] {
  if (typeof window === "undefined") return sampleProjects;
  return parseStoredProjects(window.localStorage.getItem(STORAGE_KEY));
}

export function saveProjects(projects: Project[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function clearProjects(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
