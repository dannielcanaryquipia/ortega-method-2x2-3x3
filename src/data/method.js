// Everything about MY corners-first method that is not an algorithm:
// where it came from, how it changed, where it is going, and how I practise it.
// Facts here come from me (the owner). Agents: do not invent new facts —
// add a TODO and ask instead.

export const METHOD_ABOUT = {
  title: "My method",
  sub: "Corners first, the way I solve",
  intro:
    "I don't use CFOP. I solve the 3x3 corners-first: the corners like a 2x2 first, then the edges, then the middle slices. I built this method from what I learned on the 2x2 with Ortega, and it has grown into my own system.",
  stats: [
    { label: "Current 3x3 average", value: "Sub-40 s, trending to 32 s" },
    { label: "Phases", value: "4 (down from 5)" },
    { label: "Built from", value: "2x2 Ortega" },
    { label: "Next goal", value: "Sub-30 s, then sub-25 s" },
  ],
};

// How the method looked before, and what changed. One row per phase.
export const METHOD_EVOLUTION = [
  {
    phase: "1. Corners",
    before: "White corners, then yellow corners like a 2x2, then my orientation algorithm and PLL",
    now: "Ortega: first face, OLL, PBL. Later CLL.",
    gain: "1–2 fewer looks; PBL fixes both layers in one algorithm",
  },
  {
    phase: "2. U/D edges",
    before: "White and yellow edges together, then the last yellow edge with my own insert-slot method",
    now: "One planned phase with lookahead",
    gain: "No pause between the edge sub-steps",
  },
  {
    phase: "3. Edge orientation",
    before: "Mixed into the middle part",
    now: "Its own short step: spot flipped middle edges first",
    gain: "Fewer surprise cases at the end",
  },
  {
    phase: "4. Middle slices",
    before: "Pattern recognition with H moves I created",
    now: "Same, as a named case list with drills",
    gain: "Faster recognition, like OLL/PLL in CFOP",
  },
];

// The method family this belongs to — context, not rules.
export const METHOD_FAMILY = [
  { t: "Corners-first is a real method family", d: "Solving corners, then edges, then the middle slices is one of the oldest speedcubing approaches. Waterman and Guimond are well-known corners-first methods with the same order." },
  { t: "Ortega is the 2x2 version", d: "My corners phase is Ortega done on a 3x3: one face, orient the other side, then permute both layers. Edges don't matter yet, so every 2x2 algorithm works unchanged." },
  { t: "Borrowed from Roux: flips before the last two edges", d: "Fix flipped middle edges while the last two white/yellow edges (UL/UR) are still free, then place UL/UR, then the H pattern. Over all 46,080 positions that averages 15.6 moves vs 17.3 when the side layers are finished first. The Solve page uses this order." },
  { t: "Roux is a cousin", d: "Roux borrows corners-first ideas, and its last step (last six edges) solves edges with only M and U moves — very close to my middle-slice phase. Worth studying for ideas." },
];

// Where the corners phase goes next.
export const UPGRADE_PATH = [
  { step: "Now", name: "Ortega", algs: "12 (7 OLL + 5 PBL)", looks: "First face + 2 looks", note: "What this site teaches first." },
  { step: "Next", name: "CLL", algs: "42", looks: "First face + 1 look", note: "Solves the whole last layer of corners in one algorithm. Learn one OLL group at a time, starting with Sune and Antisune (6 each)." },
  { step: "Later", name: "EG", algs: "Much larger set", note: "Skips even finishing the first face perfectly. Only worth it once CLL is automatic.", looks: "1 look, no first face" },
];

// Speed tips that came up for this method.
export const SPEED_TIPS = [
  { t: "Plan corners + an edge in inspection", d: "Corners-first gives you 15 seconds to look ahead. Plan the first face and try to spot your first one or two edges." },
  { t: "Fast M-slice flicks", d: "The middle phase is slice-heavy. Practise M' flicks with the ring finger of the left hand; it cuts seconds off phases 2 and 4." },
  { t: "Look ahead between edges", d: "While one edge drops in, find the next. No pauses between edge inserts." },
  { t: "Learn the middle cases by name", d: "Write every H-move pattern down and drill them in the Trainer. Recognition, not guessing, is where the time goes." },
];

// My cube and what to upgrade to — from my own research.
export const GEAR = [
  { name: "SaoCube V56 20M Ball-Core (dual adjustment)", role: "My main", note: "Value version of the HaiTun Waverider V2: smooth and stable for the price, with magnets, ball-core and dual adjustment. The stable ball-core suits slice-heavy phases. Glossy, so less grippy than UV-coated cubes. Interior colour doesn't affect performance." },
  { name: "GAN 17 MagDrive (MagLev, ball-core, UV, 196 magnets)", role: "Maybe later", note: "GAN's 2026 flagship, about US$85 (roughly ₱3,800–5,500 locally for a real one). Its extras (MagLev, 196 magnets, UV coating, 72-gear tension dial) matter mostly for solvers already around sub-12; until then the V56 won't hold me back. On Shopee/TikTok, buy from an official or high-review store — under ~₱3,000 is likely fake." },
];

// 8-week plan. The site is built in the same order, so building it is review.
export const PRACTICE_PLAN = [
  { week: 1, focus: "Ortega OLL (7 algs)", drill: "10 min alg drills, 20 solves on 2x2", target: "All 7 OLLs from memory" },
  { week: 2, focus: "Ortega PBL (5 algs)", drill: "Drill PBL cases, 20 solves on 2x2", target: "Full Ortega solves on 2x2" },
  { week: 3, focus: "Ortega on 3x3 corners", drill: "3x3 solves, time the corners phase alone", target: "Corners phase under 10 s" },
  { week: 4, focus: "U/D edges + net-zero rule", drill: "Edge-insert drills, plan 1 edge in inspection", target: "3x3 average under 32 s" },
  { week: 5, focus: "Edge orientation + middle cases", drill: "Write down every H-move case", target: "Case list complete" },
  { week: 6, focus: "Middle-slice recognition", drill: "Drill the cases in the Trainer", target: "3x3 average under 30 s" },
  { week: 7, focus: "CLL: Sune + Antisune sets", drill: "12 new algorithms", target: "CLL on easy cases" },
  { week: 8, focus: "Full solves + lookahead", drill: "50 timed solves a day, slow-turn sessions", target: "Sub-28 s average" },
];

export const PRACTICE_RULES = [
  "About 30 minutes of practice a day.",
  "Track your average of 12 at the end of each week.",
  "If a target slips, repeat that week before adding new algorithms.",
];

// Still mine to write. Shown on the site so they don't get forgotten.
export const METHOD_TODO = [
  { t: "What an \"H move\" is", d: "Write the exact moves of my H move so it can be added to the notation page as a named trigger." },
  { t: "My middle-slice cases", d: "Every pattern I recognise, its name, and its H-move sequence → MIDDLE_CASES in src/data/cornersFirst.js." },
  { t: "How I spot flipped edges", d: "My recognition and fix for phase 3." },
  { t: "My last-edge insert-slot method", d: "How it works, and whether it beats a normal insert: time 25 solves each way and keep the faster one." },
];
