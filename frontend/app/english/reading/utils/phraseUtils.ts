/**
 * Returns the currently selected phrase text from the window selection if it is valid.
 * A selection is valid if it has at least 2 words and is under 150 characters.
 */
export function getSelectedPhraseText(): string {
  if (typeof window === "undefined") return "";
  
  const selection = window.getSelection();
  if (!selection) return "";
  
  const selectedText = selection.toString().trim();

  // Check if user selected multiple words
  if (selectedText && selectedText.length > 0 && selectedText.split(/\s+/).length > 1) {
    // Avoid selecting massive text blocks
    if (selectedText.length > 150) return "";
    return selectedText;
  }
  
  return "";
}
