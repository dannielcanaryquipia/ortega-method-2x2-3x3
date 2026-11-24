# Build Plan

One ticket at a time, in order. Each ticket ends with its gates from `07-VERIFICATION.md` passing and a commit. Do not start the next ticket with a failing gate.

## T0 — Fork and set up (30 min)
- Create repo `corners-first` from `dannielcanaryquipia/cube-platform` (copy, keep history).
- Copy this kit's files in: `docs/`, `AGENTS.md`, `CLAUDE.md`, `.opencode/`, `starter/src/*` → `src/`, `starter/scripts/*` → `scripts/`.
- `package.json`: name `corners-first`; add `"verify:ortega": "node scripts/verify-ortega.mjs"`.
- `npx astryx init` to refresh the Astryx block in `AGENTS.md`.
- **Done when:** `npm install && npm run build && npm run verify && npm run verify:ortega` all pass.

## T1 — Data + sets (1 h)
- Add the Ortega sets to `src/data/sets.js` (`02-DATA-MODEL.md`). Keep CFOP sets in a separate `CFOP_SETS` export, not in `SETS`.
- **Done when:** `/ortega/oll` and `/ortega/pbl` list 7 and 5 cases (diagrams may still be 3x3 placeholders).

## T2 — CubePlayer `puzzle` prop + CasePage wiring (1–2 h)
- Per `05-COMPONENT-CHANGES.md`.
- **Done when:** `/case/ortega-oll-sune` plays a 2x2 from the case to solved; a CFOP case page still plays a 3x3.

## T3 — CaseImage `ortega` view (2–3 h)
- 2x2 top view, PBL arrows, bottom-layer mini diagram.
- **Done when:** every Ortega case card shows a correct 2x2 diagram that matches the 3D player at move 0 (checked by eye on all 12).

## T4 — Shell: grouped sidebar, routes, Home (2 h)
- Grouped sidebar, new routes, Home with two track sections, brand "Corners First".
- **Done when:** `npm run verify:ui` passes with the new route list (update `scripts/ui-check.mjs`), and the sidebar drawer works at 375 px.

## T5 — Lesson pages (2 h)
- `Lesson.jsx`; First face + the 4 corners-first phases from data.
- **Done when:** all 5 lesson routes render, prev/next links chain in sidebar order.

## T6 — Timer event switch (1 h)
- 2x2/3x3 toggle, `cubing/scramble` for 2x2, per-event history + one-time migration.
- **Done when:** the 2x2 toggle shows a short R/U/F scramble from cubing.js, and old 3x3 history still shows.

## T7 — Trainer (2–3 h)
- `Trainer.jsx` per `05-COMPONENT-CHANGES.md`.
- **Done when:** drilling Ortega OLL cycles through all 7 cases and "Again" cases come back sooner.

## T8 — Polish + deploy (1–2 h)
- Run `impeccable-design-polish` and `web-design-guidelines` on changed pages; reduced-motion check.
- Deploy to Vercel (same settings as cube-platform: static, hash routing, `base: "./"`).
- **Done when:** production URL passes `verify:ui` pointed at it, and Lighthouse accessibility ≥ 95.

## Later (not in v1)
- `cf-middle` set once my H-move cases are written (`04-CORNERS-FIRST-CONTENT.md`).
- CLL set (42 algs).
- Phase-split timer (time each corners-first phase separately).
