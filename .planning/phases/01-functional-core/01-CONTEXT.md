# Phase 1: Functional Core - Context

**Gathered:** 2026-03-24
**Status:** Ready for planning

<domain>
## Phase Boundary

Build the complete todo management foundation from scratch: add, complete, and delete todos with due dates (date picker, overdue highlighting, today/upcoming view) and priority levels (high/medium/low with color-coded indicators). All state persisted in localStorage. No backend, no auth, single user.

</domain>

<decisions>
## Implementation Decisions

### Todo Item Design
- **D-01:** Each todo is displayed as a **card** — rounded box with padding and shadow. The bold/colorful aesthetic suits cards well.
- **D-02:** Info visible on each card at a glance: **title**, **priority badge** (color-coded high/med/low chip), **due date** (shown inline, highlighted red if overdue), and **completed state** (strikethrough or dimmed when done).

### Claude's Discretion
- Tech stack: Not discussed — Claude should choose a modern frontend stack that best supports a bold, colorful aesthetic with smooth interactions. Consider React + Vite + Tailwind CSS or similar.
- Add todo flow: Not discussed — Claude picks the UX pattern that feels most natural and polished.
- Priority & date assignment UX: Not discussed — Claude determines when/how users set priority and due date (at creation or inline on the card).
- Empty state: Not discussed — Claude designs an appropriate empty state.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

No external specs — requirements fully captured in decisions above.

### Project requirements
- `.planning/REQUIREMENTS.md` — Full v1 requirement list with acceptance criteria for Phase 1 requirements (TODO-01–04, DATE-01–03, PRIO-01–02, STOR-01–02)
- `.planning/PROJECT.md` — Project vision, constraints (no auth, localStorage only, design-first)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None — greenfield project, no existing code

### Established Patterns
- None yet — this is the first phase, patterns will be established here

### Integration Points
- None — standalone app, no external systems to connect to

</code_context>

<specifics>
## Specific Ideas

- The card shape was explicitly chosen (not just defaulted to) — the user confirmed cards suit the bold/colorful design direction
- All four pieces of info (title, priority badge, due date, completed state) should be visible simultaneously on the card without expanding

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 01-functional-core*
*Context gathered: 2026-03-24*
