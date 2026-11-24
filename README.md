# Corners First — starter kit

Docs, AI agent instructions, OpenCode crews and verified starter data for building a **2x2 Ortega + 3x3 corners-first** learning site that looks and works exactly like **Layer by Layer** (`https://cube-platform-wine.vercel.app`).

The site is a fork of `dannielcanaryquipia/cube-platform`: same Astryx shell, theme, 3D player and stores, with two new learning tracks.

## What's inside

```
corners-first-kit/
├── README.md                  # this file
├── AGENTS.md                  # main instructions for every AI agent
├── CLAUDE.md                  # points Claude Code at AGENTS.md
├── opencode.json              # loads AGENTS.md + shadcn MCP (same as my global setup)
├── docs/
│   ├── 00-OVERVIEW.md         # start here
│   ├── 01-SITE-MAP.md         # routes, sidebar, pages
│   ├── 02-DATA-MODEL.md       # set/case schema additions
│   ├── 03-ORTEGA-CONTENT.md   # 12 verified algorithms + copy
│   ├── 04-CORNERS-FIRST-CONTENT.md  # my 4 phases + TODOs only I can fill
│   ├── 05-COMPONENT-CHANGES.md      # CubePlayer, CaseImage, App, Timer…
│   ├── 06-BUILD-PLAN.md       # tickets T0–T8 with "done when"
│   ├── 07-VERIFICATION.md     # gates
│   ├── 08-UI-SKILLS.md        # Astryx / ThreeUI / bento / shadcn — what goes where
│   └── 09-PRACTICE-PLAN.md    # 8-week plan the build follows
├── .opencode/
│   ├── SKILLS.md              # which global skills to load per task
│   ├── agent/                 # cube-builder, cube-content, cube-qa
│   ├── command/               # /verify-cube, /next-ticket, /add-case
│   └── skills/corners-first-site/SKILL.md   # project conventions skill
└── starter/
    ├── src/data/ortega.js         # 7 OLL + 5 PBL, verified
    ├── src/data/cornersFirst.js   # 4 phases; MIDDLE_CASES left empty for me
    └── scripts/verify-ortega.mjs  # verifier using the site's own simulator
```

## How to use it

1. Copy `cube-platform` to a new folder (e.g. `corners-first`) — keep its git history, or `git clone` it fresh.
2. Unzip, then copy everything **inside** `corners-first-kit/` (including the hidden `.opencode/` folder) into that folder's root. Then move `starter/src/data/*` → `src/data/` and `starter/scripts/*` → `scripts/`, and delete `starter/`.
3. Replace the copied `AGENTS.md` with this kit's (the old one only had the Astryx block — `npx astryx init` puts it back).
4. Add to `package.json` scripts: `"verify:ortega": "node scripts/verify-ortega.mjs"`.
5. Check: `npm install && npm run verify && npm run verify:ortega` → both report `problems: 0`.
6. Open OpenCode in the folder and run `/next-ticket`. It starts at T1.

## Verified

All 12 Ortega algorithms were run through `verify-ortega.mjs` against cube-platform's `src/lib/cube.js`: each solves its case, sits in the right group, and the PBL names match their adjacent/diagonal patterns. The verifier also catches a broken alg (tested by changing `R2 F2 R2` to `R2 F2 R`).

## What only I can fill in

- My H-move middle-slice cases → `docs/04-CORNERS-FIRST-CONTENT.md` + `MIDDLE_CASES`.
- How I spot and fix flipped edges (phase 3).
- Agents are told to leave these empty and ask.
