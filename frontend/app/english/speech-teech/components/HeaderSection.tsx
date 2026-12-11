import React from "react";
import { Sparkles } from "lucide-react";

export function HeaderSection() {
  return (
    <div className="text-center mb-12">
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
        <Sparkles size={14} /> Công cụ Thử nghiệm
      </div>
      <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-900 tracking-tight">
        Web Speech API Test Playground
      </h1>
      <p className="mt-3 text-zinc-500 max-w-2xl mx-auto text-base">
        Thử nghiệm trực quan các tính năng Chuyển văn bản thành giọng nói (TTS) và Nhận diện giọng nói (STT) tích hợp sẵn trong trình duyệt của bạn.
      </p>
    </div>
  );
}
