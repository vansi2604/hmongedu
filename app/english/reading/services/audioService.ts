/**
 * Shared utility service to play external audio URLs
 */
export const audioService = {
  currentAudio: null as HTMLAudioElement | null,

  /**
   * Plays an audio URL, handling start, end, and error callbacks.
   */
  play(
    audioUrl: string, 
    onStart?: () => void, 
    onEnd?: () => void, 
    onError?: (err: unknown) => void
  ): HTMLAudioElement | null {
    if (typeof window === "undefined" || !audioUrl) return null;

    // Stop any currently playing audio from this service
    this.stop();

    try {
      const audio = new Audio(audioUrl);
      this.currentAudio = audio;

      if (onStart) onStart();

      audio.play()
        .then(() => {})
        .catch((err) => {
          console.error("Audio playback error:", err);
          if (onError) onError(err);
        });

      audio.onended = () => {
        if (onEnd) onEnd();
        if (this.currentAudio === audio) {
          this.currentAudio = null;
        }
      };

      return audio;
    } catch (e) {
      console.error("Failed to initialize audio:", e);
      if (onError) onError(e);
      return null;
    }
  },

  /**
   * Stops the currently playing audio.
   */
  stop() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio = null;
    }
  }
};
