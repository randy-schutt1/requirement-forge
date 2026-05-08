"use client";

import { useMemo, useState } from "react";
import { Check, Clipboard, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import {
  EXPORT_KINDS,
  generateExport,
  generateExportFileName,
  generateStructuredJsonExport,
  type ExportFormat,
  type ExportKind,
} from "./exports";
import { useRequirementStore } from "./store";

export function ExportCenter() {
  const { selectedProject } = useRequirementStore();
  const [kind, setKind] = useState<ExportKind>("Developer Build Prompt");
  const [format, setFormat] = useState<ExportFormat>("markdown");
  const [status, setStatus] = useState("");
  const exportContent = useMemo(
    () =>
      selectedProject
        ? format === "json"
          ? generateStructuredJsonExport(selectedProject, { exportKind: kind })
          : generateExport(selectedProject, kind)
        : "",
    [format, kind, selectedProject],
  );
  const fileName = useMemo(
    () =>
      selectedProject
        ? generateExportFileName(selectedProject, kind, format)
        : `requirement-forge-export.${format === "json" ? "json" : "md"}`,
    [format, kind, selectedProject],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(exportContent);
      setStatus("Copied to clipboard.");
    } catch {
      setStatus("Clipboard copy failed. Select and copy the preview manually.");
    }
  }

  function download() {
    if (!selectedProject) return;

    const blob = new Blob([exportContent], {
      type: format === "json" ? "application/json" : "text/markdown",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
    setStatus(`Downloaded ${fileName}.`);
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
          Create Markdown prompts or structured JSON files from the selected
          local project.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Export Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="exportKind">Export type</Label>
              <Select
                id="exportKind"
                value={kind}
                onChange={(event) => setKind(event.target.value as ExportKind)}
              >
                {EXPORT_KINDS.map((exportKind) => (
                  <option key={exportKind}>{exportKind}</option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="exportFormat">Format</Label>
              <Select
                id="exportFormat"
                value={format}
                onChange={(event) =>
                  setFormat(event.target.value as ExportFormat)
                }
              >
                <option value="markdown">Markdown</option>
                <option value="json">Structured JSON</option>
              </Select>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={copy} disabled={!selectedProject}>
              {status === "Copied to clipboard." ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Clipboard className="h-4 w-4" aria-hidden="true" />
              )}
              Copy {format === "json" ? "JSON" : "Markdown"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={download}
              disabled={!selectedProject}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download {format === "json" ? "JSON" : "Markdown"}
            </Button>
          </div>
          {status && <p className="text-sm font-semibold text-muted-foreground">{status}</p>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            {format === "json" ? "Structured JSON Preview" : "Markdown Preview"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedProject ? (
            <pre className="max-h-[620px] overflow-auto rounded-md border border-border bg-slate-950 p-4 text-sm leading-6 text-slate-50">
              {exportContent}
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
