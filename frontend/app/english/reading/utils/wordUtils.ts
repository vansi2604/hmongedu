import { Paragraph, Token } from "../types/reading";

/**
 * Parses raw text input into a hierarchical structure of paragraphs, sentences, and words (tokens).
 */
export function parseTextToParagraphs(inputText: string): Paragraph[] {
  if (!inputText || !inputText.trim()) return [];

  // Split input into paragraphs by one or more newlines
  const rawParagraphs = inputText.split(/\n+/).filter(p => p.trim().length > 0);
  
  return rawParagraphs.map((paraText, paraIndex) => {
    // Split into sentences using a regex that splits on .?! followed by space or end of line
    const sentencesRaw = paraText.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g) || [paraText];

    return sentencesRaw.map((sentText, sentIndex) => {
      const sentenceId = `${paraIndex}-${sentIndex}`;
      const wordsRaw = sentText.trim().split(/\s+/).filter(w => w.length > 0);

      const tokens: Token[] = wordsRaw.map((wordRaw, wordIndex) => {
        // Strip punctuation from ends for lookup
        const cleanText = cleanWord(wordRaw);

        return {
          id: `${sentenceId}-${wordIndex}`,
          rawText: wordRaw,
          cleanText,
        };
      });

      return {
        id: sentenceId,
        text: sentText.trim(),
        tokens,
      };
    });
  });
}

/**
 * Strips leading and trailing punctuation from a word and converts to lowercase.
 */
export function cleanWord(word: string): string {
  return word
    .replace(/^[.,\/#!$%\^&\*;:{}=\-_`~()?"'’‘“”]+/g, "")
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'’‘“”]+$/g, "")
    .toLowerCase();
}
