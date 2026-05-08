# Requirement Forge Section 5 Requirement Editing Design/Plan

**Goal:** Let users refine existing requirements after creation without deleting and recreating them.

**Architecture:** Keep the local-first project store as the source of truth and reuse `updateRequirement` for edits. Extend `RequirementForm` so it can work for both add and edit flows. Add small pure helpers for converting a saved requirement back into editable form values and preparing duplicate drafts, then wire the Requirement Builder list with edit, duplicate, delete, and detail expansion actions.

**Constraints:** No database, auth, AI rewrite dependency, or document export changes in this section. Requirement quality scoring should continue to update deterministically through the existing store update path.

## Implementation Tasks

1. **Requirement draft helpers**
   - Add pure helper functions for editable values and duplicate values.
   - Add tests that verify duplicate titles and excluded persistence fields.

2. **Reusable form editing**
   - Extend `RequirementForm` with optional `initialValues`, `title`, `description`, `resetOnSubmit`, and `onCancel` props.
   - Keep add mode behavior unchanged.
   - Make edit mode submit updated values without resetting unless requested.

3. **Requirement list workflow**
   - Add Edit, Duplicate, Details, and Delete actions to each requirement row.
   - Show an edit form for the selected requirement.
   - Show full requirement detail fields on demand.
   - Keep AI Assistant panel unchanged.

4. **Docs and verification**
   - Update `README.md` and `CHANGELOG.md`.
   - Run `npm test` and `npm run build`.
   - Open `/requirements` in the in-app browser for inspection.
