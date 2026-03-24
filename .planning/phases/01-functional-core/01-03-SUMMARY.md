---
phase: 01-functional-core
plan: "03"
subsystem: dates-priorities-and-filters
tags: [react, tailwind, dates, priority, filters, ui]
dependency_graph:
  requires:
    - src/types/todo.ts (Todo interface, Priority type)
    - src/hooks/useTodos.ts (CRUD state management)
    - src/components/TodoCard.tsx (from Plan 02)
    - src/components/AddTodoForm.tsx (from Plan 02)
    - src/components/TodoList.tsx (from Plan 02)
  provides:
    - src/utils/dates.ts (isOverdue, isToday, isUpcoming, formatDate utilities)
    - src/components/AddTodoForm.tsx (enhanced with priority selector + date picker)
    - src/components/TodoCard.tsx (enhanced with color-coded priority badge + overdue highlighting)
  affects:
    - App.tsx now has All/Today/Upcoming view filter tabs
    - Phase 2 (Design & Polish) builds on the complete Phase 1 feature set
tech_stack:
  added: []
  patterns:
    - Date utility module with pure functions for date comparisons
    - Radio-style toggle button group for priority selection
    - Native HTML date input for date picking
    - Derived filtered state computed from todos array + active view tab
key_files:
  created:
    - src/utils/dates.ts
  modified:
    - src/components/AddTodoForm.tsx
    - src/components/TodoCard.tsx
    - src/App.tsx
decisions:
  - "Native HTML date input used for date picker — no third-party library, keeps bundle lean, fully functional across modern browsers"
  - "Date comparison uses local midnight anchor (new Date(dateStr + 'T00:00:00')) to avoid UTC timezone offset issues"
  - "Priority selector uses three styled radio-style buttons inline with the date picker — single row, compact, fast to interact with"
  - "View filter computes filteredTodos at render time (no separate state) — simple and correct for the data size"
metrics:
  duration: "2 minutes"
  completed_date: "2026-03-24"
  tasks_completed: 3
  files_created: 1
  files_modified: 3
---

# Phase 1 Plan 03: Due Dates, Priorities, and Filters Summary

**One-liner:** Date utility module (isOverdue/isToday/isUpcoming/formatDate) wired into color-coded priority badges, overdue red highlighting, and All/Today/Upcoming view filter tabs — completing all Phase 1 requirements.

## What Was Built

Complete due-date and priority feature set finishing the Phase 1 functional requirements:

1. **Date utilities** (`src/utils/dates.ts`) — Four pure functions: `isOverdue` (date before today), `isToday` (date matches today), `isUpcoming` (date within next 7 days inclusive), `formatDate` (returns "Today"/"Tomorrow"/"Yesterday" or "Mon, Jan 5" format). All use a local midnight anchor to avoid UTC offset issues.

2. **Enhanced AddTodoForm** (`src/components/AddTodoForm.tsx`) — Added priority selector (three radio-style toggle buttons: High red, Med yellow, Low green) and a native `<input type="date">` with a "clear" link. Form resets priority to medium and clears date after each submission.

3. **Color-coded TodoCard** (`src/components/TodoCard.tsx`) — Priority badge now maps to color: `bg-red-100 text-red-700` (high), `bg-yellow-100 text-yellow-700` (medium), `bg-green-100 text-green-700` (low). Overdue todos show red date text and a red card border (`border-red-300`). Due date displays human-readable via `formatDate`.

4. **View filter tabs in App.tsx** — All / Today / Upcoming tabs using a pill-style toggle bar. Filter logic computes `filteredTodos` at render time from the `view` state using `isToday` and `isUpcoming`. Todos without a due date are excluded from Today/Upcoming views.

5. **Human verification** — User reviewed the complete app at http://localhost:5173 and approved all Phase 1 features.

## Tasks Completed

| Task | Commit | Files |
|------|--------|-------|
| Task 1: Create date utilities and enhance AddTodoForm | 8e2ca7d | src/utils/dates.ts, src/components/AddTodoForm.tsx |
| Task 2: Add color-coded priority badges, overdue highlighting, and filter | ec8b051 | src/components/TodoCard.tsx, src/App.tsx |
| Task 3: Verify complete Phase 1 functionality (checkpoint approved) | — | (human verification, no code changes) |

## Verification Results

- `npm run build` — exits 0, zero errors
- `npx tsc --noEmit` — 0 type errors
- Priority badges: red (high), yellow (medium), green (low) — PRIO-02 satisfied
- Overdue todos: red date text + red card border — DATE-02 satisfied
- Date picker in AddTodoForm — DATE-01 satisfied
- Today/Upcoming filter tabs functional — DATE-03 satisfied
- Priority assignment via selector — PRIO-01 satisfied
- All state persists via localStorage — confirmed by user during verification
- Human verification: APPROVED by user

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

None — all priority and date display is wired to live Todo data. Filters use real date comparisons. No hardcoded or placeholder values flow to the UI.

## Self-Check: PASSED

- `/Users/dayz/Desktop/Repos/gsd-demo-fandom/src/utils/dates.ts` — verified present (created in commit 8e2ca7d)
- `/Users/dayz/Desktop/Repos/gsd-demo-fandom/src/components/AddTodoForm.tsx` — verified present (modified in commit 8e2ca7d)
- `/Users/dayz/Desktop/Repos/gsd-demo-fandom/src/components/TodoCard.tsx` — verified present (modified in commit ec8b051)
- `/Users/dayz/Desktop/Repos/gsd-demo-fandom/src/App.tsx` — verified present (modified in commit ec8b051)
- Task commits confirmed in git log:
  - 8e2ca7d: feat(01-03): add date utilities and enhance AddTodoForm with priority selector and date picker
  - ec8b051: feat(01-03): add color-coded priority badges, overdue highlighting, and today/upcoming filter
