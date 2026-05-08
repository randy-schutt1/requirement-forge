# Requirement Forge Foundation MVP Design

Date: 2026-05-08
Source: `Requirement Forge — AI + Voice Requirements Builder App.docx`
Scope: Section 1, Foundation MVP

## Purpose

Requirement Forge is a single-user web app that helps turn rough project ideas into clear, build-ready requirements before development begins.

The Foundation MVP should prove one core promise:

Can the app guide a messy idea into a structured project brief, usable requirements, acceptance criteria, and a developer-ready build prompt?

This section intentionally avoids database setup, authentication, team collaboration, PDF/DOCX export, and full voice transcription APIs. Those belong in later sections after the core workflow feels useful.

## Recommended Approach

Build the Foundation MVP as a polished local-first Next.js app.

Use:

- Next.js with App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Local React state plus localStorage persistence
- Deterministic requirement quality scoring in the frontend
- Markdown export and copy-to-clipboard
- AI and voice controls represented in the interface, with AI route scaffolding deferred to Section 2

This is the best first section because it creates the full product shell, validates the workflow, and gives later AI/voice work real screens to attach to.

## Alternatives Considered

### Approach A: Local-first polished MVP

Build the app shell, project intake, requirement builder, scoring, exports, and developer prompt generation using local storage.

Pros:

- Fastest path to a useful working app
- No database or auth setup needed
- Easy to test the product flow
- Keeps later AI and voice work focused

Cons:

- Single-user only
- Data remains browser-local
- No cross-device access

Recommendation: choose this approach.

### Approach B: Database-first MVP

Start with Supabase/PostgreSQL and design the full project and requirement schema up front.

Pros:

- Better long-term foundation
- Easier to add accounts and collaboration later

Cons:

- Slower first build
- More setup and failure points
- Risks spending time on infrastructure before the workflow is validated

Recommendation: defer until after the first usable workflow is proven.

### Approach C: AI-first prototype

Start by building the AI API and generation prompts before the full app workflow.

Pros:

- Tests the most exciting capability early
- Produces impressive outputs quickly

Cons:

- Hard to judge usefulness without structured project data
- AI features can sprawl without product boundaries
- More likely to burn credits during iteration

Recommendation: defer to Section 2 after the data model and UI flow exist.

## MVP Pages

### Dashboard

The dashboard is the first screen and should feel like a professional SaaS workspace.

It includes:

- Welcome header
- New Project action
- Summary cards for total projects, draft projects, ready-for-build projects, and average quality score
- Recent projects list
- Forge/category breakdown
- Quick actions for New Requirement, Voice Capture, and Generate Developer Prompt

### New Project

The New Project page captures the core project context.

Fields:

- Application name
- Owner
- Version
- Status
- Project type
- Forge/category
- Purpose
- Target users
- Problem solved
- Desired outcome
- Notes

Actions:

- Save draft
- Continue to Requirements

Voice buttons may appear beside major text areas, but in Section 1 they can be disabled or marked as coming in Section 3. The UI placement should be ready for the future feature.

### Projects

The Projects page lists saved local projects.

It includes:

- Search/filter by status, project type, and Forge/category
- Project cards or table rows
- Quality score badge
- Last updated date
- Open project action

### Requirement Builder

The Requirement Builder is the main working surface.

It includes:

- Selected project header
- List of requirements
- Add requirement action
- Requirement editor form
- Requirement quality score
- Missing information alerts
- Placeholder AI helper sidebar for Section 2

Requirement fields:

- Requirement title
- Description
- Requirement type
- Priority
- User story
- Acceptance criteria
- Inputs
- Outputs
- Dependencies
- Edge cases
- Error states
- Notes

### AI Review

In Section 1, AI Review is a deterministic review screen, not a live AI review.

It should show:

- Weak requirements based on local scoring
- Missing acceptance criteria
- Missing edge cases
- Missing inputs or outputs
- Requirements without priority
- Static scope warning panel explaining that AI-powered scope analysis arrives in Section 2

### Voice Notes

In Section 1, Voice Notes is a prepared page for the later voice feature.

It should show:

- Empty state explaining that voice capture will be added later
- Example voice-to-requirement workflow preview
- Disabled or mock action for New Voice Note

### Export Center

The Export Center generates useful text outputs from local project data.

Section 1 export formats:

- Copy to clipboard
- Markdown preview

Section 1 export document types:

- Project Brief
- PRD outline
- Functional Requirements Document
- User Stories
- Acceptance Criteria
- Developer Build Prompt
- Testing Checklist
- MVP Scope
- Future Backlog

PDF, DOCX, and JSON export are deferred.

### Settings

Settings should stay minimal.

It includes:

- Local data management
- Clear local project data action with confirmation
- Disabled AI provider settings panel that labels API configuration as a Section 2 feature

## Navigation And Layout

Use a left sidebar with these sections:

- Dashboard
- New Project
- Projects
- Requirement Builder
- AI Review
- Voice Notes
- Export Center
- Settings

