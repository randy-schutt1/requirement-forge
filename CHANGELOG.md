# Requirement Forge Changelog

All notable changes to the Requirement Forge project will be tracked here.

## 2026-05-08

### Added: Project Documentation

- Added the original requirements source document:
  - `Requirement Forge — AI + Voice Requirements Builder App.docx`
- Added Foundation MVP design document:
  - `requirements-forge-foundation-mvp-design.md`
- Added Foundation MVP implementation plan:
  - `requirements-forge-foundation mvp.md`
- Added Section 2 AI Assistant design document:
  - `requirements-forge-ai-assistant-section-2-design.md`
- Added Section 2 AI Assistant implementation plan:
  - `requirements-forge-ai-assistant-section-2-plan.md`

### Added: Section 1 Foundation MVP

- Created a Next.js, TypeScript, and Tailwind CSS application scaffold.
- Added a professional SaaS-style app shell with responsive navigation.
- Added Dashboard page with:
  - total projects
  - draft projects
  - ready-for-build projects
  - average requirement quality score
  - recent projects
  - Forge/category breakdown
  - quick actions
- Added New Project intake page.
- Added Projects page with search and filters.
- Added Requirement Builder page.
- Added deterministic requirement quality scoring.
- Added missing-information feedback for requirements.
- Added localStorage persistence for projects and requirements.
- Added AI Review page using deterministic local findings.
- Added Voice Notes preview page for the future voice section.
- Added Export Center with Markdown preview and copy-to-clipboard.
- Added Settings page with local data management.
- Added sample project data for realistic first-run experience.

### Added: Section 2 AI Assistant Layer

- Added backend API route:
  - `POST /api/ai/requirements-assist`
- Added server-only OpenAI API key handling through:
  - `OPENAI_API_KEY`
  - `OPENAI_MODEL`
- Added OpenAI Responses API integration through server-side `fetch`.
- Added default model fallback:
  - `gpt-5.2`
- Added deterministic local fallback responses when no API key is configured.
- Added supported AI assist modes:
  - improve requirement
  - ask clarifying questions
  - generate acceptance criteria
  - generate user stories
  - generate edge cases
  - generate PRD
  - generate developer prompt
  - generate test plan
  - score requirement quality
- Replaced the disabled Requirement Builder AI helper with a working AI Assistant panel.
- Added Project-Level AI Review panel on the AI Review page.

### Added: Tests

- Added tests for requirement quality scoring.
- Added tests for Markdown export generation.
- Added tests for localStorage parsing safety.
- Added tests for AI request validation.
- Added tests for AI fallback output.
- Added tests for AI prompt construction.
- Added tests for OpenAI response extraction and JSON normalization.
- Added tests for the AI requirements-assist API route.

### Verified

- `npm test` passed with 20 tests.
- `npm run build` completed successfully.
- Browser QA verified:
  - Dashboard rendering
  - New Project flow
  - Requirement creation
  - localStorage persistence after refresh
  - Export Center rendering
  - AI fallback response on Requirement Builder
  - AI fallback response on AI Review
  - Settings page rendering
  - Mobile layout at 375px
- Navigation click issue was debugged and resolved by clearing stale `.next` build artifacts and restarting the dev server.

### Known Limitations

- Voice recording and transcription are not implemented yet.
- Voice-to-Requirement is not implemented yet.
- No database or authentication yet.
- Data is browser-local through localStorage.
- PDF, DOCX, and JSON exports are not implemented yet.
- AI uses fallback output unless `OPENAI_API_KEY` is configured.
- Anthropic provider support is not implemented yet.
- The folder is not currently initialized as a git repository.

### Next Planned Section

- Section 3: Voice Layer
  - browser speech recognition
  - reusable microphone controls
  - transcript insertion into major text areas
  - functional Voice Notes page
  - first-pass Voice-to-Requirement workflow using the AI assistant route

