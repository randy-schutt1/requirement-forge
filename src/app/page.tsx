"use client";

import { AppShell } from "@/components/app-shell";
import { Dashboard } from "@/features/requirements/dashboard";

export default function Page() {
  return (
    <AppShell>
      <Dashboard />
    </AppShell>
  );
}
