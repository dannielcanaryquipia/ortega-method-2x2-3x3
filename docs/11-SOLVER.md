# Solve page and solvers

Route: `/solve` (sidebar → Practice → Solve). Two tabs: **2x2 · Ortega** and **3x3 · Corners-first**. Random scramble or typed scramble → step-by-step solution with a 3D replay (phases shown in the player). Solving runs in a Web Worker (`src/lib/solver.worker.js`), so the page never freezes.

## Can every scramble be listed?

- **2x2:** yes. All **3,674,160** positions are mapped (`src/lib/solve222.js`, ~0.5 s to build). The table matches the published distribution exactly, and no position needs more than **11** moves.

| Optimal moves | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Positions | 1 | 9 | 54 | 321 | 1,847 | 9,992 | 50,136 | 227,536 | 870,072 | 1,887,748 | 623,800 | 2,644 |

- **3x3:** no — about 43 quintillion positions. Instead every *phase* is solved with its shortest sequence (or a verified case), and the phases with a small number of cases are fully enumerated: inserts (16), flips (6), H patterns (12), and the whole last-six-edges space (184,320 positions, mapped on first solve).

## 2x2: two answers

| | Steps | Average (random-state scrambles) |
|---|---|---|
| **Ortega** | First face (shortest) → OLL (7) → PBL (5) | ~22 moves |
| **Optimal** | Fewest possible moves, from the full table | ~8.7 moves |

Random 2x2 scrambles are **random-state** (like WCA): a uniformly random position, given as the reverse of its optimal solution.

## 3x3: my method with the Roux ending (`src/lib/cfSolve.js`)

1. **Corners (Ortega):** first face (shortest, from a 5,670-state table) → OLL → PBL (incl. bottom-layer versions and U/D adjustments).
2. **z** — hold white left, yellow right.
3. **U/D edges:** the six side edges DL FL BL DR FR BR, each time the shortest insert found by IDA*: first with M U D E (as held), then M F B S (shown as **x … x'** with M U D E), and if neither works within 7 moves, two steps (pull the edge into the middle slice, then insert).
4. **Edge orientation (Roux):** flip bad edges while UL/UR are still free — exact shortest from the last-six-edges map.
5. **UL / UR (Roux)** — exact shortest, keeping edges oriented.
6. **H pattern (4c)** — one of the 12 verified patterns (M and U2 only).

Averages over 100 random 25-move scrambles: **69 moves** total — Corners 21.9 · U/D edges 29.3 · Edge orientation 5.4 · Middle slices 9.9. Solve time ~0.3 s (first solve ~2 s while the last-six-edges map is built).

## Why borrow Roux's order

Over all 46,080 last-six-edges positions (side layers done except UL/UR):

| Order | Average moves |
|---|---|
| **Roux:** flips → UL/UR → H pattern | **15.6** |
| My old order: UL/UR first → flips + H (even solved optimally) | 17.3 |
| Computer optimum (not learnable as steps) | 11.2 |

## Checks

- `npm run verify:solver [-- N]`: N random scrambles per puzzle; every solution is replayed on the simulator and must end solved (up to a whole-cube turn); the 2x2 table must match the published distribution. Last run: 200 each, 0 problems, slowest 3x3 2.3 s.
- `npm run verify:ui` solves a 2x2 on the real page.

## Note

cubing.js's own scramble generator fails in production builds (its worker hits Vite's preload helper, which needs `document`): the Timer's 2x2 mode always showed `R U R' U'`. The Solve page and the Timer now use the site's own scramblers (`randomScramble222`, random-state; `randomScramble333`).
