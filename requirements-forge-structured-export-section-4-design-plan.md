# Requirement Forge Section 4 Structured Export Design/Plan

**Goal:** Expand the Export Center from Markdown-only previews into a local-first structured export workspace that can produce Markdown or JSON outputs with useful metadata.

**Architecture:** Keep export logic inside `src/features/requirements/exports.ts` so exports remain deterministic and testable. Add a normalized JSON export shape that includes project metadata, quality summary, requirements, and generated-at timestamp. Update the Export Center UI to choose Markdown or JSON, preview the selected output, copy it, and download it from the browser without adding server storage or document-generation dependencies.

**Constraints:** Do not add database, auth, PDF, or DOCX export yet. JSON export must be generated entirely from the selected local project. Markdown export behavior should remain backward compatible with existing tests and copy flows.

## Implementation Tasks

1. **Structured export helpers**
   - Add `ExportFormat`, metadata helpers, project quality summary, JSON export shape, and JSON serialization to `src/features/requirements/exports.ts`.
   - Preserve existing Markdown export functions and `generateExport(project, kind)`.
   - Add tests for JSON metadata, requirement count, quality summary, and stable pretty-printed output.

2. **Export Center UI**
   - Add format selection for Markdown and JSON.
   - Rename copy action dynamically based on format.
   - Add browser download support using a generated `Blob`.
   - Update preview heading and code styling to reflect the active format.

3. **Documentation and verification**
   - Update `README.md` and `CHANGELOG.md`.
   - Run `npm test` and `npm run build`.
   - Open `/export` in the in-app browser for inspection.
