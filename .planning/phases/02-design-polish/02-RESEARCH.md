# Phase 2: Design & Polish - Research

**Researched:** 2026-03-24
**Domain:** UI design system, CSS animations, mobile responsiveness — React 19 + Tailwind CSS v4
**Confidence:** HIGH

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| DSGN-01 | UI is bold and colorful with strong visual hierarchy | Tailwind v4 @theme for custom color palette + typography; Google Fonts integration pattern documented |
| DSGN-02 | Interactions feel satisfying (transitions, completion animations) | Motion library (v12.38, React 19 compatible) for AnimatePresence exit animations; Tailwind transition utilities for hover/state transitions |
| DSGN-03 | App is responsive and usable on mobile screens | Tailwind mobile-first breakpoints; flex/grid patterns for single-column stacking on small screens |
</phase_requirements>

---

## Summary

Phase 1 delivered a functional todo app with a clean but minimal visual style: gray backgrounds, purple accents, light card shadows, and small color-coded badges. The app uses Vite 8 + React 19 + Tailwind CSS v4 — a stack that is well-suited for a design-forward phase with no changes to dependencies except adding a lightweight animation library.

This phase has three distinct concerns: (1) a bold visual redesign using a custom color palette and strong typography, (2) satisfying micro-interactions including a completion animation and smooth list transitions, and (3) mobile responsiveness so the layout works cleanly on small screens without horizontal overflow.

The recommended approach is: define a custom design system in `src/index.css` via Tailwind's `@theme` directive (colors, fonts, custom animations), install the `motion` package for AnimatePresence-powered exit animations, and apply responsive Tailwind utilities to the existing component tree. No component rewrites are needed — this is a styling and animation overlay on the Phase 1 component architecture.

**Primary recommendation:** Use Tailwind v4 `@theme` for the design system, `motion` (v12) for AnimatePresence exit animations on todo deletion and completion fade, and Tailwind transition utilities for all hover/state micro-interactions.

---

## Project Constraints (from CLAUDE.md)

- **No auth / no backend**: Pure client-side, localStorage only — design work must not introduce any server dependency
- **Design-first**: UI quality is a core requirement, not an afterthought — Phase 2 is the fulfillment of this promise
- **Technology stack decision from Phase 1**: Tailwind CSS v4 (via `@tailwindcss/vite`), React 19, Vite 8, TypeScript 5.9 — all locked in, no changes to build tooling

---

## Standard Stack

### Core (already installed — no changes)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| React | 19.2.4 | Component tree | Locked from Phase 1 |
| Tailwind CSS | 4.2.2 | Utility-first styling + design system | Locked from Phase 1 |
| TypeScript | 5.9.3 | Type safety | Locked from Phase 1 |
| Vite | 8.0.1 | Build tool | Locked from Phase 1 |

### New Dependency
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| motion | 12.38.0 | AnimatePresence for exit animations, motion.div for enter/hover | Peer deps: React ^18.0.0 \|\| ^19.0.0 — confirmed compatible. Formerly framer-motion, now the standard. Enables exit animations that are impossible with CSS alone. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| motion | Pure CSS @starting-style | @starting-style handles enter, but cannot animate exit (element removed from DOM instantly). Motion is the right tool for list item removal animations. |
| motion | react-transition-group | RTG is lower-level and verbose — requires manual CSS class management. Motion is simpler and better maintained. |
| motion | CSS transitions only | Works for hover/state changes but cannot produce smooth exit animations on todo deletion. |

**Installation:**
```bash
npm install motion
```

**Version verification:** Confirmed `npm view motion version` → `12.38.0` (March 2026). Peer deps confirm React 19 compatibility: `"react": "^18.0.0 || ^19.0.0"`.

---

## Architecture Patterns

### Recommended Project Structure (additions only)

The Phase 1 structure stays intact. Phase 2 additions are minimal:

