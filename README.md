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

## Project Notes

See `CHANGELOG.md` for the running history of changes.
