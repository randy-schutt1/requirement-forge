# Requirement Forge Foundation MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Section 1 local-first Requirement Forge MVP with project intake, requirement building, quality scoring, markdown exports, and developer prompt generation.

**Architecture:** Create a Next.js App Router application with focused feature modules under `src/features`. Persist project data in `localStorage` through a small storage adapter, keep scoring/export logic as pure functions, and compose screens from reusable layout and form components.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS, shadcn/ui-compatible component primitives, lucide-react, localStorage, Vitest or Node test runner for pure helper tests.

---

## File Structure

Create or modify these files during implementation:

- `package.json`: npm scripts and dependencies.
- `next.config.ts`: Next.js config.
- `tsconfig.json`: TypeScript config.
- `postcss.config.mjs`: Tailwind/PostCSS config.
- `tailwind.config.ts`: Tailwind content and theme settings.
- `src/app/globals.css`: global styles and design tokens.
- `src/app/layout.tsx`: app shell metadata and root layout.
- `src/app/page.tsx`: dashboard route.
- `src/app/new-project/page.tsx`: project intake route.
- `src/app/projects/page.tsx`: project list route.
- `src/app/requirements/page.tsx`: requirement builder route.
- `src/app/ai-review/page.tsx`: deterministic review route.
- `src/app/voice-notes/page.tsx`: future voice workflow route.
- `src/app/export/page.tsx`: export center route.
- `src/app/settings/page.tsx`: local settings route.
- `src/components/app-shell.tsx`: sidebar and main layout.
- `src/components/ui/*`: local shadcn-style primitives used by the app.
- `src/features/requirements/types.ts`: shared project and requirement types.
- `src/features/requirements/constants.ts`: status, type, category, and navigation constants.
- `src/features/requirements/sample-data.ts`: realistic starter data.
- `src/features/requirements/storage.ts`: localStorage read/write helpers.
- `src/features/requirements/score.ts`: pure quality scoring function.
- `src/features/requirements/exports.ts`: pure markdown and developer prompt generators.
- `src/features/requirements/store.tsx`: React context/store for local project state.
- `src/features/requirements/forms.tsx`: project and requirement form components.
- `src/features/requirements/dashboard.tsx`: dashboard widgets.
- `src/features/requirements/review.tsx`: deterministic review helpers and view components.
- `src/features/requirements/export-center.tsx`: export UI and copy behavior.
- `src/features/requirements/__tests__/score.test.ts`: scoring tests.
- `src/features/requirements/__tests__/exports.test.ts`: export generation tests.
- `src/features/requirements/__tests__/storage.test.ts`: storage parsing tests.

## Task 1: Scaffold Next.js App

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.mjs`
- Create: `tailwind.config.ts`
- Create: `src/app/globals.css`
- Create: `src/app/layout.tsx`

- [ ] **Step 1: Create the package manifest**

Create `package.json` with:

```json
{
  "name": "requirement-forge",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run"
  },
  "dependencies": {
    "@radix-ui/react-label": "^2.1.0",
    "@radix-ui/react-select": "^2.1.2",
    "@radix-ui/react-slot": "^1.1.0",
    "@radix-ui/react-tabs": "^1.1.1",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "lucide-react": "^0.468.0",
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "tailwind-merge": "^2.5.4"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@types/node": "^22.10.2",
    "@types/react": "^19.0.1",
    "@types/react-dom": "^19.0.2",
    "eslint": "^9.16.0",
    "eslint-config-next": "^15.0.0",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.16",
    "typescript": "^5.7.2",
    "vitest": "^2.1.8"
  }
}
```

- [ ] **Step 2: Add TypeScript and Next config**

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

Create `next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;
```

- [ ] **Step 3: Add Tailwind config**

Create `postcss.config.mjs`:

```js
const config = {
  plugins: {
    tailwindcss: {},
  },
};

