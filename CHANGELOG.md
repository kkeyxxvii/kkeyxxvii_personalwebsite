# Changelog

## 2026-12-19 · Finished work first, one source for every number

### Changed
- Headline numbers live once in `lib/projects.ts` (`headline`) and render through
  `<Metric>` in each study's "At a glance". `CaseCard` and `FeaturedWork` are ready
  but not on the homepage: the hero and the pinned work index stay as they were.
- Revert awareness is shown as 9% → 71% (the old "+492%" was wrong: it is +689%).
- I/O Rules separates "designed and tested" (five-field Revert zone) from
  "still to build" (Revert engine); timeline: 6 weeks design + 30-day measurement.
- PRISM copy matches the plugin: 5 phases, 7 commands, 8 skills.
- Footer wordmark handles appear on hover only. No strikethrough on "Usually".
- Sentence case for headings, case-study H1s and page titles.
- Contrast: chip labels on dark banners, status chips, "At a glance" labels.

### Added
- Contact: "Copy email" beside "Open in my email app".
- KKEY.AI: "AI-generated" label, a "Not sure" state that offers email instead,
  and Helpful / Wrong answer feedback (wrong opens a prefilled email).
- /work cards show every tag a study has; IRDAI is marked NDA.

### Removed
- The unsourced IPVM quote (site and KKEY.AI prompt) until a link is available.

Notes, open data gaps and screenshots: `docs/portfolio-pass.md`.

## 2026-12-15 · Hero canvas

### Added
- The homepage hero is a FigJam-style canvas: the four pixel tiles and the avatar
  card can be picked up and moved, and the dashed connectors re-route live.
- Keyboard moving (arrows, Shift+arrows, Enter/Space, Escape), polite live-region
  announcements, and a 200 ms long-press for touch.
- First-visit caption ("Drag the pieces, it's a canvas"), "Reset layout" after
  any move, and positions saved in localStorage.
- Hero stats link to where each number is shown (I/O Rules case study, résumé,
  House of Agents research).

### Changed
- Hero DOM order: the text column comes first and the canvas objects after it,
  so keyboard and screen-reader users reach the message first. A placeholder keeps
  the avatar's space, so the layout is identical.
- Connectors are drawn imperatively in one SVG layer (`HeroCanvas.tsx`);
  `HeroFlows.tsx` is removed.

### Notes
- Off below 768 px. Connectors are shown from 900 px.
- Rationale, spec, accessibility checklist and before/after screenshots:
  `docs/hero-canvas.md`.
