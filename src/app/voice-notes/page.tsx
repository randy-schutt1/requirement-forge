"use client";

import { Mic, WandSparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function VoiceNotesPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            Voice Notes
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            Voice-to-Requirement preview
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Section 3 adds recording and transcription. This page reserves the
            workflow so the product shape is already clear.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="h-5 w-5 text-accent" aria-hidden="true" />
              Natural speech capture
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 md:grid-cols-3">
              {[
                "Speak a rough idea",
                "Clean the transcript",
                "Generate structured requirements",
              ].map((step, index) => (
                <div key={step} className="rounded-md border border-border p-4">
                  <p className="text-sm font-bold">Step {index + 1}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{step}</p>
                </div>
              ))}
            </div>
            <Button disabled>
              <WandSparkles className="h-4 w-4" aria-hidden="true" />
              New Voice Note
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
