import { useState } from "react";
import { Paragraph, Token, Sentence, WordData } from "../types/reading";
import { parseTextToParagraphs } from "../utils/wordUtils";
import { translateToVietnamese, fetchEnglishDictionary } from "../services/readingApi";
import { getSelectedPhraseText } from "../utils/phraseUtils";
import { audioService } from "../services/audioService";
import { useSpeechSynthesis } from "./useSpeechSynthesis";
import { PRESETS } from "../constants/readingConstants";

export function useReading() {
  const [text, setText] = useState<string>(PRESETS[0].text);
  const [isInputVisible, setIsInputVisible] = useState<boolean>(false);
  const [isProcessed, setIsProcessed] = useState<boolean>(true);
  const [paragraphs, setParagraphs] = useState<Paragraph[]>(() => parseTextToParagraphs(PRESETS[0].text));

  // Selection states
  const [selectedWord, setSelectedWord] = useState<string>("");
  const [wordData, setWordData] = useState<WordData | null>(null);
  const [isLoadingWord, setIsLoadingWord] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  const [selectedPhrase, setSelectedPhrase] = useState<string>("");
  const [phraseTranslation, setPhraseTranslation] = useState<string>("");
  const [isLoadingPhrase, setIsLoadingPhrase] = useState<boolean>(false);

  const [selectedSentence, setSelectedSentence] = useState<string>("");
  const [selectedSentenceId, setSelectedSentenceId] = useState<string>("");
  const [sentenceTranslation, setSentenceTranslation] = useState<string>("");
  const [isLoadingSentence, setIsLoadingSentence] = useState<boolean>(false);
  const [hoveredSentenceId, setHoveredSentenceId] = useState<string>("");

  // Auto pronounce configurations
  const [autoPronounceWord, setAutoPronounceWord] = useState<boolean>(true);
  const [autoPronouncePhrase, setAutoPronouncePhrase] = useState<boolean>(true);
  const [autoPronounceSentence, setAutoPronounceSentence] = useState<boolean>(true);

  // Web Speech synthesis for reading sentences
  const { speak, isSpeaking, stop } = useSpeechSynthesis();

  // Process text logic
  const processText = (inputText: string) => {
    if (!inputText || !inputText.trim()) return;

    const parsedParagraphs = parseTextToParagraphs(inputText);
    setParagraphs(parsedParagraphs);
    setIsProcessed(true);
    setIsInputVisible(false);

    // Clear old state
    setSelectedWord("");
    setWordData(null);
    setSelectedPhrase("");
    setPhraseTranslation("");
    setSelectedSentence("");
    setSelectedSentenceId("");
    setSentenceTranslation("");
    stop();
  };

  // Click on a word
  const handleWordClick = async (token: Token, sentence: Sentence) => {
    const word = token.cleanText;
    if (!word) return;

    setSelectedWord(token.cleanText);
    setSelectedSentence(sentence.text);
    setSelectedSentenceId(sentence.id);

    setIsLoadingWord(true);
    setIsLoadingSentence(true);
    setWordData(null);
    setSentenceTranslation("");

    try {
      const dictPromise = fetchEnglishDictionary(word);
      const viWordPromise = translateToVietnamese(word);
      const viSentencePromise = translateToVietnamese(sentence.text);

      const [dictResult, viWordResult, viSentenceResult] = await Promise.all([
        dictPromise,
        viWordPromise,
        viSentencePromise
      ]);

      if (dictResult) {
        const meanings = dictResult.meanings || [];
        const partOfSpeech = meanings[0]?.partOfSpeech || "";
        const definition = meanings[0]?.definitions?.[0]?.definition || "Không tìm thấy định nghĩa chi tiết.";
        const phonetic = dictResult.phonetic || dictResult.phonetics?.[0]?.text || "";

        let audioUrl = "";
        const phonetics = dictResult.phonetics || [];
        for (const p of phonetics) {
          if (p.audio && p.audio.trim().length > 0) {
            audioUrl = p.audio;
            break;
          }
        }

        setWordData({
          word: dictResult.word || word,
          phonetic,
          audio: audioUrl,
          partOfSpeech,
          definition,
          vietnamese: viWordResult || "",
        });

        // Automatically pronounce the word
        if (autoPronounceWord) {
          if (audioUrl) {
            playWordAudio(audioUrl);
          } else {
            // Fallback to browser TTS for the word
            playSentenceAudio(word);
          }
        }
      } else {
        setWordData({
          word,
          phonetic: "",
          audio: "",
          partOfSpeech: "",
          definition: "Không có định nghĩa tiếng Anh Oxford.",
          vietnamese: viWordResult || "Chưa dịch được",
        });

        // Fallback to browser TTS for the word
        if (autoPronounceWord) {
          playSentenceAudio(word);
        }
      }

      setSentenceTranslation(viSentenceResult || "Không thể dịch câu này tự động.");
    } catch (error) {
      console.error("Lỗi khi tải thông tin:", error);
    } finally {
      setIsLoadingWord(false);
      setIsLoadingSentence(false);
    }
  };

  // Click on a sentence to play audio and translate
  const handleSentenceClick = async (sentence: Sentence) => {
    setSelectedSentence(sentence.text);
    setSelectedSentenceId(sentence.id);
    setSelectedWord("");
    setWordData(null);

    setIsLoadingSentence(true);
    setSentenceTranslation("");

    // Automatically speak sentence immediately
    if (autoPronounceSentence) {
      playSentenceAudio(sentence.text);
    }

    try {
      const viSentenceResult = await translateToVietnamese(sentence.text);
      setSentenceTranslation(viSentenceResult || "Không thể dịch câu này tự động.");
    } catch (error) {
      console.error("Lỗi khi dịch câu:", error);
    } finally {
      setIsLoadingSentence(false);
    }
  };

  // Text selection handler (drag mouse to select phrase)
  const handleTextSelection = async () => {
    const selectedText = getSelectedPhraseText();
    if (selectedText) {
      setSelectedPhrase(selectedText);
      setIsLoadingPhrase(true);
      setPhraseTranslation("");

      // Automatically play the selected phrase if autoPronouncePhrase is true
      if (autoPronouncePhrase) {
        playSentenceAudio(selectedText);
      }

      try {
        const translated = await translateToVietnamese(selectedText);
        setPhraseTranslation(translated || "Không dịch được tự động.");
      } catch (error) {
        console.error("Phrase translation error:", error);
      } finally {
        setIsLoadingPhrase(false);
      }
    }
  };

  // Play audio from Dictionary API
  const playWordAudio = (audioUrl: string) => {
    if (!audioUrl) return;
    audioService.play(
      audioUrl,
      () => setIsPlayingAudio(true),
      () => setIsPlayingAudio(false),
      () => setIsPlayingAudio(false)
    );
  };

  // Speak whole sentence using Browser TTS
  const playSentenceAudio = (sentenceText: string) => {
    speak(sentenceText, {
      rate: 0.9,
      pitch: 1.0,
      volume: 1.0
    });
  };

  const handleReset = () => {
    setIsProcessed(false);
    setIsInputVisible(true);
    setSelectedWord("");
    setWordData(null);
    setSelectedPhrase("");
    setPhraseTranslation("");
    setSelectedSentence("");
    setSelectedSentenceId("");
    setSentenceTranslation("");
    stop();
    audioService.stop();
  };

  return {
    text,
    setText,
    isInputVisible,
    setIsInputVisible,
    isProcessed,
    setIsProcessed,
    paragraphs,
    setParagraphs,
    selectedWord,
    setSelectedWord,
    wordData,
    setWordData,
    isLoadingWord,
    isPlayingAudio,
    selectedPhrase,
    setSelectedPhrase,
    phraseTranslation,
    setPhraseTranslation,
    isLoadingPhrase,
    selectedSentence,
    selectedSentenceId,
    setSelectedSentenceId,
    sentenceTranslation,
    setSentenceTranslation,
    isLoadingSentence,
    hoveredSentenceId,
    setHoveredSentenceId,
    isSpeaking,
    autoPronounceWord,
    setAutoPronounceWord,
    autoPronouncePhrase,
    setAutoPronouncePhrase,
    autoPronounceSentence,
    setAutoPronounceSentence,
    processText,
    handleWordClick,
    handleSentenceClick,
    handleTextSelection,
    playWordAudio,
    playSentenceAudio,
    handleReset,
  };
}