```
src/
├── index.css           # MODIFY: Add @theme block with design system tokens + @keyframes
├── components/
│   ├── TodoCard.tsx    # MODIFY: Add motion.div wrapper, transition classes, animation on complete
│   ├── TodoList.tsx    # MODIFY: Wrap with AnimatePresence for exit animations
│   ├── AddTodoForm.tsx # MODIFY: Bold styling update
│   └── Header.tsx      # NEW (optional): Extract header if App.tsx gets complex
└── App.tsx             # MODIFY: Responsive layout classes, bold header styling
```

No new hooks, no new utility files, no new pages. This is purely a styling and animation pass.

### Pattern 1: Tailwind v4 Design System via @theme

**What:** Define custom color palette, font family, and animation keyframes in `src/index.css` using the `@theme` directive. This generates Tailwind utility classes automatically.

**When to use:** Any time you need project-specific design tokens that aren't in Tailwind's defaults.

**Example:**
```css
/* src/index.css */
@import "tailwindcss";

@theme {
  /* Custom color palette — bold, saturated */
  --color-brand-purple: oklch(0.55 0.25 290);
  --color-brand-pink:   oklch(0.65 0.22 350);
  --color-brand-amber:  oklch(0.75 0.18 60);
  --color-brand-green:  oklch(0.65 0.18 150);

  /* Custom font */
  --font-display: 'Plus Jakarta Sans', sans-serif;

  /* Completion animation keyframe */
  --animate-complete: complete-pop 0.35s ease-out;

  @keyframes complete-pop {
    0%   { transform: scale(1); }
    40%  { transform: scale(1.06); }
    100% { transform: scale(1); }
  }
}
```

This makes `bg-brand-purple`, `text-brand-pink`, `font-display`, `animate-complete` available as utility classes.