export default config;
```

Create `tailwind.config.ts`:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/features/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
      },
      borderRadius: {
        lg: "8px",
        md: "6px",
        sm: "4px",
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 4: Add global styles and root layout**

Create `src/app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: 210 20% 98%;
  --foreground: 218 32% 12%;
  --muted: 215 20% 93%;
  --muted-foreground: 215 13% 42%;
  --border: 214 18% 84%;
  --primary: 217 68% 28%;
  --primary-foreground: 0 0% 100%;
  --accent: 187 64% 35%;
  --accent-foreground: 0 0% 100%;
}

* {
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background: hsl(var(--background));
  color: hsl(var(--foreground));
  font-family: Arial, Helvetica, sans-serif;
}

button,
input,
textarea,
select {
  font: inherit;
}
```

Create `src/app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Requirement Forge",
  description: "Create clear build-ready requirements before development begins.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 5: Install dependencies**

Run: `npm install`

Expected: dependencies install and `package-lock.json` is created.

- [ ] **Step 6: Verify scaffold builds enough to typecheck**

Run: `npm run build`

Expected initially: build may fail because there is no `src/app/page.tsx`. Continue to Task 2.

## Task 2: Add Shared Types, Constants, and Utility Functions

**Files:**
- Create: `src/lib/utils.ts`
- Create: `src/features/requirements/types.ts`
- Create: `src/features/requirements/constants.ts`
- Create: `src/features/requirements/sample-data.ts`

- [ ] **Step 1: Add className utility**

Create `src/lib/utils.ts`:

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 2: Define shared domain types**

Create `src/features/requirements/types.ts` with the `Project`, `Requirement`, enum union types, `QualityLabel`, and `RequirementFinding` types from the design spec. Include `selectedProjectId: string | null` only in store state, not in the `Project` type.

- [ ] **Step 3: Define constants**

Create `src/features/requirements/constants.ts` exporting arrays for:

```ts
export const PROJECT_STATUSES = [
  "Idea",
  "Drafting",
  "Requirements Review",
  "Ready for Build",
  "In Development",
  "Completed",
] as const;

export const PROJECT_TYPES = [
  "Website",
  "Web app",
  "Mobile app",
  "Dashboard",
  "AI agent",
  "Automation workflow",
  "Internal tool",
  "Client project",
  "Learning platform",
] as const;

export const FORGE_CATEGORIES = [
  "Taqwa",
  "Amanah Capital",
  "Jasad Discipline",
  "Usrah Leadership",
  "Ilm & Mastery",
  "Wilayah Stewardship",
  "Business / Client",
  "Other",
] as const;

export const REQUIREMENT_TYPES = [
  "Functional",
  "Non-functional",
  "UI/UX",
  "Data",
  "Security",
  "Integration",
  "AI",
  "Voice",
  "Reporting",
  "Admin",
] as const;

export const REQUIREMENT_PRIORITIES = [
  "Must have",
  "Should have",
  "Could have",
  "Later",
] as const;
```

- [ ] **Step 4: Add realistic starter data**

Create `src/features/requirements/sample-data.ts` with one `Requirement Forge` sample project and three requirements. Make sure one requirement scores high, one scores medium, and one is intentionally weak so dashboard and review pages have meaningful content.

- [ ] **Step 5: Run TypeScript check through build after adding temporary page**

Create a temporary `src/app/page.tsx`:

```tsx
export default function Page() {
  return <main>Requirement Forge</main>;
}
```

Run: `npm run build`

Expected: build succeeds.

## Task 3: Implement Quality Scoring With Tests

**Files:**
- Create: `src/features/requirements/score.ts`
- Create: `src/features/requirements/__tests__/score.test.ts`

- [ ] **Step 1: Write scoring tests**

Create `src/features/requirements/__tests__/score.test.ts` with tests that verify:

- A complete requirement scores at least 90 and returns label `Build-ready`.
- A requirement missing acceptance criteria and edge cases returns missing findings.
- A vague description containing words like `help`, `stuff`, or `things` loses the vague-language points.

