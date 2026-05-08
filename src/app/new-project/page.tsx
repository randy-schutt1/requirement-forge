"use client";

import { useRouter } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { ProjectForm } from "@/features/requirements/forms";
import { useRequirementStore } from "@/features/requirements/store";

export default function NewProjectPage() {
  const router = useRouter();
  const { createProject } = useRequirementStore();

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            New Project
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            Start with clear context
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Save the draft, then continue into the requirement builder.
          </p>
        </div>
        <ProjectForm
          submitLabel="Save Draft and Continue"
          onSubmit={(values) => {
            createProject(values);
            router.push("/requirements");
          }}
        />
      </div>
    </AppShell>
  );
}