The visual style should be professional and restrained:

- White and soft gray background
- Deep navy, charcoal, and controlled blue accents
- Clean typography
- Compact dashboard cards
- 8px border radius unless shadcn defaults require otherwise
- Clear spacing and hierarchy
- Quality badges and status pills
- Icon buttons for common actions

Avoid marketing-page composition. The first screen should be the usable dashboard, not a landing page.

## Data Model

### Project

```ts
type ProjectStatus =
  | "Idea"
  | "Drafting"
  | "Requirements Review"
  | "Ready for Build"
  | "In Development"
  | "Completed";

type ProjectType =
  | "Website"
  | "Web app"
  | "Mobile app"
  | "Dashboard"
  | "AI agent"
  | "Automation workflow"
  | "Internal tool"
  | "Client project"
  | "Learning platform";

type ForgeCategory =
  | "Taqwa"
  | "Amanah Capital"
  | "Jasad Discipline"
  | "Usrah Leadership"
  | "Ilm & Mastery"
  | "Wilayah Stewardship"
  | "Business / Client"
  | "Other";

type Project = {
  id: string;
  applicationName: string;
  createdAt: string;
  updatedAt: string;
  version: string;
  owner: string;
  status: ProjectStatus;
  projectType: ProjectType;
  category: ForgeCategory;
  purpose: string;
  targetUsers: string;
  problemSolved: string;
  desiredOutcome: string;
  notes: string;
  requirements: Requirement[];
};
```

### Requirement

```ts
type RequirementType =
  | "Functional"
  | "Non-functional"
  | "UI/UX"
  | "Data"
  | "Security"
  | "Integration"
  | "AI"
  | "Voice"
  | "Reporting"
  | "Admin";

type RequirementPriority =
  | "Must have"
  | "Should have"
  | "Could have"
  | "Later";

type Requirement = {
  id: string;
  title: string;
  description: string;
  type: RequirementType;
  priority: RequirementPriority;
  userStory: string;
  acceptanceCriteria: string;
  inputs: string;
  outputs: string;
  dependencies: string;
  edgeCases: string;
  errorStates: string;
  notes: string;
  qualityScore: number;
  createdAt: string;
  updatedAt: string;
};
```

## Quality Scoring

Section 1 uses a deterministic local scoring function from 0 to 100.

Suggested scoring:

- Title present: 10
- Description is specific enough: 15
- Type selected: 5
- Priority selected: 5
- User story present: 10
- Acceptance criteria present: 15
- Inputs present: 8
- Outputs present: 8
- Edge cases present: 8
- Error states present: 6
- Dependencies or notes considered: 5
- Description avoids vague language: 5

Score labels:

- 90-100: Build-ready
- 75-89: Strong
- 50-74: Needs refinement
- Below 50: Weak requirement

The score should be transparent. The UI should show which fields are missing or weak.

## Export Generation

Exports should be generated from project and requirement data using deterministic formatting functions.

The Developer Build Prompt should follow this structure:

```md
Build a professional web application called [App Name].

Purpose:
[Purpose]

Target Users:
[Users]

Core Features:
[Features]

Pages:
[Pages]

Requirements:
[Requirements]

Acceptance Criteria:
[Acceptance Criteria]

Design Style:
[Design Style]

Tech Stack:
[Tech Stack]

Data Model:
[Data Model]

Testing Requirements:
[Testing Requirements]
```

AI, voice, database, auth, PDF, DOCX, and JSON sections can appear as future notes when relevant, but Section 1 should not implement those systems.

## Error Handling

Handle:

- Empty project list
- No selected project
- No requirements yet
- Missing required project fields
- Missing required requirement fields
- Clipboard copy failure
- localStorage unavailable or malformed

Use clear inline messages and non-blocking toasts where appropriate.

## Testing Expectations

Section 1 should include focused verification for:

- App builds successfully
- Dashboard renders with sample or local data
- Project can be created and persisted
- Requirement can be added and scored
- Export Center generates Markdown
- Developer prompt includes project and requirement data
- localStorage read/write helpers handle bad data safely

Manual browser QA should verify:

- Desktop layout is polished
- Mobile layout does not overlap
- Sidebar/navigation remains usable
- Forms are readable and not cramped
- Buttons and badges fit their labels

## Out Of Scope For Section 1

- Real AI API calls
- OpenAI or Anthropic key setup
- Backend AI route
- Voice recording or transcription
- Supabase/PostgreSQL
- User accounts
- Team collaboration
- Version history
- Approval workflow
- PDF export
- DOCX export
- JSON export
- ClickUp/Jira/GitHub/Figma integrations

## Section 1 Completion Criteria

Section 1 is complete when:

- A user can create a project.
- A user can add requirements to that project.
- The app scores requirement quality.
- The app highlights missing requirement details.
- The user can generate Markdown exports.
- The user can generate a developer-ready prompt.
- Data persists locally after refresh.
- The UI feels like a professional SaaS tool.
- The code is modular enough for AI, voice, auth, and database features to be added later.
