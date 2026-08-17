import React from "react";
import {
  Volume2,
  Play,
  Pause,
  Square,
  Globe,
  Settings,
  VolumeX,
  Volume1
} from "lucide-react";

interface TtsSectionProps {
  text: string;
  setText: (text: string) => void;
  voices: SpeechSynthesisVoice[];
  isSpeaking: boolean;
  isPaused: boolean;
  selectedVoiceName: string;
  setSelectedVoiceName: (name: string) => void;
  rate: number;
  setRate: (rate: number) => void;
  pitch: number;
  setPitch: (pitch: number) => void;
  volume: number;
  setVolume: (volume: number) => void;
  onSpeak: () => void;
  onPauseResume: () => void;
  onStop: () => void;
}

export function TtsSection({
  text,
  setText,
  voices,
  isSpeaking,
  isPaused,
  selectedVoiceName,
  setSelectedVoiceName,
  rate,
  setRate,
  pitch,
  setPitch,
  volume,
  setVolume,
  onSpeak,
  onPauseResume,
  onStop
}: TtsSectionProps) {
  return (
    <div className="bg-white rounded-3xl border border-zinc-200/80 shadow-md p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-100">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
              <Volume2 size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-zinc-900">Phát âm (Text-to-Speech)</h2>
              <p className="text-xs text-zinc-500">Chuyển văn bản thành giọng nói</p>
            </div>
          </div>
          {isSpeaking && (
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-600"></span>
            </span>
          )}
        </div>

        {/* Text Input */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-2">
            Văn bản cần phát âm
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full min-h-[120px] p-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-zinc-800 transition-all text-sm resize-none"
            placeholder="Nhập bất kỳ từ hoặc câu nào..."
          />
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Voice Selection */}
          <div className="col-span-1 md:col-span-2">
            <label className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Globe size={14} /> Giọng đọc / Ngôn ngữ
            </label>
            <select
              value={selectedVoiceName}
              onChange={(e) => setSelectedVoiceName(e.target.value)}
              className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm text-zinc-800"
            >
              {voices.length === 0 ? (
                <option>Đang tải danh sách giọng đọc...</option>
              ) : (
                voices.map((voice) => (
                  <option key={voice.name} value={voice.name}>
                    {voice.name} ({voice.lang})
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Volume Slider */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-zinc-600 uppercase tracking-wider flex items-center gap-1">
                {volume === 0 ? <VolumeX size={14} /> : volume < 0.5 ? <Volume1 size={14} /> : <Volume2 size={14} />} Âm lượng
              </label>
              <span className="text-xs font-semibold text-zinc-500">{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-zinc-100 rounded-lg appearance-none"
            />
          </div>

          {/* Pitch Slider */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-zinc-600 uppercase tracking-wider flex items-center gap-1">
                <Settings size={14} /> Cao độ (Pitch)
              </label>
              <span className="text-xs font-semibold text-zinc-500">{pitch.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={pitch}
              onChange={(e) => setPitch(parseFloat(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-zinc-100 rounded-lg appearance-none"
            />
          </div>

          {/* Speed Slider */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-zinc-600 uppercase tracking-wider flex items-center gap-1">
                Tốc độ đọc (Rate)
              </label>
              <span className="text-xs font-semibold text-zinc-500">{rate.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(parseFloat(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-zinc-100 rounded-lg appearance-none"
            />
          </div>
        </div>
      </div>

      {/* Buttons for TTS */}
      <div className="flex flex-wrap gap-3 pt-4 border-t border-zinc-100">
        <button
          onClick={onSpeak}
          className="flex-1 min-w-[120px] px-5 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10 cursor-pointer"
        >
          <Play size={16} fill="currentColor" /> Phát âm
        </button>

        <button
          onClick={onPauseResume}
          disabled={!isSpeaking}
          className="px-5 py-3 border border-zinc-200 text-zinc-700 font-semibold rounded-xl hover:bg-zinc-50 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isPaused ? <Play size={16} /> : <Pause size={16} />}
          {isPaused ? "Tiếp tục" : "Tạm dừng"}
        </button>

        <button
          onClick={onStop}
          disabled={!isSpeaking && !isPaused}
          className="px-5 py-3 border border-zinc-200 text-rose-600 border-rose-100 hover:bg-rose-50 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <Square size={16} fill="currentColor" /> Dừng
        </button>
      </div>
    </div>
  );
}
