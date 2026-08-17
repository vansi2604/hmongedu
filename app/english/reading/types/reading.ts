// Types for English Reading Module

export interface Token {
  id: string;
  rawText: string;
  cleanText: string;
}

export interface Sentence {
  id: string;
  text: string;
  tokens: Token[];
}

export type Paragraph = Sentence[];

export interface WordData {
  word: string;
  phonetic: string;
  audio: string;
  partOfSpeech: string;
  definition: string;
  vietnamese: string;
}

export interface DictionaryPhonetic {
  text?: string;
  audio?: string;
}

export interface DictionaryDefinition {
  definition?: string;
}

export interface DictionaryMeaning {
  partOfSpeech?: string;
  definitions?: DictionaryDefinition[];
}

export interface DictionaryEntry {
  word?: string;
  phonetic?: string;
  phonetics?: DictionaryPhonetic[];
  meanings?: DictionaryMeaning[];
}

export interface PresetText {
  title: string;
  text: string;
}
