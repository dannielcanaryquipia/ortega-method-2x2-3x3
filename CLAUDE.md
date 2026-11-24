# CLAUDE.md

All project instructions live in **`AGENTS.md`** — read it first, then `docs/00-OVERVIEW.md`.

Short version:
- This repo is a fork of Layer by Layer (cube-platform) that teaches 2x2 Ortega + my 3x3 corners-first method. It must look exactly like Layer by Layer.
- Astryx components and tokens only. cubing.js stays the 3D cube.
- Never invent algorithms or my H-move cases. Every alg passes `npm run verify:ortega`.
- Work one ticket at a time from `docs/06-BUILD-PLAN.md`; done = gates in `docs/07-VERIFICATION.md` pass.
- After code changes: `graphify update .`
