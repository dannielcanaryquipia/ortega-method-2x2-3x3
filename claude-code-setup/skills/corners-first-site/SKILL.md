---
name: corners-first-site
description: Conventions for the Corners First site (fork of Layer by Layer / cube-platform) — data shapes, case ids, cube orientation, simulator-based verification, Astryx-only UI. Use before any code or content change in this repo.
---

# Corners First — site conventions

## Orientation
White bottom (D), yellow top (U), green front (F). The 3D player uses setup `z2` to show this; keep it.

## Cube model
- `src/lib/cube.js` is the only cube model. Stickers: `SLOTS[i] = { p:[x,y,z], n:[nx,ny,nz] }`; state `loc[stickerId] = slot`.
- A **corner** sticker has no zero in `p`. A 2x2 is those 8 corners; centres and edges are ignored.
- `caseFromAlg(alg)` = the case an alg solves (inverse applied to solved). `applyAlg(loc, alg)` runs it.

## Data
- Sets: `src/data/sets.js` → `{ id, path, title, subtitle, track, puzzle, stickering, view, intro, groups, cases }`.
- Cases: `{ id, name, group, alg, recog?, algs?, alt? }`. Ids prefixed `ortega-oll-`, `ortega-pbl-`, `ortega-cll-`, `cf-mid-`.
- `group` must be one of the set's `groups`.
- Ortega OLL groups: "1 corner oriented", "0 corners oriented", "2 corners oriented". PBL: "Top layer only", "Both layers".

## Verification
`npm run verify:ortega` (= `node scripts/verify-ortega.mjs`) must exit 0 after any data change. It checks orientation/solve, group vs yellow-up count, PBL adjacent/diagonal labels, unique ids, and that middle-slice cases keep corners solved. It does not check hold angles — the CasePage 3D player at move 0 shows the true hold.

## UI
- Astryx only: `VStack`/`HStack`/`Grid`, `Card`, `Button` (`label` prop), `Text`, `Heading`, `TextInput` (`value`/`onChange`). No `<div>`, no raw hex/px, no Tailwind.
- New page? `npx astryx build "<idea>"` → `npx astryx template <name> <path>`.
- Reuse: `AlgSet`, `CasePage`, `CaseGrid`, `CaseCard`, `CubePlayer` (add `puzzle`), `CaseImage` (add `view="ortega"`).
- Stores: `useProgress`, `useStars` unchanged; case ids keep them separate from CFOP.

## Never
- Invent algorithms, H-move cases or edge-orientation steps.
- Remove CFOP files (only their routes/sidebar entries).
- Change the theme in `src/themes/cube` without the owner's approval.
