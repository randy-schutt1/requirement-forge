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
