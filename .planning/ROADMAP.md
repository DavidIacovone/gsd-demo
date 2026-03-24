# Roadmap: Fandom Todo

## Overview

Build a personal todo app in two focused phases. Phase 1 delivers the full functional core — creating, completing, deleting todos with due dates, priority levels, and local persistence. Phase 2 elevates the experience with bold visual design, satisfying animations, and mobile responsiveness, fulfilling the design-first mandate.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Functional Core** - Full todo management with due dates, priorities, and local persistence (completed 2026-03-24)
- [x] **Phase 2: Design & Polish** - Bold colorful UI, satisfying interactions, and mobile responsiveness (completed 2026-03-24)

## Phase Details

### Phase 1: Functional Core
**Goal**: Users can create, manage, and persist todos with due dates and priority levels
**Depends on**: Nothing (first phase)
**Requirements**: TODO-01, TODO-02, TODO-03, TODO-04, DATE-01, DATE-02, DATE-03, PRIO-01, PRIO-02, STOR-01, STOR-02
**Success Criteria** (what must be TRUE):
  1. User can add a new todo, mark it complete, and delete it permanently
  2. User can set a due date on any todo and overdue todos are visually highlighted
  3. User can see todos due today and within the upcoming week
  4. User can assign high / medium / low priority to a todo with a color-coded indicator shown on each card
  5. All todo state (title, due date, priority, completed) survives a browser refresh
**Plans:** 3/3 plans complete

Plans:
- [x] 01-01-PLAN.md — Project scaffold (Vite + React + Tailwind) and data layer (types, localStorage, useTodos hook)
- [x] 01-02-PLAN.md — Todo CRUD UI with card-based layout (add, complete, delete)
- [x] 01-03-PLAN.md — Due dates (date picker, overdue highlighting, today/upcoming filter) and priority levels (selector, color-coded badges)

**UI hint**: yes

### Phase 2: Design & Polish
**Goal**: The app looks bold and colorful and every interaction feels satisfying to use
**Depends on**: Phase 1
**Requirements**: DSGN-01, DSGN-02, DSGN-03
**Success Criteria** (what must be TRUE):
  1. The UI uses strong colors, bold typography, and clear visual hierarchy that makes the app feel distinct
  2. Completing a todo triggers a satisfying visual animation; transitions between states feel smooth
  3. The app is fully usable on a mobile screen without horizontal scrolling or broken layouts
**Plans:** 2/2 plans complete

Plans:
- [x] 02-01-PLAN.md — Design system (@theme tokens, Google Font, motion install) and bold dark theme restyle of all components with mobile responsiveness
- [x] 02-02-PLAN.md — AnimatePresence list animations, completion pop, and human visual verification

**UI hint**: yes

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Functional Core | 3/3 | Complete   | 2026-03-24 |
| 2. Design & Polish | 2/2 | Complete   | 2026-03-24 |
