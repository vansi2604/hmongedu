import React from "react";
import { CheckCircle2 } from "lucide-react";

export function InstructionCard() {
  return (
    <div className="mt-12 bg-white rounded-3xl border border-zinc-200/80 shadow-md p-6">
      <h3 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
        <CheckCircle2 size={20} className="text-emerald-500" /> Hướng dẫn Thử nghiệm
      </h3>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-zinc-600">
        <li className="p-3.5 bg-zinc-50 rounded-2xl border border-zinc-100">
          <strong className="text-zinc-800 block mb-1">Cách thử Text-to-Speech:</strong>
          Nhập một đoạn văn tiếng Anh hoặc tiếng Việt vào ô nhập liệu, chọn giọng tương ứng và bấm nút <span className="font-semibold text-indigo-600">Phát âm</span>. Bạn có thể kéo thanh trượt để thay đổi giọng đọc và tốc độ để cảm nhận sự khác biệt.
        </li>
        <li className="p-3.5 bg-zinc-50 rounded-2xl border border-zinc-100">
          <strong className="text-zinc-800 block mb-1">Cách thử Speech-to-Text:</strong>
          Chọn ngôn ngữ tương ứng (ví dụ: English cho tiếng Anh), bấm nút <span className="font-semibold text-indigo-600">Bắt đầu nghe</span>, cho phép trình duyệt truy cập micro, và bắt đầu nói. Các từ ngữ bạn nói sẽ xuất hiện ngay lập tức trên màn hình.
        </li>
      </ul>
    </div>
  );
}
