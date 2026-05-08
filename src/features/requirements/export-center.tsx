"use client";

import { useMemo, useState } from "react";
import { Clipboard, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { EXPORT_KINDS, generateExport, type ExportKind } from "./exports";
import { useRequirementStore } from "./store";

export function ExportCenter() {
  const { selectedProject } = useRequirementStore();
  const [kind, setKind] = useState<ExportKind>("Developer Build Prompt");
  const [status, setStatus] = useState("");
  const markdown = useMemo(
    () => (selectedProject ? generateExport(selectedProject, kind) : ""),
    [kind, selectedProject],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(markdown);
      setStatus("Copied to clipboard.");
    } catch {
      setStatus("Clipboard copy failed. Select and copy the Markdown manually.");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">
          Export Center
        </p>
        <h1 className="text-3xl font-bold tracking-tight">
          Generate build-ready outputs
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Section 1 supports Markdown preview and copy-to-clipboard.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Export Type</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select
            value={kind}
            onChange={(event) => setKind(event.target.value as ExportKind)}
          >
            {EXPORT_KINDS.map((exportKind) => (
              <option key={exportKind}>{exportKind}</option>
            ))}
          </Select>
          <Button onClick={copy} disabled={!selectedProject}>
            {status === "Copied to clipboard." ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Clipboard className="h-4 w-4" aria-hidden="true" />
            )}
            Copy Markdown
          </Button>
          {status && <p className="text-sm font-semibold text-muted-foreground">{status}</p>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Markdown Preview</CardTitle>
        </CardHeader>
        <CardContent>
          {selectedProject ? (
            <pre className="max-h-[620px] overflow-auto rounded-md border border-border bg-slate-950 p-4 text-sm leading-6 text-slate-50">
              {markdown}
            </pre>
          ) : (
            <p className="text-sm text-muted-foreground">
              Select or create a project before generating exports.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
