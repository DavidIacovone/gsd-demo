---
phase: 02-design-polish
plan: "02"
subsystem: ui
tags: [react, motion, animate-presence, animations, micro-interactions, accessibility]

# Dependency graph
requires:
  - phase: 02-design-polish
    plan: "01"
    provides: motion package installed, @theme animate-complete keyframe, glassmorphic restyled components
provides:
  - AnimatePresence-wrapped TodoList with enter/exit/layout animations
  - One-shot completion pop animation on TodoCard toggle
  - motion-reduce accessibility counterparts on all animated elements
affects:
  - Phase 2 complete — all DSGN requirements fulfilled

# Tech tracking
tech-stack:
  added: []
  patterns:
    - AnimatePresence with motion.li as direct children — list enter/exit/layout animations
    - One-shot animation via useState+useEffect: animate-complete fires once on toggle, not on every render of completed todo
    - motion-reduce:transition-none / motion-reduce:animate-none for OS prefers-reduced-motion accessibility

key-files:
  created: []
  modified:
    - src/components/TodoList.tsx — AnimatePresence wrapper, motion.li with enter/exit/layout animations, motion-reduce class
    - src/components/TodoCard.tsx — justCompleted state, useEffect trigger, animate-complete one-shot, motion-reduce:animate-none

key-decisions:
  - "One-shot completion pop via useState+useEffect: tracks todo.completed change moment vs persistent completed state to avoid retriggering on re-renders"
  - "motion.li as direct child of AnimatePresence: required by Framer Motion API — no fragment or div wrappers between them"
  - "layout prop on motion.li: enables smooth reflow of remaining todos when a card is deleted"

requirements-completed: [DSGN-02]

# Metrics
duration: 2min
completed: 2026-03-24
---

# Phase 02 Plan 02: AnimatePresence Animations Summary

**AnimatePresence list animations (enter fade-in, exit slide-right, layout reflow) and one-shot completion pop on toggle, all with motion-reduce accessibility fallbacks**

## Performance

- **Duration:** ~2 min
- **Started:** 2026-03-24
- **Completed:** 2026-03-24
- **Tasks:** 2 completed (1 auto + 1 human-verify)
- **Files modified:** 2

## Accomplishments

- Wrapped TodoList item renders in `<AnimatePresence>` with `motion.li` — new todos fade in from above (`initial: opacity 0, y -10`), deleted todos slide right and shrink out (`exit: opacity 0, x 48, scale 0.95`), remaining todos reflow smoothly via `layout` prop
- Added one-shot completion pop to TodoCard using `justCompleted` state + `useEffect` watching `todo.completed` — `animate-complete` class fires exactly once on toggle, not on every render
- Added `motion-reduce:transition-none` to motion.li and `motion-reduce:animate-none` to the card div — all animations disabled when OS prefers-reduced-motion is active
- Human visually verified and approved complete Phase 2 design: dark bold theme, glassmorphic cards, typography, priority badges, enter/exit animations, completion pop, layout reflow, hover states, and mobile responsiveness

## Task Commits

Each task committed atomically:

1. **Task 1: Add AnimatePresence list animations and completion pop** - `d1f70ec` (feat)
2. **Task 2: Visual verification of complete design and animations** - Human checkpoint, approved (no code commit)

## Files Created/Modified

- `src/components/TodoList.tsx` — Added `import { AnimatePresence, motion } from 'motion/react'`, changed container to `<ul>`, wrapped map in `<AnimatePresence>`, each item wrapped in `motion.li` with `key`, `layout`, `initial`, `animate`, `exit`, `transition`, and `motion-reduce:transition-none` class
- `src/components/TodoCard.tsx` — Added `useState`, `useEffect` imports, `justCompleted` state variable, effect watching `todo.completed` change with 350ms timer reset, `animate-complete` conditional class, `motion-reduce:animate-none` class on card div

## Decisions Made

- One-shot completion pop via `useState+useEffect`: tracks the toggle moment (change in `todo.completed`) vs. the persistent completed state — prevents `animate-complete` from retriggering every time the component re-renders while completed
- `motion.li` must be a direct child of `AnimatePresence` — no wrapper elements between them (Framer Motion API requirement)
- `layout` prop on `motion.li` enables smooth positional reflow when other items exit — without it, remaining cards would jump instantly to new positions

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

None — all animation logic is fully wired. Completion pop fires on real toggle events, exit animations play on real deletions.

## User Verification

Task 2 was a blocking human-verify checkpoint. The user ran `npm run dev`, verified all DSGN-01, DSGN-02, and DSGN-03 requirements visually, and typed "approved". All design requirements are confirmed met.

---
*Phase: 02-design-polish*
*Completed: 2026-03-24*

## Self-Check: PASSED

- src/components/TodoList.tsx: FOUND (modified in d1f70ec)
- src/components/TodoCard.tsx: FOUND (modified in d1f70ec)
- .planning/phases/02-design-polish/02-02-SUMMARY.md: FOUND
- Commit d1f70ec: FOUND
