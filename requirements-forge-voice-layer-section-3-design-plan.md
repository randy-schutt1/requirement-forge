# Requirement Forge Section 3 Voice Layer Design/Plan

**Goal:** Make the existing Voice Notes preview and text-field microphone affordances functional while keeping Requirement Forge local-first and reusing the Section 2 AI assistant route for first-pass voice-to-requirement help.

**Architecture:** Add a small browser speech-recognition layer under `src/features/voice` that isolates Web Speech API compatibility, transcript merging, and reusable microphone UI. Requirement and project text areas will receive transcripts through a shared `VoiceTextarea` wrapper. The Voice Notes page will manage a local transcript draft, call `/api/ai/requirements-assist`, and let the user save the captured idea as a requirement in the currently selected project.

**Constraints:** No database, auth, PDF, DOCX, or external transcription service. Speech recognition runs only in browsers that expose `SpeechRecognition` or `webkitSpeechRecognition`; unsupported browsers get a clear local message and manual text entry still works.

## Implementation Tasks

1. **Voice utilities and tests**
   - Create `src/features/voice/transcript.ts` with pure helpers for appending transcript text and building voice-assist prompt context.
   - Add tests in `src/features/voice/__tests__/transcript.test.ts`.

2. **Reusable microphone control**
   - Create `src/features/voice/use-speech-recognition.ts` as a client hook around the Web Speech API.
   - Create `src/features/voice/microphone-control.tsx` for start/stop UI, browser support messages, interim transcript display, and transcript insertion callbacks.

3. **Textarea integration**
   - Replace disabled Section 3 voice buttons in `src/features/requirements/forms.tsx` with a reusable `VoiceTextarea` wrapper.
   - Wire transcript insertion into project intake text areas and major requirement text areas.

4. **Functional Voice Notes page**
   - Replace the placeholder page with a transcript workspace.
   - Include microphone capture, editable transcript, selected project context, AI improvement using the existing backend route, response display, and a "Save as Requirement" action.

5. **Docs, changelog, verification**
   - Update `README.md` and `CHANGELOG.md`.
   - Run `npm test` and `npm run build`.
   - Start/open the app at `/voice-notes` in the in-app browser for review.
