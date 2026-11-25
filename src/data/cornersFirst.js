// 3x3 corners-first method (my own method, built from Ortega).
// Phase 1 reuses the Ortega data unchanged: edges are free while the corners are solved.
// MIDDLE_CASES is left EMPTY on purpose — fill it with my real H-move cases.
// An agent must never invent these.
import { ORTEGA_OLL, ORTEGA_PBL } from "./ortega.js";

export const CF_PHASES = [
  {
    n: 1, id: "corners", title: "Corners", sub: "Solve all 8 corners",
    body: "Solve the corners exactly like a 2x2 with Ortega: white face, OLL, PBL. Edges and centres can be anywhere. Face turns never move centres, so finish with a U or D turn that lines the corners up with the side centres.",
    cases: [...ORTEGA_OLL, ...ORTEGA_PBL],
  },
  {
    n: 2, id: "ud-edges", title: "U/D edges", sub: "White and yellow edges",
    body: "Insert the white and yellow edges with slice moves. Net-zero rule: if every slice move is undone and the U/D turns add back to zero, the corners stay solved. Track the next edge while the current one drops in.",
    alg: "M' U M U'",
    algLabel: "Net-zero example: corners stay solved",
    puzzle: "3x3x3",
    stickering: "CORNERS",
    cases: [],
  },
  {
    n: 3, id: "eo", title: "Edge orientation", sub: "Spot flipped edges",
    body: "Before the middle phase, find the middle edges that are flipped so phase 4 starts from a known case.",
    cases: [],
  },
  {
    n: 4, id: "middle", title: "Middle slices", sub: "Pattern recognition + H moves",
    body: "Finish the middle-slice edges by recognising the pattern and applying its H-move sequence.",
    cases: [], // <- MIDDLE_CASES go here once written down
  },
];

// Template for one middle-slice case. Copy, fill, and run `npm run verify:cf`.
// { id: "cf-mid-1", name: "", group: "", alg: "", recog: "" }
export const MIDDLE_CASES = [];
