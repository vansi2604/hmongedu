import React from "react";
import { BookMarked, Sparkles, Languages, Info, RefreshCw, Volume2, VolumeX } from "lucide-react";
import { WordData } from "../types/reading";
import { AudioButton } from "./AudioButton";
import { PhraseItem } from "./PhraseItem";

interface TranslationPanelProps {
  // Word state
  wordData: WordData | null;
  isLoadingWord: boolean;
  isPlayingWordAudio: boolean;
  onPlayWordAudio: (url: string) => void;
  onWordDataChange: (data: WordData) => void;
  autoPronounceWord?: boolean;
  onToggleAutoWord?: () => void;

  // Phrase state
  selectedPhrase: string;
  phraseTranslation: string;
  isLoadingPhrase: boolean;
  onPhraseTranslationChange: (val: string) => void;
  onClearPhrase: () => void;
  onSpeakPhrase?: (phrase: string) => void;
  autoPronouncePhrase?: boolean;
  onToggleAutoPhrase?: () => void;

  // Sentence state
  selectedSentence: string;
  sentenceTranslation: string;
  isLoadingSentence: boolean;
  onSentenceTranslationChange: (val: string) => void;
  onSpeakSentence?: (sentence: string) => void;
  autoPronounceSentence?: boolean;
  onToggleAutoSentence?: () => void;
}

