import React from "react";
import { Token, Sentence } from "../types/reading";

interface WordItemProps {
  token: Token;
  sentence: Sentence;
  isSelected: boolean;
  onClick: (token: Token, sentence: Sentence) => void;
}

export function WordItem({ token, sentence, isSelected, onClick }: WordItemProps) {
  return (
    <span
      onClick={(e) => {
        e.stopPropagation();
        onClick(token, sentence);
      }}
      className={`cursor-pointer inline-block mx-px px-1 rounded transition-all duration-150 ${
        isSelected
          ? "bg-indigo-600 text-white font-bold shadow-md transform scale-105"
          : "hover:bg-indigo-100 hover:text-indigo-800 text-zinc-800"
      }`}
    >
      {token.rawText}
    </span>
  );
}

export default WordItem;
