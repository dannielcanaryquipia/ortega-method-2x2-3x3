// Phase 2 of my corners-first method: inserting the last white/yellow edge
// while the white layer is held LEFT and the yellow layer RIGHT (green in front).
// These are computed, not copied from my videos: the shortest possible insert for each
// situation using only slice and U/D turns (M, U, D, E, S), found by an exhaustive search on
// the site's simulator (scripts/analysis/insert-mid-cases.mjs) and checked by
// `npm run verify:ortega` — each one moves only the target edge and keeps every corner and
// every other white/yellow piece in place.

const ins = (side, at, facing, alg) => ({
  id: `cf-ins-${side}-${at.toLowerCase()}-${facing}`,
  side, // "left" = white slot (UL), "right" = yellow slot (UR)
  at, // where the edge is now: UF, UB, DF, DB (middle slice)
  facing, // where its white/yellow sticker is facing
  name: `${at} · ${facing}`,
  group: side === "left" ? "Into the white slot (top-left)" : "Into the yellow slot (top-right)",
  alg,
});

// The step-by-step explanation is generated from the simulator (src/lib/insertTrace.js),
// so it always matches the algorithm.
export const INSERTS = [
  ins("left", "DF", "front", "U' M U2 M U'"),
  ins("left", "DB", "back", "U M' U2 M' U"),
  ins("left", "DF", "down", "M U M' U2 M' U"),
  ins("left", "DB", "down", "M' U' M U2 M U'"),
  ins("left", "UF", "up", "M U' M U2 M U'"),
  ins("left", "UF", "front", "M2 U M' U2 M' U"),
  ins("left", "UB", "up", "M' U M' U2 M' U"),
  ins("left", "UB", "back", "M2 U' M U2 M U'"),
  ins("right", "DF", "front", "U M U2 M U"),
  ins("right", "DB", "back", "U' M' U2 M' U'"),
  ins("right", "DF", "down", "M U' M' U2 M' U'"),
  ins("right", "DB", "down", "M' U M U2 M U"),
  ins("right", "UF", "up", "M U M U2 M U"),
  ins("right", "UF", "front", "M2 U' M' U2 M' U'"),
  ins("right", "UB", "up", "M' U' M' U2 M' U'"),
  ins("right", "UB", "back", "M2 U M U2 M U"),
];

export const INSERT_GUIDE = {
  title: "Last-edge inserts — white and yellow on the sides",
  hold: "Hold white on the LEFT, yellow on the RIGHT, green in front. Turn the cube with x / x' / x2 until the empty slot is top-left (white) or top-right (yellow). The edge you need is somewhere in the middle slice.",
  read: "Find the edge (UF, UB, DF or DB) and see which way its white or yellow sticker faces. That's the case.",
  pattern: "Every insert is the same shape: line up, U/U' moves the slot next to the edge, M/M' swings it in, then U/U' puts the corners back. Only M and U — no rotations, no R or L turns.",
  fingers: "M: left ring finger pulls the middle slice down from the top-front. M': right ring or middle finger pushes it up from the bottom-front. U: right index flick. U': left index flick. U2: right index + middle double flick.",
};
