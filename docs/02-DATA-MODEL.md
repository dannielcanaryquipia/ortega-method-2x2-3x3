# Data Model

Extend the existing `SetDef` and `Case` types from cube-platform's `docs/PROJECT-DOCUMENTATION.md` §6. Nothing existing is renamed.

## SetDef — two new fields

```ts
type SetDef = {
  id: "ortega-oll" | "ortega-pbl" | "cf-middle";     // new ids
  path: string;              // "/ortega/oll"
  title: string;             // "Ortega OLL"
  subtitle: string;
  track: "ortega" | "cf";    // NEW — which sidebar group it belongs to
  puzzle: "2x2x2" | "3x3x3"; // NEW — passed to CubePlayer; default "3x3x3"
  stickering: "full" | "CORNERS" | "OLL" | "PLL" | "F2L";
  view: "ortega" | "oll" | "pll" | "f2l"; // "ortega" = new 2x2 diagram view
  intro: string;
  groups: string[];
  cases: Case[];
};
```

## Case — one new optional field

```ts
type Case = {
  id: string;      // ALWAYS prefixed: "ortega-oll-sune", "ortega-pbl-adj-top", "cf-mid-1"
  name: string;
  group: string;   // must be one of the set's groups
  alg: string;     // primary algorithm, standard notation
  recog?: string;  // NEW — one-line recognition hint shown on the case page
  algs?: { alg: string; label: string }[];
  alt?: string;
};
```

Prefixed ids keep progress and stars in localStorage from clashing with CFOP case ids.

## New set definitions (add to `src/data/sets.js`)

```js
import { ORTEGA_OLL, ORTEGA_PBL } from "./ortega.js";
import { MIDDLE_CASES } from "./cornersFirst.js";

export const SETS = [
  { id: "ortega-oll", path: "/ortega/oll", title: "Ortega OLL", subtitle: "Orient the top",
    track: "ortega", puzzle: "2x2x2", stickering: "full", view: "ortega",
    intro: "Make the top face yellow. Count the yellow stickers on top to find the group, then check the sides.",
    groups: ["1 corner oriented", "0 corners oriented", "2 corners oriented"], cases: ORTEGA_OLL },
  { id: "ortega-pbl", path: "/ortega/pbl", title: "Ortega PBL", subtitle: "Permute both layers",
    track: "ortega", puzzle: "2x2x2", stickering: "full", view: "ortega",
    intro: "Look for headlights — two matching colours on one side — on the top and bottom layers, then solve both layers with one algorithm.",
    groups: ["Top layer only", "Both layers"], cases: ORTEGA_PBL },
  // Add only when MIDDLE_CASES has real cases:
  // { id: "cf-middle", path: "/cf/middle", title: "Middle slices", subtitle: "Pattern recognition + H moves",
  //   track: "cf", puzzle: "3x3x3", stickering: "full", view: "oll", intro: "...", groups: [...], cases: MIDDLE_CASES },
];
```

Left-hand mirrors: the CFOP `withMirror` helper can be reused for Ortega, but each mirror must pass `verify-ortega.mjs` before it ships.

## Storage keys

| Store | Key | Change |
|---|---|---|
| Progress | `cube-progress-v1` | none — prefixed ids |
| Stars | `cube-stars-v1` | none |
| Timer history | `cube-timer-history` → `cube-timer-history-222`, `cube-timer-history-333` | split per event; migrate old key to `-333` once |
| Timer event | `cube-timer-event` | new, `"222"` or `"333"` |
| Trainer | `cube-trainer-v1` | new, `{[caseId]: {seen, again}}` |
