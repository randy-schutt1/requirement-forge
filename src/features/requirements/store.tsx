"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { loadProjects, saveProjects, clearProjects } from "./storage";
import { scoreRequirement } from "./score";
import type { Project, Requirement } from "./types";

type ProjectInput = Omit<Project, "id" | "createdAt" | "updatedAt" | "requirements">;
type RequirementInput = Omit<
  Requirement,
  "id" | "createdAt" | "updatedAt" | "qualityScore"
>;

type RequirementStore = {
  projects: Project[];
  selectedProjectId: string | null;
  selectedProject: Project | null;
  createProject: (input: ProjectInput) => Project;
  updateProject: (projectId: string, input: Partial<ProjectInput>) => void;
  deleteProject: (projectId: string) => void;
  selectProject: (projectId: string) => void;
  addRequirement: (projectId: string, input: RequirementInput) => Requirement;
  updateRequirement: (
    projectId: string,
    requirementId: string,
    input: Partial<RequirementInput>,
  ) => void;
  deleteRequirement: (projectId: string, requirementId: string) => void;
  clearAllProjects: () => void;
};

const RequirementContext = createContext<RequirementStore | null>(null);

function makeId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function RequirementProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadedProjects = loadProjects();
    setProjects(loadedProjects);
    setSelectedProjectId(loadedProjects[0]?.id ?? null);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveProjects(projects);
  }, [loaded, projects]);

  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedProjectId) ?? null,
    [projects, selectedProjectId],
  );

  const createProject = useCallback((input: ProjectInput) => {
    const now = new Date().toISOString();
    const project: Project = {
      ...input,
      id: makeId("project"),
      createdAt: now,
      updatedAt: now,
      requirements: [],
    };
    setProjects((current) => [project, ...current]);
    setSelectedProjectId(project.id);
    return project;
  }, []);

  const updateProject = useCallback(
    (projectId: string, input: Partial<ProjectInput>) => {
      setProjects((current) =>
        current.map((project) =>
          project.id === projectId
            ? { ...project, ...input, updatedAt: new Date().toISOString() }
            : project,
        ),
      );
    },
    [],
  );

  const deleteProject = useCallback((projectId: string) => {
    setProjects((current) => {
      const next = current.filter((project) => project.id !== projectId);
      setSelectedProjectId((selected) =>
        selected === projectId ? next[0]?.id ?? null : selected,
      );
      return next;
    });
  }, []);

  const addRequirement = useCallback(
    (projectId: string, input: RequirementInput) => {
      const now = new Date().toISOString();
      const draft: Requirement = {
        ...input,
        id: makeId("requirement"),
        qualityScore: 0,
        createdAt: now,
        updatedAt: now,
      };
      const requirement = {
        ...draft,
        qualityScore: scoreRequirement(draft).score,
      };

      setProjects((current) =>
        current.map((project) =>
          project.id === projectId
            ? {
                ...project,
                updatedAt: now,
                requirements: [requirement, ...project.requirements],
              }
            : project,
        ),
      );
      return requirement;
    },
    [],
  );

  const updateRequirement = useCallback(
    (
      projectId: string,
      requirementId: string,
      input: Partial<RequirementInput>,
    ) => {
      const now = new Date().toISOString();
      setProjects((current) =>
        current.map((project) =>
          project.id === projectId
            ? {
                ...project,
                updatedAt: now,
                requirements: project.requirements.map((requirement) => {
                  if (requirement.id !== requirementId) return requirement;
                  const updated = {
                    ...requirement,
                    ...input,
                    updatedAt: now,
                  };
                  return {
                    ...updated,
                    qualityScore: scoreRequirement(updated).score,
                  };
                }),
              }
            : project,
        ),
      );
    },
    [],
  );

  const deleteRequirement = useCallback(
    (projectId: string, requirementId: string) => {
      const now = new Date().toISOString();
      setProjects((current) =>
        current.map((project) =>
          project.id === projectId
            ? {
                ...project,
                updatedAt: now,
                requirements: project.requirements.filter(
                  (requirement) => requirement.id !== requirementId,
                ),
              }
            : project,
        ),
      );
    },
    [],
  );

  const clearAllProjects = useCallback(() => {
    clearProjects();
    setProjects([]);
    setSelectedProjectId(null);
  }, []);

  const value = useMemo(
    () => ({
      projects,
      selectedProjectId,
      selectedProject,
      createProject,
      updateProject,
      deleteProject,
      selectProject: setSelectedProjectId,
      addRequirement,
      updateRequirement,
      deleteRequirement,
      clearAllProjects,
    }),
    [
      projects,
      selectedProjectId,
      selectedProject,
      createProject,
      updateProject,
      deleteProject,
      addRequirement,
      updateRequirement,
      deleteRequirement,
      clearAllProjects,
    ],
  );

  return (
    <RequirementContext.Provider value={value}>
      {children}
    </RequirementContext.Provider>
  );
}

export function useRequirementStore() {
  const context = useContext(RequirementContext);
  if (!context) {
    throw new Error("useRequirementStore must be used inside RequirementProvider");
  }
  return context;
}
