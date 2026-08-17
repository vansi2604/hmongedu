# HmongEdu Frontend - UI, Styling & Accessibility Guide

This document describes the design, styling, and user experience (UX) standards that ensure HmongEdu remains visually unified, highly responsive, and accessible.

---

## 1. UI Design System

Always reuse the project's existing UI components and tokens before trying to create new ones or importing third-party design primitives.

- **Check Sibling Components**: Before writing a button, input, dialog, card, or popover, search the codebase (particularly inside `shared/components` or `components/`) to identify if a suitable component already exists.
- **Visual Consistency**: Adhere closely to established tokens for:
  - Spacing and padding (`p-4`, `p-6`, `space-y-4`, etc.)
  - Typography sizes and weights (`text-sm`, `text-lg font-semibold`, `text-2xl font-bold`)
  - Color palettes (brand colors, neutral backdrops, active/focus rings, borders)
  - Rounded corners (`rounded-lg`, `rounded-xl`, `rounded-full`)

---

## 2. Tailwind CSS & Styling

- **Prefer Utility Classes**: Use Tailwind CSS for almost all component styling. Do not write arbitrary vanilla CSS or custom stylesheets unless solving complex animations or low-level layout primitives.
- **No Inline Style Tags**: Do not use the `style={{ ... }}` prop inside components unless binding a dynamic style value (e.g., dynamic width percent of a progress bar).
- **Readability of classNames**: Avoid excessively long className strings on a single line that make the component hard to read. Break them up, or use utility packages like `clsx` or `tailwind-merge` (typically exported as a `cn` helper in `lib/utils.ts`) to merge styles cleanly.
  - **Good**: `className={cn("px-4 py-2 rounded-lg transition-colors", isActive ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700")}`

---

## 3. Icons

- **Use the Established Library**: Use the project's selected React icon library (e.g., `lucide-react` or similar) to ensure stylistic consistency.
- **Do Not Recreate SVGs**: Avoid inline raw SVG nodes unless they are custom-designed brand logos/decorations (like Hmong patterns). Always wrap custom SVGs in reusable components if they are used more than once.

---

## 4. Accessibility (a11y)

All interactive elements must be accessible.

- **Semantic HTML**: Use correct semantic tags.
  - Do NOT use `<div>` as an interactive button. Use a `<button>` tag instead to ensure correct keyboard focus and screen reader capability.
  - Use `<header>`, `<main>`, `<footer>`, `<section>`, `<article>`, and `<nav>` where appropriate.
- **Keyboard Navigation**: Ensure all interactive elements have visible focus states (e.g., `focus-visible:ring-2`) and can be navigated via the `Tab` key and activated with `Enter` or `Space`.
- **Accessible Labels**: Provide clear labels. Use `aria-label` or `aria-labelledby` on buttons containing only icons (e.g., `<button aria-label="Play audio"><PlayIcon /></button>`).
- **Forms**: Form inputs should have corresponding `<label>` tags with matching `htmlFor` props.

---

## 5. Responsive Design

HmongEdu must be visual-first and look stunning and fully functional across mobile, tablet, and desktop viewports.

- **Mobile First**: Prefer writing mobile-first Tailwind styles, then apply responsive screen modifiers (`md:`, `lg:`, `xl:`).
- **Avoid Duplication**: Do not build separate mobile and desktop components unless there are massive, irreconcilable differences in interactive behaviors. Use Tailwind responsive utilities (e.g., hidden desktop sidebars vs visible drawer buttons) to layout components dynamically instead.

---

## 6. Loading, Empty & Error States

A polished UX requires designing for scenarios where data is not immediately present.

- **Loading State**: Use skeleton grids, animated pulses, or simple loaders to retain layout stability while content loads.
- **Empty State**: Ensure there is a friendly, styled fallback empty state (e.g., "No vocabulary words added yet.") with a Call-To-Action (CTA) if appropriate (e.g., "Start reading to add words").
- **Error State**: Provide clear error messages instead of blank white screens, with a clean "Retry" button.
