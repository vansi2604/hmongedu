import React from "react";
import { Sparkles, Trash2, Languages, Edit3 } from "lucide-react";
import { PRESETS } from "../constants/readingConstants";

interface ReadingInputProps {
  text: string;
  onChangeText: (text: string) => void;
  onProcess: (text: string) => void;
  isVisible: boolean;
}

export function ReadingInput({
  text,
  onChangeText,
  onProcess,
  isVisible
}: ReadingInputProps) {
  if (!isVisible) return null;

  return (
    <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden p-6 md:p-8 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Edit3 className="text-indigo-600" size={20} />
          <h2 className="text-xl font-bold text-zinc-800">
            Nhập văn bản học tập
          </h2>
        </div>
        <button 
          onClick={() => {
            onChangeText("");
          }}
          className="text-xs text-zinc-400 hover:text-red-500 transition-colors flex items-center gap-1 font-semibold cursor-pointer"
        >
          <Trash2 size={14} />
          Xóa sạch ô nhập
        </button>
      </div>

      <textarea
        value={text}
        onChange={(e) => onChangeText(e.target.value)}
        placeholder="Nhập tay hoặc dán (Paste) trực tiếp đoạn văn bản tiếng Anh của bạn vào đây..."
        className="w-full min-h-45 bg-zinc-50 border border-zinc-200 rounded-2xl p-4 text-base text-zinc-800 placeholder-zinc-400 outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all leading-relaxed mb-6"
      />

      {/* Presets Grid */}
      <div className="mb-6">
        <span className="text-[11px] font-bold text-zinc-400 tracking-wider uppercase block mb-3">
          Chọn nhanh bài đọc thực hành mẫu:
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {PRESETS.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => {
                onChangeText(preset.text);
                onProcess(preset.text);
              }}
              className={`p-3 text-left rounded-xl border text-sm transition-all duration-200 flex flex-col gap-1.5 cursor-pointer ${
                text === preset.text
                  ? "bg-indigo-50 border-indigo-200 text-indigo-900 ring-1 ring-indigo-200"
                  : "bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-700"
              }`}
            >
              <span className="font-bold text-[10px] text-indigo-600 flex items-center gap-1 uppercase">
                <Sparkles size={11} /> Mẫu {idx + 1}
              </span>
              <span className="font-bold text-zinc-900 line-clamp-1">{preset.title}</span>
              <span className="text-xs text-zinc-400 line-clamp-1 leading-snug">
                {preset.text}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          onClick={() => onProcess(text)}
          disabled={!text.trim()}
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 cursor-pointer"
        >
          <Languages size={18} />
          Xử lý văn bản
        </button>
      </div>
    </div>
  );
}

export default ReadingInput;
