# HmongEdu Frontend - Architecture Guide

This document describes the architectural patterns, directory structures, and component design rules for the HmongEdu frontend application.

---

## 1. Feature-Oriented Architecture

The frontend application is structured around a feature-oriented architecture to ensure separation of concerns, scalability, and high maintainability.

```text
src/
├── app/          # Routing & Page Composition
├── features/     # Feature Modules
├── entities/     # Stable Domain Entities
├── shared/       # Cross-cutting Utilities, Components, Constants
├── services/     # External Communications (APIs, Audio, AI, etc.)
└── types/        # Global Domain types
```

### App Layer (`app/`)
Responsible for Next.js routing, layouts, loading states, error boundaries, and route-level compositions.
- **Rules**:
  - Do not place complex business logic directly in `app/`.
  - Pages should compose features rather than implement feature logic.
  - Page components should be Server Components by default.

### Features Layer (`features/`)
Features represent cohesive user-facing capabilities (e.g., `language-learning`, `authentication`, `profile`, `dashboard`).
- **Standard Folder Structure** (only create folders as needed):
  ```text
  features/example-feature/
  ├── components/
  ├── hooks/
  ├── services/
  ├── types/
  ├── utils/
  ├── constants/
  └── index.ts
  ```
- **Rules**:
  - Keep features independent. Avoid feature A tightly depending on feature B.
  - Export public feature interfaces from the root of the feature (`index.ts`).

### Entities Layer (`entities/`)
Entities represent stable domain concepts (e.g., `user`, `language`, `lesson`, `vocabulary`, `learning-progress`).
- **Rules**:
  - Contains types, models, entity-specific utilities, and reusable domain UI (if applicable).
  - Do not put feature-specific business logic inside entities.

### Shared Layer (`shared/`)
Contains code with genuine cross-feature value (e.g., UI primitives, general hooks, utilities, constants, configs).
- **Rules**:
  - Do not put feature-specific code here "just in case" it gets reused. Keep it local to the feature until genuine multi-feature reuse is needed.

### Services Layer (`services/`)
Centralizes communication with external systems (backend API, auth, storage, AI providers, Audio capabilities). See `docs/api-and-services.md` for details.

---

## 2. Dependency & Import Rules

To prevent circular dependencies and Spaghetti Architecture:
1. **Flow Direction**: `app` ➔ `features` ➔ `entities` ➔ `shared`.
2. Services/infrastructure should be accessed through clean abstraction boundaries.
3. **No Circular Imports**: Feature A should not import Feature B if Feature B imports Feature A. If they require shared functionality, extract it to `entities`, `shared`, or a generic service.
4. **Clean Imports**: Use path aliases (e.g., `@/components`, `@/features`) instead of deeply nested relative paths (`../../../../shared`).

---

## 3. Component Design & Responsibility

UI components must be small, focused, readable, and composable.

### Preferred Composition Pattern
```text
Route
  ↓
Page / Server Component
  ↓
Feature Module Component
  ↓
Feature Component
  ↓
Custom Hook / Feature Service
  ↓
API / External Service
```

### Component Rules
- **Avoid Large Components**: Extract a component when it has a single clear responsibility, is reused, or simplifies parent readability.
- **Do Not Split Artificially**: Avoid wrapper-only components (e.g., `UserCardWrapper`, `UserCardContainer`) if they provide no meaningful abstraction.
- **Separate Presentation and Logic**: Presentation components should handle UI and interaction. Complex business rules, state manipulation, and external interactions should live in hooks or services.
- **Avoid "use client" Abuse**: Keep Client Components as small as possible. Prefer using Server Components for pages, data fetching, and composition, nesting Client Components only where interactive behavior is needed.
