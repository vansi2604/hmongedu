"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AlertCircle } from "lucide-react";

// Imports from local modularized structure
import { HeaderSection } from "./components/HeaderSection";
import { TtsSection } from "./components/TtsSection";
import { SttSection } from "./components/SttSection";
import { InstructionCard } from "./components/InstructionCard";

import { useSpeechSynthesis } from "./hooks/useSpeechSynthesis";
import { useSpeechRecognition } from "./hooks/useSpeechRecognition";

import {
  DEFAULT_TTS_TEXT,
  DEFAULT_TTS_CONFIG
} from "./constants/speechConstants";

export default function SpeechTestPage() {
  // TTS State Management
  const [ttsText, setTtsText] = useState<string>(DEFAULT_TTS_TEXT);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>("");
  const [rate, setRate] = useState<number>(DEFAULT_TTS_CONFIG.rate);
  const [pitch, setPitch] = useState<number>(DEFAULT_TTS_CONFIG.pitch);
  const [volume, setVolume] = useState<number>(DEFAULT_TTS_CONFIG.volume);

  // STT Config State
  const [sttLanguage, setSttLanguage] = useState<string>("en-US");
  const [sttContinuous, setSttContinuous] = useState<boolean>(true);

  // Initialize Speech Synthesis Hook
  const {
    voices,
    isSpeaking,
    isPaused,
    speak,
    pause,
    resume,
    stop
  } = useSpeechSynthesis();

  // Auto-select standard voice once voices load
  useEffect(() => {
    if (voices.length > 0 && !selectedVoiceName) {
      const defaultVoice = 
        voices.find(v => v.lang.startsWith("en") && v.default) ||
        voices.find(v => v.lang.startsWith("en")) ||
        voices.find(v => v.lang.startsWith("vi")) ||
        voices[0];
      
      setSelectedVoiceName(defaultVoice.name);
    }
  }, [voices, selectedVoiceName]);

  // Initialize Speech Recognition Hook
  const {
    isListening,
    finalTranscript,
    interimTranscript,
    sttError,
    recognitionSupport,
    startListening,
    stopListening,
    clearTranscript
  } = useSpeechRecognition({
    language: sttLanguage,
    continuous: sttContinuous,
  });

  // TTS Actions
  const handleSpeak = () => {
    speak(ttsText, {
      rate,
      pitch,
      volume,
      voiceName: selectedVoiceName,
    });
  };

  // STT Actions
  const handleToggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-zinc-50">
      <Navbar />

      <main className="flex-grow w-full px-4 sm:px-6 lg:px-10 pt-28 pb-12">
        {/* Header Title Section */}
        <HeaderSection />

        {/* Global Web Speech Compatibility Warnings */}
        {(!recognitionSupport || (typeof window !== "undefined" && !window.speechSynthesis)) && (
          <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3 text-amber-800">
            <AlertCircle className="shrink-0 mt-0.5" size={20} />
            <div>
              <h3 className="font-semibold text-amber-900">Tính năng không được hỗ trợ đầy đủ</h3>
              <p className="text-sm mt-1">
                Trình duyệt hiện tại của bạn không hỗ trợ tất cả các tính năng của Web Speech API. Chúng tôi khuyên bạn nên sử dụng <strong className="font-semibold text-amber-950">Google Chrome</strong> hoặc <strong className="font-semibold text-amber-950">Microsoft Edge</strong> trên máy tính để có trải nghiệm tốt nhất.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Section 1: Text-to-Speech Section Component */}
          <TtsSection
            text={ttsText}
            setText={setTtsText}
            voices={voices}
            isSpeaking={isSpeaking}
            isPaused={isPaused}
            selectedVoiceName={selectedVoiceName}
            setSelectedVoiceName={setSelectedVoiceName}
            rate={rate}
            setRate={setRate}
            pitch={pitch}
            setPitch={setPitch}
            volume={volume}
            setVolume={setVolume}
            onSpeak={handleSpeak}
            onPauseResume={isPaused ? resume : pause}
            onStop={stop}
          />

          {/* Section 2: Speech-to-Text Section Component */}
          <SttSection
            isListening={isListening}
            finalTranscript={finalTranscript}
            interimTranscript={interimTranscript}
            sttError={sttError}
            recognitionSupport={recognitionSupport}
            sttLanguage={sttLanguage}
            setSttLanguage={setSttLanguage}
            sttContinuous={sttContinuous}
            setSttContinuous={setSttContinuous}
            onToggleListening={handleToggleListening}
            onClearTranscript={clearTranscript}
          />
        </div>

        {/* How to use guidelines */}
        <InstructionCard />
      </main>

      <Footer />
    </div>
  );
}
