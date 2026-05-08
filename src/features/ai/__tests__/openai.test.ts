import { describe, expect, it } from "vitest";
import { extractOpenAiText, parseAiJsonResponse } from "../openai";

describe("extractOpenAiText", () => {
  it("reads output_text when present", () => {
    expect(extractOpenAiText({ output_text: "hello" })).toBe("hello");
  });

  it("reads nested message text content", () => {
    const text = extractOpenAiText({
      output: [
        {
          content: [
            {
              type: "output_text",
              text: "nested text",
            },
          ],
        },
      ],
    });

    expect(text).toBe("nested text");
  });
});

describe("parseAiJsonResponse", () => {
  it("normalizes valid JSON into the response contract", () => {
    const response = parseAiJsonResponse(
      JSON.stringify({
        summary: "Done",
        output: "Output",
        questions: ["Question?"],
        qualityScore: 88,
        missingItems: ["Edge cases"],
      }),
    );

    expect(response).toEqual({
      summary: "Done",
      output: "Output",
      questions: ["Question?"],
      qualityScore: 88,
      missingItems: ["Edge cases"],
      usedFallback: false,
    });
  });
});
