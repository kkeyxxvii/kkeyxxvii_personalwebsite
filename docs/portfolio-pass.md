# Portfolio pass: one source for every number

> Update: the homepage hero (movable canvas) and the pinned work index were kept as they were, at your request. Fixes 1, 5 and the hero part of 8 below are therefore not on the homepage; `CaseCard`, `FeaturedWork` and the card crops remain in the repo, unused.

December 2026. The fixes from the review brief, the principle behind each one, and the data that is still missing.

## What changed, and why

| Fix | What was done | Principle |
|---|---|---|
| 1. Selected work = finished work | The homepage shows 4 finished case studies in a 2×2 grid. Alarm Management 2.0, Bolt V3, PRISM and Integrations are a text-only "Coming next" list after them. | Info scent; no orphaned content; serial position (strongest first) |
| 2. One metrics source | `lib/projects.ts` holds each study's `headline` (value, label, baseline, result, sample, method, link). `<Metric>` renders it in the hero, the card and "At a glance". | Single source of truth; content debt |
| 2. 9% → 71% | "+492%" was wrong: (71 − 9) / 9 = +689%. The site now shows the two ends, "9% → 71%". | Honest numbers over big numbers |
| 3. I/O Rules status | A three-part block: designed and tested (five-field Revert zone), still to build (Revert engine, Milestone 2), timeline (6 weeks design, then a 30-day measurement window). | Chunking; no overclaiming |
| 4. PRISM | Checked against the plugin on disk: 5 phases, 7 commands (p1-intake, p2-align, p3-feedback, p3-iterate, p4-ship, p5-audit, pipeline), 8 skills. | Verifiable claims |
| 5. Previews | Real key screens, cropped from the laptop mockups so the UI fills the frame (`public/case-studies/*/card.jpg`). Each study now takes about 40% less height than the old alternating rows (≈340 px vs ≈570 px at 1440). | Aesthetic-usability; Pareto (the screen that matters) |
| 6. Progressive enhancement | Every stat is plain text in the server HTML. Checked with `curl` (no JS): −62%, 78%, 34% → 3%, 9% → 71% all present. Count-ups only run with JS and without reduced motion. | Progressive enhancement |
| 7. Counts | /work: All 6, Enterprise SaaS 2, AI & Automation 2, UX & Product Strategy 3. Each count equals the cards shown. Multi-tag studies show every tag. | Consistency |
| 8. Quieter extras | Hero tiles are decorative (no drag, no Reset layout). Footer vector handles show on hover only. | Tesler / Occam: drop what the visitor has to manage |
| 9. Copy | Sentence case for headings and titles. No strikethrough on "Usually" (the ✕ carries it). IPVM quote removed until it has a source. | Readability |
| 10. Contact | "Copy email" beside "Open in my email app", with a fallback message if the clipboard is blocked. | Recognition over recall |
| 11. KKEY.AI | AI-generated label in the header and under each answer. A "Not sure" state that offers email instead. Helpful / Wrong answer feedback (wrong opens a prefilled email). The prompt now forbids invented numbers. | Doherty threshold; trust |

## Checks run

- **Contrast**: script over every visible text node on Home, /work, /contact and 3 case studies, light and dark.
  - Home passes everywhere, including white on the Electric Blue band.
  - Fixed: banner chip labels (30% → 72% white), status chips, "At a glance" labels, House of Agents subtext.
  - Left: the fake URL bar in two browser mockups (decorative, 2.9:1).
- **390 px**: nav collapses to a menu, Contact stays in the header, no horizontal scroll. Cards, Coming next and Contact screenshots are in `docs/portfolio-pass/`.
- **KKEY.AI**:
  - loading dots show 20 ms after sending;
  - the model's first byte takes 0.4–1.0 s (Groq), which is outside our control;
  - the unsure and wrong-answer states were exercised end to end.
- **Build**: `npx tsc --noEmit` and `npx next build` pass.
- **Not run**: Lighthouse (it needs the `lighthouse` npm package, which isn't installed here), real touch devices, VoiceOver.

## Data still needed from you

These are left out of the site rather than guessed:

| Study | Number | Missing |
|---|---|---|
| I/O Rules | −62% configuration errors | Baseline and result (errors per what, before → after) |
| I/O Rules | 9% → 71% Revert awareness | Sample size (9% of 12 is not a whole person, so it was probably a different group) |
| I/O Rules | "47" | Used for both "47 audit violations" and "47 support tickets in 30 days". Confirm both, or correct one. |
| I/O Rules | Story | The case study says the false alarm came "six weeks later"; KKEY.AI's prompt says "72 hours". Pick one. |
| House of Agents | 78% template adoption | Number of first-month users |
| Dashboard | 34% → 3% accidental moves | Sample size |
| IRDAI | 40% faster complaint filing | Baseline time and sample size |
| Résumé | 40% design-to-development, 40+ features | A source or how it was counted. The hero no longer shows them. |
| Résumé | IPVM quote | The article URL. `public/Kartikey_Panchal_Resume.pdf` may still contain the old quote. |
| PRISM | "18-point gate checklist" | Not found in the plugin, so it is not claimed |

## Screenshots

`docs/portfolio-pass/`: `home-work.png`, `home-work-dark.png`, `io-status.png`, `chat.png`, `m-home.png`, `m-work.png`, `m-next.png`, `m-contact.png`.
