# HmongEdu Frontend - Language Learning Architecture

Language Learning is the primary feature module of HmongEdu. To ensure high reusability, consistency, and scalability across multiple supported languages (such as English, Chinese, Hmong, and future languages), this architecture enforces specific rules for language-specific vs shared code.

---

## 1. Language Learning Golden Rule

> **Build learning features once, reuse them across languages, and extend them only when language-specific behavior is genuinely required.**

Do NOT duplicate entire features for different languages.
- **Bad**: Creating `features/english-reading/`, `features/chinese-reading/`, and `features/hmong-reading/` when the reading feature's functional logic is fundamentally identical.
- **Good**: Creating a unified `features/language-learning/reading/` feature and passing the selected language as a contextual configuration parameter.

---

## 2. Language Context representation

The active language must be represented explicitly. It must not be hardcoded as magic values or complex branches throughout the presentation layer.

- **Language Type**:
  ```typescript
  type Language = {
    id: string;
    code: string;
    name: string;
  };
  ```

- **Avoid Hardcoding Language-Specific UI Behavior**:
  - **Bad**: `if (language === 'chinese') { ... }` inside a generic UI component.
  - **Good**: Use configuration or capabilities defined at the language configuration level.

- **Language Context Scope**:
  Language context should explicitly drive:
  - API requests and endpoint configurations
  - Learning content and vocabulary lists
  - AI prompt configurations and models
  - Text-to-Speech (TTS) and pronunciation analysis engines
  - Speech recognition configurations

---

## 3. Route Architecture

The active learning language is supplied via the route context in the Next.js App Router.

- **Standard Route Layout**:
  ```text
  app/learn/[language]/
  ├── reading/
  ├── listening/
  ├── vocabulary/
  ├── speaking/
  ├── grammar/
  └── practice/
  ```

- **Rules**:
  - The `[language]` parameter identifies the learning language.
  - **Always validate the language parameter before using it.** Do not assume arbitrary route values are valid languages. Redirect invalid language parameters to a fallback page or show a clean 404.

---

## 4. Language-Specific Extensions

Some languages have unique phonetic, writing, or tonal requirements. Rather than duplicating the entire feature, extend the shared architecture through composition or capability configuration.

- **Chinese Specifics**: Characters, Pinyin, Tones.
- **English Specifics**: Phonetics, Word Stress, Pronunciation variations.
- **Hmong Specifics**: Tone systems, Hmong-specific characters, and orthography.

- **Extension Pattern**:
  ```text
  ReadingFeature (Core)
    └─ ChineseReadingConfiguration (Extension)
  ```
  Pass the language-specific visual overlay or analysis logic as an optional configuration or custom renderer into the shared reading component.

---

## 5. Adding a New Language

Adding support for a new language (e.g., Japanese, Vietnamese) should normally require:
1. **Register the language** in the system configuration.
2. **Define the language configuration** and specific capabilities (e.g., TTS voice code, alphabet/symbols).
3. **Map the routes** to the shared learning features.
4. **Reuse the existing learning features** (reading, listening, vocabulary, etc.) with the new configuration.
5. **Only add language-specific extensions** if there is a genuine technical requirement that cannot be solved by the core feature configurations.
