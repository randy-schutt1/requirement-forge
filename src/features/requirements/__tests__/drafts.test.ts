import { describe, expect, it } from "vitest";
import {
  createDuplicateRequirementValues,
  toRequirementFormValues,
} from "../drafts";
import { sampleProjects } from "../sample-data";

const requirement = sampleProjects[0].requirements[0];

describe("requirement drafts", () => {
  it("converts a saved requirement into editable form values", () => {
    const values = toRequirementFormValues(requirement);

    expect(values.title).toBe(requirement.title);
    expect(values.description).toBe(requirement.description);
    expect(values.type).toBe(requirement.type);
    expect(values.priority).toBe(requirement.priority);
    expect(values).not.toHaveProperty("id");
    expect(values).not.toHaveProperty("qualityScore");
    expect(values).not.toHaveProperty("createdAt");
    expect(values).not.toHaveProperty("updatedAt");
  });

  it("creates duplicate requirement values with a copied title", () => {
    const values = createDuplicateRequirementValues(requirement);

    expect(values.title).toBe(`${requirement.title} copy`);
    expect(values.description).toBe(requirement.description);
    expect(values.type).toBe(requirement.type);
    expect(values.priority).toBe(requirement.priority);
  });
});
