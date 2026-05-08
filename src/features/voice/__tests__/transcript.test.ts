import { describe, expect, it } from "vitest";
import {
  appendTranscript,
  buildVoiceAssistInput,
  speechRecognitionErrorMessage,
} from "../transcript";

describe("appendTranscript", () => {
  it("returns the transcript when the existing value is empty", () => {
    expect(appendTranscript("", " Add offline export support. ")).toBe(
      "Add offline export support.",
    );
  });

  it("adds a separating space when appending to existing text", () => {
    expect(
      appendTranscript(
        "The user can export markdown.",
        "The export includes acceptance criteria.",
      ),
    ).toBe(
      "The user can export markdown. The export includes acceptance criteria.",
    );
  });

  it("leaves the existing value unchanged for blank transcripts", () => {
    expect(appendTranscript("Keep this text.", "   ")).toBe("Keep this text.");
  });
});

describe("buildVoiceAssistInput", () => {
  it("includes transcript and project context for voice-to-requirement assist", () => {
    const result = buildVoiceAssistInput({
      transcript: "Users should dictate rough requirements.",
      projectContext: "Purpose: Capture requirements quickly.",
    });

    expect(result).toContain("Voice transcript:");
    expect(result).toContain("Users should dictate rough requirements.");
    expect(result).toContain("Project context:");
    expect(result).toContain("Purpose: Capture requirements quickly.");
  });

  it("omits empty project context", () => {
    const result = buildVoiceAssistInput({
      transcript: "Create a dashboard filter.",
      projectContext: "",
    });

    expect(result).toContain("Create a dashboard filter.");
    expect(result).not.toContain("Project context:");
  });
});

describe("speechRecognitionErrorMessage", () => {
  it("explains not-allowed microphone permission failures", () => {
    expect(speechRecognitionErrorMessage("not-allowed")).toBe(
      "Microphone access was blocked. Allow microphone permission for this site, then try Voice again.",
    );
  });

  it("keeps a useful fallback for unknown speech errors", () => {
    expect(speechRecognitionErrorMessage("network")).toBe(
      "Speech recognition stopped: network.",
    );
  });
});
