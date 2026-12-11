import React from "react";
import { Volume2, RefreshCw } from "lucide-react";

interface AudioButtonProps {
  onClick: (e: React.MouseEvent) => void;
  isPlaying: boolean;
  isLoading?: boolean;
  title?: string;
  size?: number;
  className?: string;
}

export function AudioButton({
  onClick,
  isPlaying,
  isLoading = false,
  title = "Nghe phát âm chuẩn",
  size = 16,
  className = ""
}: AudioButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={isPlaying || isLoading}
      className={`p-2 rounded-xl transition-all flex items-center justify-center ${
        isPlaying
          ? "bg-indigo-100 text-indigo-700 animate-pulse"
          : isLoading
          ? "bg-zinc-100 text-zinc-400"
          : "bg-sky-50 hover:bg-sky-100 text-sky-700 hover:text-sky-800"
      } ${className}`}
      title={title}
    >
      {isLoading ? (
        <RefreshCw size={size} className="animate-spin" />
      ) : (
        <Volume2 size={size} />
      )}
    </button>
  );
}
export default AudioButton;
