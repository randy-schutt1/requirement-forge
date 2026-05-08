# Requirement Forge

Requirement Forge is a local-first requirements builder for turning rough app, website, dashboard, automation, AI agent, or workflow ideas into clearer build-ready requirements.

## Current Sections

- Section 1: Foundation MVP
  - Dashboard
  - Project intake
  - Projects list
  - Requirement builder
  - Deterministic quality scoring
  - Markdown export center
  - Local storage persistence
- Section 2: AI Assistant Layer
  - Backend requirements-assist API route
  - OpenAI Responses API integration
  - Local fallback responses when no API key is configured
  - AI Assistant panel
  - Project-Level AI Review panel
- Section 3: Voice Layer
  - Browser speech recognition through the Web Speech API
  - Reusable microphone control
  - Transcript insertion into project and requirement text areas
  - Functional Voice Notes workspace
  - First-pass voice-to-requirement workflow using the existing AI route
- Section 4: Structured Export Layer
  - Markdown and structured JSON export formats
  - Export metadata and project quality summary
  - Copy and browser download actions
- Section 5: Requirement Editing Workflow
  - Edit saved requirements
  - Duplicate existing requirements
  - Expand requirement detail fields
  - Deterministic rescoring after edits
- Section 6: AI Key Setup and Assistant Polish
  - Backend AI configuration status endpoint
  - Settings guidance for OpenRouter `.env.local`
  - Assistant status badges
  - Assistant output handoff into requirement drafts
- Section 7: Requirement Review Polish
  - Project readiness summary
  - Finding severity filters
  - Review-to-edit navigation
  - Deterministic weak-requirement analysis

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Optional OpenRouter Setup

Create `.env.local` and add:

```bash
OPENROUTER_API_KEY=your_key_here
OPENROUTER_MODEL=openrouter/auto
```

If no API key is configured, the app uses deterministic local fallback responses.
The Settings page shows whether the backend is currently using OpenRouter or local fallback mode.

## Voice Notes

Voice capture uses browser-provided speech recognition when available. Unsupported browsers still allow typed transcripts, local draft editing, AI fallback generation, and saving voice-captured ideas as requirements.

## Exports

The Export Center can generate Markdown prompts and structured JSON files from the selected local project. JSON exports include project metadata, quality summary, and the full requirement list.

## Project Notes

See `CHANGELOG.md` for the running history of changes.
