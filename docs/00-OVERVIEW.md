# Corners-First — Project Overview

**What we are building:** a clean, ad-free learning site for the **2x2 Ortega method** and my own **3x3 corners-first method**, built to look and work exactly like my CFOP site, *Layer by Layer* (`https://cube-platform-wine.vercel.app`, repo `dannielcanaryquipia/cube-platform`).

**How:** fork `cube-platform` and add two new learning tracks. Every page, component, theme token and interaction is reused. Only the data, two component props and a few lesson pages are new.

## Why fork instead of starting fresh

The CFOP site already has everything this site needs:

| Already built in cube-platform | Reused for |
|---|---|
| Astryx shell: sidebar learning path, top search, `/` shortcut, drawer on mobile | Same shell, new steps |
| `src/lib/cube.js` sticker simulator | Ortega diagrams + verification (a 2x2 = the 8 corners of the 3x3 model) |
| `CubePlayer` (cubing.js TwistyPlayer) with play/step/speed, phases, finger guide | 2x2 playback (new `puzzle` prop) and 3x3 corners-first playback |
| `AlgSet` + `CasePage` + `CaseCard` + `CaseGrid` | Ortega OLL / PBL case lists and case pages |
| Progress + stars stores (localStorage) | Same stores; new case ids are prefixed so they never clash |
| Timer with inspection, +2/DNF, Ao5/Ao12 | Add a 2x2 / 3x3 event switch |
| `scripts/verify.mjs` pattern | New `scripts/verify-ortega.mjs` (included, already passing) |

## Two learning tracks

1. **2x2 Ortega** — First face → OLL (7 algs) → PBL (5 algs). 12 algorithms total.
2. **3x3 Corners-First (my method)** — Corners (Ortega on a 3x3) → U/D edges → Edge orientation → Middle slices (my H-move cases).

## Orientation (same as the CFOP site, everywhere)

White on the bottom, yellow on top, green in front.

## Read next

| File | What it covers |
|---|---|
| `01-SITE-MAP.md` | Routes, sidebar steps, page-by-page contents |
| `02-DATA-MODEL.md` | Set/case schema additions (`puzzle`, `track`) |
| `03-ORTEGA-CONTENT.md` | Verified algorithms, recognition text, lesson copy |
| `04-CORNERS-FIRST-CONTENT.md` | The 4 phases, the net-zero rule, the H-move case template |
| `05-COMPONENT-CHANGES.md` | Exact changes to CubePlayer, CaseImage, Home, Timer, App |
| `06-BUILD-PLAN.md` | Tickets in order, with acceptance criteria |
| `07-VERIFICATION.md` | Gates every change must pass |
| `08-UI-SKILLS.md` | Which `.opencode` skills to use for which part (Astryx, ThreeUI, bento, shadcn) |
| `09-PRACTICE-PLAN.md` | My 8-week practice plan that the site is built around |
