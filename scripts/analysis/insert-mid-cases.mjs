// Phase 2 "insert mid": white/yellow layers held LEFT and RIGHT, corners already solved.
// Goal: put the UL edge into place while keeping all corners, L/R centres and the other
// L/R-layer edges where they are. Middle-slice edges/centres are free.
// Backward BFS from "solved" on the projected state, then read off each source case.
import { SLOTS, applyAlg, solved, parseAlg, invertMoves, movesToString } from "../../src/lib/cube.js";
const MOVES = ["M","M'","M2","U","U'","U2","D","D'","D2","E","E'","E2","S","S'","S2"];
const P = Object.fromEntries(MOVES.map((m) => [m, applyAlg(solved(), m)]));
const nz = (s) => s.p.filter((v) => v !== 0).length;
// tracked stickers: corners, L/R centres, and edges with x != 0 (UL,DL,FL,BL,UR,DR,FR,BR)
const tracked = SLOTS.map((s, i) => i).filter((i) => { const s = SLOTS[i]; return nz(s) === 3 || (nz(s) === 1 && s.p[0] !== 0) || (nz(s) === 2 && s.p[0] !== 0); });
const idx = (p, n) => SLOTS.findIndex((s) => s.p.join() === p && s.n.join() === n);
const ULu = idx("-1,1,0", "0,1,0"), ULl = idx("-1,1,0", "-1,0,0");
const others = tracked.filter((i) => i !== ULu && i !== ULl);
const key = (l) => tracked.map((i) => l[i]).join(",");
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
const fam = (m) => m[0];
const start = solved();
const seen = new Map([[key(start), ""]]);
let frontier = [[start, ""]];
for (let d = 0; d < 7 && frontier.length; d++) {
  const next = [];
  for (const [s, last] of frontier) for (const m of MOVES) {
    if (last && fam(last) === fam(m)) continue; // no M then M'
    const t = s.map((v) => P[m][v]); const k = key(t);
    if (!seen.has(k)) { seen.set(k, (seen.get(key(s)) + " " + m).trim()); next.push([t, m]); }
  }
  frontier = next;
}
console.log("projected states explored:", seen.size);
// a "case": every tracked sticker home except the UL edge, which sits in the M slice
const name = (i) => { const s = SLOTS[i]; const P2 = { "0,1,1": "UF", "0,1,-1": "UB", "0,-1,1": "DF", "0,-1,-1": "DB" }; return P2[s.p.join()]; };
const res = [];
for (const [k, scr] of seen) {
  const v = k.split(",").map(Number), m = new Map(tracked.map((i, j) => [i, v[j]]));
  if (!others.every((i) => m.get(i) === i)) continue;
  const at = name(m.get(ULu)); if (!at) continue;
  const white = SLOTS[m.get(ULl)].n; // where the L-coloured sticker of the edge is facing
  const faces = { "0,1,0": "up", "0,-1,0": "down", "0,0,1": "front", "0,0,-1": "back" };
  const sol = movesToString(invertMoves(parseAlg(scr)));
  res.push({ at, lFacing: faces[white.join()], len: sol.split(" ").length, sol });
}
const best = new Map();
for (const r of res) { const k = r.at + "/" + r.lFacing; if (!best.has(k) || best.get(k).len > r.len) best.set(k, r); }
for (const r of [...best.values()].sort((a, b) => a.at.localeCompare(b.at))) console.log(`edge at ${r.at}, left-colour sticker facing ${r.lFacing}: ${r.sol}  (${r.len})`);
