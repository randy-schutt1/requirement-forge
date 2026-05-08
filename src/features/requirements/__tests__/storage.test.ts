import { describe, expect, it } from "vitest";
import { sampleProjects } from "../sample-data";
import { parseStoredProjects } from "../storage";

describe("parseStoredProjects", () => {
  it("returns projects from valid stored JSON", () => {
    const result = parseStoredProjects(JSON.stringify(sampleProjects));

    expect(result).toEqual(sampleProjects);
  });

  it("returns sample data for invalid JSON", () => {
    const result = parseStoredProjects("{not-json");

    expect(result).toEqual(sampleProjects);
  });

  it("returns sample data when required fields are missing", () => {
    const result = parseStoredProjects(
      JSON.stringify([{ id: "missing-required-fields" }]),
    );

    expect(result).toEqual(sampleProjects);
  });
});
