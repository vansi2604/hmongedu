# HmongEdu Frontend - APIs & Services Integration

This document outlines the conventions for external communications, third-party service abstractions, environment variable safeguards, and cross-feature domain integrations.

---

## 1. Services & API Communication

UI presentation components must never directly execute complex API communication, fetch transformations, or authentication logic.

- **Data Flow**:
  ```text
  UI Component ➔ Feature Custom Hook ➔ Feature / API Service ➔ Backend HTTP Endpoint
  ```
- **Backend Responsibility**: The backend is responsible for authoritative business rules, database storage, and authorization. The frontend primarily handles UI representation, dynamic validation, and user interactivity. Do not duplicate heavy backend business logic inside the frontend.

---

## 2. Environment Variables & Secrets

Protect backend integrity and prevent API abuse.

- **Rigorously Secure Secrets**: Never hardcode API keys, credentials, private tokens, or database URIs in frontend code.
- **Do Not Expose Server-Only Variables**: Only prefix environment variables with `NEXT_PUBLIC_` if they are explicitly required in the client browser. All server-side secrets (such as LLM provider secret keys, payment gate keys, or back-channel database connectors) must remain strictly server-side and should never be exposed to browser environments.
- **Never Commit `.env` Files**: Ensure `.env`, `.env.local`, and other configuration files holding secret tokens are ignored by git.

---

## 3. Error Handling

- **No Silent Failure**: Never use empty `catch` blocks (e.g., `catch (error) {}`) without a documented reason. Always log, trace, or handle error bounds appropriately.
- **Human-Readable Feedback**: Display clean, professional, and friendly error notifications or banners to users rather than raw, system-level JSON tracebacks or server stack traces.

---

## 4. AI Provider Integration

HmongEdu integrates with various AI platforms (e.g., Gemini API, etc.). To prevent vendor lock-in, AI logic must not leak throughout UI components.

- **Service Abstraction**: Abstract all AI provider logic behind a stable, internal service interface.
- **Rule**: Avoid scattering direct `fetch` calls to AI provider REST endpoints inside React components. All AI tasks (e.g., automated grammar hints, paragraph suggestions, writing assessments) must go through unified services. If the underlying AI engine changes, the frontend component code should remain untouched.

---

## 5. Audio, Speech & Text-to-Speech (TTS)

Audio capabilities (TTS, speech recognition, speech playback) are treated as global reusable services.

- **Core Reusability**: Do not write low-level Web Audio API hook code independently inside every language learning component.
- **Unified Custom Hooks**: Leverage unified hooks (e.g., `useSpeechSynthesis()`, `useSpeechRecognition()`) to control voices, audio streams, and transcription buffers.
- **Language Configurations**: Voice speed, tone variations, gender, and language-specific pronunciations must be driven by external configuration or the active Language Context, rather than hardcoded rules inside UI files.

---

## 6. Learning Progress Integration

Learning progress is a global cross-cutting domain, rather than an isolated, feature-specific data silo.

- **Unified Flow**:
  ```text
  Reading Feature ➔ Shared Learning Progress Service ➔ Backend
  Vocabulary Feature ➔ Shared Learning Progress Service ➔ Backend
  Speaking Feature ➔ Shared Learning Progress Service ➔ Backend
  ```
- **Rule**: When completing exercises or learning words, always dispatch progress metrics via a unified service interface to ensure consistent profile sync and progress calculation across all modules.

---

## 7. Feature Communication

To maintain low-coupling, avoid allowing components in feature A to directly modify internal component state in feature B.

- **Clean Interaction**: If Feature A (e.g., Reading) needs to interact with Feature B (e.g., Vocabulary tracking to save a word), it must perform the communication via a shared service (e.g., a vocabulary API service or standard React Context), rather than tightly coupling their UI tree elements.
