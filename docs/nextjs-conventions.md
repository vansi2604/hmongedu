# HmongEdu Frontend - Next.js & Coding Conventions

This document covers Next.js-specific rules, React component guidelines, TypeScript requirements, state management, and basic code patterns to be followed throughout the HmongEdu frontend codebase.

---

## 1. Next.js App Router Rules

### Server Components by Default
- Prefer Server Components for all pages, static content, data loading, and layout compositions.
- Use Server Components to keep the client bundle size small, improve initial page loads, and maintain clean SEO.

### Client Components Only When Necessary
- Use `"use client"` at the very top of a file only when client-side interactivity or browser-specific capabilities are required.
- **Common triggers for Client Components**:
  - React state (`useState`, `useReducer`, `useContext`)
  - Component lifecycle effects (`useEffect`, `useLayoutEffect`)
  - Interactive event listeners (`onClick`, `onChange`, etc.)
  - Access to browser APIs (e.g., `window`, `localStorage`, Web Audio API)
  - Custom browser-interactive hooks (e.g., speech recognition, media devices)
- **Rule**: Do not add `"use client"` automatically. Keep the Client Component boundary as small as possible. Prefer passing interactive elements as child Client Components inside a parent Server Component wrapper.

---

## 2. TypeScript Rules

- **Strict Mode**: Use TypeScript strictly. Do not disable type checks or safety.
- **No `any`**: Avoid the `any` type at all costs. If a type is genuinely unknown, use `unknown` instead and perform a type guard check.
- **Explicit Types**: Declare explicit types for critical domain boundaries, component props, and API request/response structures.
- **Domain-Oriented Types**: Keep types organized within their respective folders (e.g., `entities/language/types.ts` or `features/reading/types.ts`). Avoid dumping all types into one massive global `types.ts` file.

---

## 3. Naming Conventions

Maintain consistency across the workspace using the established naming rules:

- **Components**: `PascalCase` (e.g., `ReadingCard`, `VocabularyList`, `AudioPlayer`).
- **Functions, Variables & Methods**: `camelCase` (e.g., `getLesson`, `calculateProgress`, `playAudio`).
- **Hooks**: `use` + `PascalCase` (e.g., `useReading`, `useAudioPlayer`).
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `PASSING_SCORE`, `MAX_RETRIES`).
- **Files & Directories**: Use the same naming convention already established in the surrounding folder context (typically `camelCase` or `kebab-case`).

---

## 4. Custom Hooks

- Custom hooks should encapsulate reusable client-side state and side-effect logic (e.g., speech synthesis, reading flow, local state machine).
- Do not create a hook merely to shift lines of code out of a component. A hook must represent a meaningful, cohesive, and reusable behavioral concept.
- **Good**: `useAudioPlayer()`, `useVocabulary()`, `useSpeechSynthesis()`.
- **Bad**: `useEverything()` or generic hooks loaded with unrelated tasks.

---

## 5. State Management

Prefer the simplest appropriate state mechanism for each use case:
1. **Local UI State**: Use React's standard `useState` or `useReducer`.
2. **URL State**: Use route parameters or query parameters (search params) via Next.js navigation hooks (`useSearchParams`, `usePathname`). Excellent for filters, active tab selection, and shareable UI states.
3. **Server Data**: Trust the data fetching layer (e.g., SWR, React Query, or Next.js server components) to handle loading/caching.
4. **Shared Client State**: Use React Context or the project's established state-management library only for genuine cross-cutting concerns (e.g., global user session, active language selection).
- Do not introduce global state libraries for local component concerns.

---

## 6. Data Fetching

- **No DB directly from frontend**: All backend data fetching must be executed via HTTP APIs.
- **Avoid Duplicate Requests**: Ensure API calls are not triggered multiple times. Load data at the appropriate architectural level (e.g., parent page or container component).
- **Handle States Appropriately**: Always handle and display correct UI for:
  1. **Loading** state (spinners, skeleton loaders)
  2. **Success** state (with populated data)
  3. **Empty** state (meaningful fallback message, e.g., "No lessons available.")
  4. **Error** state (human-readable error message and retry button)

---

## 7. Performance Guidelines

- Avoid unnecessary client-side JavaScript. Keep Server Components as the default.
- Prevent unnecessary component re-renders. Avoid creating objects/functions inline inside props if they cause children to re-render constantly.
- Use `useMemo` and `useCallback` selectively. Do not add them everywhere by default; optimize based on measurable performance benchmarks or when passing functions/dependencies to downstream hooks or memoized sub-components.
- Keep external package dependencies light. Always consider bundle size impact before importing third-party libraries.
