# Requirement Forge Section 7 Requirement Review Polish Design/Plan

**Goal:** Turn AI Review into a more actionable project readiness workspace.

**Architecture:** Keep review analysis deterministic and local by extracting pure review summary helpers under `src/features/requirements/review-summary.ts`. The AI Review page will use those helpers for readiness metrics, severity filtering, and edit links. The Requirement Builder will read an `edit` query parameter and open the matching requirement in edit mode.

**Constraints:** Do not require an OpenAI key. Do not add database, auth, or cross-project routing. Review-to-edit navigation only targets the selected local project.

## Implementation Tasks

1. **Review summary helpers**
   - Add pure helpers for review findings, readiness summary, severity filtering, and weak requirements.
   - Add tests for summary counts, average score, readiness label, and severity filtering.

2. **AI Review UI polish**
   - Add project readiness summary metrics.
   - Add a filter control for all, critical, warning, and info findings.
   - Add edit links from each finding to Requirement Builder.

3. **Review-to-edit navigation**
   - Update Requirement Builder to read `?edit=<requirementId>`.
   - Open the matching requirement in edit mode.

4. **Docs and verification**
   - Update `README.md` and `CHANGELOG.md`.
   - Run `npm test` and `npm run build`.
   - Open `/ai-review` in the in-app browser and provide the link.