- [ ] **Step 2: Run tests and verify failure**

Run: `npm test -- src/features/requirements/__tests__/score.test.ts`

Expected: fail because `score.ts` does not exist.

- [ ] **Step 3: Implement scoring**

Create `src/features/requirements/score.ts` exporting:

```ts
export function scoreRequirement(requirement: Requirement): {
  score: number;
  label: QualityLabel;
  findings: RequirementFinding[];
}
```

Use the point values from the design spec. Treat trimmed empty strings as missing. Treat descriptions under 40 characters as not specific enough. Treat `help`, `stuff`, `things`, `simple`, and `easy` as vague terms only when they appear as whole words.

- [ ] **Step 4: Run scoring tests**

Run: `npm test -- src/features/requirements/__tests__/score.test.ts`

Expected: all scoring tests pass.

## Task 4: Implement Export Generators With Tests

**Files:**
- Create: `src/features/requirements/exports.ts`
- Create: `src/features/requirements/__tests__/exports.test.ts`

- [ ] **Step 1: Write export tests**

Create tests that verify:

- `generateProjectBrief(project)` includes app name, purpose, target users, and desired outcome.
- `generateDeveloperPrompt(project)` includes the title line, purpose, requirements, acceptance criteria, design style, tech stack, data model, and testing requirements sections.
- `generateTestingChecklist(project)` includes one checklist item per requirement.

- [ ] **Step 2: Run tests and verify failure**

Run: `npm test -- src/features/requirements/__tests__/exports.test.ts`

Expected: fail because export functions do not exist.

- [ ] **Step 3: Implement export generators**

Create `src/features/requirements/exports.ts` exporting:

```ts
export type ExportKind =
  | "Project Brief"
  | "PRD outline"
  | "Functional Requirements Document"
  | "User Stories"
  | "Acceptance Criteria"
  | "Developer Build Prompt"
  | "Testing Checklist"
  | "MVP Scope"
  | "Future Backlog";

export function generateExport(project: Project, kind: ExportKind): string;
export function generateProjectBrief(project: Project): string;
export function generateDeveloperPrompt(project: Project): string;
export function generateTestingChecklist(project: Project): string;
```

Use deterministic Markdown. Do not call any AI API.

- [ ] **Step 4: Run export tests**

Run: `npm test -- src/features/requirements/__tests__/exports.test.ts`

Expected: all export tests pass.

## Task 5: Implement Local Storage Adapter With Tests

**Files:**
- Create: `src/features/requirements/storage.ts`
- Create: `src/features/requirements/__tests__/storage.test.ts`

- [ ] **Step 1: Write storage tests**

Create tests for pure parser helpers:

- Valid JSON array returns projects.
- Invalid JSON returns sample data.
- Missing required fields returns sample data.

- [ ] **Step 2: Run tests and verify failure**

Run: `npm test -- src/features/requirements/__tests__/storage.test.ts`

Expected: fail because `storage.ts` does not exist.

- [ ] **Step 3: Implement storage helpers**

Create `src/features/requirements/storage.ts` exporting:

```ts
export const STORAGE_KEY = "requirement-forge-projects";

export function parseStoredProjects(raw: string | null): Project[];
export function loadProjects(): Project[];
export function saveProjects(projects: Project[]): void;
export function clearProjects(): void;
```

`parseStoredProjects` must be pure and safe for tests. `loadProjects`, `saveProjects`, and `clearProjects` must no-op safely when `window` is undefined.

- [ ] **Step 4: Run storage tests**

Run: `npm test -- src/features/requirements/__tests__/storage.test.ts`

Expected: all storage tests pass.

## Task 6: Build App Shell and UI Primitives

