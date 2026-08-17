import React from "react";
import { Sentence, Token } from "../types/reading";
import { WordItem } from "./WordItem";

interface SentenceBlockProps {
  sentence: Sentence;
  isSelected: boolean;
  isHovered: boolean;
  selectedWord: string;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onWordClick: (token: Token, sentence: Sentence) => void;
  onSentenceClick: (sentence: Sentence) => void;
}

export function SentenceBlock({
  sentence,
  isSelected,
  isHovered,
  selectedWord,
  onMouseEnter,
  onMouseLeave,
  onWordClick,
  onSentenceClick
}: SentenceBlockProps) {
  return (
    <span
      onClick={() => onSentenceClick(sentence)}
      className={`inline flex-wrap transition-all duration-200 rounded-lg px-1 py-0.5 cursor-pointer ${
        isSelected
          ? "bg-indigo-50/80 text-zinc-900 ring-2 ring-indigo-100/50"
          : isHovered
          ? "bg-zinc-100/80 text-zinc-900"
          : ""
      }`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {sentence.tokens.map((token) => {
        const isWordSelected = selectedWord.toLowerCase() === token.cleanText.toLowerCase();
        return (
          <WordItem
            key={token.id}
            token={token}
            sentence={sentence}
            isSelected={isWordSelected}
            onClick={onWordClick}
          />
        );
      })}
    </span>
  );
}

export default SentenceBlock;
