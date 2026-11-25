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

<!-- ASTRYX:START -->
Astryx v0.7.18-canary.gfca8508 · 174 components
CLI: run every command as `npx astryx <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
  import "@astryxdesign/core/reset.css";
  import "@astryxdesign/core/astryx.css";

WORKFLOW — start every page from a template, never from scratch:
1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx component <Name>` to read props before using one; `astryx template <Block>` prints a block example to read for a part it lacks. Astryx names differ from other libraries: buttons, badges, tokens and tabs take their text in `label` (Text, Heading and Link take children), booleans start with `is` or `has` (`isOpen`, `isDisabled`), and every input takes `value` and `onChange`.
Changing an existing page? Keep it: skip step 2 and add components inside its sections; read a block example when it helps.
Before you deliver a build, run `astryx doctor --built <dir>`; don't deliver it if it fails.
When asked to share a page as one file, run `astryx experimental export <page.tsx>`: the file opens anywhere and its controls work; `--reverse` gets the source back.

RULES:
- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then tokens (var(--color-*|--spacing-*|--radius-*)). No raw hex/px. No StyleX/Tailwind compiler here — don't use xstyle/utility classes directly. Some templates use StyleX and need a compiler plugin; see `astryx docs styling-overview`.
- THEMES: palettes and custom colors go through the theme, never :root overrides; so does a denser or roomier app (`editor set <name> spacing tight`), never gap and padding changes page by page. A change to one kind of part (the sidebar, its selected item, the gaps in a form) is a theme change too, not props on one page: `editor how "<ask>"` names the `set … --on <part>` line. No app yet: `astryx experimental theme preview app <dir>` makes a starter app that shows the theme. To make or change a theme (colors, fonts, corners, spacing, a look from a picture), prefer the experimental theme editor over hand-written theme files: `astryx experimental theme editor new <name> --like neutral`, then `editor set <name> <thing> <value>` or `editor how "<what you want>"`; wire it with `astryx theme add <name>`; after each change look at it with `astryx experimental theme editor show <name> --png` (takes pictures of real components) and open the PNGs it writes; a theme change is not done until you have looked at the pictures. In code, extend an imported theme to customize it; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any raw <div>/<span>, imported .css/@apply, or hardcoded #hex/px with the component or a token.

`astryx help` lists every command. Key ones beyond the workflow:
  search "<query>"   find any component / hook / doc / template
  discover <words>   integrations you could add
  docs <topic>       getting-started, principles, tokens, theme … (`astryx docs` lists all)
  docs cli           commands and API reference
  docs authoring     build an integration package, and every field it holds
  upgrade --from <old version> --apply   run after a dependency bump
To remove this block, run `astryx init --remove-agents`, which removes it from the agent files at the project root and in the folder you run it in; from any other file it leaves, delete everything from ASTRYX:START to ASTRYX:END.
<!-- ASTRYX:END -->