**Files:**
- Create: `src/components/app-shell.tsx`
- Create: `src/components/ui/button.tsx`
- Create: `src/components/ui/card.tsx`
- Create: `src/components/ui/input.tsx`
- Create: `src/components/ui/textarea.tsx`
- Create: `src/components/ui/badge.tsx`
- Create: `src/components/ui/select.tsx`
- Create: `src/components/ui/label.tsx`

- [ ] **Step 1: Implement shadcn-style primitives**

Create small local component primitives using `cn`. Use 8px or smaller radii, clear focus rings, and compact sizing.

- [ ] **Step 2: Implement sidebar shell**

Create `src/components/app-shell.tsx` with navigation links:

- Dashboard
- New Project
- Projects
- Requirement Builder
- AI Review
- Voice Notes
- Export Center
- Settings

Use lucide icons for each item. The shell should render a left sidebar on desktop and a top compact navigation on small screens.

- [ ] **Step 3: Wrap all pages in shell**

Update root pages as they are created to render inside `<AppShell>`.

- [ ] **Step 4: Run build**

Run: `npm run build`

Expected: build succeeds.

## Task 7: Build Store and Project Intake

**Files:**
- Create: `src/features/requirements/store.tsx`
- Create: `src/features/requirements/forms.tsx`
- Modify: `src/app/new-project/page.tsx`

- [ ] **Step 1: Implement React store**

Create `RequirementProvider` and `useRequirementStore`.

Store capabilities:

- `projects`
- `selectedProjectId`
- `selectedProject`
- `createProject(input)`
- `updateProject(projectId, input)`
- `deleteProject(projectId)`
- `selectProject(projectId)`
- `addRequirement(projectId, input)`
- `updateRequirement(projectId, requirementId, input)`
- `deleteRequirement(projectId, requirementId)`
- `clearAllProjects()`

Persist changes through `saveProjects`.

- [ ] **Step 2: Wrap the app with provider**

Modify `src/app/layout.tsx` so children render inside `RequirementProvider`.

- [ ] **Step 3: Build project form**

Create `ProjectForm` in `forms.tsx` using the design spec fields. Required fields: application name, owner, status, project type, category, purpose, target users, problem solved, desired outcome.

- [ ] **Step 4: Build New Project page**

Create `src/app/new-project/page.tsx` with `ProjectForm`, save draft action, and continue to requirements action. After saving, select the new project and route to `/requirements`.

- [ ] **Step 5: Manual browser check**

Run: `npm run dev`

Open: `http://localhost:3000/new-project`

Expected: form is readable, fields fit, save action creates a project and sends user to Requirement Builder.

## Task 8: Build Dashboard and Projects Pages

**Files:**
- Create: `src/features/requirements/dashboard.tsx`
- Modify: `src/app/page.tsx`
- Create: `src/app/projects/page.tsx`

- [ ] **Step 1: Build dashboard widgets**

Create components for total projects, draft projects, ready-for-build projects, average quality score, recent projects, category breakdown, and quick actions.

- [ ] **Step 2: Implement dashboard route**

Modify `src/app/page.tsx` to show the dashboard inside `AppShell`.

- [ ] **Step 3: Implement Projects page**

Create `src/app/projects/page.tsx` with search input, status filter, category filter, and project list. Selecting a project should set `selectedProjectId` and link to `/requirements`.

- [ ] **Step 4: Run build**

Run: `npm run build`

Expected: build succeeds.

## Task 9: Build Requirement Builder

**Files:**
- Modify: `src/features/requirements/forms.tsx`
- Create: `src/app/requirements/page.tsx`

- [ ] **Step 1: Add requirement form**

Add `RequirementForm` in `forms.tsx`. Required fields: title, description, type, priority. Include all optional fields from the design.

- [ ] **Step 2: Implement builder page**

Create `src/app/requirements/page.tsx` with:

- selected project header
- requirement list
- add/edit form
- score badge
- missing information alerts
- static AI helper panel labeled as Section 2

- [ ] **Step 3: Persist requirement updates**

