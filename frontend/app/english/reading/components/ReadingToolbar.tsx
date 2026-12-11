import React from "react";
import { Eye, EyeOff, RefreshCw } from "lucide-react";

interface ReadingToolbarProps {
  isInputVisible: boolean;
  onToggleInputVisible: () => void;
  onReset: () => void;
}

export function ReadingToolbar({
  isInputVisible,
  onToggleInputVisible,
  onReset
}: ReadingToolbarProps) {
  return (
    <div className="flex items-center justify-between border-b border-zinc-100 pb-4 flex-wrap gap-3">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-base select-none">
          A
        </div>
        <div>
          <h2 className="text-lg font-bold text-zinc-900 leading-none mb-1">
            Giao diện đọc tương tác
          </h2>
          <span className="text-xs text-zinc-400 font-medium">
            Bôi đen cụm từ để dịch | Nhấp vào một từ để xem giải nghĩa
          </span>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleInputVisible}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 text-xs font-semibold text-zinc-600 transition-colors cursor-pointer select-none"
        >
          {isInputVisible ? (
            <>
              <EyeOff size={14} />
              Ẩn ô nhập
            </>
          ) : (
            <>
              <Eye size={14} />
              Hiện ô nhập
            </>
          )}
        </button>
        
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-zinc-700 transition-colors cursor-pointer select-none"
        >
          <RefreshCw size={14} />
          Thay thế văn bản khác
        </button>
      </div>
    </div>
  );
}

export default ReadingToolbar;
