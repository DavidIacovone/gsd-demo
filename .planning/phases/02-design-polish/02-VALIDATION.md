---
phase: 2
slug: design-polish
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-24
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | vitest (via Vite) |
| **Config file** | vite.config.ts |
| **Quick run command** | `npm run build && npx tsc --noEmit` |
| **Full suite command** | `npm run build && npx tsc --noEmit` |
| **Estimated runtime** | ~10 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run build && npx tsc --noEmit`
- **After every plan wave:** Run `npm run build && npx tsc --noEmit`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 15 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 2-01-01 | 01 | 1 | DSGN-01 | build | `npm run build && npx tsc --noEmit` | ✅ | ⬜ pending |
| 2-01-02 | 01 | 1 | DSGN-01 | build | `npm run build && npx tsc --noEmit` | ✅ | ⬜ pending |
| 2-02-01 | 02 | 1 | DSGN-02 | build | `npm run build && npx tsc --noEmit` | ✅ | ⬜ pending |
| 2-03-01 | 03 | 2 | DSGN-03 | build | `npm run build && npx tsc --noEmit` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements. Only new runtime dependency is `motion` (npm install during execution).

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Bold colors look visually distinct | DSGN-01 | Subjective visual quality | Open app in browser, verify strong color palette and bold typography |
| Completion animation feels satisfying | DSGN-02 | Subjective UX feel | Click checkbox on todo, verify animation plays smoothly |
| Mobile usability | DSGN-03 | Requires device/viewport testing | Open DevTools at 375px width, verify no horizontal scroll, all controls accessible |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
