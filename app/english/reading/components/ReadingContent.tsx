import React from "react";
import { Info } from "lucide-react";
import { Paragraph, Token, Sentence } from "../types/reading";
import { ReadingToolbar } from "./ReadingToolbar";
import { SentenceBlock } from "./SentenceBlock";

interface ReadingContentProps {
  paragraphs: Paragraph[];
  isInputVisible: boolean;
  onToggleInputVisible: () => void;
  onReset: () => void;
  selectedSentenceId: string;
  hoveredSentenceId: string;
  setHoveredSentenceId: (id: string) => void;
  selectedWord: string;
  onWordClick: (token: Token, sentence: Sentence) => void;
  onSentenceClick: (sentence: Sentence) => void;
  onTextSelection: () => void;
}

export function ReadingContent({
  paragraphs,
  isInputVisible,
  onToggleInputVisible,
  onReset,
  selectedSentenceId,
  hoveredSentenceId,
  setHoveredSentenceId,
  selectedWord,
  onWordClick,
  onSentenceClick,
  onTextSelection
}: ReadingContentProps) {
  return (
    <div className="bg-white rounded-3xl border border-zinc-200 p-6 md:p-8 shadow-sm flex flex-col gap-6">
      
      {/* Interactive Toolbar */}
      <ReadingToolbar
        isInputVisible={isInputVisible}
        onToggleInputVisible={onToggleInputVisible}
        onReset={onReset}
      />

      {/* Clean rendered interactive paragraphs */}
      <div 
        className="relative min-h-62.5 py-4 px-2 select-text"
        onMouseUp={onTextSelection}
      >
        {paragraphs.map((paragraph, paraIdx) => (
          <p key={paraIdx} className="mb-6 leading-loose text-zinc-700 text-base md:text-lg flex flex-wrap gap-x-1">
            {paragraph.map((sentence) => {
              const isSelected = selectedSentenceId === sentence.id;
              const isHovered = hoveredSentenceId === sentence.id;
              
              return (
                <SentenceBlock
                  key={sentence.id}
                  sentence={sentence}
                  isSelected={isSelected}
                  isHovered={isHovered}
                  selectedWord={selectedWord}
                  onMouseEnter={() => setHoveredSentenceId(sentence.id)}
                  onMouseLeave={() => setHoveredSentenceId("")}
                  onWordClick={onWordClick}
                  onSentenceClick={onSentenceClick}
                />
              );
            })}
          </p>
        ))}
      </div>

      {/* Elegant Instruction box */}
      <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 md:p-5 flex gap-3 text-sm text-zinc-600 leading-relaxed mt-4">
        <Info className="text-indigo-500 shrink-0 mt-0.5 animate-pulse" size={18} />
        <div className="flex flex-col gap-1.5">
          <span className="font-bold text-zinc-800 text-sm">Hướng dẫn học đoạn văn thông minh:</span>
          <ul className="list-disc pl-4 space-y-1.5 text-xs text-zinc-500 font-medium">
            <li><strong>Dịch câu:</strong> Nhấp vào một từ bất kỳ, câu chứa từ đó sẽ tự động được khoanh vùng màu tím nhạt và hiện bản dịch câu ở cột bên trái.</li>
            <li><strong>Dịch từ điển:</strong> Hệ thống tự động truy vấn âm thanh, phiên âm phát âm chuẩn bản xứ và định nghĩa Oxford cùng nghĩa dịch tiếng Việt của từ đó.</li>
            <li><strong>Tra cứu cụm từ:</strong> Bằng cách bôi đen nhiều từ liên tiếp (ví dụ: &quot;not only about&quot;, &quot;focus on&quot;), cột 2 sẽ tự động cập nhật bản dịch cụm từ.</li>
            <li><strong>Hỗ trợ ghi chú:</strong> Bạn có thể trực tiếp gõ chỉnh sửa nội dung dịch trong các ô bên trái để tự tạo ghi chú bài học theo cách hiểu của mình.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ReadingContent;
