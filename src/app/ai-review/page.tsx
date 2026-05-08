"use client";

import { AppShell } from "@/components/app-shell";
import { AiReviewPanel } from "@/features/requirements/review";

export default function AiReviewPage() {
  return (
    <AppShell>
      <AiReviewPanel />
    </AppShell>
  );
}
