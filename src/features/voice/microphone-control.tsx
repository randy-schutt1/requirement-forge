"use client";

import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSpeechRecognition } from "./use-speech-recognition";

export function MicrophoneControl({
  onTranscript,
  compact = false,
}: {
  onTranscript: (transcript: string) => void;
  compact?: boolean;
}) {
  const {
    error,
    interimTranscript,
    isListening,
    isSupported,
    start,
    stop,
  } = useSpeechRecognition({ onTranscript });

  const status = error
    ? error
    : isListening
      ? "Listening..."
      : isSupported
        ? "Ready for dictation."
        : "Speech recognition is not supported in this browser.";

  return (
    <div className={cn("space-y-2", compact && "space-y-1")}>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant={isListening ? "secondary" : "outline"}
          size={compact ? "sm" : "md"}
          onClick={isListening ? stop : start}
          disabled={!isSupported && !isListening}
          aria-pressed={isListening}
        >
          {isListening ? (
            <MicOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Mic className="h-4 w-4" aria-hidden="true" />
          )}
          {isListening ? "Stop" : "Voice"}
        </Button>
        <p
          className={cn(
            "text-xs font-medium",
            error ? "text-red-700" : "text-muted-foreground",
          )}
        >
          {status}
        </p>
      </div>
      {interimTranscript && (
        <p className="rounded-md border border-dashed border-border bg-slate-50 px-3 py-2 text-xs text-muted-foreground">
          {interimTranscript}
        </p>
      )}
    </div>
  );
}
