"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FORGE_CATEGORIES, PROJECT_STATUSES } from "@/features/requirements/constants";
import { getAverageRequirementScore } from "@/features/requirements/score";
import { useRequirementStore } from "@/features/requirements/store";

export default function ProjectsPage() {
  const { projects, selectProject } = useRequirementStore();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(
    () =>
      projects.filter((project) => {
        const matchesQuery = project.applicationName
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesStatus = status === "All" || project.status === status;
        const matchesCategory = category === "All" || project.category === category;
        return matchesQuery && matchesStatus && matchesCategory;
      }),
    [category, projects, query, status],
  );

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-accent">
              Projects
            </p>
            <h1 className="text-3xl font-bold tracking-tight">
              Local project library
            </h1>
          </div>
          <Button asChild>
            <Link href="/new-project">New Project</Link>
          </Button>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <Input
            placeholder="Search projects"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>All</option>
            {PROJECT_STATUSES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
          <Select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option>All</option>
            {FORGE_CATEGORIES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
        </div>

        <div className="grid gap-4">
          {filtered.map((project) => (
            <Card key={project.id}>
              <CardContent className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center">
                <div>
                  <h2 className="text-lg font-bold">{project.applicationName}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {project.projectType} · {project.category} · Updated{" "}
                    {new Date(project.updatedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="blue">{project.status}</Badge>
                  <Badge tone="teal">
                    {getAverageRequirementScore(project.requirements)}% quality
                  </Badge>
                  <Button asChild variant="outline" size="sm">
                    <Link
                      href="/requirements"
                      onClick={() => selectProject(project.id)}
                    >
                      Open
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          {filtered.length === 0 && (
            <Card>
              <CardContent className="p-5 text-sm text-muted-foreground">
                No projects match the current filters.
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  );
}
