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

### Added: Section 3 Voice Layer

- Added Section 3 design/plan document:
  - `requirements-forge-voice-layer-section-3-design-plan.md`
- Added reusable browser speech recognition support through:
  - `src/features/voice/use-speech-recognition.ts`
  - `src/features/voice/microphone-control.tsx`
- Added transcript helpers for safe text insertion and voice-assist prompt construction.
- Replaced disabled microphone buttons in project intake and requirement builder text areas with working voice insertion controls.
- Rebuilt Voice Notes as a functional local-first workspace with:
  - editable transcript capture
  - selected project context
  - voice-to-requirement assist using `POST /api/ai/requirements-assist`
  - local fallback support when no API key is configured
  - save-as-requirement action for the selected project

### Added: Section 4 Structured Export Layer

- Added Section 4 design/plan document:
  - `requirements-forge-structured-export-section-4-design-plan.md`
- Added structured JSON exports with:
  - export metadata
  - schema version
  - selected export kind
  - generated timestamp
  - project details
  - requirement quality summary
  - full requirement records
- Added safe export filename generation.
- Updated Export Center with:
  - Markdown/Structured JSON format selection
  - format-specific copy action
  - browser download action
  - JSON preview mode

### Added: Section 5 Requirement Editing Workflow

- Added Section 5 design/plan document:
  - `requirements-forge-requirement-editing-section-5-design-plan.md`
- Added requirement draft helpers for editing and duplication.
- Extended Requirement Form so it can be reused for add and edit flows.
- Added Requirement Builder actions for:
  - viewing full requirement details
  - editing saved requirements
  - duplicating requirements
  - deleting requirements
- Kept deterministic quality rescoring through the existing local store update path.

### Added: Section 6 AI Key Setup and Assistant Polish

- Added Section 6 design/plan document:
  - `requirements-forge-ai-key-setup-section-6-design-plan.md`
- Added backend AI status route:
  - `GET /api/ai/status`
- Added server-only AI configuration reporting for:
  - provider
  - configured state
  - active model
  - fallback mode
- Updated Settings with AI status badges and `.env.local` setup guidance.
- Added AI status badges to assistant panels.
- Added a Requirement Builder handoff that turns assistant output into an editable requirement draft.

### Added: Section 7 Requirement Review Polish

- Added Section 7 design/plan document:
  - `requirements-forge-review-polish-section-7-design-plan.md`
- Added deterministic review summary helpers for:
  - average quality score
  - readiness label
  - build-ready requirement count
  - weak requirement count
  - finding severity counts
- Updated AI Review with a readiness summary and progress bar.
- Added finding severity filters for all, critical, warning, and info findings.
- Added review-to-edit links from findings into Requirement Builder edit mode.

### Changed: OpenRouter-First AI Provider

- Updated AI provider configuration to prefer OpenRouter:
  - `OPENROUTER_API_KEY`
  - `OPENROUTER_MODEL`
- Added OpenRouter chat completions integration through:
  - `https://openrouter.ai/api/v1/chat/completions`
- Kept legacy OpenAI environment support as a secondary fallback.
- Updated Settings and assistant status badges to show the active provider.
- Updated README AI setup instructions for OpenRouter.

### Added: Tests

- Added tests for requirement quality scoring.
- Added tests for Markdown export generation.
- Added tests for localStorage parsing safety.
- Added tests for AI request validation.
- Added tests for AI fallback output.
- Added tests for AI prompt construction.
- Added tests for OpenAI response extraction and JSON normalization.
- Added tests for the AI requirements-assist API route.
- Added tests for voice transcript insertion and prompt construction.
- Improved voice capture error handling so blocked microphone permission shows a clear action message instead of the raw Web Speech API error code.
- Added tests for structured JSON export metadata, quality summary, and filenames.
- Added tests for requirement draft conversion and duplication.
- Added tests for AI status reporting and assistant-output draft creation.
- Added tests for review summary, weak requirements, and severity filtering.
- Added tests for OpenRouter response parsing, API calls, status reporting, and assist routing.

### Verified

- `npm test` passed with 38 tests.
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

- Browser voice recognition depends on Web Speech API support.
- No database or authentication yet.
- Data is browser-local through localStorage.
- PDF and DOCX exports are not implemented yet.
- AI uses fallback output unless `OPENAI_API_KEY` is configured.
- Anthropic provider support is not implemented yet.

### Next Planned Section

- Section 8: Project Selection and Navigation Polish
  - selected-project control
  - clearer empty states
  - smoother cross-page project workflows