Ensure add, update, and delete actions update `updatedAt`, recalculate scores, and persist to localStorage.

- [ ] **Step 4: Manual browser check**

Open: `http://localhost:3000/requirements`

Expected: user can add a requirement, see score feedback, refresh, and still see the requirement.

## Task 10: Build AI Review and Voice Notes Pages

**Files:**
- Create: `src/features/requirements/review.tsx`
- Create: `src/app/ai-review/page.tsx`
- Create: `src/app/voice-notes/page.tsx`

- [ ] **Step 1: Build deterministic review helpers**

Create helpers that gather weak requirements, missing acceptance criteria, missing edge cases, missing inputs/outputs, and requirements without priority.

- [ ] **Step 2: Implement AI Review page**

Create a page showing deterministic findings and a static scope warning panel explaining that AI-powered review arrives in Section 2.

- [ ] **Step 3: Implement Voice Notes page**

Create a polished empty state with the Voice-to-Requirement workflow preview and disabled New Voice Note action.

- [ ] **Step 4: Run build**

Run: `npm run build`

Expected: build succeeds.

## Task 11: Build Export Center and Settings

**Files:**
- Create: `src/features/requirements/export-center.tsx`
- Create: `src/app/export/page.tsx`
- Create: `src/app/settings/page.tsx`

- [ ] **Step 1: Build Export Center component**

Create a selected-project export UI with export type selection, Markdown preview, and copy-to-clipboard button. Show an inline error if clipboard copy fails.

- [ ] **Step 2: Implement Export route**

Create `src/app/export/page.tsx` using `ExportCenter`.

- [ ] **Step 3: Implement Settings route**

Create `src/app/settings/page.tsx` with local data management, clear local project data with confirmation, and disabled AI provider settings labeled for Section 2.

- [ ] **Step 4: Manual browser check**

Open: `http://localhost:3000/export`

Expected: user can select an export kind, preview Markdown, and copy it.

## Task 12: Final Verification and Polish

**Files:**
- Modify any touched UI files needed to fix verification issues.

- [ ] **Step 1: Run tests**

Run: `npm test`

Expected: all tests pass.

- [ ] **Step 2: Run production build**

Run: `npm run build`

Expected: build succeeds.

- [ ] **Step 3: Run local app**

Run: `npm run dev`

Expected: app starts on `http://localhost:3000`.

- [ ] **Step 4: Browser QA desktop**

Check:

- Dashboard
- New Project
- Projects
- Requirement Builder
- AI Review
- Voice Notes
- Export Center
- Settings

Expected: no overlapping text, no cramped forms, sidebar usable, buttons fit labels, exports render.

- [ ] **Step 5: Browser QA mobile**

Check `375px` width.

Expected: navigation remains usable, forms stack cleanly, cards do not overflow, text remains readable.

- [ ] **Step 6: Leave dev server running only if useful**

If the user wants to try the app immediately, keep `npm run dev` running and report the URL. If not, stop the dev server before final response.

## Self-Review

Spec coverage:

- Dashboard: Task 8
- New Project form: Task 7
- Projects page: Task 8
- Requirement Builder: Task 9
- AI Review deterministic version: Task 10
- Voice Notes future-work page: Task 10
- Export Center: Task 11
- Settings: Task 11
- Local storage: Task 5 and Task 7
- Quality scoring: Task 3 and Task 9
- Markdown exports and developer prompt: Task 4 and Task 11
- Professional SaaS layout: Task 6 and Task 12
- Out-of-scope AI, voice, auth, database, PDF/DOCX: represented only as disabled/static future panels.

Completeness scan:

- The plan has no intentional gaps for Section 1 behavior.
- Disabled future panels are explicit Section 2 or Section 3 labels, not implementation gaps for Section 1.

Type consistency:

- `Project`, `Requirement`, scoring helpers, storage helpers, export helpers, and store method names are defined before downstream UI tasks use them.
