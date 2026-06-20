# Roadmap

## Vision

Build a multi-page space tourism website that matches the Frontend Mentor design spec, works flawlessly across mobile/tablet/desktop, is accessible (WCAG 2.2 AA), and is maintainable. Success criteria: all 4 sections (Home, Destination, Crew, Technology) fully functional with tab-based content switching, responsive at all breakpoints, keyboard-accessible, and visually faithful to the design.

## Non-Functional Requirements

| Dimension | Target | Notes |
|---|---|---|
| Expected scale | Static site, single user | No backend needed |
| Latency budget | N/A — static assets | Fast-loading images, no unnecessary JS |
| Uptime / reliability | N/A | Static hosting |
| Concurrency expectations | N/A | |
| Accessibility | WCAG 2.2 AA | Semantic HTML, keyboard nav, color contrast 4.5:1, screen reader support |
| Responsive | Mobile (320px) → Tablet (768px) → Desktop (1024px+) | Content-based breakpoints, mobile-first |
| Design fidelity | Match provided design | Colors, typography, spacing per design spec |

## Performance Log

| Date | Metric | Target | Measured | Status |
|---|---|---|---|---|

## Milestones

| Milestone | Status | Target | Notes |
|---|---|---|---|
| Bootstrap & architecture decision | Done | Session 1 | Stack decided, folder structure created, devpartner initialized |
| Unit 1 — Foundation (CSS tokens, reset, folder structure) | In progress | Session 1 | Create `css/`, `js/`, design tokens, reset styles |
| Unit 2 — Global layout & Navigation | Not started | Session 1 | Header, nav, mobile hamburger, active state |
| Unit 3 — Home page | Not started | Session 1 | Full styling, responsive backgrounds, CTA |
| Unit 4 — JS data layer | Not started | Session 1 | `data.js` — fetch and cache `data.json` |
| Unit 5 — Destination section | Not started | Session 2 | Tabs, image/content swap |
| Unit 6 — Crew section | Not started | Session 2 | Dot indicators, bio cards |
| Unit 7 — Technology section | Not started | Session 2 | Numbered tabs, portrait/landscape images |
| Unit 8 — Responsive & accessibility audit | Not started | Session 2 | Per UI verification gate, prefers-reduced-motion |
| Unit 9 — Final polish & first commit | Not started | Session 2 | Debug scan, commit gate, initial commit |

## Tech Debt & Risk Register

| Date Identified | Item | Risk if Unaddressed | Deferred Because | Revisit When |
|---|---|---|---|---|
| 2026-06-20 | No test setup | Regressions not caught | Static site, minimal JS — manual verification sufficient for now | If JS complexity increases |

## Backlog (Unscheduled)

- Add smooth transitions between tab switches
- Add prefers-reduced-motion support
- Consider self-hosting fonts for production
- Add automated accessibility check (axe-core)
