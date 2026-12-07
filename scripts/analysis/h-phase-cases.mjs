// Enumerate every "H phase" (Roux 4c) state: corners + L/R columns solved,
// only the M-slice edges (UF, UB, DF, DB) and M-slice centres unsolved.
// BFS from solved over {M, M', M2, U2}; distance = optimal move count.
import { SLOTS, applyAlg, solved, parseAlg, invertMoves, movesToString } from "../../src/lib/cube.js";
const MOVES = ["M", "M'", "M2", "U2"];
const key = (l) => l.join(",");
const isCorner = (i) => SLOTS[i].p.every((v) => v !== 0);
const corners = SLOTS.map((_, i) => i).filter(isCorner);
const start = solved();
const seen = new Map([[key(start), ""]]);
let frontier = [start];
while (frontier.length) {
  const next = [];
  for (const s of frontier) for (const m of MOVES) {
    const t = applyAlg(s, m); const k = key(t);
    if (!seen.has(k)) { seen.set(k, (seen.get(key(s)) + " " + m).trim()); next.push(t); }
  }
  frontier = next;
}
// keep states whose corners are solved (U2 count even)
const cases = [];
for (const [k, scr] of seen) {
  const l = k.split(",").map(Number);
  if (!corners.every((i) => l[i] === i)) continue;
  const sol = movesToString(invertMoves(parseAlg(scr)));
  cases.push({ scr, sol, len: scr ? scr.split(" ").length : 0 });
}
cases.sort((a, b) => a.len - b.len);
const hist = {}; for (const c of cases) hist[c.len] = (hist[c.len] || 0) + 1;
console.log("states (incl. solved):", cases.length, "by optimal length:", hist);
console.log("avg optimal length:", (cases.reduce((a, c) => a + c.len, 0) / cases.length).toFixed(2));

// ---- group into recognisable patterns: align centres first, then read the 4 edges
const center = (face) => SLOTS.findIndex((s) => s.p.filter((v) => v !== 0).length === 1 && s.n.join() === face);
const U = "0,1,0", F = "0,0,1", D = "0,-1,0", B = "0,0,-1";
const edgeSticker = (p, n) => SLOTS.findIndex((s) => s.p.join() === p && s.n.join() === n);
const POS = { UF: edgeSticker("0,1,1", U), UB: edgeSticker("0,1,-1", U), DF: edgeSticker("0,-1,1", D), DB: edgeSticker("0,-1,-1", D) };
const name = (slot) => Object.entries(POS).find(([, v]) => v === slot)?.[0];
const out = new Map();
for (const c of cases) {
  let l = applyAlg(solved(), c.scr);
  // M adjust so that the U centre is home
  let adj = "";
  for (const a of ["", "M", "M2", "M'"]) { const t = a ? applyAlg(l, a) : l; if (t[center(U)] === center(U)) { l = t; adj = a; break; } }
  // where is each home edge now? (piece that belongs at X sits at Y)
  const perm = Object.entries(POS).map(([k, v]) => `${k}→${name(l[v])}`).join(" ");
  const moved = Object.entries(POS).filter(([, v]) => l[v] !== v).map(([k]) => k);
  const g = out.get(perm) || { perm, moved, sols: [] };
  g.sols.push({ sol: c.sol, len: c.len, adj }); out.set(perm, g);
}
console.log("\npatterns after lining up centres:", out.size);
for (const g of [...out.values()].sort((a, b) => a.moved.length - b.moved.length)) {
  const best = g.sols.filter((s) => s.adj === "").sort((a, b) => a.len - b.len)[0];
  console.log(`${g.moved.length} edges off | ${g.perm} | centres-aligned optimal: ${best ? best.sol || "(solved)" : "-"} (${best?.len ?? "-"})`);
}
