# Requirement Forge AI Assistant Section 2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a backend AI requirements-assist route and working frontend AI panels without exposing API keys in the browser.

**Architecture:** Keep AI behavior in focused modules under `src/features/ai`. The API route validates requests, builds a structured prompt, calls OpenAI only when `OPENAI_API_KEY` is set, and otherwise returns deterministic fallback output. The UI calls the route from client components and renders structured results.

**Tech Stack:** Next.js Route Handlers, TypeScript, Vitest, OpenAI Responses API via server-side `fetch`, existing Tailwind/shadcn-style components.

---

## Task 1: AI Types, Validation, Fallback, Prompt Builder

**Files:**
- Create: `src/features/ai/types.ts`
- Create: `src/features/ai/validation.ts`
- Create: `src/features/ai/fallback.ts`
- Create: `src/features/ai/prompts.ts`
- Create: `src/features/ai/openai.ts`
- Create: `src/features/ai/__tests__/validation.test.ts`
- Create: `src/features/ai/__tests__/fallback.test.ts`
- Create: `src/features/ai/__tests__/prompts.test.ts`
- Create: `src/features/ai/__tests__/openai.test.ts`

Steps:

- [ ] Write tests for validation, fallback, prompt building, and OpenAI response extraction.
- [ ] Run targeted tests and confirm they fail because modules do not exist.
- [ ] Implement AI types and validation.
- [ ] Implement deterministic fallback responses for each assist mode.
- [ ] Implement prompt builder with JSON-only output instructions.
- [ ] Implement OpenAI response extraction helper.
- [ ] Run targeted tests and confirm they pass.

## Task 2: Backend API Route

**Files:**
- Create: `src/app/api/ai/requirements-assist/route.ts`
- Create: `src/app/api/ai/requirements-assist/route.test.ts`

Steps:

- [ ] Write route tests for valid fallback response and invalid request response.
- [ ] Run route tests and confirm failure before implementation.
- [ ] Implement `POST /api/ai/requirements-assist`.
- [ ] Return fallback when `OPENAI_API_KEY` is missing or OpenAI fails.
- [ ] Run route tests and confirm they pass.

## Task 3: Frontend AI Assistant Panel

**Files:**
- Create: `src/features/ai/ai-assistant-panel.tsx`
- Modify: `src/app/requirements/page.tsx`
- Modify: `src/features/requirements/review.tsx`

Steps:

- [ ] Build reusable `AiAssistantPanel` client component.
- [ ] Replace disabled Requirement Builder AI helper with the working panel.
- [ ] Add AI Review generation action to the AI Review page.
- [ ] Confirm missing project and empty input states are handled.

## Task 4: Verification

Steps:

- [ ] Run `npm test`.
- [ ] Run `npm run build`.
- [ ] Browser-test `/requirements` AI helper with no API key and confirm fallback output renders.
- [ ] Browser-test `/ai-review` AI action with no API key and confirm fallback output renders.
- [ ] Confirm API key is not referenced by frontend code.

