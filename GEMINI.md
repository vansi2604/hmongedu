# HmongEdu Frontend - Gemini CLI Development Guide

Welcome, Gemini CLI! This is your primary instruction set. Read this brief guide first before starting any task. Detailed conventions are structured in the `/docs` folder.

---

## 1. Project Stack & Architecture Overview

HmongEdu is a multilingual education platform. This repository represents **only** the frontend application.
- **Tech Stack**: Next.js App Router, React, TypeScript, Tailwind CSS.
- **No Direct DB Access**: Always communicate with the backend services through APIs.

### Feature-Oriented Structure
```text
src/
├── app/          # Next.js Routing & Page Composition
├── features/     # Isolated user-facing capabilities
├── entities/     # Reusable, stable domain models/types (user, language, etc.)
├── shared/       # Cross-cutting UI, hooks, and utilities
├── services/     # External communication (APIs, AI, Audio)
└── types/        # Global domain-wide typings
```
*For detailed folder rules and dependency maps, see [Architecture Guide](docs/architecture.md).*

---

## 2. Core Workspace Mandates

You MUST adhere to these absolute laws at all times:
1. **Reuse Before Creating**: Never write custom helpers, UI components, hooks, or services if reusable implementations already exist. Search first!
2. **Feature over Global Abstraction**: Keep feature-specific logic inside its private folder under `src/features/`. Do not promote to global folders unless actively reused across 3 or more features.
3. **No Code Duplication**: Do not duplicate business flow or UI patterns. Parameterize and compose instead.
4. **Clean Boundaries**: App-level pages compose feature components. Do not put heavy fetch logic or state machines inside presentation components or layout files.
5. **No `any` Types**: TypeScript strict mode is active. Never bypass type safety.
6. **No Silent Ignored Errors**: Handle and trace error boundaries correctly.
7. **Rigorously Secure Secrets**: Keep API keys, private tokens, and credentials outside client-accessible bundles.

---

## 3. Language Learning Golden Rule

> **Build learning features once, reuse them across languages, and extend them only when language-specific context is genuinely required.**

Language is treated as a configuration context, not a separate code implementation. Do not duplicate features into separate language folders (e.g., no `english-reading` or `hmong-reading` folders).
*See [Language Learning Guide](docs/language-learning.md) for context mapping and routing guidelines.*

---

## 4. Next.js Component Rules

- **Server Component by Default**: Write server components for static sections, layouts, and page-compositions to preserve bundle sizes and SEO.
- **Client Component only when interactive**: Use `"use client"` ONLY when state (`useState`), browser APIs (Web Audio, localStorage), or interactive event handlers are absolutely necessary. Keep client boundaries as small as practical.
*See [Next.js & Coding Conventions](docs/nextjs-conventions.md) for custom hooks, naming, and data fetching details.*

---

## 5. Guide Directory

For specific tasks, consult the appropriate sub-guide in the `docs/` folder:

| Guide Name | Purpose |
| :--- | :--- |
| **[Architecture Guide](docs/architecture.md)** | Layers representation, component composition patterns, and import flow rules. |
| **[Language Learning](docs/language-learning.md)** | Explicit language context, routing layouts, and custom-language extensions. |
| **[Next.js & Conventions](docs/nextjs-conventions.md)** | Server vs Client Components, hook boundaries, state patterns, and typing conventions. |
| **[UI, Styling & Accessibility](docs/ui-and-styling.md)** | Reusing design primitives, responsive screen breakpoints, Tailwind patterns, and a11y. |
| **[APIs & Services Integration](docs/api-and-services.md)** | AI integrations, Speech/Audio/TTS systems, environment variables, and learning progress sync. |
| **[Workflow & Best Practices](docs/development-workflow.md)** | Checklists for creating components/hooks/files, clean coding rules, and testing standards. |

---

## 6. Development Workflow Checklist

Before starting any implementation:
- [ ] **Search**: Grep search the project for similar components, helpers, or hooks.
- [ ] **Identify**: Is there code you can extend or reuse?
- [ ] **Plan**: Determine which architectural layer the file or change belongs to.
- [ ] **Validate**: After making code changes, run TypeScript check (`tsc`) and ESLint if present to verify compilation.
