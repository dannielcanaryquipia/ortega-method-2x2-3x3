# AGENTS.md — Corners First

Project guidance for AI coding agents (OpenCode, Claude Code, Gemini). Read this file, then `docs/00-OVERVIEW.md`, before any change.

## What this project is

A fork of **Layer by Layer** (`dannielcanaryquipia/cube-platform`, live at `https://cube-platform-wine.vercel.app`) that teaches the **2x2 Ortega method** and my **3x3 corners-first method**. It must look and work **exactly like** Layer by Layer: same shell, theme, components, 3D player, stores. Only data, two component props and a few pages are new.

Stack (unchanged): React 19 + Vite 8, React Router 7 (`HashRouter`), **Astryx** (`@astryxdesign/core` + custom `cube` theme), **cubing.js** `TwistyPlayer` for 3D, Phosphor icons, localStorage only, static deploy on Vercel.

## Hard rules

1. **Never invent cube content.** Algorithms come from `src/data/*.js` and must pass `npm run verify:ortega`. My H-move cases (`MIDDLE_CASES`) and edge-orientation method are mine to write — leave the TODOs in `docs/04-CORNERS-FIRST-CONTENT.md` empty until I fill them.
2. **Simulator is truth.** Diagrams, recognition and verification all go through `src/lib/cube.js`. A 2x2 = the 8 corners of that 3x3 model. Don't add a second cube model.
3. **Same look as Layer by Layer.** Astryx components and tokens only — no raw `<div>`, no hex/px, no Tailwind. Precedence is in `docs/08-UI-SKILLS.md` (Astryx first, not suiss-ui, for this project).
4. **Additive changes.** CFOP files stay in the repo and `npm run verify` keeps passing.
5. **One ticket at a time** from `docs/06-BUILD-PLAN.md`; a ticket is done only when its gates in `docs/07-VERIFICATION.md` pass. Paste the output.
6. Orientation everywhere: white bottom, yellow top, green front.

## Where things are

| Need | File |
|---|---|
| Overview, reading order | `docs/00-OVERVIEW.md` |
| Routes + pages | `docs/01-SITE-MAP.md` |
| Schema | `docs/02-DATA-MODEL.md` |
| Ortega algs + copy | `docs/03-ORTEGA-CONTENT.md`, `src/data/ortega.js` |
| Corners-first phases | `docs/04-CORNERS-FIRST-CONTENT.md`, `src/data/cornersFirst.js` |
| Component changes | `docs/05-COMPONENT-CHANGES.md` |
| Tickets | `docs/06-BUILD-PLAN.md` |
| Gates | `docs/07-VERIFICATION.md` |
| Skills per task | `docs/08-UI-SKILLS.md`, `.opencode/SKILLS.md` |
| Project conventions skill | `.opencode/skills/corners-first-site/SKILL.md` |

## Crews (OpenCode subagents in `.opencode/agent/`)

| Agent | Does |
|---|---|
| `cube-builder` | Implements tickets: components, pages, routes |
| `cube-content` | Algorithm data, lesson copy, verifier — never invents algs |
| `cube-qa` | Runs every gate, checks the site still matches Layer by Layer |

Slash commands in `.opencode/command/`: `/verify-cube`, `/next-ticket`, `/add-case`.

## graphify

When `graphify-out/graph.json` exists, start codebase questions with `graphify query "<question>"`; use `graphify path` / `graphify explain` for relationships. After code changes run `graphify update .`.

## Diagrams

Architecture/flow diagrams go through `archify` (`node skills/archify/bin/archify.mjs finalize …`), not hand-drawn SVG.

## Astryx

Run `npx astryx init` once after forking: it writes the full Astryx CLI block (setup, workflow, rules) into this file. Follow it — start pages from `astryx build` / `astryx template`, run `astryx doctor --built dist` before delivering.
