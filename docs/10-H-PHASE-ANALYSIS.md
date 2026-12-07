# Phase 2 + H-phase analysis (from my solve videos)

Source: two solve videos (2:26 and 1:24) recorded 2026-11-25, plus the site's own cube simulator (`src/lib/cube.js`). Reproduce the numbers with `node scripts/analysis/h-phase-cases.mjs`.

## My method, phase by phase (as I described it)

1. **Corners like Ortega:** white corners → 2x2 OLL → PBL. (Algorithms: `03-ORTEGA-CONTENT.md`.)
2. **Insert mid:** the white and yellow edges, ending with white/yellow held **left and right**.
3. **Patterns + H move:** the middle slice (below).

## Phase 2: last-edge inserts (M and U only)

Hold the cube so the empty slot is **top-left (UL)** or **top-right (UR)**. Use an x / x' / x2 rotation to bring any other slot of the white or yellow layer there. The edge you need is somewhere in the middle slice. "Left-colour sticker" = the sticker that belongs on the left face (e.g. white if white is on the left).

| Edge is at | Left-colour sticker faces | Insert into UL | Insert into UR (mirror) |
|---|---|---|---|
| DF | front | `U' M U2 M U'` | `U M U2 M U` |
| DB | back | `U M' U2 M' U` | `U' M' U2 M' U'` |
| DF | down | `M U M' U2 M' U` | `M U' M' U2 M' U'` |
| DB | down | `M' U' M U2 M U'` | `M' U M U2 M U` |
| UF | up | `M U' M U2 M U'` | `M U M U2 M U` |
| UF | front | `M2 U M' U2 M' U` | `M2 U' M' U2 M' U'` |
| UB | up | `M' U M' U2 M' U` | `M' U' M' U2 M' U'` |
| UB | back | `M2 U' M U2 M U'` | `M2 U M U2 M U` |

All 16 were checked on the simulator: each places only that edge and leaves every corner and every other white/yellow piece alone. These are the **shortest** possible for this situation (5–6 moves) with M, U, D, E and S turns. They replace my own last-edge insert-slot method if they turn out faster — time 25 solves each way.

**On the site:** U/D edges page (`/cf/ud-edges`) → *Last-edge inserts*: all 16 cases with a 3D player (white left, yellow right, green front), a simulator-generated step-by-step explanation and the finger guide. Data: `src/data/cfInserts.js`; trace: `src/lib/insertTrace.js`; checked by `npm run verify:ortega`.

Earlier edges in phase 2 have fewer pieces to protect, so they are usually shorter and can stay intuitive.

## What the videos show

- In the last phase, faces show an **H**: left and right columns solved, middle column wrong (video A ~2:05–2:13 on the blue and red faces; video B ~1:02–1:17 on the green and orange faces).
- So by then the white and yellow layers are finished and held **left and right**. Only the **middle slice** is left: 4 edges (UF, UB, DF, DB) and 4 centres.
- That is the same position as the last step of **Roux, called 4c**. The top layer turns in blurred half turns between slice moves: **M and U2**.
- About the **last 20 seconds** of each solve are spent in this phase.
- The cube is rotated very often. The face toward the camera changes almost every second (video B 0:20–0:30). Every rotation is a pause in turning.
- The videos are 368×656 and fast, so exact move-by-move sequences can't be read reliably. The cases below are computed, not copied from the videos.

## The whole phase in numbers (simulator, exhaustive)

| Starting state | States | Moves needed (optimal) |
|---|---|---|
| Middle edges **oriented** | 48 (12 edge patterns × 4 centre positions) | 0–8, average **4.35**, using only M and U2 |
| Any middle edge **flipped** | 336 | 9–17, average **≈12.5**, needs M and U quarter turns |
| All | 384 | average 11.5 |

**Takeaway:** if edges are oriented before the H phase, it is never more than 8 moves. A flipped edge costs about 8 extra moves. Fix orientation **before** the last white/yellow edges go in (phase 3 → move it earlier). That is the same order Roux uses: orient edges first, finish the side edges, then 4c.

## The 12 patterns (edges oriented)

