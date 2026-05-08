export function appendTranscript(existingValue: string, transcript: string) {
  const cleanedTranscript = transcript.trim();
  if (!cleanedTranscript) return existingValue;

  const cleanedExisting = existingValue.trim();
  if (!cleanedExisting) return cleanedTranscript;

  return `${cleanedExisting} ${cleanedTranscript}`;
}

export function buildVoiceAssistInput({
  transcript,
  projectContext,
}: {
  transcript: string;
  projectContext?: string;
}) {
  const sections = [`Voice transcript:\n${transcript.trim()}`];

  if (projectContext?.trim()) {
    sections.push(`Project context:\n${projectContext.trim()}`);
  }

  return sections.join("\n\n");
}

export function speechRecognitionErrorMessage(error: string) {
  if (error === "not-allowed" || error === "service-not-allowed") {
    return "Microphone access was blocked. Allow microphone permission for this site, then try Voice again.";
  }

  if (error === "no-speech") {
    return "No speech was detected. Check your microphone and try Voice again.";
  }

  if (error === "audio-capture") {
    return "No microphone was found. Connect or enable a microphone, then try Voice again.";
  }

  return `Speech recognition stopped: ${error}.`;
}
