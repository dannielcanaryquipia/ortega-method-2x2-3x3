// Step-by-step explanations for the middle-slice (H) and edge-orientation explorers,
// computed on the site's simulator in the held frame (white x=-1 left, yellow x=+1 right).
import { SLOTS, applyAlg, caseFromAlg, parseAlg, movesToString } from "./cube.js";

const idx = (p, n) => SLOTS.findIndex((s) => s.p.join() === p && s.n.join() === n);
const MID = { UF: idx("0,1,1", "0,1,0"), UB: idx("0,1,-1", "0,1,0"), DF: idx("0,-1,1", "0,-1,0"), DB: idx("0,-1,-1", "0,-1,0") };
const centres = SLOTS.map((_, i) => i).filter((i) => SLOTS[i].p.filter((v) => v !== 0).length === 1 && SLOTS[i].p[0] === 0);
const what = (m) => (m.startsWith("M") ? "middle slice" : "top layer");
const centresHome = (l) => centres.every((i) => l[i] === i);
const topCorners = SLOTS.map((_, i) => i).filter((i) => SLOTS[i].p.every((v) => v !== 0) && SLOTS[i].p[1] === 1);
const lined = (l) => centresHome(l) && topCorners.every((i) => l[i] === i);
const state = (l) => [!topCorners.every((i) => l[i] === i) && "top layer turned", !centresHome(l) && "centres turned"].filter(Boolean).join(", ");
const home = (l) => Object.entries(MID).filter(([, s]) => l[s] === s).map(([k]) => k);
const inv = (l) => { const r = []; l.forEach((slot, st) => (r[slot] = st)); return r; };
// flipped = the sticker sitting on the U/D-facing side of that position is not a U/D (red/orange) sticker
export const flippedOf = (l) => { const at = inv(l); return Object.entries(MID).filter(([, s]) => SLOTS[at[s]].n[1] === 0).map(([k]) => k); };

function walk(alg, line) {
  const moves = parseAlg(alg).map((m) => movesToString([m]));
  let st = caseFromAlg(alg);
  const out = [line(null, st)];
  moves.forEach((m, i) => { st = applyAlg(st, m); out.push(`${i + 1}. ${line(m, st)}`); });
  return out;
}

export const traceMiddle = (c) => walk(c.alg, (m, st) => {
  const h = home(st);
  if (!m) return `Start: ${h.length ? h.join(", ") + " home" : "no middle edge home"}; centres lined up.`;
  if (!lined(st)) return `${m} (${what(m)}): ${state(st)} — keep going.`;
  if (h.length === 4) return `${m} (${what(m)}): all four middle edges home — solved.`;
  return `${m} (${what(m)}): everything lined up; ${h.length} of 4 middle edges home${h.length ? ` (${h.join(", ")})` : ""}.`;
});

export const traceEO = (c) => walk(c.alg, (m, st) => {
  if (!m) return `Start: flipped edges at ${flippedOf(st).join(" and ")} (centres lined up).`;
  if (!lined(st)) return `${m} (${what(m)}): ${state(st)} — keep going.`;
  const f = flippedOf(st);
  return `${m} (${what(m)}): everything lined up; ${f.length ? "flipped: " + f.join(", ") : "no flipped edges — done"}.`;
});
