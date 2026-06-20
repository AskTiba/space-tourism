# Decisions Log

> Every non-trivial technical decision recorded with date, context, options considered, chosen approach, and rationale.

| Date | Context | Decision | Rationale | Alternatives Considered | Revisit If |
|---|---|---|---|---|---|
| 2026-06-20 | Architecture & tech stack | Vanilla HTML + CSS + JS with 4 consolidated pages | Static content site with tab switching — no forms, auth, or complex state. A framework adds bundle size + tooling overhead with zero benefit. Smaller bundle (~5KB vs 40KB+), no build step, max performance, trivial deployment. | React+Vite (overkill for this scope), Astro (lock-in to new syntax, build step) | Never |
| 2026-06-20 | Page structure | Consolidate from 12 HTML files to 4 pages (index, destination, crew, technology) | Each section uses JS tab switching from `data.json`. Eliminates HTML duplication, enables instant content switching, keeps markup DRY. | Separate HTML per item (12 files — repetitive, harder to maintain) | Never |
| 2026-06-20 | CSS methodology | Custom properties + utility classes + section-specific page styles | Design tokens as CSS custom properties for colors, typography, spacing. Consistent theming without preprocessor. Class-based utilities for common patterns (flex, grid, text). Page-specific styles for unique layouts. | BEM (verbose for this scope), CUBE CSS (valid but over-engineered for 4 pages), Tailwind (adds build step + dependency) | If project grows beyond 4 pages, consider BEM for naming discipline |
| 2026-06-20 | Font loading | Google Fonts for Bellefair + Barlow + Barlow Condensed | Provided in design spec. Self-hosting would add complexity with negligible performance gain for a portfolio project. | Self-hosting (more control but heavier setup) | If performance metrics show CLS issues from font swap |
| 2026-06-20 | Image strategy | Use `picture` element with `source` for responsive backgrounds | Design provides desktop/tablet/mobile variants for all backgrounds. `picture` element is native HTML, no JS needed, optimal loading. | JS-based swapping (unnecessary — `picture` handles it natively) | Never |
| 2026-06-20 | Git strategy | Commit per unit, no WIP commits, squash only on explicit request | Per SKILL.md §8.2 — each verifiable unit gets its own commit with a descriptive ≤12-word message. | Bulk commit at end (loses granularity, harder to review) | As agreed in workflow |
