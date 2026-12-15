# Changelog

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
