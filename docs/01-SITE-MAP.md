# Site Map

The shell stays identical to `src/App.jsx` in cube-platform: `HashRouter`, left sidebar with a numbered learning path, top bar with search, Settings pinned to the sidebar bottom, `BootLoader` intro.

## Sidebar learning path

The sidebar gets **two labelled groups** instead of one list. Numbering restarts per group.

| # | Title | Sub | Route | Page component |
|---|---|---|---|---|
| — | **2x2 Ortega** (group label) | | | |
| 1 | Notation | Moves & finger tricks | `/notation` | `Notation.jsx` (reused, unchanged) |
| 2 | First face | Make the white face | `/ortega/first-face` | `Lesson.jsx` (new, generic) |
| 3 | Ortega OLL | Orient the top | `/ortega/oll` | `AlgSet.jsx` (reused) |
| 4 | Ortega PBL | Permute both layers | `/ortega/pbl` | `AlgSet.jsx` (reused) |
| — | **3x3 Corners-First** (group label) | | | |
| 1 | My method | Where it came from | `/cf/about` | `MyMethod.jsx` — story, 5→4 phases, method family, CLL/EG upgrade path, speed tips, my cube, still-to-write list (data: `src/data/method.js`) |
| 2 | Corners | Ortega on a 3x3 | `/cf/corners` | `Lesson.jsx` |
| 3 | U/D edges | White and yellow edges | `/cf/ud-edges` | `Lesson.jsx` |
| 4 | Edge orientation | Spot flipped edges | `/cf/eo` | `Lesson.jsx` |
| 5 | Middle slices | Pattern recognition + H moves | `/cf/middle` | `AlgSet.jsx` once cases exist, else `Lesson.jsx` |
| — | **Practice** (group label) | | | |
| 1 | Solve | Any scramble · 2x2 & 3x3 | `/solve` | `CfSolve.jsx` — 2x2 Ortega + optimal, 3x3 corners-first with Roux ending (see `11-SOLVER.md`) |
| 2 | Practice plan | 8 weeks to sub-28 | `/practice/plan` | `PracticePlan.jsx` — the 8-week plan (data: `src/data/method.js`) |
| 3 | Trainer | Random case drills | `/trainer` | `Trainer.jsx` (new) |
| 4 | Timer | 2x2 and 3x3 | `/timer` | `CubeTimer.jsx` (event switch added) |

Kept from the CFOP site: `/search`, `/case/:id`, `/settings`, `*` → Home.
Dropped for now: `/cross`, `/f2l`, `/advanced-f2l`, `/oll`, `/pll`, `/solve` (CFOP-only). Keep their files in the repo; just remove their routes and sidebar entries, so the CFOP site can be restored later.

## Pages

**Home (`/`)** — same layout as the CFOP Home: H1, intro, primary button, then one `Card` per step with progress bar, example `CaseImage`, and an Open button. Two sections, one per track.
- H1: "Solve corners first — on the 2x2 and the 3x3."
- Intro: "Learn Ortega on the 2x2, then use the same corners to solve a 3x3 your own way. Every case has a diagram and a 3D cube that plays the algorithm move by move."
- Button: "Start with notation".
- Optional bento layout for the step cards (see `08-UI-SKILLS.md`), built from Astryx `Grid` + `Card`.

**Lesson (`/ortega/first-face`, `/cf/*`)** — new generic page: H1 + sub, body text from data, an optional `CubePlayer` with example algs, and prev/next links. Content comes from `ORTEGA_STEPS` and `CF_PHASES`.

**AlgSet (`/ortega/oll`, `/ortega/pbl`)** — reused as is: filter box, category chips, status chips, grouped `CaseGrid`.

**CasePage (`/case/:id`)** — reused: diagram, algorithm list, star + status, prev/next, 3D player. For Ortega cases the player uses `puzzle="2x2x2"`.

**Trainer (`/trainer`)** — new: pick sets (Ortega OLL / PBL / CF middle), show a random case diagram, reveal alg on tap, mark known/again. Uses the same progress store.

**Timer (`/timer`)** — reused, plus an event toggle (2x2 / 3x3) that switches scramble generation and keeps separate history keys.

**Solve (`/solve`)** — reused layout, two modes on one page. 2x2: a paintable 2x2 net (`NetEditor222`) plus a colour palette, Scramble, Reset and the typed-scramble box that repaints the net; the painted net becomes a 54-sticker position (`paint222.js`) and is solved twice — Ortega (stages link to their case pages) and Optimal (full distance table), switched with a toggle. 3x3: typed or random scramble, corners-first solution with the Roux ending. Both replay in `CubePlayer` with per-stage phases.

**Settings (`/settings`)** — reused as is; update the About text.
