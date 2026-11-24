# Component Changes

Every change is additive: existing CFOP behaviour must keep working (run `npm run verify` and `npm run verify:ui` after each).

## CubePlayer.jsx — `puzzle` prop

Current: `new TwistyPlayer({ puzzle: "3x3x3", experimentalSetupAlg: setup ? \`z2 ${setup}\` : "z2", ... })`.

Change:
- Add prop `puzzle = "3x3x3"` and pass it through.
- Keep the `z2` setup for both puzzles (the site holds white on the bottom). Check in the browser that the 2x2 shows white down, yellow up, green front, and that custom cube colours from Settings still apply.
- Add a corners-only mask for 3x3 corners-first phase 1:
  ```js
  CORNERS: "EDGES:IIIIIIIIIIII,CORNERS:--------,CENTERS:------",
  ```
  (`I` = ignored/grey, `-` = normal). Check it in the browser; adjust letters if cubing.js renders it differently.
- `MASKS` lookup stays keyed by `stickering`; on `2x2x2` skip masks except `full`.
- Pass `puzzle={c.set.puzzle}` from `CasePage.jsx` (default `"3x3x3"` so CFOP cases are unchanged).

The finger guide (`Hands.jsx`) works unchanged — 2x2 algs use the same face letters.

## CaseImage.jsx — new `view="ortega"`

Draw a 2x2 top view from the existing simulator: the 4 top-layer corner stickers as a 2x2 grid, plus 8 side stickers (two per side) around it.
- OLL: colour yellow stickers yellow, others grey (same rule as the 3x3 `oll` mode).
- PBL: full colours on the side stickers, plus arrows for swapped corners (reuse the PLL arrow marker `#ah`). For both-layer cases, draw a second small diagram for the bottom layer (viewed from below) next to it.
- Source corner positions from `SLOTS` where `p` has no zeros and `p[1] === 1` (top) / `-1` (bottom).

## App.jsx — grouped sidebar

- `steps` becomes `groups: [{ label, steps: [...] }]`; render a small label above each group's `path__item`s; numbering restarts per group.
- New routes per `01-SITE-MAP.md`. Remove the CFOP-only routes (keep their files).
- Brand text: "Corners First".
- Search box placeholder: "Search cases or algs" (unchanged).

## New: pages/Lesson.jsx

Props: `{ step, prev, next }`. Layout from Astryx only: `VStack` → `Heading level={1}` + sub `Text`, body `Text`, optional tips list, optional `CubePlayer` (pinned beside the text on desktop like Notation), prev/next `Button`s. Start from an Astryx template (`npx astryx build "lesson page with text and side media"`).

## New: pages/Trainer.jsx

- Set chooser: `Button` chips (same pattern as AlgSet category chips).
- Card: `CaseImage` large, "Show algorithm" button, then the alg + "Got it" / "Again".
- Queue: random from selected sets, weighted toward "Again" and "learning" status.

## CubeTimer.jsx — event switch

- Toggle `2x2 | 3x3` with Astryx `Button` chips.
- 2x2 scramble: `randomScrambleForEvent("222")` from `cubing/scramble` (already a dependency); 3x3 keeps the current generator.
- History per event (keys in `02-DATA-MODEL.md`).

## Home.jsx

- Two sections (one per track), same `Card` per step as now.
- `showcase` ids: `ortega-oll`: `ortega-oll-sune`, `ortega-pbl`: `ortega-pbl-adj-top`.
- Bento option: see `08-UI-SKILLS.md`.

## BootLoader.jsx

Keep the 3x3 scramble → solve intro, or swap to a 2x2 (`puzzle: "2x2x2"`). Same component, one prop.
