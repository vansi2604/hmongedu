import React from "react";
import {
  Mic,
  MicOff,
  RotateCcw,
  Globe,
  AlertCircle
} from "lucide-react";
import { SUPPORTED_LANGUAGES } from "../constants/speechConstants";

interface SttSectionProps {
  isListening: boolean;
  finalTranscript: string;
  interimTranscript: string;
  sttError: string;
  recognitionSupport: boolean;
  sttLanguage: string;
  setSttLanguage: (lang: string) => void;
  sttContinuous: boolean;
  setSttContinuous: (continuous: boolean) => void;
  onToggleListening: () => void;
  onClearTranscript: () => void;
}

export function SttSection({
  isListening,
  finalTranscript,
  interimTranscript,
  sttError,
  recognitionSupport,
  sttLanguage,
  setSttLanguage,
  sttContinuous,
  setSttContinuous,
  onToggleListening,
  onClearTranscript
}: SttSectionProps) {
  return (
    <div className="bg-white rounded-3xl border border-zinc-200/80 shadow-md p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-100">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl transition-colors ${isListening ? "bg-rose-50 text-rose-600 animate-pulse" : "bg-emerald-50 text-emerald-600"}`}>
              <Mic size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-zinc-900">Nhận diện (Speech-to-Text)</h2>
              <p className="text-xs text-zinc-500">Chuyển giọng nói thành văn bản</p>
            </div>
          </div>
          {isListening && (
            <span className="flex items-center gap-1.5 text-xs font-semibold text-rose-600 animate-pulse bg-rose-50 px-2.5 py-1 rounded-full">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-600"></span> Đang nghe
            </span>
          )}
        </div>

        {/* Status / Output Display */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-xs font-bold text-zinc-600 uppercase tracking-wider">Kết quả nhận diện</label>
            {(finalTranscript || interimTranscript) && (
              <button
                onClick={onClearTranscript}
                className="text-xs text-zinc-400 hover:text-zinc-600 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw size={12} /> Xóa kết quả
              </button>
            )}
          </div>

          <div className="w-full min-h-[140px] max-h-[220px] overflow-y-auto p-4 bg-zinc-50 border border-zinc-200 rounded-2xl text-sm transition-all flex flex-col justify-between">
            <div className="text-zinc-800 leading-relaxed whitespace-pre-wrap break-words">
              {finalTranscript ? (
                <span>{finalTranscript}</span>
              ) : (
                !interimTranscript && <span className="text-zinc-400 italic">Nhấp &quot;Bắt đầu nghe&quot; và nói vào micro của bạn...</span>
              )}
              {interimTranscript && (
                <span className="text-indigo-500 font-medium"> {interimTranscript}</span>
              )}
            </div>
          </div>
        </div>

        {/* Settings Configuration */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* STT Language Selector */}
          <div>
            <label className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Globe size={14} /> Chọn Ngôn ngữ nói
            </label>
            <select
              value={sttLanguage}
              onChange={(e) => setSttLanguage(e.target.value)}
              disabled={isListening}
              className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm text-zinc-800 disabled:opacity-50"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* Continuous Checkbox */}
          <div className="flex flex-col justify-end">
            <label className="inline-flex items-center gap-3 p-3 bg-zinc-50 border border-zinc-200/60 rounded-xl cursor-pointer hover:bg-zinc-100/50 transition-colors">
              <input
                type="checkbox"
                checked={sttContinuous}
                onChange={(e) => setSttContinuous(e.target.checked)}
                disabled={isListening}
                className="rounded accent-indigo-600 w-4 h-4"
              />
              <div>
                <span className="text-xs font-bold text-zinc-700 block">Nhận diện liên tục</span>
                <span className="text-[10px] text-zinc-400">Tiếp tục ghi âm sau khi dừng nói</span>
              </div>
            </label>
          </div>
        </div>

        {/* Error Box */}
        {sttError && (
          <div className="mb-6 p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-2 text-rose-700 text-xs">
            <AlertCircle className="shrink-0 mt-0.5" size={14} />
            <div>
              <span className="font-semibold">Lỗi nhận diện:</span> {sttError}
              {sttError === "not-allowed" && " (Vui lòng cho phép quyền truy cập micro)"}
            </div>
          </div>
        )}
      </div>

      {/* Buttons for STT */}
      <div className="pt-4 border-t border-zinc-100">
        {!recognitionSupport ? (
          <div className="text-center text-sm py-2.5 text-zinc-500 font-medium">
            Nhận diện giọng nói không được trình duyệt này hỗ trợ.
          </div>
        ) : (
          <button
            onClick={onToggleListening}
            className={`w-full py-3.5 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
              isListening
                ? "bg-rose-600 text-white hover:bg-rose-700 shadow-rose-600/10"
                : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-600/10"
            }`}
          >
            {isListening ? (
              <>
                <MicOff size={18} /> Dừng nghe (Stop Recording)
              </>
            ) : (
              <>
                <Mic size={18} /> Bắt đầu nghe (Record Voice)
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
