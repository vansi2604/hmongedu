import { DictionaryEntry } from "../types/reading";

/**
 * Translates a given text (word, phrase, or sentence) to Vietnamese using Google's public translation API.
 */
export async function translateToVietnamese(text: string): Promise<string> {
  if (!text || text.trim().length === 0) return "";
  try {
    const response = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(text.trim())}`
    );
    if (!response.ok) throw new Error("Translation failed");
    const data = (await response.json()) as Array<Array<[string, ...unknown[]]>>;
    return data[0].map((item) => item[0]).join("");
  } catch (error) {
    console.error("Translation API error:", error);
    return "";
  }
}

/**
 * Fetches English definitions and pronunciation audio for a word using the free Dictionary API.
 */
export async function fetchEnglishDictionary(word: string): Promise<DictionaryEntry | null> {
  if (!word) return null;
  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
    if (!response.ok) throw new Error("Dictionary lookup failed");
    const data = await response.json();
    return data[0] as DictionaryEntry;
  } catch (error) {
    console.error("Dictionary API error:", error);
    return null;
  }
}
