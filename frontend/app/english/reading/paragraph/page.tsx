"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

// Modular Imports
import { useReading } from "../hooks/useReading";
import { ReadingInput } from "../components/ReadingInput";
import { ReadingContent } from "../components/ReadingContent";
import { TranslationPanel } from "../components/TranslationPanel";

export default function EnglishReadingParagraph() {
  const {
    text,
    setText,
    isInputVisible,
    setIsInputVisible,
    isProcessed,
    paragraphs,
    selectedWord,
    wordData,
    setWordData,
    isLoadingWord,
    isPlayingAudio,
    selectedPhrase,
    setSelectedPhrase,
    phraseTranslation,
    setPhraseTranslation,
    isLoadingPhrase,
    selectedSentence,
    sentenceTranslation,
    setSentenceTranslation,
    isLoadingSentence,
    hoveredSentenceId,
    setHoveredSentenceId,
    selectedSentenceId,
    autoPronounceWord,
    setAutoPronounceWord,
    autoPronouncePhrase,
    setAutoPronouncePhrase,
    autoPronounceSentence,
    setAutoPronounceSentence,
    processText,
    handleWordClick,
    handleSentenceClick,
    handleTextSelection,
    playWordAudio,
    playSentenceAudio,
    handleReset,
  } = useReading();

  return (
    <div className="flex flex-col min-h-screen w-full">
      <Navbar />
      
      <main className="grow w-full pt-28 pb-16 bg-zinc-50">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6 select-none">
            <Link href="/" className="hover:text-indigo-600 transition-colors">
              Trang chủ
            </Link>
            <span>/</span>
            <span className="text-zinc-400">Tiếng Anh</span>
            <span>/</span>
            <span className="text-zinc-400">Luyện đọc</span>
            <span>/</span>
            <span className="text-zinc-800 font-medium">Paragraph</span>
          </nav>

          {/* Back button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 mb-6 group transition-colors select-none"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Quay lại Trang chủ
          </Link>

          {/* Header */}
          <div className="w-full mb-10 select-none">
            <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-3 tracking-tight">
              Luyện đọc đoạn văn tương tác
            </h1>
            <p className="text-zinc-600 leading-relaxed text-base md:text-lg">
              Nhập đoạn văn của riêng bạn hoặc chọn từ các bài đọc có sẵn. Di chuột để làm nổi bật câu, click vào từ để tra nghĩa Anh - Việt, bôi đen để dịch cụm từ ngay lập tức.
            </p>
          </div>

          {/* Content Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* COLUMN 1: LEFT SIDEBAR (1/3 Width) - Translation Panels */}
            <div className="lg:col-span-1 flex flex-col gap-6 order-2 lg:order-1">
              <TranslationPanel
                // Word state
                wordData={wordData}
                isLoadingWord={isLoadingWord}
                isPlayingWordAudio={isPlayingAudio}
                onPlayWordAudio={playWordAudio}
                onWordDataChange={setWordData}
                autoPronounceWord={autoPronounceWord}
                onToggleAutoWord={() => setAutoPronounceWord(!autoPronounceWord)}

                // Phrase state
                selectedPhrase={selectedPhrase}
                phraseTranslation={phraseTranslation}
                isLoadingPhrase={isLoadingPhrase}
                onPhraseTranslationChange={setPhraseTranslation}
                onClearPhrase={() => setSelectedPhrase("")}
                onSpeakPhrase={playSentenceAudio} // Uses browser synthesis to play selected phrase
                autoPronouncePhrase={autoPronouncePhrase}
                onToggleAutoPhrase={() => setAutoPronouncePhrase(!autoPronouncePhrase)}

                // Sentence state
                selectedSentence={selectedSentence}
                sentenceTranslation={sentenceTranslation}
                isLoadingSentence={isLoadingSentence}
                onSentenceTranslationChange={setSentenceTranslation}
                onSpeakSentence={playSentenceAudio} // Uses browser synthesis to play selected sentence
                autoPronounceSentence={autoPronounceSentence}
                onToggleAutoSentence={() => setAutoPronounceSentence(!autoPronounceSentence)}
              />
            </div>

            {/* COLUMN 2: MAIN PANEL (2/3 Width) - Text Inputs or Interactive Text Viewer */}
            <div className="lg:col-span-2 flex flex-col gap-6 order-1 lg:order-2">
              {/* Input section (Collapsible) */}
              <ReadingInput
                text={text}
                onChangeText={setText}
                onProcess={processText}
                isVisible={!isProcessed || isInputVisible}
              />

              {/* Reader Section */}
              {isProcessed && (
                <ReadingContent
                  paragraphs={paragraphs}
                  isInputVisible={isInputVisible}
                  onToggleInputVisible={() => setIsInputVisible(!isInputVisible)}
                  onReset={handleReset}
                  selectedSentenceId={selectedSentenceId}
                  hoveredSentenceId={hoveredSentenceId}
                  setHoveredSentenceId={setHoveredSentenceId}
                  selectedWord={selectedWord}
                  onWordClick={handleWordClick}
                  onSentenceClick={handleSentenceClick}
                  onTextSelection={handleTextSelection}
                />
              )}
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
