# Graph Report - corners-first  (2026-12-07)

## Corpus Check
- 169 files · ~618,872 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 945 nodes · 1632 edges · 85 communities (76 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 28 edges (avg confidence: 0.61)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `67a2c8b9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cfSolve.js
- applyAlg
- cubeColors.js
- themeMode.js
- Layer by Layer — Complete Project Documentation
- CasePage.jsx
- dependencies
- solve.js
- verify-ortega.mjs
- solve222.js
- command
- Build Plan
- Layer by Layer
- Component Changes
- CubePlayer.jsx
- AGENTS.md — Corners First
- Corners First — site conventions
- Corners First — site conventions
- Ortega Content (2x2)
- Cube Builder
- Corners-First — Project Overview
- Data Model
- 3x3 Corners-First Content (my method)
- Cube Builder
- Corners First — starter kit
- cube.settings.ts
- Cube Content
- Cube QA
- Cube Content
- Cube QA
- src/themes/cube/cube.variants.d.ts
- themes/cube/cube.variants.d.ts
- Site Map
- Verification Gates
- browser.mjs
- search.js
- cube.palette.ts
- UI Skills — what to use where
- solved
- colors.js
- .oxlintrc.json
- 09-PRACTICE-PLAN.md
- AGENTS-cfop-original.md
- SKILLS.md
- gen-f2l.mjs
- MyMethod.jsx
- lib/solve.js
- themes/cube/cube.js
- insert-mid-cases.mjs
- eo-cases.mjs
- App.jsx
- sets.js
- scripts
- h-phase-cases.mjs
- devDependencies
- parseAlg
- lib/cube.js
- Trainer.jsx
- solve-check.mjs
- Phase 2 + H-phase analysis (from my solve videos)
- Solve page and solvers
- react
- Search.jsx
- package.json
- .tmp-colorcalc.mjs
- .tmp-colorcalc2.mjs
- cubing

## God Nodes (most connected - your core abstractions)
1. `applyAlg()` - 32 edges
2. `solved()` - 28 edges
3. `parseAlg()` - 27 edges
4. `movesToString()` - 26 edges
5. `SLOTS` - 24 edges
6. `react` - 22 edges
7. `launchBrowser()` - 22 edges
8. `useCubeColors()` - 21 edges
9. `scripts` - 15 edges
10. `Layer by Layer — Complete Project Documentation` - 15 edges

## Surprising Connections (you probably didn't know these)
- `idx()` --references--> `SLOTS`  [EXTRACTED]
  scripts/analysis/eo-cases.mjs → src/lib/cube.js
- `center()` --references--> `SLOTS`  [EXTRACTED]
  scripts/analysis/h-phase-cases.mjs → src/lib/cube.js
- `edgeSticker()` --references--> `SLOTS`  [EXTRACTED]
  scripts/analysis/h-phase-cases.mjs → src/lib/cube.js
- `idx()` --references--> `SLOTS`  [EXTRACTED]
  scripts/analysis/insert-mid-cases.mjs → src/lib/cube.js
- `consider()` --indirect_call--> `moveToString()`  [INFERRED]
  scripts/gen-f2l.mjs → src/lib/cube.js

## Import Cycles
- None detected.

## Communities (85 total, 9 thin omitted)

### Community 0 - "cfSolve.js"
Cohesion: 0.07
Nodes (58): d, ADF, alignCentres(), at(), AUF, AXIS, B_TO_A, CENTRES (+50 more)

### Community 1 - "applyAlg"
Cohesion: 0.17
Nodes (23): checkAlts(), checkF2L(), dedup(), f2lData, OLL, OLL_WIKI, PLL, PLL_WIKI (+15 more)

### Community 2 - "cubeColors.js"
Cohesion: 0.07
Nodes (52): BootLoader(), FirstTwoLayers(), isLLPiece(), LastLayer(), Ortega(), ortegaCellXY(), PAIR, VIEW (+44 more)

### Community 3 - "themeMode.js"
Cohesion: 0.19
Nodes (14): emit(), getThemeMode(), listeners, load(), mode, MODES, setThemeMode(), subscribe() (+6 more)

### Community 4 - "Layer by Layer — Complete Project Documentation"
Cohesion: 0.05
Nodes (39): 10. Build, Run, Verify, 11. Graphify Insights, 12.1 Recommended Product Direction, 12.2 Platform Strategy, 12.3 What to Reuse Directly, 12.4 What Needs Mobile Reimplementation, 12.5 Mobile UX Improvements, 12.6 Suggested Mobile Data/Module Architecture (+31 more)

### Community 5 - "CasePage.jsx"
Cohesion: 0.17
Nodes (17): CaseCard(), CaseGrid(), emit(), NEXT, setStatus(), state, subs, useProgress() (+9 more)

### Community 6 - "dependencies"
Cohesion: 0.12
Nodes (17): @astryxdesign/cli, @astryxdesign/core, @astryxdesign/theme-neutral, dependencies, @astryxdesign/cli, @astryxdesign/core, @astryxdesign/theme-neutral, @phosphor-icons/react (+9 more)

### Community 7 - "solve.js"
Cohesion: 0.13
Nodes (23): AXIS, CROSS, distTable(), enc(), FACES, homeIdsByPos, idaSolve(), IDENTITY (+15 more)

### Community 8 - "verify-ortega.mjs"
Cohesion: 0.05
Nodes (42): ADF, AUF, corners, EXPECT_UP, ids, layerType(), sideAndCentres, sideLayers (+34 more)

### Community 9 - "solve222.js"
Cohesion: 0.07
Nodes (50): corners, KNOWN, N, ROTS, solvedUpToRotation(), sum, CORNER_FACES, CORNER_LABEL (+42 more)

### Community 10 - "command"
Cohesion: 0.13
Nodes (14): instructions, mcp, shadcn, $schema, command, enabled, type, AGENTS.md (+6 more)

### Community 11 - "Build Plan"
Cohesion: 0.17
Nodes (11): Build Plan, Later (not in v1), T0 — Fork and set up (30 min), T1 — Data + sets (1 h), T2 — CubePlayer `puzzle` prop + CasePage wiring (1–2 h), T3 — CaseImage `ortega` view (2–3 h), T4 — Shell: grouped sidebar, routes, Home (2 h), T5 — Lesson pages (2 h) (+3 more)

### Community 12 - "Layer by Layer"
Cohesion: 0.17
Nodes (11): Contents, Data model, Deployment, Features, How it fits together, Layer by Layer, Project layout, Running it (+3 more)

### Community 13 - "Component Changes"
Cohesion: 0.20
Nodes (9): App.jsx — grouped sidebar, BootLoader.jsx, CaseImage.jsx — new `view="ortega"`, Component Changes, CubePlayer.jsx — `puzzle` prop, CubeTimer.jsx — event switch, Home.jsx, New: pages/Lesson.jsx (+1 more)

### Community 14 - "CubePlayer.jsx"
Cohesion: 0.16
Nodes (13): LONGITUDE, MASKS, SPEEDS, ALL, FINGERS, Hands(), describeFingers(), FINGER_NAMES (+5 more)

### Community 15 - "AGENTS.md — Corners First"
Cohesion: 0.22
Nodes (8): AGENTS.md — Corners First, Astryx, Crews (OpenCode subagents in `.opencode/agent/`), Diagrams, graphify, Hard rules, What this project is, Where things are

### Community 16 - "Corners First — site conventions"
Cohesion: 0.25
Nodes (7): Corners First — site conventions, Cube model, Data, Never, Orientation, UI, Verification

### Community 17 - "Corners First — site conventions"
Cohesion: 0.25
Nodes (7): Corners First — site conventions, Cube model, Data, Never, Orientation, UI, Verification

### Community 18 - "Ortega Content (2x2)"
Cohesion: 0.29
Nodes (6): Hold positions, Later: CLL, Ortega Content (2x2), Step 1 — First face, Step 2 — OLL (orient the top), Step 3 — PBL (permute both layers)

### Community 19 - "Cube Builder"
Cohesion: 0.33
Nodes (5): Before the first edit, Cube Builder, Output contract, Rules, Skills by task

### Community 20 - "Corners-First — Project Overview"
Cohesion: 0.33
Nodes (5): Corners-First — Project Overview, Orientation (same as the CFOP site, everywhere), Read next, Two learning tracks, Why fork instead of starting fresh

### Community 21 - "Data Model"
Cohesion: 0.33
Nodes (5): Case — one new optional field, Data Model, New set definitions (add to `src/data/sets.js`), SetDef — two new fields, Storage keys

### Community 22 - "3x3 Corners-First Content (my method)"
Cohesion: 0.29
Nodes (6): 3x3 Corners-First Content (my method), Phase 1 — Corners, Phase 2 — U/D edges, Phase 3 — Edge orientation, Phase 4 — Middle slices (H moves), Where the method came from

### Community 23 - "Cube Builder"
Cohesion: 0.33
Nodes (5): Before the first edit, Cube Builder, Output contract, Rules, Skills by task

### Community 24 - "Corners First — starter kit"
Cohesion: 0.33
Nodes (5): Corners First — starter kit, How to use it, Verified, What only I can fill in, What's inside

### Community 25 - "cube.settings.ts"
Cohesion: 0.47
Nodes (3): cubeSettings, cubeTheme, cubePaletteRefs

### Community 26 - "Cube Content"
Cohesion: 0.40
Nodes (4): Adding a middle-slice case, Cube Content, Output contract, Rules

### Community 27 - "Cube QA"
Cohesion: 0.40
Nodes (4): Also check, Cube QA, Output contract, Run, in order (from `docs/07-VERIFICATION.md`)

### Community 28 - "Cube Content"
Cohesion: 0.40
Nodes (4): Adding a middle-slice case, Cube Content, Output contract, Rules

### Community 29 - "Cube QA"
Cohesion: 0.40
Nodes (4): Also check, Cube QA, Output contract, Run, in order (from `docs/07-VERIFICATION.md`)

### Community 30 - "src/themes/cube/cube.variants.d.ts"
Cohesion: 0.40
Nodes (4): @astryxdesign/core/Badge, @astryxdesign/core/ProgressBar, BadgeVariantMap, ProgressBarVariantMap

### Community 31 - "themes/cube/cube.variants.d.ts"
Cohesion: 0.40
Nodes (4): @astryxdesign/core/Badge, @astryxdesign/core/ProgressBar, BadgeVariantMap, ProgressBarVariantMap

### Community 32 - "Site Map"
Cohesion: 0.50
Nodes (3): Pages, Sidebar learning path, Site Map

### Community 33 - "Verification Gates"
Cohesion: 0.50
Nodes (3): Rule for algorithm changes, Verification Gates, What `verify:ortega` checks

### Community 34 - "browser.mjs"
Cohesion: 0.07
Nodes (19): launchBrowser(), errors, routes, widths, player, player, [url, out], player (+11 more)

### Community 35 - "search.js"
Cohesion: 1.00
Nodes (3): compact(), matchCase(), norm()

### Community 36 - "cube.palette.ts"
Cohesion: 0.50
Nodes (3): black, palette, white

### Community 38 - "solved"
Cohesion: 0.17
Nodes (19): PERM, scrambleLoc(), applyMoves(), invertMoves(), movesToString(), solved(), pllKey(), colorsOf() (+11 more)

### Community 40 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): rules, react/only-export-components, react/rules-of-hooks, $schema, warn

### Community 45 - "gen-f2l.mjs"
Cohesion: 0.08
Nodes (22): adv, AUF, best, canon(), cases, consider(), cornerIds, cubeEdge (+14 more)

### Community 46 - "MyMethod.jsx"
Cohesion: 0.18
Nodes (14): ResponsiveTable(), GEAR, METHOD_ABOUT, METHOD_EVOLUTION, METHOD_FAMILY, METHOD_TODO, PRACTICE_PLAN, PRACTICE_RULES (+6 more)

### Community 47 - "lib/solve.js"
Cohesion: 0.15
Nodes (18): AXIS, CROSS, distTable(), enc(), FACES, homeIdsByPos, idaSolve(), IDENTITY (+10 more)

### Community 65 - "insert-mid-cases.mjs"
Cohesion: 0.11
Nodes (12): best, frontier, idx(), MOVES, others, P, res, seen (+4 more)

### Community 66 - "eo-cases.mjs"
Cohesion: 0.13
Nodes (13): bad(), best, centres, fr, idx(), inv(), key(), MOVES (+5 more)

### Community 67 - "App.jsx"
Cohesion: 0.21
Nodes (9): App(), Shell(), defaultThemeSlug, themes, CF_PHASES, SETS, Home(), MyMethod() (+1 more)

### Community 68 - "sets.js"
Cohesion: 0.17
Nodes (11): MIDDLE_CASES, ORTEGA_OLL, ORTEGA_PBL, ORTEGA_STEPS, ADV_F2L, ALL_CASES, CFOP_SETS, F2L (+3 more)

### Community 69 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, analyze:h-phase, analyze:insert-mid, build, check, dev, gen:f2l, lint (+7 more)

### Community 70 - "h-phase-cases.mjs"
Cohesion: 0.13
Nodes (11): cases, center(), corners, edgeSticker(), frontier, hist, MOVES, out (+3 more)

### Community 71 - "devDependencies"
Cohesion: 0.15
Nodes (13): oxlint, devDependencies, oxlint, playwright-core, @types/react, @types/react-dom, vite, @vitejs/plugin-react (+5 more)

### Community 72 - "parseAlg"
Cohesion: 0.27
Nodes (11): MIRROR, simplify(), CubePlayer(), walk(), caseFromAlg(), moveToString(), parseAlg(), FACE (+3 more)

### Community 73 - "lib/cube.js"
Cohesion: 0.18
Nodes (11): ALL, DEFS, FACE_COLOR, isCenter(), MIRROR_FACE, MIRROR_KEEPS_DIR, mirrorMoves(), PERMS (+3 more)

### Community 74 - "Trainer.jsx"
Cohesion: 0.29
Nodes (10): emit(), markTrainer(), save(), state, subs, useTrainer(), pickCase(), TRAINABLE (+2 more)

### Community 75 - "solve-check.mjs"
Cohesion: 0.20
Nodes (9): cornerPos, corrupt, cr, cs, FACES, good, N, reconstruct() (+1 more)

### Community 76 - "Phase 2 + H-phase analysis (from my solve videos)"
Cohesion: 0.20
Nodes (9): Edge orientation (flipped middle edges), Finger tricks (same as the site's Notation page), My method, phase by phase (as I described it), Phase 2 + H-phase analysis (from my solve videos), Phase 2: last-edge inserts (M and U only), Still needed from me, The 12 patterns (edges oriented), The whole phase in numbers (simulator, exhaustive) (+1 more)

### Community 77 - "Solve page and solvers"
Cohesion: 0.25
Nodes (7): 2x2: two answers, 3x3: my method with the Roux ending (`src/lib/cfSolve.js`), Can every scramble be listed?, Checks, Note, Solve page and solvers, Why borrow Roux's order

### Community 78 - "react"
Cohesion: 0.29
Nodes (4): plugins, oxc, react, FACES

### Community 79 - "Search.jsx"
Cohesion: 0.67
Nodes (4): compact(), matchCase(), norm(), Search()

### Community 80 - "package.json"
Cohesion: 0.40
Nodes (4): name, private, type, version

## Knowledge Gaps
- **410 isolated node(s):** `$schema`, `oxc`, `react/rules-of-hooks`, `warn`, `$schema` (+405 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `cubeColors.js`, `App.jsx`, `themeMode.js`, `CasePage.jsx`, `solved`, `verify-ortega.mjs`, `solve222.js`, `Trainer.jsx`, `CubePlayer.jsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Why does `moveToString()` connect `parseAlg` to `applyAlg`, `solved`, `solve.js`, `lib/cube.js`, `gen-f2l.mjs`, `CubePlayer.jsx`, `lib/solve.js`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Why does `solve()` connect `solve.js` to `parseAlg`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **What connects `$schema`, `oxc`, `react/rules-of-hooks` to the rest of the system?**
  _410 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cfSolve.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07049180327868852 - nodes in this community are weakly interconnected._
- **Should `cubeColors.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06775956284153005 - nodes in this community are weakly interconnected._
- **Should `Layer by Layer — Complete Project Documentation` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._