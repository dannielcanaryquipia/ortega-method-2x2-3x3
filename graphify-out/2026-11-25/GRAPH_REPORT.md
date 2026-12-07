# Graph Report - corners-first  (2026-11-25)

## Corpus Check
- 121 files · ~597,150 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 630 nodes · 997 edges · 62 communities (55 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.61)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8cb06622`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/solve.js
- CaseImage.jsx
- themeMode.js
- Layer by Layer — Complete Project Documentation
- App.jsx
- dependencies
- solve.js
- verify-ortega.mjs
- CubeTimer.jsx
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
- responsive-check.mjs
- search.js
- cube.palette.ts
- UI Skills — what to use where
- ui-check.mjs
- colors.js
- .oxlintrc.json
- 09-PRACTICE-PLAN.md
- AGENTS-cfop-original.md
- SKILLS.md
- gen-f2l.mjs
- themes/cube/cube.js

## God Nodes (most connected - your core abstractions)
1. `react` - 20 edges
2. `applyAlg()` - 17 edges
3. `useCubeColors()` - 17 edges
4. `parseAlg()` - 15 edges
5. `Layer by Layer — Complete Project Documentation` - 15 edges
6. `movesToString()` - 14 edges
7. `caseState()` - 14 edges
8. `solve()` - 14 edges
9. `solved()` - 13 edges
10. `applyMoves()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `consider()` --indirect_call--> `moveToString()`  [INFERRED]
  scripts/gen-f2l.mjs → src/lib/cube.js
- `layerType()` --calls--> `applyAlg()`  [EXTRACTED]
  scripts/verify-ortega.mjs → src/lib/cube.js
- `solve()` --indirect_call--> `moveToString()`  [INFERRED]
  solve.js → src/lib/cube.js
- `canon()` --calls--> `applyMoves()`  [EXTRACTED]
  scripts/gen-f2l.mjs → src/lib/cube.js
- `simplify()` --indirect_call--> `moveToString()`  [INFERRED]
  scripts/gen-f2l.mjs → src/lib/cube.js

## Import Cycles
- None detected.

## Communities (62 total, 7 thin omitted)

### Community 1 - "lib/solve.js"
Cohesion: 0.05
Nodes (79): MIRROR, simplify(), cornerPos, corrupt, cr, cs, FACES, good (+71 more)

### Community 2 - "CaseImage.jsx"
Cohesion: 0.11
Nodes (33): checkF2L(), dedup(), FirstTwoLayers(), isLLPiece(), LastLayer(), Ortega(), ortegaCellXY(), PAIR (+25 more)

### Community 3 - "themeMode.js"
Cohesion: 0.19
Nodes (14): emit(), getThemeMode(), listeners, load(), mode, MODES, setThemeMode(), subscribe() (+6 more)

### Community 4 - "Layer by Layer — Complete Project Documentation"
Cohesion: 0.05
Nodes (39): 10. Build, Run, Verify, 11. Graphify Insights, 12.1 Recommended Product Direction, 12.2 Platform Strategy, 12.3 What to Reuse Directly, 12.4 What Needs Mobile Reimplementation, 12.5 Mobile UX Improvements, 12.6 Suggested Mobile Data/Module Architecture (+31 more)

### Community 5 - "App.jsx"
Cohesion: 0.06
Nodes (52): react, App(), Shell(), defaultThemeSlug, themes, BootLoader(), CaseCard(), CaseGrid() (+44 more)

### Community 6 - "dependencies"
Cohesion: 0.04
Nodes (46): @astryxdesign/cli, @astryxdesign/core, @astryxdesign/theme-neutral, cubing, oxlint, dependencies, @astryxdesign/cli, @astryxdesign/core (+38 more)

### Community 7 - "solve.js"
Cohesion: 0.13
Nodes (23): AXIS, CROSS, distTable(), enc(), FACES, homeIdsByPos, idaSolve(), IDENTITY (+15 more)

### Community 8 - "verify-ortega.mjs"
Cohesion: 0.12
Nodes (11): ADF, AUF, corners, EXPECT_UP, ids, layerType(), ud, MIDDLE_CASES (+3 more)

### Community 9 - "CubeTimer.jsx"
Cohesion: 0.29
Nodes (13): aoN(), CubeTimer(), effectiveMs(), FACES, format(), HISTORY_KEYS, loadHistory(), loadJSON() (+5 more)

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
Cohesion: 0.33
Nodes (5): 3x3 Corners-First Content (my method), Phase 1 — Corners, Phase 2 — U/D edges, Phase 3 — Edge orientation, Phase 4 — Middle slices (H moves)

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

### Community 34 - "responsive-check.mjs"
Cohesion: 0.50
Nodes (3): errors, routes, widths

### Community 35 - "search.js"
Cohesion: 1.00
Nodes (3): compact(), matchCase(), norm()

### Community 36 - "cube.palette.ts"
Cohesion: 0.50
Nodes (3): black, palette, white

### Community 40 - ".oxlintrc.json"
Cohesion: 0.25
Nodes (7): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema, oxc, warn

### Community 45 - "gen-f2l.mjs"
Cohesion: 0.08
Nodes (22): adv, AUF, best, canon(), cases, consider(), cornerIds, cubeEdge (+14 more)

## Knowledge Gaps
- **293 isolated node(s):** `$schema`, `oxc`, `react/rules-of-hooks`, `warn`, `$schema` (+288 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.jsx` to `lib/solve.js`, `CaseImage.jsx`, `themeMode.js`, `.oxlintrc.json`, `CubeTimer.jsx`, `CubePlayer.jsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Why does `moveToString()` connect `lib/solve.js` to `gen-f2l.mjs`, `CubePlayer.jsx`, `solve.js`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Why does `solve()` connect `solve.js` to `lib/solve.js`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `useCubeColors()` (e.g. with `getCubeColors()` and `subscribeCubeColors()`) actually correct?**
  _`useCubeColors()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `oxc`, `react/rules-of-hooks` to the rest of the system?**
  _293 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/solve.js` be split into smaller, more focused modules?**
  _Cohesion score 0.054431960049937576 - nodes in this community are weakly interconnected._
- **Should `CaseImage.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._