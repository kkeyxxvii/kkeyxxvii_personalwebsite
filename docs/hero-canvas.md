# Hero canvas

The homepage hero is a light, FigJam-style canvas. Visitors can pick up the four
pixel tiles and the avatar card and move them, and the dashed connectors follow.
The headline, intro, buttons and stats stay fixed.

Code: `components/spring/HeroCanvas.tsx` (behaviour and connectors),
`components/spring/Hero.tsx` (markup), the "Hero canvas" block in `app/spring.css`.

## 1. Design rationale

**Problem.** Hiring managers give the hero about 30 seconds. It already has to say
who I am, what I design and where the proof is. The diagram around the copy
hinted at systems thinking, but it was only a picture.

**Approach.** Keep the message static and make the diagram real. The pieces
behave like objects in FigJam: grab cursor, lift, selection outline, connectors
that re-route. Someone who uses Figma every day recognises it without being told,
and it shows interaction craft without asking for attention. The canvas is a
supporting layer: if nobody touches it, the hero reads exactly as before.

**Alternatives considered.**

| Option | Verdict | Why |
|---|---|---|
| Static hero | Rejected as the end state, kept as the baseline | Safe, but it only claims systems thinking. It stays the server-rendered, no-JS version. |
| Auto-animated diagram | Rejected | Motion nobody asked for competes with the headline, can't be stopped by the visitor, and needs reduced-motion handling for no benefit. The one existing ambient motion (the walker squares) stays small. |
| Full infinite canvas (pan and zoom) | Rejected | It takes over scroll and wheel, hides the call to action at other zoom levels, and turns a hero into a toy. A recruiter has to work to get back to the content. |
| **Movable objects on a fixed stage** | **Adopted** | Familiar (Jakob's Law), optional, bounded, and the content never moves. |

**Expected outcome.** No change for skimmers: the eye still goes headline →
See case studies. People who try it get a small, polished moment that matches a
designer who builds. It's bounded by design, with no state to finish and nothing
to undo.

## 2. Interaction spec

### What moves
- Movable: Access control tile, Design systems tile (its label moves with it),
  Integrations tile, AI workflows tile, Avatar card.
- Fixed: header, eyebrow, headline, intro, both buttons, stats.
- Safe zone: the box around eyebrow → stats, plus 16 px. An object dropped on it
  slides to the nearest clear side. Left and right are preferred (above and below
  hold the avatar and the stats). Objects are also clamped inside the hero.

### States

| State | Trigger | Feedback | Timing |
|---|---|---|---|
| Idle | — | Static diagram; connectors with step markers | — |
| Hover | Pointer over an object (hover devices only) | `grab` cursor, 3 px lift | 200 ms ease-out |
| Focus | Tab to an object | 2 px blue outline at 12 px offset (aqua in dark) | instant |
| Picked up | Pointer down (mouse/pen), 200 ms press (touch), Enter/Space (keyboard) | Scale 1.03, deeper shadow, selection outline with 4 corner handles, top layer, `grabbing` cursor, blue "You" tag at the pointer | scale/shadow 150 ms |
| Dragging | Pointer move | Object follows 1:1 (`translate`, no transition); connectors and markers redraw every frame | per frame |
| Dropped | Pointer up | Snaps to the 24 px dot grid, settles; outline and tag go | 150 ms cubic-bezier(.2,0,0,1) |
| Pushed | Dropped on the text column | Slides clear so the visitor sees why it moved; announced | 280 ms |
| Reset | "Reset layout" (shown only after a move) | Everything slides home; storage cleared; focus goes to the first object | 280 ms |

Reduced motion: no hover lift, settle, slide or reset animation; positions change
instantly. The walker squares on the connectors are hidden.

### Keyboard map (object focused)

| Key | Action |
|---|---|
| Tab / Shift+Tab | Next / previous object (after the hero's links) |
| ← ↑ → ↓ | Move 16 px |
| Shift + arrow | Move 64 px |
| Enter / Space | Pick up / drop (shows the selection outline) |
| Escape | Return to where it was when it got focus |

Arrow moves that would enter the safe zone are pushed back out, so the text acts
like a wall.

### Live region (polite)
- "Access control tile moved" (once per keyboard burst, after 500 ms; once per drag)
- "Access control tile moved, and slid clear of the text" (pointer drop)
- "… moved, kept clear of the text" (keyboard)
- "… picked up. Arrow keys move it, Enter drops it." / "… dropped"
- "… returned" (Escape)
- "Layout reset"

### Persistence and discovery
- Positions: `localStorage["kk:hero-canvas:v1"]`, wrapped in try/catch. On load
  and on resize, saved positions are clamped and pushed clear of the text again.
- Caption "Drag the pieces, it's a canvas" (bottom left) shows on first visit and
  goes after the first move. `sessionStorage["kk:hero-canvas:moved"]` stops it
  coming back that session. No tour, modal or tutorial.

### Breakpoints
- ≥ 900 px: movable, connectors visible.
- 768–899 px: movable (touch needs a 200 ms press). Connectors hidden: the tiles
  sit in the corners at this size and the routes would cross the intro.
- < 768 px: canvas off. Tiles are the existing small static badges, with no roles
  and no tab stops. Page scroll is never touched.

### Build notes
- Progressive enhancement: the server renders the static diagram, with tiles marked
  `aria-hidden`. After hydration the component adds `role="button"`,
  `tabindex="0"`, labels and listeners. With JavaScript off the hero is unchanged.
- One Pointer Events path for mouse, pen and touch. Movement uses the CSS
  `translate` property, so it composes with the hover `transform` and the
  pick-up `scale`. Geometry comes from `offsetLeft/Top` (not transformed rects),
  so nothing is read back mid-frame.
- Connectors: one SVG layer. Path `d` and marker positions are written directly
  in `requestAnimationFrame` while something moves, with no React re-render per frame.
- The avatar renders after the text in the DOM, for tab order. An `aria-hidden`
  slot holds its space, so layout and CLS are unchanged.
- Stacking: text column z 10; tiles 2–9, last moved on top; held object 20.

## 3. Accessibility checklist (WCAG 2.2 AA)

| Check | Result |
|---|---|
| 2.5.7 Dragging Movements: every drag has a single-pointer-free alternative | Pass. Arrow keys, Shift+arrow, Enter/Space, Escape. |
| 2.1.1 Keyboard | Pass. All objects and Reset are reachable and operable. |
| 2.4.3 Focus order | Pass. Header → See case studies → View résumé → three stats → avatar → four tiles → Reset (checked in the browser). |
| 2.4.7 / 2.4.13 Focus visible | Pass. 2 px #2271EA outline on #F5F6F3 (about 4.3:1), aqua in dark. |
| 4.1.2 Name, role, value | Pass. `role="button"`, "Access control tile, movable" and so on, plus `aria-describedby` with the key help. |
| 4.1.3 Status messages | Pass. Polite live region, debounced; no per-pixel chatter. |
| Screen reader reading order | Pass. Headline, intro, buttons and stats come before the canvas. The connectors, dot grid, cursor tag and selection overlay are `aria-hidden`. |
| 2.5.8 Target size | Pass. Smallest movable object is the 52 px avatar; Reset is 36 px tall. |
| 2.3.3 / reduced motion | Pass. Transitions and hover lift are removed under `prefers-reduced-motion`. |
| 1.4.3 / 1.4.11 Contrast | Pass. Caption text uses `--sp-mute` (about 7:1 on the hero), Reset text uses `--sp-ink`, the selection outline is blue. |
| Touch | Pass. A 200 ms press is needed to lift, more than 8 px of travel cancels it (the page scrolls), and the canvas is off below 768 px. |

Not yet tested on a real device with VoiceOver or TalkBack. The checks above were
run in Chrome with synthetic and real pointer input.

## 4. Screenshots

Before (live site, 15 Dec 2026) and after (local build), at 1440, 1024, 768 and
390 px: `docs/hero-canvas/before-*.png` and `after-*.png`. The after shots show the
first-visit caption at bottom left. The round "N" badge is the Next.js dev
indicator and doesn't ship.

## 5. Final quality check

- [x] Headline, buttons and stats never move and are never covered (drop test: pushed clear)
- [x] Every drag has a keyboard equivalent
- [x] Mobile scrolling is never blocked (off below 768 px; long-press on touch above that)
- [x] Reduced motion respected
- [x] Reset after any change; positions persist on reload (tested)
- [x] No layout shift: CLS measured at 0 on load; the LCP element is unchanged (headline)
- [~] Tokens: colours, rules and spacing use `--sp-*` tokens. The white tile rings
      and shadows reuse the values already hard-coded in the existing hero styles.
