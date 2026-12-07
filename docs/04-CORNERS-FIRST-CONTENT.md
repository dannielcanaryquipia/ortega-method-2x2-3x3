# 3x3 Corners-First Content (my method)

Source of truth: `src/data/cornersFirst.js` (phases) and `src/data/method.js` (story, history, upgrade path, tips, gear, practice plan — shown on `/cf/about` and `/practice/plan`).

## Where the method came from

- I don't use CFOP. I built this corners-first method from what I learned on the 2x2 with **Ortega**.
- Original 5 phases: (1) white corners, (2) yellow corners like a 2x2, (3) my orientation algorithm for the corners + PLL, (4) white and yellow edges together, then the last yellow edge with my own insert-slot method, (5) the middle part: pattern recognition and H moves I created.
- 3x3 average: sub-40 s, trending to 32 s. Goal: sub-30 s, then sub-25 s.
- Method family: corners-first (Waterman, Guimond); Roux borrows the idea and its last-six-edges step is close to my middle phase.
- Upgrade path for the corners: Ortega (12 algs) → CLL (42 algs, one look) → EG.
- Gear: SaoCube V56 20M ball-core, dual adjustment (value version of the HaiTun Waverider V2). GAN 17 MagDrive only once I'm much faster.
 The method went from 5 phases to 4 by merging my two edge sub-steps.

| Phase | Before | Now |
|---|---|---|
| 1. Corners | White corners, yellow corners, orient alg, PLL | Ortega: first face, OLL, PBL (later CLL) |
| 2. U/D edges | White and yellow edges, then last yellow edge with my own slot method | One phase, with lookahead |
| 3. Edge orientation | Mixed into the middle part | Own step before phase 4 |
| 4. Middle slices | Pattern recognition + my H moves | Same, as a named case list |

## Phase 1 — Corners

> Solve the corners exactly like a 2x2 with Ortega. Edges and centres can be anywhere. Face turns never move centres, so finish with a U or D turn that lines the corners up with the side centres.

- Links to the three Ortega pages; no new algorithms.
- 3D player: `puzzle="3x3x3"`, stickering `CORNERS` (edges greyed out — see `05-COMPONENT-CHANGES.md`).

## Phase 2 — U/D edges

> Insert the white and yellow edges with slice moves.

**The net-zero rule** (highlight box on the page):
> If every slice move is undone and the U/D turns add back to zero, the corners stay solved. Example: `M' U M U'` moves only edges.

Verified: `M' U M U'` leaves all 8 corners and all centres in place on the simulator.

Lookahead tip: while one edge drops in, find the next. Plan one edge in inspection on top of the corners.

Open question for me: is my last-edge slot method faster than a normal insert? Time 25 solves each way and keep the faster one. Document the winner here.

## Phase 3 — Edge orientation

> Before the middle phase, find the middle edges that are flipped so phase 4 starts from a known case.

**TODO (me):** write down how I spot a flipped edge, and the fix I use. Agents must not invent this.

## Phase 4 — Middle slices (H moves)

> Finish the middle-slice edges by recognising the pattern and applying its H-move sequence.

**TODO (me):** list every pattern I recognise. One row per case, then copy each into `MIDDLE_CASES`:

| Id | Name | Group | Recognition | H-move sequence |
|---|---|---|---|---|
| cf-mid-1 | | | | |
| cf-mid-2 | | | | |

Rules for these cases:
- Every sequence must keep all 8 corners solved — `verify-ortega.mjs` checks this.
- Write sequences in standard notation (M, E, S, U, D…). If "H move" is my own shorthand, add it to `NOTATION` as a named trigger with its real moves.
- Compare with Roux's last-six-edges step for ideas; it solves a similar problem with M and U only.

Once there are at least 3 cases, enable the `cf-middle` set in `sets.js` (see `02-DATA-MODEL.md`).
