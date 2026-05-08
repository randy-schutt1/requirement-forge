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

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Optional AI Setup

Create `.env.local` and add:

```bash
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-5.2
```

If no API key is configured, the app uses deterministic local fallback responses.

## Voice Notes

Voice capture uses browser-provided speech recognition when available. Unsupported browsers still allow typed transcripts, local draft editing, AI fallback generation, and saving voice-captured ideas as requirements.

## Project Notes

See `CHANGELOG.md` for the running history of changes.