Source: [Tailwind CSS v4 Theme Docs](https://tailwindcss.com/docs/theme), verified via WebFetch.

### Pattern 2: Google Fonts Integration (Tailwind v4)

**What:** Add Google Font link to `index.html`, reference font name in `@theme`.

**Example:**
```html
<!-- index.html <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
```

```css
/* src/index.css — inside @theme block */
--font-display: 'Plus Jakarta Sans', sans-serif;
```

```tsx
/* Usage */
<h1 className="font-display text-4xl font-extrabold">Fandom Todo</h1>
```

Source: [SmartCodeHelper guide](https://smartcodehelper.com/2025/03/09/how-to-use-google-fonts-with-tailwind-css-in-a-react-app/), verified against Tailwind v4 @theme API.

### Pattern 3: Motion AnimatePresence for List Exit Animations

**What:** Wrap the todo list with `AnimatePresence` and each `TodoCard` with `motion.div`. When a todo is deleted, the card animates out before removal.

**When to use:** Any time items are removed from the DOM and you want the removal to feel smooth rather than instant.

**Example:**
```tsx
// src/components/TodoList.tsx
import { AnimatePresence } from 'motion/react'

export function TodoList({ todos, onToggle, onDelete }) {
  return (
    <AnimatePresence>
      {todos.map(todo => (
        <motion.div
          key={todo.id}
          layout
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, x: 40, scale: 0.95 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          <TodoCard todo={todo} onToggle={onToggle} onDelete={onDelete} />
        </motion.div>
      ))}
    </AnimatePresence>
  )
}
```

The `layout` prop makes remaining items animate to their new positions after a deletion.

Source: [Motion AnimatePresence docs](https://motion.dev/docs/react-animate-presence), confirmed React 19 peer dep.

### Pattern 4: Completion Animation via CSS + Tailwind Transitions

**What:** When a todo is toggled complete, trigger a brief scale-pop on the card and animate the strikethrough. Use Tailwind transition classes for the opacity and color fades. For the "pop" on check, use the custom `animate-complete` keyframe defined in `@theme`.

**When to use:** State-change feedback — the user taps a checkbox and gets tactile visual confirmation.

**Example:**
```tsx
// TodoCard.tsx — key classes
<div
  className={`
    transition-all duration-300 ease-out
    ${todo.completed ? 'animate-complete opacity-60' : 'opacity-100'}
    rounded-xl p-4 shadow-md bg-white ...
  `}
>
  <p className={`
    transition-all duration-300
    ${todo.completed ? 'line-through text-gray-400' : 'text-gray-900 font-semibold'}
  `}>
    {todo.title}
  </p>
</div>
```

The `animate-complete` class fires a one-shot scale pulse defined in @theme. Tailwind's `transition-all duration-300` handles the smooth opacity and color change.

### Pattern 5: Mobile-First Responsive Layout

**What:** Tailwind's unprefixed utilities apply at all screen sizes. Use `sm:` prefix for tablet+ overrides. The current max-w-2xl container already constrains desktop width — the mobile concern is padding, form layout wrapping, and touch target sizing.

**When to use:** DSGN-03 requires no horizontal scrolling on mobile.

**Key classes for mobile:**
```tsx
// App container — already good, just verify px-4
<div className="min-h-screen bg-brand-bg">
  <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10">

// AddTodoForm — ensure button row stacks or stays usable
// Current: flex gap-2 (good, stays horizontal, input flex-1 is fine)
// Priority/date row: flex-wrap is already there (good)

// Filter tabs — ensure tab labels don't truncate
// Use text-sm, ensure px is not too tight on mobile
```

**Touch targets:** Buttons must be at least 44px tall for mobile usability. The current `py-3` on the Add button is fine. Check the delete icon — add `p-2` minimum.

Source: [Tailwind Responsive Design docs](https://tailwindcss.com/docs/responsive-design), HIGH confidence.

### Anti-Patterns to Avoid

- **Adding Framer Motion (old package):** The package is now `motion`, not `framer-motion`. Both resolve to 12.x currently, but import from `motion/react` not `framer-motion`.
- **Defining @keyframes outside @theme:** If you want Tailwind to generate `animate-*` utility classes, keyframes must live inside `@theme`. Keyframes outside @theme are just global CSS and won't generate utilities.
- **Animating on every re-render:** Motion components re-run `initial` on every mount. Use `layout` prop for position changes, not re-triggering `initial`.
- **Hard-coding colors in component className strings:** Put all brand colors in `@theme` and use the generated utilities so the design system stays in one place.
- **Forgetting `key` prop on AnimatePresence children:** Without unique keys, AnimatePresence cannot track which item is exiting. Use `todo.id` as the key.
- **Skipping motion-reduce:** Always add `motion-reduce:transition-none` or wrap animations with `motion-safe:` for accessibility compliance.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Exit animations when list item removed | Custom ref + timeout + class swap pattern | `motion` AnimatePresence | React removes DOM nodes synchronously — you cannot animate after removal without a library that delays unmount |
| Design token management | Inline color hex strings scattered in JSX | Tailwind `@theme` custom properties | Single source of truth, generates utility classes automatically |
| Completion "pop" animation | JS-based style manipulation | CSS `@keyframes` + `animate-complete` Tailwind class | Pure CSS keyframes are more performant (compositor-only when using transform/opacity) |

**Key insight:** The hardest UI problem in this phase is exit animations. CSS alone cannot animate elements that are removed from the DOM. This is exactly what `motion`'s `AnimatePresence` solves — it delays DOM removal until the exit animation completes. Do not attempt to replicate this behavior manually.

---

## Common Pitfalls

### Pitfall 1: `animate-complete` Fires on Every Render

**What goes wrong:** The CSS animation class is always present on completed todos, so it fires again on any parent re-render.

**Why it happens:** CSS animations re-trigger when the class is re-applied (component remounts or key changes).

**How to avoid:** Apply the animation class only transiently. Use a `useEffect` + `useState` pattern to add the class for one frame on toggle, then remove it. Or use motion's `whileTap` prop for the tap feedback instead. Alternative: use Tailwind's one-shot pattern with a key-based remount trick only on the checkbox element.

**Warning signs:** Completion "pop" replays when adding a new todo.

### Pitfall 2: AnimatePresence Children Must Be Direct Children

**What goes wrong:** Wrapping `motion.div` inside a fragment or non-motion wrapper breaks exit tracking.

**Why it happens:** AnimatePresence watches its direct React children for mount/unmount. Intermediate non-motion elements break the detection.

**How to avoid:** Every animated child of `AnimatePresence` must be a `motion.*` element with a unique `key`. The `TodoCard` inner component itself doesn't need to be a motion component — wrap it externally in `motion.div` inside `TodoList`.

**Warning signs:** Items disappear instantly without playing the exit animation.

### Pitfall 3: Tailwind v4 @theme Keyframes Syntax

**What goes wrong:** Defining `@keyframes` at the top level (outside `@theme`) generates the animation CSS but not the `animate-*` utility class. The class `animate-complete` won't exist.

**Why it happens:** In v4, the `--animate-*` variable inside `@theme` is what creates the utility. The keyframe definition must be inside `@theme` co-located with the variable.

**How to avoid:**
```css
/* CORRECT — keyframes inside @theme */
@theme {
  --animate-complete: complete-pop 0.35s ease-out;
  @keyframes complete-pop { ... }
}

/* WRONG — keyframe at top level won't generate animate-complete utility */
@keyframes complete-pop { ... }
@theme {
  --animate-complete: complete-pop 0.35s ease-out;
}
```

Source: [Tailwind v4 Animation Docs](https://tailwindcss.com/docs/animation), HIGH confidence.

**Warning signs:** `animate-complete` class has no effect in browser.

### Pitfall 4: Mobile Horizontal Scroll from Fixed-Width Elements

**What goes wrong:** A form row with `flex gap-2` and a minimum-width button overflows on 320px screens.

**Why it happens:** The title input has `flex-1` but if the sibling button has a fixed width wider than available space, overflow occurs.

**How to avoid:** Test at 375px (iPhone SE) viewport width. Ensure `max-w-2xl` + `px-4` leave sufficient room. The current AddTodoForm uses `flex-wrap` on the priority/date row which is correct. The input+button row is fine at 375px wide.

**Warning signs:** `overflow: auto` appears on `<body>` in browser dev tools.

### Pitfall 5: Bold Typography Making Existing Priority Colors Clash

**What goes wrong:** Phase 1's pastel priority badge colors (`bg-red-100`, `bg-yellow-100`, `bg-green-100`) look washed out against a vibrant dark design system.

**Why it happens:** Pastel accent-on-light-background assumes a light/neutral app chrome. A bold design system changes that assumption.

**How to avoid:** Redesign priority badge colors to use saturated fills (`bg-red-500 text-white`) or define brand-specific badge tokens. Test against the new background color.

**Warning signs:** Priority badges look faded or low-contrast after the redesign.

---

## Code Examples

Verified patterns from official sources:

### Custom @theme Design System (Tailwind v4)

```css
/* src/index.css */
@import "tailwindcss";

@theme {
  /* Brand palette */
  --color-brand-purple: oklch(0.55 0.25 290);
  --color-brand-purple-light: oklch(0.92 0.08 290);
  --color-brand-pink:   oklch(0.62 0.22 350);
  --color-brand-amber:  oklch(0.78 0.18 60);
  --color-brand-green:  oklch(0.65 0.18 150);
  --color-brand-bg:     oklch(0.12 0.04 280);   /* near-black purple */

  /* Typography */
  --font-display: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif;

  /* Completion animation */
  --animate-complete: complete-pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);

  @keyframes complete-pop {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
}
```

Source: [Tailwind CSS Theme Variables](https://tailwindcss.com/docs/theme) — HIGH confidence.

### AnimatePresence Todo List

```tsx
// src/components/TodoList.tsx
import { AnimatePresence, motion } from 'motion/react'
import type { Todo } from '../types/todo'
import { TodoCard } from './TodoCard'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className="text-center text-white/40 py-12 text-lg">
        No todos yet. Add one above!
      </p>
    )
  }

  return (
    <ul className="space-y-3">
      <AnimatePresence>
        {todos.map(todo => (
          <motion.li
            key={todo.id}
            layout
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 48, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <TodoCard todo={todo} onToggle={onToggle} onDelete={onDelete} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
```

Source: [Motion AnimatePresence docs](https://motion.dev/docs/react-animate-presence), [Motion installation](https://motion.dev/docs/react-installation) — HIGH confidence (peer deps verified via npm view).

### Completion Transition on TodoCard

```tsx
// Key Tailwind classes for completion state in TodoCard.tsx
<div className={`
  rounded-2xl p-4 border transition-all duration-300
  ${todo.completed
    ? 'opacity-50 bg-white/5 border-white/10'
    : 'bg-white/10 border-white/20 hover:bg-white/15 hover:border-white/30'
  }
`}>
  <p className={`
    font-display font-semibold transition-all duration-300
    ${todo.completed
      ? 'line-through text-white/30'
      : 'text-white'
    }
  `}>
    {todo.title}
  </p>
</div>
```

### Accessible Animation (motion-safe)

```tsx
// Wrap motion classes with motion-safe: to respect OS reduce-motion setting
<motion.div
  className="motion-reduce:transition-none"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  // motion library also respects prefers-reduced-motion automatically
>
```

Source: [Tailwind transition-timing-function docs](https://tailwindcss.com/docs/transition-timing-function) — HIGH confidence.

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `framer-motion` package | `motion` package (import from `motion/react`) | 2024 — Framer Motion became Motion | Same library, new name. Use `motion`, not `framer-motion`. Both 12.x. |
| `tailwind.config.js` for theme | `@theme` directive in CSS | Tailwind v4 (2025) | No JS config file needed; all design tokens live in CSS |
| `@keyframes` at global scope for utilities | `@keyframes` inside `@theme` block | Tailwind v4 | Must be inside @theme to generate `animate-*` utility classes |
| `container` with breakpoints | `max-w-*` + `mx-auto` + responsive padding | Ongoing | Simple max-width containers are sufficient for single-column todo apps |

**Deprecated/outdated:**
- `tailwind.config.js`: Not needed in v4 for theme customization — use CSS `@theme`
- `framer-motion` import: Use `import { motion, AnimatePresence } from 'motion/react'` instead

---

## Open Questions

1. **Color palette direction**
   - What we know: "bold and colorful" is the requirement; current design is light/gray with purple accents
   - What's unclear: Light-mode bold (vibrant colors on white) vs. dark-mode bold (vibrant on near-black) — both satisfy DSGN-01 but look very different
   - Recommendation: The planner should leave this as a discretion item for the implementer or include a brief design decision as a Wave 0 task. Dark backgrounds with bright accents are easier to make look "bold and colorful" without needing a full design spec.

2. **Font selection**
   - What we know: Google Fonts integration works cleanly with Tailwind v4
   - What's unclear: Which display font — Plus Jakarta Sans, Nunito, Outfit, or similar are all strong candidates for "bold and fandom-y" aesthetic
   - Recommendation: Plus Jakarta Sans (800 weight for headers) or Outfit are safe choices. Can be decided at implementation time.

3. **Completion animation scope**
   - What we know: DSGN-02 says "completing a todo triggers a satisfying visual animation"
   - What's unclear: Should completed todos animate out immediately (deleted from view on complete) or stay visible with strikethrough? Current behavior is stay-visible with opacity-50.
   - Recommendation: Keep current behavior (stay visible, strikethrough + opacity fade) and add the `animate-complete` pop on the card. This matches the existing UX and is simpler to implement.

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | npm install motion | Yes | v24.2.0 | — |
| npm | Package install | Yes | 11.3.0 | — |
| motion (npm) | DSGN-02 animations | Not yet installed | 12.38.0 available | — (no fallback needed, pure CSS approach is viable but limited) |
| Google Fonts CDN | DSGN-01 typography | Requires internet at dev time | — | System font fallback in @theme font-family stack |

**Missing dependencies with no fallback:** None — motion is installable, no blockers.

**Missing dependencies with fallback:** Google Fonts CDN requires internet during development. The `@theme` font definition should include system font fallbacks (`ui-sans-serif, system-ui, sans-serif`) so the app works offline.

---

## Validation Architecture

Nyquist validation is enabled (`workflow.nyquist_validation: true` in config.json).

### Test Framework

| Property | Value |
|----------|-------|
| Framework | None detected — no test config or test files found in the repo |
| Config file | None — Wave 0 must address this |
| Quick run command | N/A until framework installed |
| Full suite command | N/A until framework installed |

No test infrastructure exists. This is a UI-heavy design phase. Automated visual regression testing (e.g., Playwright screenshot comparison) would be the appropriate framework, but it is heavyweight for this phase. Given the project's granularity setting (`"granularity": "coarse"`) and design-focused nature of these requirements, the validation strategy should focus on **build verification + human visual review**.

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| DSGN-01 | Bold colors and typography render correctly | Manual visual review | `npm run build` (build must exit 0, zero TS errors) | N/A |
| DSGN-02 | Completion animation fires; delete animation plays | Manual visual review | `npm run build` | N/A |
| DSGN-03 | No horizontal scroll on 375px viewport | Manual / Playwright smoke | `npm run build` | ❌ No test file |

### Sampling Rate

- **Per task commit:** `npm run build && npx tsc --noEmit` — build and type-check must pass
- **Per wave merge:** Build pass + human visual verification at `localhost:5173`
- **Phase gate:** Human review of all three DSGN requirements before marking phase complete

### Wave 0 Gaps

- [ ] No test framework — given the coarse granularity and UI-only nature, the planner may choose to skip automated tests and rely on build verification + human review. If tests are desired: `npm install --save-dev @playwright/test` + `npx playwright install chromium`
- [ ] `motion` package not yet installed — must be Wave 0 or Task 1

*(If using build-only validation: "No test infrastructure gaps — validation via npm run build + human review as documented in Wave 0")*

---

## Sources

### Primary (HIGH confidence)
- [Tailwind CSS Animation Docs](https://tailwindcss.com/docs/animation) — built-in classes, @theme keyframe syntax, v4 API verified via WebFetch
- [Tailwind CSS Theme Variables Docs](https://tailwindcss.com/docs/theme) — @theme directive, color/font namespaces, CSS-first config verified via WebFetch
- [Tailwind CSS Transition Docs](https://tailwindcss.com/docs/transition-property) — transition classes, duration, easing verified via WebFetch
- [Motion Installation Docs](https://motion.dev/docs/react-installation) — package name, import path verified via WebFetch
- [Motion AnimatePresence Docs](https://motion.dev/docs/react-animate-presence) — exit animation pattern verified via WebFetch
- `npm view motion peerDependencies` — React 19 compatibility confirmed (`"react": "^18.0.0 || ^19.0.0"`)
- `npm view motion version` — current version 12.38.0 confirmed

### Secondary (MEDIUM confidence)
- [SmartCodeHelper: Google Fonts + Tailwind v4](https://smartcodehelper.com/2025/03/09/how-to-use-google-fonts-with-tailwind-css-in-a-react-app/) — Google Fonts integration pattern, cross-checked against @theme API
- [Tailwind Responsive Design Docs](https://tailwindcss.com/docs/responsive-design) — mobile-first breakpoint system

### Tertiary (LOW confidence)
- None — all critical findings are backed by official docs or npm registry.

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — existing stack locked from Phase 1; `motion` version confirmed via npm view + peer dep check
- Architecture: HIGH — patterns verified against Tailwind v4 official docs and Motion official docs
- Pitfalls: MEDIUM — @theme keyframe scope behavior verified via official docs; animation re-trigger pitfall derived from CSS animation behavior (well-understood)
- Design decisions (color palette, font): LOW — subjective; depends on implementer taste within "bold and colorful" constraint

**Research date:** 2026-03-24
**Valid until:** 2026-04-23 (30 days — Tailwind v4 and motion are stable, not fast-moving)
