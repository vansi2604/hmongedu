export interface SpeechSynthesisConfig {
  rate: number;
  pitch: number;
  volume: number;
  voiceName: string;
}

export interface SpeechRecognitionConfig {
  language: string;
  continuous: boolean;
}
