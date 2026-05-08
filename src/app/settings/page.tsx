"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRequirementStore } from "@/features/requirements/store";

export default function SettingsPage() {
  const { clearAllProjects } = useRequirementStore();
  const [confirming, setConfirming] = useState(false);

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
          <CardContent>
            <p className="text-sm leading-6 text-muted-foreground">
              OpenAI or Anthropic API configuration arrives in Section 2. API
              keys will be stored as environment variables, never in frontend
              code.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
