"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type {
  BrowserSpeechRecognition,
  SpeechRecognitionResultEvent,
  SpeechRecognitionWindow,
} from "./speech-recognition-types";
import { speechRecognitionErrorMessage } from "./transcript";

function getSpeechRecognitionConstructor() {
  if (typeof window === "undefined") return null;
  const speechWindow = window as SpeechRecognitionWindow;
  return (
    speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition ?? null
  );
}

export function useSpeechRecognition({
  onTranscript,
  language = "en-US",
}: {
  onTranscript: (transcript: string) => void;
  language?: string;
}) {
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const onTranscriptRef = useRef(onTranscript);
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState("");
  const [error, setError] = useState("");
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  useEffect(() => {
    setIsSupported(Boolean(getSpeechRecognitionConstructor()));
  }, []);

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  const start = useCallback(() => {
    const SpeechRecognition = getSpeechRecognitionConstructor();

    if (!SpeechRecognition) {
      setError("Speech recognition is not supported in this browser.");
      return;
    }

    recognitionRef.current?.abort();

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = language;
    recognition.onstart = () => {
      setError("");
      setInterimTranscript("");
      setIsListening(true);
    };
    recognition.onend = () => {
      setIsListening(false);
      setInterimTranscript("");
      recognitionRef.current = null;
    };
    recognition.onerror = (event) => {
      setError(speechRecognitionErrorMessage(event.error));
      setIsListening(false);
    };
    recognition.onresult = (event: SpeechRecognitionResultEvent) => {
      let finalTranscript = "";
      let interim = "";

      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const transcript = result[0]?.transcript ?? "";
        if (result.isFinal) {
          finalTranscript += transcript;
        } else {
          interim += transcript;
        }
      }

      if (finalTranscript.trim()) {
        onTranscriptRef.current(finalTranscript);
      }
      setInterimTranscript(interim.trim());
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch {
      setError("Speech recognition could not start. Try again in a moment.");
      setIsListening(false);
    }
  }, [language]);

  useEffect(() => {
    return () => recognitionRef.current?.abort();
  }, []);

  return useMemo(
    () => ({
      error,
      interimTranscript,
      isListening,
      isSupported,
      start,
      stop,
    }),
    [error, interimTranscript, isListening, isSupported, start, stop],
  );
}
