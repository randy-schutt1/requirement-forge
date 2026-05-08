# Requirement Forge Section 6 AI Key Setup and Assistant Polish Design/Plan

**Goal:** Make AI configuration understandable and make assistant output easier to reuse while keeping API keys server-only.

**Architecture:** Add a small backend status endpoint that reports whether `OPENAI_API_KEY` is configured and which model name the backend will use. Surface that status on Settings and in the assistant panel without ever returning the key. Extend the assistant panel with an optional "Use output" callback so the Requirement Builder can turn AI output into an editable requirement draft.

**Constraints:** Do not store API keys in localStorage or frontend state. Do not add auth, database, or provider management UI yet. If no API key is configured, the existing deterministic fallback remains the default.

## Implementation Tasks

1. **AI status endpoint**
   - Add `GET /api/ai/status`.
   - Return `{ provider: "OpenAI", configured: boolean, model: string, fallbackActive: boolean }`.
   - Add tests for configured and fallback states.

2. **Settings and assistant status UI**
   - Fetch AI status client-side on Settings.
   - Show whether the backend is using OpenAI or local fallback.
   - Include concise `.env.local` guidance for `OPENAI_API_KEY` and `OPENAI_MODEL`.
   - Show the same status badge in the AI Assistant panel.

3. **Assistant output handoff**
   - Add an optional `onUseOutput` prop to `AiAssistantPanel`.
   - Show a "Use Output" action after a response when a handler is supplied.
   - In Requirement Builder, convert assistant output into an editable requirement draft.

4. **Docs and verification**
   - Update `README.md` and `CHANGELOG.md`.
   - Run `npm test` and `npm run build`.
   - Open `/settings` and `/requirements` in the in-app browser for inspection.