Hold the finished white and yellow layers on the **left and right**. First line up the centres with M, M' or M2. Then read where the 4 middle edges are. "UF→DB" means the edge that belongs at UF is now at DB.

| Pattern | Which edges are off | Algorithm | Moves |
|---|---|---|---|
| Solved | none (maybe centres: M / M' / M2) | — | 0–1 |
| **H** | UF↔UB and DF↔DB swapped | `U2 M2 U2 M2` | 4 |
| Vertical swap | UF↔DF and UB↔DB swapped | `M' U2 M2 U2 M'` | 5 |
| Diagonal swap | UF↔DB and UB↔DF swapped | `U2 M' U2 M2 U2 M' U2` | 7 |
| 3-cycle, DF stays (a) | UF→DB, UB→UF, DB→UB | `M U2 M' U2` | 4 |
| 3-cycle, DF stays (b) | UF→UB, UB→DB, DB→UF | `U2 M U2 M'` | 4 |
| 3-cycle, DB stays (a) | UF→UB, UB→DF, DF→UF | `M' U2 M U2` | 4 |
| 3-cycle, DB stays (b) | UF→DF, UB→UF, DF→UB | `U2 M' U2 M` | 4 |
| 3-cycle, UF stays (a) | UB→DF, DF→DB, DB→UB | `M2 U2 M' U2 M'` | 5 |
| 3-cycle, UF stays (b) | UB→DB, DF→UB, DB→DF | `M U2 M U2 M2` | 5 |
| 3-cycle, UB stays (a) | UF→DB, DF→UF, DB→DF | `M2 U2 M U2 M` | 5 |
| 3-cycle, UB stays (b) | UF→DF, DF→DB, DB→UF | `M' U2 M' U2 M2` | 5 |

All 11 algorithms were checked: each solves its pattern and leaves every corner and both side layers untouched.

**Recognition shortcut:** find the edge that is already home (3-cycles), or see that none is (swaps). The two (a)/(b) cases for each home edge are each other's reverse: (b) is (a) read backwards with every move inverted, so learning one gives you the other.

## Edge orientation (flipped middle edges)

With the white/yellow layers and corners done and the middle centres lined up, a middle edge is flipped when its red/orange sticker is not on the top or bottom. Flips always come in pairs; "all four" can't happen with the centres lined up. Shortest fixes (M and U only, side layers kept), from `node scripts/analysis/eo-cases.mjs`:

| Flipped | Algorithm | Moves |
|---|---|---|
| Top-back + bottom-front | `U M U' M U2 M' U' M' U'` | 9 |
| Top-front + bottom-back | `U' M' U M U2 M U' M' U'` | 9 |
| Both top | `U2 M U' M U' M U2 M' U' M' U' M'` | 12 |
| Both bottom | `U2 M U M' U M U2 M U' M' U' M'` | 12 |
| Both front | `M U2 M' U' M U' M U2 M' U' M' U'` | 12 |
| Both back | `M U2 M' U M' U M U2 M U' M' U'` | 12 |

These are long because the finished side layers must be protected — fixing flips before the last white/yellow edges go in is cheaper.

**On the site:** Edge orientation page (`/cf/eo`) and Middle slices page (`/cf/middle`) have the same 3D explorer as the inserts (data: `src/data/cfEO.js`, `src/data/cfMiddle.js`; explanations: `src/lib/cfTrace.js`).

## Finger tricks (same as the site's Notation page)

- **M**: left ring finger pulls the middle slice down from the top-front.
- **M'**: right ring or middle finger pushes it up from the bottom-front.
- **M2**: ring-finger pull then middle finger, or two pushes in a row.
- **U2**: right index + middle double-flick in one motion.
- Stay in **home grip** for the whole H phase. Every algorithm above is only M and U2, so no rotations or regrips are needed.

## Still needed from me

- My own H-move sequences, to compare with the table. Record **only the H phase**, slowly, cube still, white/yellow on left/right, green facing the camera.
- Whether "H move" is my name for one specific sequence (e.g. `U2 M2 U2 M2`) or for the whole phase.
