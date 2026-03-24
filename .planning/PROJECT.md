# Fandom Todo

## What This Is

A personal todo list app with a bold, colorful design. Built for personal use — no accounts, no backend auth. Focused on looking great and feeling satisfying to use while managing tasks with due dates and priorities.

## Core Value

A beautiful, snappy todo app that makes managing daily tasks feel enjoyable rather than tedious.

## Requirements

### Validated

- [x] Add, complete, and delete todos — Validated in Phase 01: functional-core
- [x] Set due dates on todos with overdue highlighting — Validated in Phase 01: functional-core
- [x] Assign priority levels (high / medium / low) with visual indicators — Validated in Phase 01: functional-core
- [x] Filter todos by due date (today/upcoming) — Validated in Phase 01: functional-core
- [x] Persist todos locally (no backend required) — Validated in Phase 01: functional-core

### Active

- [x] Bold, colorful UI with strong visual hierarchy and satisfying interactions — Validated in Phase 02: design-polish

### Out of Scope

- User authentication / accounts — personal use only, no multi-user needed
- Subtasks — keep it simple for v1
- Categories / tags — not requested, added complexity without clear value
- Backend / database — local storage is sufficient for personal use

## Context

- Personal productivity tool for a single user
- Visual design is a first-class concern — bold colors, strong hierarchy, satisfying interactions
- No backend required — localStorage or similar is fine
- Tech stack is open; should be chosen to support the desired aesthetic easily

## Constraints

- **No auth**: Single-user, local data only — no login, no server
- **Design-first**: UI quality is a core requirement, not an afterthought

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Local storage only | Personal use, no server overhead | Confirmed — localStorage via useLocalStorage hook |
| Bold/colorful design direction | User explicitly requested vibrant, energetic aesthetic | Implemented — dark oklch palette, Plus Jakarta Sans, glassmorphic cards, motion animations |
| Card-based todo layout (D-01) | User chose cards over list rows for visual richness | Implemented — rounded-xl cards with shadow |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd:transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-03-24 — Phase 02 complete: bold dark design system + motion animations shipped*
