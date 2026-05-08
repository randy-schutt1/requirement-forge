"use client";

import { AppShell } from "@/components/app-shell";
import { ExportCenter } from "@/features/requirements/export-center";

export default function ExportPage() {
  return (
    <AppShell>
      <ExportCenter />
    </AppShell>
  );
}