export function TranslationPanel({
  wordData,
  isLoadingWord,
  isPlayingWordAudio,
  onPlayWordAudio,
  onWordDataChange,
  autoPronounceWord = true,
  onToggleAutoWord,

  selectedPhrase,
  phraseTranslation,
  isLoadingPhrase,
  onPhraseTranslationChange,
  onClearPhrase,
  onSpeakPhrase,
  autoPronouncePhrase = true,
  onToggleAutoPhrase,

  selectedSentence,
  sentenceTranslation,
  isLoadingSentence,
  onSentenceTranslationChange,
  onSpeakSentence,
  autoPronounceSentence = true,
  onToggleAutoSentence
}: TranslationPanelProps) {
  return (
    <div className="flex flex-col gap-6 w-full">
      
      {/* Box 1: NGHĨA CỦA TỪ */}
      <div className="bg-white rounded-2xl border border-sky-100 shadow-sm overflow-hidden flex flex-col transition-all hover:shadow-md">
        <div className="bg-sky-50 px-4 py-3 border-b border-sky-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sky-800 font-bold text-sm select-none">
            <BookMarked size={16} />
            <span>1. NGHĨA CỦA TỪ</span>
          </div>
          <div className="flex items-center gap-2">
            {onToggleAutoWord && (
              <button
                onClick={onToggleAutoWord}
                className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all border outline-none select-none cursor-pointer ${
                  autoPronounceWord
                    ? "bg-sky-100 text-sky-800 border-sky-300 hover:bg-sky-200"
                    : "bg-zinc-100 text-zinc-400 border-zinc-200 hover:bg-zinc-200"
                }`}
                title={autoPronounceWord ? "Tắt tự động phát âm từ" : "Bật tự động phát âm từ"}
              >
                {autoPronounceWord ? <Volume2 size={11} /> : <VolumeX size={11} />}
                <span>Auto</span>
              </button>
            )}
            {wordData?.word && (
              <span className="text-[10px] bg-sky-200 text-sky-900 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider select-none">
                Word
              </span>
            )}
          </div>
        </div>
        
        <div className="p-5 grow flex flex-col justify-center min-h-40">
          {isLoadingWord ? (
            <div className="flex flex-col items-center justify-center gap-3 py-6">
              <RefreshCw className="animate-spin text-sky-600" size={24} />
              <span className="text-xs text-zinc-500 font-medium">Đang tra cứu từ điển...</span>
            </div>
          ) : wordData ? (
            <div className="flex flex-col gap-4">
              {/* Word header */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <h3 className="text-2xl font-bold text-zinc-900 tracking-tight">
                    {wordData.word}
                  </h3>
                  {wordData.phonetic && (
                    <span className="text-sm text-zinc-500 font-mono">
                      {wordData.phonetic}
                    </span>
                  )}
                  {wordData.partOfSpeech && (
                    <span className="text-xs font-semibold bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded uppercase">
                      {wordData.partOfSpeech}
                    </span>
                  )}
                </div>
                
                {wordData.audio && (
                  <AudioButton
                    onClick={() => onPlayWordAudio(wordData.audio)}
                    isPlaying={isPlayingWordAudio}
                    title="Nghe phát âm chuẩn"
                  />
                )}
              </div>

              {/* Vietnamese input translation */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-sky-800 tracking-wider uppercase">
                  Nghĩa tiếng Việt (Có thể sửa):
                </label>
                <textarea
                  value={wordData.vietnamese}
                  onChange={(e) => onWordDataChange({ ...wordData, vietnamese: e.target.value })}
                  className="w-full text-zinc-800 font-semibold text-base bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 focus:bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all outline-none resize-none leading-relaxed"
                  rows={2}
                  placeholder="Nhập nghĩa tiếng Việt..."
                />
              </div>

              {/* English Definition */}
              {wordData.definition && (
                <div className="flex flex-col gap-1 bg-zinc-50 rounded-xl p-3 border border-zinc-100">
                  <span className="text-[10px] font-bold text-zinc-400 tracking-wider uppercase">
                    Định nghĩa Oxford:
                  </span>
                  <p className="text-xs text-zinc-600 italic leading-relaxed">
                    {wordData.definition}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6">
              <Info className="mx-auto text-sky-300 mb-2" size={24} />
              <p className="text-xs text-zinc-500 font-semibold max-w-55 mx-auto leading-relaxed">
                Hãy nhấp chuột vào một từ bất kỳ trong đoạn văn bên phải để xem nghĩa tiếng Việt và tiếng Anh.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Box 2: NGHĨA CỦA CỤM TỪ */}
      <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-hidden flex flex-col transition-all hover:shadow-md">
        <div className="bg-emerald-50 px-4 py-3 border-b border-emerald-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm select-none">
            <Sparkles size={16} />
            <span>2. NGHĨA CỦA CỤM TỪ</span>
          </div>
          <div className="flex items-center gap-2">
            {onToggleAutoPhrase && (
              <button
                onClick={onToggleAutoPhrase}
                className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all border outline-none select-none cursor-pointer ${
                  autoPronouncePhrase
                    ? "bg-emerald-100 text-emerald-800 border-emerald-300 hover:bg-emerald-200"
                    : "bg-zinc-100 text-zinc-400 border-zinc-200 hover:bg-zinc-200"
                }`}
                title={autoPronouncePhrase ? "Tắt tự động phát âm cụm từ" : "Bật tự động phát âm cụm từ"}
              >
                {autoPronouncePhrase ? <Volume2 size={11} /> : <VolumeX size={11} />}
                <span>Auto</span>
              </button>
            )}
            {selectedPhrase && (
              <span className="text-[10px] bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider select-none">
                Phrase
              </span>
            )}
          </div>
        </div>

        <div className="p-5 grow flex flex-col justify-center min-h-40">
          {selectedPhrase ? (
            <PhraseItem
              phrase={selectedPhrase}
              translation={phraseTranslation}
              isLoading={isLoadingPhrase}
              onTranslationChange={onPhraseTranslationChange}
              onClear={onClearPhrase}
              onSpeak={() => onSpeakPhrase?.(selectedPhrase)}
            />
          ) : (
            <div className="text-center py-6">
              <Info className="mx-auto text-emerald-300 mb-2" size={24} />
              <p className="text-xs text-zinc-500 font-semibold max-w-55 mx-auto leading-relaxed">
                Nhấn giữ chuột trái và bôi đen một cụm từ (từ 2 từ trở lên) trong đoạn văn bên phải để xem nghĩa.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Box 3: NGHĨA CỦA CÂU / ĐOẠN */}
      <div className="bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden flex flex-col transition-all hover:shadow-md">
        <div className="bg-purple-50 px-4 py-3 border-b border-purple-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-purple-800 font-bold text-sm select-none">
            <Languages size={16} />
            <span>3. NGHĨA CỦA CÂU / ĐOẠN</span>
          </div>
          <div className="flex items-center gap-2">
            {onToggleAutoSentence && (
              <button
                onClick={onToggleAutoSentence}
                className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all border outline-none select-none cursor-pointer ${
                  autoPronounceSentence
                    ? "bg-purple-100 text-purple-800 border-purple-300 hover:bg-purple-200"
                    : "bg-zinc-100 text-zinc-400 border-zinc-200 hover:bg-zinc-200"
                }`}
                title={autoPronounceSentence ? "Tắt tự động phát âm câu" : "Bật tự động phát âm câu"}
              >
                {autoPronounceSentence ? <Volume2 size={11} /> : <VolumeX size={11} />}
                <span>Auto</span>
              </button>
            )}
            {selectedSentence && (
              <span className="text-[10px] bg-purple-200 text-purple-900 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider select-none">
                Sentence
              </span>
            )}
          </div>
        </div>

        <div className="p-5 grow flex flex-col justify-center min-h-40">
          {isLoadingSentence ? (
            <div className="flex flex-col items-center justify-center gap-3 py-6">
              <RefreshCw className="animate-spin text-purple-600" size={24} />
              <span className="text-xs text-zinc-500 font-medium">Đang phân tích và dịch câu...</span>
            </div>
          ) : selectedSentence ? (
            <div className="flex flex-col gap-4">
              {/* Original Sentence */}
              <div className="flex flex-col gap-2 bg-zinc-50 rounded-xl p-3 border border-zinc-100 relative group">
                <span className="text-[10px] font-bold text-zinc-400 tracking-wider uppercase block">
                  Câu trong đoạn văn:
                </span>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-zinc-700 leading-relaxed">
                    {selectedSentence}
                  </p>
                  {onSpeakSentence && (
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <AudioButton
                        onClick={() => onSpeakSentence(selectedSentence)}
                        isPlaying={false}
                        title="Nghe phát âm câu"
                        size={12}
                        className="p-1.5"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Translation input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-purple-800 tracking-wider uppercase">
                  Dịch nghĩa câu (Có thể sửa):
                </label>
                <textarea
                  value={sentenceTranslation}
                  onChange={(e) => onSentenceTranslationChange(e.target.value)}
                  className="w-full text-zinc-800 font-medium text-sm bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all outline-none resize-none leading-relaxed"
                  rows={3}
                  placeholder="Nhập bản dịch tiếng Việt của câu này..."
                />
              </div>
            </div>
          ) : (
            <div className="text-center py-6">
              <Info className="mx-auto text-purple-300 mb-2" size={24} />
              <p className="text-xs text-zinc-500 font-semibold max-w-55 mx-auto leading-relaxed">
                Khi nhấp vào từ vựng, câu chứa từ đó sẽ được tự động hiển thị bản dịch tiếng Việt tại đây.
              </p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}

export default TranslationPanel;
