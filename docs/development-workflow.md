# HmongEdu Frontend - Development Workflow & Best Practices

This document guides developers through the daily development cycle, detailing code review checklists, reusability rules, testing mandates, and code quality standards.

---

## 1. Daily Development Lifecycle

Operate using a rigorous **Research ➔ Strategy ➔ Execution (Plan ➔ Act ➔ Validate)** cycle.

### Phase 1: Research & Discovery
1. **Understand Context**: Read related files and search the codebase for similar logic.
2. **Reuse First**: Confirm if a similar feature, component, utility, hook, or API client already exists.
3. **Verify Assumptions**: For bug fixes, establish a deterministic reproduction setup to prove the failure state before changing any lines.

### Phase 2: Formulate Strategy
1. **Align with Architecture**: Determine the appropriate layer for the change (e.g., should this new field reside in the `shared` layer, `entities`, or remain private to a specific `feature`?).
2. **Keep it Focused**: Maintain a minimal, surgical footprint.

### Phase 3: Execution (Iterative Cycle)
- **Plan**: Outline the code modifications and plan the verification testing approach.
- **Act**: Execute precise code changes conforming strictly to the local coding style.
- **Validate**: Run type-checks, linters, and unit tests to verify behavioral correctness. Ensure absolutely no regressions are introduced.

---

## 2. Before Creating New Files

To prevent folder bloat and duplicate code, consult these checklists before creating a new resource.

### Checklist: Before Creating a New File
- [ ] Does this file's responsibility already have an owner?
- [ ] Can this code reside comfortably inside an existing file?
- [ ] Is a new abstraction file truly necessary, or are we artificially splitting cohesive logic?

### Checklist: Before Creating a Component
- [ ] Have I searched the shared UI library and existing features for similar visual cards, lists, inputs, or buttons?
- [ ] Can an existing component be extended via properties or children composition?
- [ ] Does this component represent a distinct, highly cohesive visual responsibility?

### Checklist: Before Creating a Custom Hook
- [ ] Is this behavior genuinely shared, or is it single-use?
- [ ] If single-use, will keeping this state machine or side effect in the component file make it unreadable? If not, keep it in the component file.
- [ ] Does this represent a clear, stateful domain behavior (like playback, pronunciation analysis, or form state sync)?

### Checklist: Before Creating a Service
- [ ] Is there already a relevant API service or SDK instance configured?
- [ ] Does this external system communication fit into a feature-specific service, or does it belong as a shared infrastructure service?

---

## 3. Core Reusability & Abstraction Rules

- **Reuse before creating**: This is the highest mandate of the HmongEdu workspace.
- **Avoid Premature Abstractions**: Do not build highly abstract, generic solutions for features that have not yet repeated three times. Maintain readable, concrete, simple implementations first.
- **Composition over Duplication**: If two components share 80% of their logic, prefer composing them, parameterizing their configurations, or wrapping them, rather than copying and pasting.

---

## 4. Code Quality & Standards

Every PR and commit must prioritize:
- **Readability**: Code should be easily understood by another developer in a single quick read. Use descriptive names instead of clever shorthand.
- **Cohesion**: Keep related functions, types, and hooks together.
- **Low Coupling**: Features must communicate through clean interfaces, not by altering other features' private state.
- **No Unused/Dead Code**: Do not commit commented-out code blocks or unused imports. Clean up debug files and unused console logs.
- **No Magic Values**: Do not scatter magic numbers or config strings across UI components. Centralize them as named constants:
  ```typescript
  // Bad
  if (score > 80) { ... }

  // Good
  const MINIMUM_PASSING_SCORE = 80;
  if (score >= MINIMUM_PASSING_SCORE) { ... }
  ```

---

## 5. Comments & Documentation

- **Write "Why", Not "What"**: Comments should explain non-obvious design constraints, workarounds, or architectural trade-offs, rather than repeating what the code clearly does.
- **No Verbose Comments**: Avoid adding redundant comments that make files unnecessarily long.
  ```typescript
  // Bad: Redundant comment
  // Set the loading state to true
  setIsLoading(true);

  // Good: Explaining a non-obvious UI behavior
  // Keep the previous card active in background to prevent flickering during transit
  setIsTransitioning(true);
  ```

---

## 6. Testing, Refactoring & Dependency Boundaries

- **Testing Mandate**: Write unit and integration tests for critical business domains, parsing logic, and component interactions. Always check existing tests when modifying components.
- **No Unrelated Refactoring**: Do not modify formatting, reorder imports, or refactor unrelated files during a single feature implementation. If cleanups are needed, execute them in a dedicated refactoring PR.
- **Dependency Control**: Do not add new third-party npm or bun dependencies without strong justification. Verify if an existing utility library (like lodash, date-fns, etc.) or native browser API can solve the problem first.
- **Safe File Changes**: Do not move, rename, or delete existing working files unless requested.
