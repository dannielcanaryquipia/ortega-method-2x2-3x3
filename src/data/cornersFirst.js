// 3x3 corners-first method (my own method, built from Ortega).
// Phase 1 reuses the Ortega data unchanged: edges are free while the corners are solved.
// MIDDLE_CASES is left EMPTY on purpose — fill it with my real H-move cases.
// An agent must never invent these.
import { ORTEGA_OLL, ORTEGA_PBL } from "./ortega.js";

export const CF_PHASES = [
  {
    n: 1, id: "corners", title: "Corners", sub: "Solve all 8 corners",
    body: "Solve all 8 corners of the 3x3 as if it were a 2x2. Use Ortega: build the white face, orient the top with OLL, then permute both layers with PBL. Edges and centres can be anywhere during this phase — only the 8 corners matter. When corners are solved, do a U or D turn to align them with the centres.",
    tips: [
      { t: "It’s a 2x2 inside a 3x3", d: "Ignore edges and centres. Every move you know from Ortega works the same way because face turns move corners without depending on edges." },
      { t: "Align to centres", d: "After PBL, corners may be solved relative to each other but offset from centres. A U or D turn fixes alignment — face turns never move centres." },
      { t: "CORNERS stickering", d: "Practice with edges greyed out mentally or use the case pages: the 3D player shows corners-first context where applicable." },
      { t: "Reuse Ortega cases", d: "All 12 Ortega cases below apply directly. Tap any case to see its diagram and 3D algorithm." },
      { t: "Plan in inspection", d: "You get 15 seconds. Plan the first face, and try to spot where your first one or two edges are." },
      { t: "Next upgrade: CLL", d: "CLL (42 algs) solves the top corners in one look instead of OLL + PBL. Learn one group at a time, starting with Sune and Antisune. Later: EG." },
    ],
    cases: [...ORTEGA_OLL, ...ORTEGA_PBL],
  },
  {
    n: 2, id: "ud-edges", title: "U/D edges", sub: "White and yellow edges",
    body: "Place the white and yellow (U/D layer) edges while keeping all 8 corners solved. Use slice moves (M, E, S) combined with U/D turns. The key is the net-zero rule: if every slice move is undone and the U/D turns add back to zero, corners remain solved.",
    alg: "M' U M U'",
    algLabel: "Net-zero example: moves edges, corners stay solved",
    puzzle: "3x3x3",
    stickering: "CORNERS",
    tips: [
      { t: "Net-zero rule", d: "Every slice move must be undone, and U/D turns must sum to zero over the sequence. Example: M' U M U' — M' is undone by M, U is undone by U'." },
      { t: "Plan with lookahead", d: "While one edge inserts, spot the next. Good lookahead in this phase makes the solve flow without pauses." },
      { t: "Only U/D and slices", d: "Stick to U, D, M, E (and their inverses/doubles) for edge work. Face turns like R/F would disturb corners." },
      { t: "Check alignment", d: "After inserting edges, confirm corners are still aligned to centres. If not, a U/D adjustment may be needed." },
      { t: "My last-edge slot method", d: "I used to insert the last yellow edge with my own insert-slot method. Open question: is it faster than a normal insert? Time 25 solves each way and keep the faster one (TODO: write it down)." },
    ],
    cases: [],
  },
  {
    n: 3, id: "eo", title: "Edge orientation", sub: "Spot flipped edges",
    body: "Before solving the middle slices, determine which middle-layer edges are flipped (misoriented). Knowing the orientation state up front lets you enter Phase 4 with a known case instead of guessing. This step is personal to your method — document how you spot flipped edges and which fix you use.",
    tips: [
      { t: "What ‘oriented’ means", d: "An edge is oriented when it can be solved using only U/D and slice moves (no F/B/R/L face turns needed to flip it). Orientation depends on your solve frame." },
      { t: "Common check", d: "A common way: with white/yellow on U/D, look at middle edges’ top/bottom colours relative to U/D centres. But your exact spotting method is yours — record it here." },
      { t: "Your method (TODO)", d: "Write down how you spot a flipped edge and the fix you use. Add it to src/data/cornersFirst.js or your notes; agents must not invent this." },
      { t: "Why before middle", d: "If you know EO before Phase 4, you can choose the right H-move case immediately and avoid wrong-case execution." },
    ],
    cases: [],
  },
  {
    n: 4, id: "middle", title: "Middle slices", sub: "Pattern recognition + H moves",
    body: "Solve the remaining middle-slice edges by recognizing the pattern and applying the correct H-move sequence. This phase is the heart of your personal corners-first method — each case is a pattern you recognize and a sequence that keeps all 8 corners solved.",
    tips: [
      { t: "Pattern first", d: "Identify the middle-edge pattern before moving. A wrong guess wastes time and can create a harder case." },
      { t: "Corners stay solved", d: "Every H-move sequence must preserve all 8 corners. The verifier (npm run verify:ortega) checks this when you add cases." },
      { t: "Your cases (TODO)", d: "Add your real H-move cases to MIDDLE_CASES in src/data/cornersFirst.js. Template: { id: \"cf-mid-1\", name: \"\", group: \"\", alg: \"\", recog: \"\" }. Agents must not invent these." },
      { t: "Compare with Roux", d: "Roux’s last-six-edges solves a similar problem with M and U moves. Useful for ideas, but keep your own method’s cases as your own." },
      { t: "Fast M-slice flicks", d: "This phase is slice-heavy. Practise M’ flicks with the ring finger of the left hand, and keep the cube stable — a ball-core cube helps." },
      { t: "What an H move is (TODO)", d: "Write down the exact moves of my H move so it can be added to the notation page as a named trigger." },
    ],
    cases: [], // <- MIDDLE_CASES go here once written down
  },
];

// Template for one middle-slice case. Copy, fill, and run `npm run verify:ortega`.
// { id: "cf-mid-1", name: "", group: "", alg: "", recog: "" }
export const MIDDLE_CASES = [];
