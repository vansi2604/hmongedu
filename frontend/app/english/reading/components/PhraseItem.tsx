import React from "react";
import { Trash2, Volume2 } from "lucide-react";

interface PhraseItemProps {
  phrase: string;
  translation: string;
  isLoading: boolean;
  onTranslationChange: (val: string) => void;
  onClear?: () => void;
  onSpeak?: () => void;
}

export function PhraseItem({
  phrase,
  translation,
  isLoading,
  onTranslationChange,
  onClear,
  onSpeak
}: PhraseItemProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-6">
        <div className="w-6 h-6 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        <span className="text-xs text-zinc-500 font-medium">Đang dịch cụm từ...</span>
      </div>
    );
  }

  if (!phrase) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Phrase header */}
      <div className="flex flex-col gap-2 bg-zinc-50 rounded-xl p-3 border border-zinc-100 relative group">
        <span className="text-[10px] font-bold text-zinc-400 tracking-wider uppercase block">
          Cụm từ đã bôi đen:
        </span>
        <div className="flex items-center justify-between gap-2">
          <p className="text-base font-semibold text-zinc-800 italic leading-snug font-mono">
            &ldquo;{phrase}&rdquo;
          </p>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {onSpeak && (
              <button
                onClick={onSpeak}
                className="p-1.5 text-zinc-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                title="Nghe cụm từ"
              >
                <Volume2 size={14} />
              </button>
            )}
            {onClear && (
              <button
                onClick={onClear}
                className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Xóa lựa chọn"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Translation input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[10px] font-bold text-emerald-800 tracking-wider uppercase">
          Nghĩa của cụm từ (Có thể sửa):
        </label>
        <textarea
          value={translation}
          onChange={(e) => onTranslationChange(e.target.value)}
          className="w-full text-zinc-800 font-semibold text-base bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none resize-none leading-relaxed"
          rows={2}
          placeholder="Nhập nghĩa cụm từ hoặc cấu trúc..."
        />
      </div>
    </div>
  );
}

export default PhraseItem;
