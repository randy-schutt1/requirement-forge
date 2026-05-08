# Requirement Forge Section 2 Design: AI Assistant Layer

Date: 2026-05-08
Scope: Section 2, AI assistant API and UI integration

## Purpose

Section 2 adds the first real AI-assisted requirements workflow to Requirement Forge while keeping the app local-first. The goal is to let the user send project and requirement context to a backend API route, receive structured assistance, and use that output to improve requirements, generate acceptance criteria, create user stories, find edge cases, generate PRD/developer prompt content, and score requirement quality.

## Recommended Approach

Build a server-side Next.js route at `POST /api/ai/requirements-assist`.

The frontend will never see an API key. The route reads `OPENAI_API_KEY` from environment variables. If no key is configured, the route returns deterministic local fallback output with `usedFallback: true`, so the UI remains demoable and testable without spending API credits.

Use the OpenAI Responses API through `fetch` instead of adding an SDK dependency in this section. The current OpenAI docs show the Responses API as the recommended text-generation path for new projects, with `model` and `input` fields and response text available as output text.

Default model: `gpt-5.2`, configurable with `OPENAI_MODEL`.

## Assist Modes

Section 2 supports:

- `improve_requirement`
- `ask_clarifying_questions`
- `generate_acceptance_criteria`
- `generate_user_stories`
- `generate_edge_cases`
- `generate_prd`
- `generate_developer_prompt`
- `generate_test_plan`
- `score_requirement_quality`

## API Contract

Request:

```ts
type RequirementsAssistRequest = {
  projectName: string;
  projectType: string;
  category: string;
  section: string;
  userInput: string;
  assistMode: AssistMode;
  projectContext?: string;
};
```

Response:

```ts
type RequirementsAssistResponse = {
  summary: string;
  output: string;
  questions: string[];
  qualityScore: number | null;
  missingItems: string[];
  usedFallback: boolean;
};
```

## UI Changes

Replace the disabled AI helper sidebar on the Requirement Builder page with a working AI Assistant panel:

- Assist mode selector
- Context textarea prefilled from selected project and requirements
- Run AI Assist button
- Loading state
- Error state
- Output panel with summary, output, questions, missing items, quality score, and fallback notice

Update the AI Review page with a project-level AI Review action:

- Generate AI Review button
- Uses `score_requirement_quality` mode
- Shows AI output beside deterministic findings

## Error Handling

Handle:

- Empty user input
- Missing selected project
- API route validation failures
- Missing API key fallback
- OpenAI request failures with fallback
- Malformed model JSON output

The route should always return a valid `RequirementsAssistResponse` unless the request body is invalid.

## Testing

Add tests for:

- Request validation accepts valid payloads.
- Request validation rejects missing fields.
- Fallback output changes by assist mode.
- OpenAI response extraction handles `output_text` and nested message content.
- Prompt builder includes project context, assist mode, and JSON response instructions.

No live OpenAI calls should run in tests.

## Out Of Scope

- Voice transcription
- Streaming responses
- Applying AI output directly into form fields
- Anthropic provider support
- Prompt history
- Database storage for AI conversations
- User accounts

