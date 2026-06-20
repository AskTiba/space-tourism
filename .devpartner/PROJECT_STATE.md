# Project State

> Last updated: 2026-06-20 17:15 by Emily
> This file is the source of truth for project continuity across sessions.

## 1. Project Snapshot

| Field | Value |
|---|---|
| Project name | Space Tourism Website |
| Primary stack | HTML + CSS + JS (vanilla) — 4 consolidated pages, JS tab switching from `data.json` |
| Repo / branch | `main` — 10 clean commits |
| Current milestone | Initial build complete — all 4 pages, CSS, JS committed |
| Overall status | Green |

## 2. What Currently Works

| Feature | Verified by | Notes |
|---|---|---|
| Starter assets & config | Committed `0fe1762` | .gitignore, AGENTS.md, README, starter-code assets |
| CSS reset + design tokens | Committed `8b65b7a` | reset.css, tokens.css (colors, typography, spacing) |
| Responsive CSS system | Committed `b14e0f4` | global.css, navigation.css, pages.css (mobile-first, 3 breakpoints) |
| Devpartner tracking | Committed `babdb71` | All 4 .devpartner files |
| Data layer | Committed `93df922` | data.json, js/data.js (fetch + cache) |
| JS interaction scripts | Committed `b9497e7` | main.js (nav toggle), destination.js, crew.js, technology.js |
| Home page | Committed `e121c5c` | Hero, responsive backgrounds, CTA |
| Destination page | Committed `fe3246b` | 4-tab switching, image/content/stats |
| Crew page | Committed `6f65f2d` | 4-dot navigation, bio cards |
| Technology page | Committed `ed9bb14` | 3-numbered tabs, portrait/landscape images |

## 3. In Progress

**Current feature/task:** N/A — initial build is fully committed.

**Unit decomposition:**
- [x] Config & assets
- [x] CSS reset + tokens
- [x] Responsive CSS system
- [x] Devpartner files
- [x] Data layer
- [x] JS scripts
- [x] Home page
- [x] Destination page
- [x] Crew page
- [x] Technology page

## 4. Known Issues / Blocked

| Issue | Impact | Blocked on | Priority |
|---|---|---|---|
| None | — | — | — |

## 5. Up Next (Roadmap-aligned)

1. Responsive & accessibility audit (per responsive-ui-partner §6)
2. Bug fixes / polish from real browser testing
3. Deploy to GitHub Pages or Netlify

## 6. Conventions & Environment

| Aspect | Convention |
|---|---|
| HTML | Semantic elements (`<header>`, `<main>`, `<nav>`, `<section>`, `<h1>`–`<h3>`), no generic `<div>` wrappers where semantic alternatives exist |
| CSS | Custom properties in `tokens.css` for all colors/typography/spacing. Mobile-first, content-based breakpoints. Class-based utilities for common patterns. |
| JS | Modular ES6+ (separate files per section), single entry point `main.js`. Fetch `data.json` once, cache. |
| Formatter / linter | None configured yet |
| Browser/platform support | Last 2 versions of evergreen browsers (Chrome, Firefox, Safari, Edge) |
| Accessibility conformance target | WCAG 2.2 AA |
| Branching model | Work on `main` |
| Secrets location | N/A |
| Key architectural pattern | Static multi-page with JS-enhanced content tab-switching |
| Fonts | Google Fonts: Bellefair (headings), Barlow Condensed (nav/subheadings), Barlow (body) |
| Colors | Dark navy `#0B0D17`, Light blue `#D0D6F9`, White `#FFFFFF` |

## 7. Checkpoints / Rollback Points

| Date | Tag / Branch | Created Before | Still Relevant? |
|---|---|---|---|
| 2026-06-20 | `ed9bb14` (HEAD) | Initial build complete | Yes |

## 8. Open Questions for User

- Proceed with responsive & accessibility audit next?
