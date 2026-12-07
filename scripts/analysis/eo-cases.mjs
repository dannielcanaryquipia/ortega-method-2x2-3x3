// Edge orientation in the H phase: white/yellow layers (x=±1) + corners solved, M-slice free.
// With the M-slice centres lined up, an M-slice edge is GOOD if its U/D-coloured sticker
// (home normal y=±1) sits on the U or D face. Find, for every flip pattern, the shortest M/U
// sequence that keeps corners + side layers and leaves all 4 edges good (centres lined up).
import { SLOTS, applyAlg, solved, parseAlg, invertMoves, movesToString } from "../../src/lib/cube.js";
const MOVES = ["M", "M'", "M2", "U", "U'", "U2"];
const P = Object.fromEntries(MOVES.map((m) => [m, applyAlg(solved(), m)]));
const nz = (s) => s.p.filter((v) => v !== 0).length;
const side = SLOTS.map((_, i) => i).filter((i) => nz(SLOTS[i]) === 3 || SLOTS[i].p[0] !== 0);
const idx = (p, n) => SLOTS.findIndex((s) => s.p.join() === p && s.n.join() === n);
const POS = { UF: idx("0,1,1", "0,1,0"), UB: idx("0,1,-1", "0,1,0"), DF: idx("0,-1,1", "0,-1,0"), DB: idx("0,-1,-1", "0,-1,0") };
const centres = SLOTS.map((_, i) => i).filter((i) => nz(SLOTS[i]) === 1 && SLOTS[i].p[0] === 0);
// sticker currently in slot s:
const inv = (l) => { const r = []; l.forEach((slot, st) => (r[slot] = st)); return r; };
const bad = (l) => { const at = inv(l); return Object.entries(POS).filter(([, s]) => SLOTS[at[s]].n[1] === 0).map(([k]) => k); };
const centresHome = (l) => centres.every((i) => l[i] === i);
const sideHome = (l) => side.every((i) => l[i] === i);
const key = (l) => side.map((i) => l[i]).join(",") + "|" + centres.map((i) => l[i]).join(",") + "|" + bad(l).join("");
// BFS over full states from solved; keep best path per projected key
const start = solved(); const seen = new Map([[key(start), ""]]); let fr = [start];
for (let d = 0; d < 30 && fr.length; d++) {
  const nx = [];
  for (const s of fr) for (const m of MOVES) { const t = s.map((v) => P[m][v]); const k = key(t); if (!seen.has(k)) { seen.set(k, (seen.get(key(s)) + " " + m).trim()); nx.push(t); } }
  fr = nx;
}
console.log("projected states:", seen.size, "search complete:", fr.length === 0);
const best = new Map();
for (const [k, scr] of seen) {
  const [sd, ce, b] = k.split("|");
  if (sd !== side.join(",") || ce !== centres.join(",")) continue;
  const sol = movesToString(invertMoves(parseAlg(scr)));
  const len = scr ? scr.split(" ").length : 0;
  if (!best.has(b) || best.get(b).len > len) best.set(b, { bad: b, sol, len });
}
for (const v of [...best.values()].sort((a, b) => a.bad.length - b.bad.length || a.bad.localeCompare(b.bad))) console.log((v.bad || "none").padEnd(10), v.len, "|", v.sol);
