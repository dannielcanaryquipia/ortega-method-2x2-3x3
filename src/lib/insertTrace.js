// Step-by-step trace of a last-edge insert, computed on the site's simulator.
// Frame: white layer on the LEFT (x = -1), yellow on the RIGHT, green in front.
// For every move we report where the edge is and where its slot is
// (the slot = the gap between the layer's two top corners; it moves only with U turns).
import { SLOTS, applyAlg, caseFromAlg, parseAlg, movesToString } from "./cube.js";

const POS = { "0,1,1": "UF", "0,1,-1": "UB", "0,-1,1": "DF", "0,-1,-1": "DB", "-1,1,0": "UL", "1,1,0": "UR", "-1,-1,0": "DL", "1,-1,0": "DR", "-1,0,1": "FL", "1,0,1": "FR", "-1,0,-1": "BL", "1,0,-1": "BR" };
const FACE = { "0,1,0": "up", "0,-1,0": "down", "0,0,1": "front", "0,0,-1": "back", "-1,0,0": "left", "1,0,0": "right" };
const slotIndex = (p, n) => SLOTS.findIndex((s) => s.p.join() === p.join() && s.n.join() === n.join());

export function traceInsert(c) {
  const x = c.side === "left" ? -1 : 1;
  const home = slotIndex([x, 1, 0], [x, 0, 0]); // the white/yellow sticker's home on the UL/UR edge
  const moves = parseAlg(c.alg).map((m) => movesToString([m]));
  let state = caseFromAlg(c.alg);
  const where = (st) => { const at = SLOTS[st[home]]; return { at: POS[at.p.join()], facing: FACE[at.n.join()] }; };
  // The slot is the gap between this layer's two top corners. Corners only move with U turns,
  // so the slot travels round the top layer with U and stays put during M.
  const U_CW = { UF: "UL", UL: "UB", UB: "UR", UR: "UF" };
  const turnU = (pos, m) => { const n = m === "U" ? 1 : m === "U2" ? 2 : m === "U'" ? 3 : 0; for (let i = 0; i < n; i++) pos = U_CW[pos]; return pos; };
  let slotPos = c.side === "left" ? "UL" : "UR";
  // walk backwards from the end (slot = UL/UR) to find where the slot starts
  for (let i = moves.length - 1; i >= 0; i--) slotPos = turnU(slotPos, moves[i].startsWith("U") ? (moves[i] === "U" ? "U'" : moves[i] === "U'" ? "U" : "U2") : "");
  const slots = [slotPos];
  for (const m of moves) { slotPos = turnU(slotPos, m.startsWith("U") ? m : ""); slots.push(slotPos); }
  const slotAfter = (k) => slots[k];
  const steps = [{ move: null, edge: where(state), slot: slotAfter(0) }];
  moves.forEach((m, i) => {
    state = applyAlg(state, m);
    steps.push({ move: m, edge: where(state), slot: slotAfter(i + 1) });
  });
  return steps;
}

export function describeStep(s, side) {
  const colour = side === "left" ? "white" : "yellow";
  if (!s.move) return `Start: the edge is at ${s.edge.at}, ${colour} sticker facing ${s.edge.facing}. Its slot is at ${s.slot}.`;
  const what = s.move.startsWith("M") ? "middle slice turns" : "top layer turns";
  if (s.edge.at === s.slot && s.edge.facing === side) return `${s.move} (${what}): the edge is in its slot — done.`;
  if (s.edge.at === s.slot) return `${s.move} (${what}): the edge reaches its slot at ${s.slot}.`;
  return `${s.move} (${what}): edge → ${s.edge.at} (${colour} facing ${s.edge.facing}); slot at ${s.slot}.`;
}
