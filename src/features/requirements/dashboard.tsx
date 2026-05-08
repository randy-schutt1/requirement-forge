"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DASHBOARD_QUICK_ACTIONS, FORGE_CATEGORIES } from "./constants";
import { getAverageRequirementScore } from "./score";
import { useRequirementStore } from "./store";

export function Dashboard() {
  const { projects, selectProject } = useRequirementStore();
  const allRequirements = projects.flatMap((project) => project.requirements);
  const averageScore = getAverageRequirementScore(allRequirements);
  const draftProjects = projects.filter((project) =>
    ["Idea", "Drafting", "Requirements Review"].includes(project.status),
  ).length;
  const readyProjects = projects.filter(
    (project) => project.status === "Ready for Build",
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            Foundation MVP
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            Requirements command center
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Shape rough ideas into project briefs, build-ready requirements, and
            exportable developer prompts.
          </p>
        </div>
        <Button asChild>
          <Link href="/new-project">New Project</Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Metric label="Total projects" value={projects.length} />
        <Metric label="Draft projects" value={draftProjects} />
        <Metric label="Ready for build" value={readyProjects} />
        <Metric label="Average quality" value={`${averageScore}%`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Recent Projects</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {projects.slice(0, 5).map((project) => (
              <Link
                key={project.id}
                href="/requirements"
                onClick={() => selectProject(project.id)}
                className="flex items-center justify-between rounded-md border border-border p-4 transition hover:border-primary/40 hover:bg-muted/40"
              >
                <span>
                  <span className="block font-semibold">{project.applicationName}</span>
                  <span className="block text-sm text-muted-foreground">
                    {project.projectType} · {project.category}
                  </span>
                </span>
                <span className="flex items-center gap-3">
                  <Badge tone={project.status === "Ready for Build" ? "green" : "blue"}>
                    {project.status}
                  </Badge>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </span>
              </Link>
            ))}
            {projects.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No projects yet. Start with a new project intake.
              </p>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {DASHBOARD_QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <Button key={action.href} asChild variant="outline" className="w-full justify-start">
                    <Link href={action.href}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {action.label}
                    </Link>
                  </Button>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Projects by Forge</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {FORGE_CATEGORIES.map((category) => {
                const count = projects.filter(
                  (project) => project.category === category,
                ).length;
                return (
                  <div key={category} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{category}</span>
                    <span className="font-semibold">{count}</span>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-sm font-semibold text-muted-foreground">{label}</p>
        <p className="mt-2 text-3xl font-bold">{value}</p>
      </CardContent>
    </Card>
  );
}
