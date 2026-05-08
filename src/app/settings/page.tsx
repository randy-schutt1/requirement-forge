"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiStatus } from "@/features/ai/status";
import { useRequirementStore } from "@/features/requirements/store";

export default function SettingsPage() {
  const { clearAllProjects } = useRequirementStore();
  const [confirming, setConfirming] = useState(false);
  const [aiStatus, setAiStatus] = useState<AiStatus | null>(null);

  useEffect(() => {
    let active = true;

    async function loadStatus() {
      try {
        const result = await fetch("/api/ai/status");
        if (!result.ok) return;
        const json = (await result.json()) as AiStatus;
        if (active) setAiStatus(json);
      } catch {
        if (active) setAiStatus(null);
      }
    }

    loadStatus();
    return () => {
      active = false;
    };
  }, []);

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            Settings
          </p>
          <h1 className="text-3xl font-bold tracking-tight">Local settings</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Manage local MVP data and preview future AI provider settings.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Local Data</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Projects are stored in this browser using localStorage.
            </p>
            {confirming ? (
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="danger"
                  onClick={() => {
                    clearAllProjects();
                    setConfirming(false);
                  }}
                >
                  Confirm Clear Data
                </Button>
                <Button variant="outline" onClick={() => setConfirming(false)}>
                  Cancel
                </Button>
              </div>
            ) : (
              <Button variant="outline" onClick={() => setConfirming(true)}>
                Clear Local Project Data
              </Button>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>AI Provider</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {aiStatus ? (
              <div className="flex flex-wrap gap-2">
                <Badge tone={aiStatus.fallbackActive ? "amber" : "green"}>
                  {aiStatus.fallbackActive
                    ? "Local fallback active"
                    : `${aiStatus.provider} configured`}
                </Badge>
                <Badge tone="gray">{aiStatus.model}</Badge>
              </div>
            ) : (
              <Badge tone="gray">Checking AI status</Badge>
            )}
            <p className="text-sm leading-6 text-muted-foreground">
              API keys stay server-only in environment variables and are never
              returned to the browser. Add `OPENROUTER_API_KEY` to `.env.local`,
              optionally set `OPENROUTER_MODEL`, then restart the dev server.
            </p>
            <pre className="overflow-auto rounded-md border border-border bg-slate-950 p-4 text-sm leading-6 text-slate-50">
{`OPENROUTER_API_KEY=your_key_here
OPENROUTER_MODEL=openrouter/auto`}
            </pre>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
