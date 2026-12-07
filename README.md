<div align="center">

# Corners First

**Learn the 2x2 Ortega method and a personal 3x3 corners-first method.**

A clean, ad-free cube learning site built as a fork of [Layer by Layer](https://github.com/dannielcanaryquipia/cube-platform) - same shell, same feel, new solving tracks.

<p>
  <img alt="React 19" src="https://img.shields.io/badge/React-19-20232a?style=flat-square&logo=react&logoColor=61dafb" />
  <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-1b1f23?style=flat-square&logo=vite&logoColor=ffd62e" />
  <img alt="cubing.js" src="https://img.shields.io/badge/3D-cubing.js-111827?style=flat-square" />
  <img alt="Astryx" src="https://img.shields.io/badge/UI-Astryx-0f172a?style=flat-square" />
  <img alt="Static" src="https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square&logo=vercel" />
</p>

<img src="docs/images/loading-3d.png" alt="Corners First 3D loading cube" width="720" />

<p><sub>3D cube display used in the site's loading screen and learning pages (powered by <code>cubing.js</code> TwistyPlayer).</sub></p>

</div>

---

## Overview

Corners First is a static React app for learning and practicing:

- **2x2 Ortega** (First Face, OLL, PBL)
- **3x3 Corners First** (Corners, U/D edges, Edge orientation, Middle slices)

It reuses the Layer by Layer / `cube-platform` foundation: Astryx UI, 3D player, local progress/timer storage, and the same overall interaction model.

> Reference site (Layer by Layer / CFOP): https://cube-platform-wine.vercel.app

## Features

### Learning tracks

- **2x2 Ortega**
  - First face
  - OLL (7 cases)
  - PBL (5 cases)
- **3x3 Corners First**
  - Corners (Ortega-style corner solving on a 3x3)
  - U/D edges
  - Edge orientation
  - Middle slices

### Pages and tools

- **Home** - track overview and entry points into both methods.
- **Notation** - move notation reference.
- **Case pages** - algorithm, recognition, 3D playback, and practice controls for each case.
- **Solve (`/solve`)** - interactive solve workspace:
  - 2x2 paintable net editor (paint stickers, then solve)
  - 3x3 corners-first solve mode
  - scramble input / random scramble / reset
  - step-by-step stage output and 3D playback
- **Trainer** - case training.
- **Timer** - speedsolving timer with inspection and averages (Ao5/Ao12).
- **Search** - quick case lookup.
- **Settings** - cube colour preferences.
- **Practice plan** - an 8-week practice plan the site is organized around.

### 3D cube experience

The 3D player is built on [`cubing.js`](https://js.cubing.net/cubing/) (`TwistyPlayer`) and is used across the site (including the loading screen).

It supports:

- play / pause / step / restart / jump-to-move
- speed control
- move highlighting
- phase labels
- 2x2 and 3x3 playback
- custom cube colours (shared across the app)
- sticker masking for focused learning views

**Orientation convention (used everywhere):** white bottom, yellow top, green front.

<div align="center">
  <img src="docs/images/solve-3d.png" alt="3D solve view" width="900" />
  <p><sub>The 3x3 solve view with live 3D playback.</sub></p>
</div>

## Tech stack

- **React 19**
- **Vite 8**
- **React Router 7** (`HashRouter` for static hosting)
- **Astryx** (`@astryxdesign/core` + custom `cube` theme)
- **cubing.js** for 3D cube rendering/animation
- **Phosphor Icons**
- **localStorage** for progress, stars, and settings (no backend)
- **Vercel-ready static deploy**

## Getting started

### Prerequisites

- Node.js 20+ (recommended)
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Vite will print the local URL (usually `http://localhost:5173`).

### Build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite dev server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm run lint` | Lint `src/` and `scripts/` with oxlint. |
| `npm run verify` | Core project/content verification. |
| `npm run verify:ortega` | Verify Ortega algorithms/cases against the simulator. |
| `npm run verify:solver` | Verify solver behaviour. |
| `npm run verify:solve` | Run solve checks (`solve-check.mjs`, pass a count as needed). |
| `npm run verify:ui` | Playwright UI smoke checks (pass a base URL, e.g. `http://localhost:5173`). |
| `npm run verify:responsive` | Playwright responsive checks (pass a base URL, e.g. `http://localhost:5173`). |
| `npm run check` | Full local gate: lint + verifies + build. |
| `npm run gen:f2l` | Generate F2L data (project script). |
| `npm run analyze:h-phase` | Analysis helper for H-phase/middle-slice cases. |
| `npm run analyze:insert-mid` | Analysis helper for insert/middle cases. |

> Some UI/responsive scripts use Playwright (`playwright-core`). If you run them locally, make sure the Playwright browser/runtime required by your environment is available.

## Project structure

```text
.
├── docs/                    # Project docs (overview, site map, data model, verification, etc.)
│   └── images/              # README screenshots/assets
├── public/                  # Static assets
├── scripts/                 # Verifiers, checks, analysis/generation helpers
├── src/
│   ├── components/          # UI components (CubePlayer, case cards, net editor, settings, etc.)
│   ├── data/                # Algorithm/case/track data (Ortega, corners-first, etc.)
│   ├── lib/                 # Cube simulator, solver, colour/store helpers, utilities
│   ├── pages/               # Route pages (Home, Solve, Trainer, Timer, Settings, ...)
│   ├── App.jsx              # Router + app shell
│   ├── main.jsx             # App entry
│   └── index.css            # Global styles
├── AGENTS.md                # Agent/contributor instructions for this repo
├── CLAUDE.md                # Claude Code pointer
├── opencode.json            # OpenCode project config
├── package.json
└── vite.config.js
```

## Data and cube-model rules

This project is intentionally strict about cube correctness:

- **The simulator is the source of truth.** Diagrams, recognition, and verification go through `src/lib/cube.js`.
- **A 2x2 is treated as the 8 corners of the 3x3 model.** There is no second cube model.
- **Do not invent algorithms or case content.** Algorithm data lives in `src/data/*.js` and is verified by scripts.
- **Additive changes are preferred.** Existing CFOP/original data should keep working and verification should stay green.

If you change algorithm data or solver behaviour, run the relevant verification scripts before considering the change done.

## UI conventions

- The UI follows the Layer by Layer / Astryx design system conventions used by this codebase.
- Use Astryx components and theme tokens.
- Avoid raw layout hacks where an Astryx component fits.
- Keep the visual style consistent with the existing site.
- The 3D player uses shared cube colour settings; custom colours should remain readable in both regular and dim/masked stickering.

## Verification

Before pushing a meaningful change, run:

```bash
npm run lint
npm run verify
npm run verify:ortega
npm run verify:solver
npm run build
```

For UI changes, also run (with a dev server running):

```bash
npm run verify:ui -- http://localhost:5173
npm run verify:responsive -- http://localhost:5173
```

Astryx build check (when relevant):

```bash
npx astryx doctor --built dist
```

## Documentation

Start with:

- [`docs/00-OVERVIEW.md`](docs/00-OVERVIEW.md) - project overview and reading order
- [`docs/01-SITE-MAP.md`](docs/01-SITE-MAP.md) - routes and page structure
- [`docs/02-DATA-MODEL.md`](docs/02-DATA-MODEL.md) - case/set schema
- [`docs/03-ORTEGA-CONTENT.md`](docs/03-ORTEGA-CONTENT.md) - Ortega content
- [`docs/04-CORNERS-FIRST-CONTENT.md`](docs/04-CORNERS-FIRST-CONTENT.md) - corners-first content / TODOs
- [`docs/06-BUILD-PLAN.md`](docs/06-BUILD-PLAN.md) - build tickets
- [`docs/07-VERIFICATION.md`](docs/07-VERIFICATION.md) - verification gates

For agent/contributor workflow rules, see [`AGENTS.md`](AGENTS.md).

## Deployment

This is a static Vite app and works well on Vercel.

- Build command: `npm run build`
- Output directory: `dist`
- Router mode: `HashRouter` (so deep links work without server rewrites)

## Credits

- Original site/base: [Layer by Layer / cube-platform](https://github.com/dannielcanaryquipia/cube-platform)
- 3D cube rendering: [cubing.js](https://js.cubing.net/cubing/)
- UI system: [Astryx](https://astryx.design/) components used by this project

## License

No license file is currently included in this repository. Add a `LICENSE` file before publishing if you want to make the usage terms explicit.
