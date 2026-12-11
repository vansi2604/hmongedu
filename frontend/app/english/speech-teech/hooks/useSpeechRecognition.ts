import { useState, useEffect, useRef } from "react";
import { SpeechRecognitionConfig } from "../types/speech";

export function useSpeechRecognition(config: SpeechRecognitionConfig) {
  const [isListening, setIsListening] = useState<boolean>(false);
  const [finalTranscript, setFinalTranscript] = useState<string>("");
  const [interimTranscript, setInterimTranscript] = useState<string>("");
  const [sttError, setSttError] = useState<string>("");
  const [recognitionSupport, setRecognitionSupport] = useState<boolean>(true);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setRecognitionSupport(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = config.continuous;
    recognition.interimResults = true;
    recognition.lang = config.language;

    recognition.onstart = () => {
      setIsListening(true);
      setSttError("");
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event);
      setSttError(event.error || "Có lỗi xảy ra khi nhận diện giọng nói.");
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      let interim = "";
      let final = "";

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript + " ";
        } else {
          interim += event.results[i][0].transcript;
        }
      }

      if (final) {
        setFinalTranscript((prev) => prev + final);
      }
      setInterimTranscript(interim);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [config.language, config.continuous]);

  const startListening = () => {
    if (!recognitionRef.current) return;
    setInterimTranscript("");
    try {
      recognitionRef.current.start();
    } catch (e) {
      console.error("Failed to start speech recognition", e);
    }
  };

  const stopListening = () => {
    if (!recognitionRef.current) return;
    try {
      recognitionRef.current.stop();
    } catch (e) {
      console.error("Failed to stop speech recognition", e);
    }
  };

  const clearTranscript = () => {
    setFinalTranscript("");
    setInterimTranscript("");
  };

  return {
    isListening,
    finalTranscript,
    interimTranscript,
    sttError,
    recognitionSupport,
    startListening,
    stopListening,
    clearTranscript,
  };
}
