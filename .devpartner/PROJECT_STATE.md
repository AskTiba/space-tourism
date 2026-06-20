# Project State

> Last updated: 2026-06-20 16:26 by Antigravity
> This file is the source of truth for project continuity across sessions.

## 1. Project Snapshot

| Field | Value |
|---|---|
| Project name | Space Tourism Website |
| Primary stack | HTML + CSS + JS (vanilla) — 4 consolidated pages, JS tab switching from `data.json` |
| Repo / branch | `main` — git init complete, no commits yet |
| Current milestone | Unit 3 — Home page (implemented, verified against preview) |
| Overall status | Green |

## 2. What Currently Works

| Feature | Verified by | Notes |
|---|---|---|
| Starter HTML pages | Provided by FM | 4x destination, 4x crew, 3x technology, 1x home — bare HTML, no CSS/JS |
| Assets (images, icons) | Provided by FM | Background images per breakpoint, crew/destination/technology photos, favicon, logo, hamburger/close icons |
| `data.json` | Provided by FM | Structured data for all 4 sections |
| `.devpartner/*` | Created | All 4 tracking files initialized |
| Git repo | `git init` | On `main`, no commits yet |
| Architecture decision | Logged in DECISIONS.md | Vanilla stack, 4 pages, CSS custom properties |

## 3. In Progress

**Current feature/task:** Unit 1 — Foundation: CSS tokens, reset, folder structure

**Unit decomposition** (per SKILL.md 8.2):

- [x] Unit 0 — Bootstrap: .devpartner/ files, git init, architecture decision
- [x] Unit 1 — Foundation: folder structure, CSS reset + tokens, 4 HTML pages, JS files
- [x] Unit 2 — Global layout & Navigation: header, logo, nav links, mobile hamburger, frosted glass navbar, decorative line
- [x] Unit 3 — Home page: index.html full styling, responsive backgrounds, CTA explore button, 100vh no-scroll desktop layout
- [ ] Unit 4 — JS data layer: fetch + cache data.json, export accessors
- [ ] Unit 5 — Destination section: tabs, image/content swap
- [ ] Unit 6 — Crew section: dot indicators, bio cards
- [ ] Unit 7 — Technology section: numbered tabs, portrait/landscape images
- [ ] Unit 8 — Responsive & accessibility audit: UI verification gate per responsive-ui-partner §6
- [ ] Unit 9 — Final polish & first commit: debug scan, commit gate, initial commit

| Active unit | Files involved | Exact next step | Verification owed |
|---|---|---|---|
| Unit 4 | js/data.js, js/main.js | Implement fetch + cache for data.json, export accessor functions | Tab switching works on destination/crew/technology pages |

## 4. Known Issues / Blocked

| Issue | Impact | Blocked on | Priority |
|---|---|---|---|
| CSS `calc()` for negating custom properties | Decorative line was silently broken | — | Fixed 2026-06-20 |
| Destination/Crew/Technology pages need JS tab switching | Content only shows default tab | Unit 4 (JS data layer) | Medium |

## 5. Up Next (Roadmap-aligned)

1. Global navigation with mobile hamburger menu
2. Home page with responsive backgrounds
3. JS data layer
4. Destination tabs
5. Crew dots
6. Technology tabs
7. Responsive + accessibility audit
8. Polish and commit

## 6. Conventions & Environment

| Aspect | Convention |
|---|---|
| HTML | Semantic elements (`<header>`, `<main>`, `<nav>`, `<section>`, `<h1>`–`<h3>`), no generic `<div>` wrappers where semantic alternatives exist |
| CSS | Custom properties in `tokens.css` for all colors/typography/spacing. Mobile-first, content-based breakpoints. Class-based utilities for common patterns. |
| JS | Modular ES6+ (separate files per section), single entry point `main.js`. Fetch `data.json` once, cache. |
| Formatter / linter | None configured yet |
| Browser/platform support | Last 2 versions of evergreen browsers (Chrome, Firefox, Safari, Edge) |
| Accessibility conformance target | WCAG 2.2 AA |
| Branching model | Work on `main` until first stable commit, then feature branches for future work |
| Secrets location | N/A |
| Key architectural pattern | Static multi-page with JS-enhanced content tab-switching |
| Fonts | Google Fonts: Bellefair (headings), Barlow Condensed (nav/subheadings), Barlow (body) |
| Colors | Dark navy `#0B0D17`, Light blue `#D0D6F9`, White `#FFFFFF` |

## 7. Checkpoints / Rollback Points

| Date | Tag / Branch | Created Before | Still Relevant? |
|---|---|---|---|

## 8. Open Questions for User

- None currently — all architecture decisions logged in DECISIONS.md
