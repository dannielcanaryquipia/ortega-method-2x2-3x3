// Solver for MY corners-first method, phase by phase, on the site's sticker simulator.
//   2x2:  First face → OLL → PBL (Ortega)
//   3x3:  Corners (Ortega, as on the 2x2) → hold white LEFT / yellow RIGHT (z) →
//         6 side edges (M U D slices, x rotations) → Roux last six edges:
//         EO → UL/UR → 4c (the H patterns).
// Every stage is searched for its shortest sequence or picked from the verified case sets,
// and the final state is checked — a returned solution always solves the cube.
import { SLOTS, solved, applyAlg, parseAlg, movesToString } from "./cube.js";
import { ORTEGA_OLL, ORTEGA_PBL } from "../data/ortega.js";
import { H_PATTERNS } from "../data/cfMiddle.js";

// ---------------------------------------------------------------- fast move tables
const PERM = {};
const perm = (m) => (PERM[m] ||= Int16Array.from(applyAlg(solved(), m)));
const step = (loc, m) => { const p = perm(m), out = new Int16Array(54); for (let i = 0; i < 54; i++) out[i] = p[loc[i]]; return out; };
const run = (loc, alg) => { let l = Int16Array.from(loc); for (const t of tokens(alg)) l = step(l, t); return l; };
const tokens = (alg) => (alg ? parseAlg(alg).map((m) => movesToString([m])) : []);
const countMoves = (alg) => tokens(alg).filter((t) => !"xyz".includes(t[0])).length;

const nz = (i) => SLOTS[i].p.filter((v) => v !== 0).length;
const CORNERS = SLOTS.map((_, i) => i).filter((i) => nz(i) === 3);
const CENTRES = SLOTS.map((_, i) => i).filter((i) => nz(i) === 1);
const at = (i, l) => l[i] === i;
const cornersSolved = (l) => CORNERS.every((i) => at(i, l));

// ---------------------------------------------------------------- 1. first face (white on D)
// Abstract state = where the 4 white corner stickers are (as a set). 5,670 states, BFS once.
const WHITE = CORNERS.filter((i) => SLOTS[i].n[1] === -1);
const FACE_MOVES = ["U", "U2", "U'", "D", "D2", "D'", "R", "R2", "R'", "L", "L2", "L'", "F", "F2", "F'", "B", "B2", "B'"];
const faceKey = (l) => WHITE.map((i) => l[i]).sort((a, b) => a - b).join(",");
let FACE_DIST = null;
function faceTable() {
  // goal: all four white stickers on the D face (any order) — a single key; BFS outward from it
  if (FACE_DIST) return FACE_DIST;
  const start = Int16Array.from(solved());
  FACE_DIST = new Map([[faceKey(start), 0]]);
  let frontier = [start];
  for (let d = 0; frontier.length; d++) {
    const nx = [];
    for (const l of frontier) for (const m of FACE_MOVES) { const t = step(l, m), k = faceKey(t); if (!FACE_DIST.has(k)) { FACE_DIST.set(k, d + 1); nx.push(t); } }
    frontier = nx;
  }
  return FACE_DIST;
}
function solveFirstFace(loc) {
  const D = faceTable(), out = [];
  let l = loc;
  while (D.get(faceKey(l)) > 0) {
    const d = D.get(faceKey(l));
    const m = FACE_MOVES.find((mv) => D.get(faceKey(step(l, mv))) === d - 1);
    out.push(m); l = step(l, m);
  }
  return out.join(" ");
}

// ---------------------------------------------------------------- 2. OLL and 3. PBL
const AUF = ["", "U", "U2", "U'"], ADF = ["", "D", "D2", "D'"];
const orientedBoth = (l) => CORNERS.every((i) => SLOTS[i].n[1] === 0 || SLOTS[l[i]].n[1] === SLOTS[i].n[1]);
function solveOLL(l) {
  if (orientedBoth(l)) return { alg: "", name: "Skip" };
  for (const a of AUF) for (const c of ORTEGA_OLL) { const alg = `${a} ${c.alg}`.trim(); if (orientedBoth(run(l, alg))) return { alg, name: c.name, id: c.id }; }
  return null;
}
const flip = (alg) => alg.replace(/[UDRL]/g, (f) => ({ U: "D", D: "U", R: "L", L: "R" })[f]); // z2-conjugate: same alg on the other layer
function solvePBL(l) {
  let best = null;
  const tryAlg = (alg, name, id) => { if (cornersSolved(run(l, alg)) && (!best || countMoves(alg) < countMoves(best.alg))) best = { alg, name, id }; };
  for (const a of AUF) for (const d of ADF) tryAlg(`${a} ${d}`.trim(), "Skip");
  if (best) return best;
  for (const c of ORTEGA_PBL) for (const variant of [c.alg, flip(c.alg)]) for (const a of AUF) for (const d of ADF) for (const a2 of AUF) for (const d2 of ADF) {
    tryAlg([a, d, variant, a2, d2].filter(Boolean).join(" "), variant === c.alg ? c.name : `${c.name} (bottom version)`, c.id);
  }
  return best;
}

export function solveCorners(loc) {
  const stages = [];
  let l = Int16Array.from(loc);
  const face = solveFirstFace(l); l = run(l, face);
  stages.push({ stage: "First face", alg: face, caseName: "White on the bottom" });
  const oll = solveOLL(l); if (!oll) throw new Error("OLL not found");
  l = run(l, oll.alg); stages.push({ stage: "OLL", alg: oll.alg, caseName: oll.name, caseId: oll.id });
  const pbl = solvePBL(l); if (!pbl) throw new Error("PBL not found");
  l = run(l, pbl.alg); stages.push({ stage: "PBL", alg: pbl.alg, caseName: pbl.name, caseId: pbl.id });
  if (!cornersSolved(l)) throw new Error("corners not solved");
  return { stages, loc: l };
}

// ---------------------------------------------------------------- 3x3 edges (frame after z: white x=-1, yellow x=+1)
const SIDE_EDGES = SLOTS.map((_, i) => i).filter((i) => nz(i) === 2 && SLOTS[i].p[0] !== 0);
const edgeIds = (p) => SIDE_EDGES.filter((i) => SLOTS[i].p.join() === p.join());
const SIX = [[-1, -1, 0], [-1, 0, 1], [-1, 0, -1], [1, -1, 0], [1, 0, 1], [1, 0, -1]].map(edgeIds); // DL FL BL DR FR BR
const LR_CENTRES = CENTRES.filter((i) => SLOTS[i].p[0] !== 0);

// Two move sets reach every side slot without touching the corners for good:
//   A (hold as is):   M U D E      · B (tilt with x):  M F B S  — shown to the solver as x + (M U D E) + x'
const SET_A = ["M", "M'", "M2", "U", "U'", "U2", "D", "D'", "D2", "E", "E'", "E2"];
const SET_B = ["M", "M'", "M2", "F", "F'", "F2", "B", "B'", "B2", "S", "S'", "S2"];
const AXIS = { U: "y", D: "y", E: "y", F: "z", B: "z", S: "z", M: "x" };

// distance-to-home table for one piece (its sticker ids) under a move set — BFS, ≤ 24 states
const enc = (l, ids) => ids.reduce((a, i) => a * 64 + l[i], 0);
const DT = new Map();
function distTable(ids, set) {
  const key = set.length + set[3] + ids.join(",");
  if (DT.has(key)) return DT.get(key);
  const t = new Map(); let fr = [Int16Array.from(solved())]; t.set(enc(fr[0], ids), 0);
  for (let d = 0; fr.length; d++) { const nx = []; for (const l of fr) for (const m of set) { const n = step(l, m), k = enc(n, ids); if (!t.has(k)) { t.set(k, d + 1); nx.push(n); } } fr = nx; }
  DT.set(key, t); return t;
}
const PIECE_OF = (() => { const m = new Map(); SLOTS.forEach((sl, i) => { const k = sl.p.join(); if (!m.has(k)) m.set(k, []); m.get(k).push(i); }); return m; })();
const pieceIds = (i) => PIECE_OF.get(SLOTS[i].p.join());

// one IDA* iteration at a fixed bound (used to search many candidates level by level)
function makeSearch(loc, pieces, set, goal) {
  const tabs = pieces.map((ids) => [ids, distTable(ids, set)]);
  const h = (l) => { let m = 0; for (const [ids, t] of tabs) { const d = t.get(enc(l, ids)); if (d === undefined) return Infinity; if (d > m) m = d; } return m; };
  const h0 = h(loc);
  return (bound) => {
    if (h0 > bound) return null;
    const path = [];
    const dfs = (l, g, last) => {
      const hv = h(l); if (g + hv > bound) return false;
      if (hv === 0 && (!goal || goal(l))) return true;
      if (goal && g === bound) return false;
      for (const m of set) {
        if (last && m[0] === last[0]) continue;
        if (last && AXIS[m[0]] === AXIS[last[0]] && m[0] < last[0]) continue;
        path.push(m); if (dfs(step(l, m), g + 1, m)) return true; path.pop();
      }
      return false;
    };
    return dfs(loc, 0, null) ? path.slice() : null;
  };
}
// rewrite a set-B solution as x + (M U D E) + x'  — checked against the simulator
const B_TO_A = { F: "U", B: "D", S: "E'", M: "M" };
function toHuman(moves) {
  const t = moves.map((m) => { const base = B_TO_A[m[0]]; const amt = m.slice(1); if (base === "E'") return amt === "2" ? "E2" : amt === "'" ? "E" : "E'"; return base + amt; });
  return ["x", ...t, "x'"];
}

function solveSideEdges(loc) {
  // place DL FL BL DR FR BR, keeping corners, L/R centres and already placed edges
  let l = Int16Array.from(loc);
  const stages = [], placed = [];
  const remaining = SIX.map((ids, k) => ({ ids, name: ["DL", "FL", "BL", "DR", "FR", "BR"][k] }));
  const fixedPieces = [...new Set(CORNERS.map((i) => pieceIds(i).join(",")))].map((k) => k.split(",").map(Number))
    .concat(LR_CENTRES.map((i) => [i]));
  while (remaining.length) {
    let best = null;
    // level by level: the first candidate (edge × move set) that fits the bound wins;
    // single-set inserts (easy to execute) up to 8 moves, mixed moves only as a fallback.
    const keepBase = [...fixedPieces, ...placed.map((p) => p.ids)];
    const single = [];
    for (const set of [SET_A, SET_B]) for (const r of remaining) single.push({ r, set, go: makeSearch(l, [...keepBase, r.ids], set) });
    for (let b = 0; b <= 7 && !best; b++) for (const c of single) { const mv = c.go(b); if (mv) { best = { r: c.r, set: c.set, moves: mv, len: mv.length }; break; } }
    if (!best) {
      // two steps, like a human: pull the edge into the middle slice with one move set,
      // then insert it with the other — each part stays easy to execute
      const inMiddle = (r) => (st) => r.ids.every((i) => SLOTS[st[i]].p[0] === 0);
      for (let b = 1; b <= 5 && !best; b++) for (const r of remaining) for (const set1 of [SET_A, SET_B]) {
        const pull = makeSearch(l, keepBase, set1, inMiddle(r))(b);
        if (!pull) continue;
        const mid = run(l, pull.join(" "));
        for (const set2 of [SET_A, SET_B]) {
          const go = makeSearch(mid, [...keepBase, r.ids], set2);
          for (let b2 = 0; b2 <= 7; b2++) { const ins = go(b2); if (ins) { const len = pull.length + ins.length; if (!best || len < best.len) best = { r, set: "two", parts: [[set1, pull], [set2, ins]], moves: [...pull, ...ins], len }; break; } }
        }
        if (best) break;
      }
    }
    if (!best) throw new Error("side edge not found");
    const human = best.set === "two"
      ? best.parts.flatMap(([set, mv]) => (set === SET_B ? toHuman(mv) : mv))
      : best.set === SET_B ? toHuman(best.moves) : best.moves;
    const alg = human.join(" ");
    const after = run(l, alg);
    if (!after.every((v, i) => v === run(l, best.moves.join(" "))[i])) throw new Error("rewrite mismatch");
    l = after;
    stages.push({ alg, slot: best.r.name });
    placed.push(best.r);
    remaining.splice(remaining.indexOf(best.r), 1);
  }
  return { stages: mergeRotations(stages), loc: l };
}
function mergeRotations(stages) {
  const isRot = (t) => "xyz".includes(t[0]);
  const toks = stages.map((s) => tokens(s.alg));
  for (let i = 0; i + 1 < toks.length; i++) {
    const tail = [], head = [];
    while (toks[i].length && isRot(toks[i][toks[i].length - 1])) tail.unshift(toks[i].pop());
    while (toks[i + 1].length && isRot(toks[i + 1][0])) head.push(toks[i + 1].shift());
    const net = netX([...tail, ...head]);
    if (net) toks[i + 1].unshift(net);
  }
  return stages.map((s, i) => ({ ...s, alg: toks[i].join(" ") }));
}
const netX = (ts) => { const q = ts.reduce((a, t) => a + (t.endsWith("2") ? 2 : t.endsWith("'") ? 3 : 1), 0) % 4; return ["", "x", "x2", "x'"][q]; };

// ---------------------------------------------------------------- Roux last six edges
const L6E_POS = [[0, 1, 1], [0, 1, -1], [0, -1, 1], [0, -1, -1], [-1, 1, 0], [1, 1, 0]]; // UF UB DF DB UL UR
const MID_CENTRES = CENTRES.filter((i) => SLOTS[i].p[0] === 0);
const UD_STICKER_SLOTS = L6E_POS.map((p) => SLOTS.findIndex((s) => s.p.join() === p.join() && s.n[1] !== 0));
const invLoc = (l) => { const r = new Int16Array(54); for (let i = 0; i < 54; i++) r[l[i]] = i; return r; };
const alignCentres = (l) => { for (const a of ["", "M", "M2", "M'"]) { const t = a ? step(l, a) : l; if (MID_CENTRES.every((i) => t[i] === i)) return t; } return l; };
// all six L6E edges oriented: with centres lined up, the sticker on each U/D-facing slot is a U/D-coloured sticker
const eoDone = (l) => { const t = alignCentres(l), inv = invLoc(t); return UD_STICKER_SLOTS.every((s) => SLOTS[inv[s]].n[1] !== 0); };
const ULUR = [[-1, 1, 0], [1, 1, 0]].flatMap((p) => SLOTS.map((_, i) => i).filter((i) => SLOTS[i].p.join() === p.join()));
const sideKept = (l) => CORNERS.every((i) => l[i] === i) && SIX.flat().every((i) => l[i] === i) && LR_CENTRES.every((i) => l[i] === i);
const MU = ["M", "M'", "M2", "U", "U'", "U2"];

// The whole <M, U> space from solved is only 184,320 positions, so we map it once and read
// exact shortest paths: to "edges oriented" (EO), then to "UL and UR solved" (keeping EO),
// then to solved (the 4c / H pattern). Built on first 3x3 solve (~1 s).
let L6E = null;
const VAR = SLOTS.map((_, i) => i).filter((i) => SLOTS[i].p[1] === 1 || SLOTS[i].p[0] === 0);
const vkey = (l) => String.fromCharCode(...VAR.map((i) => l[i] + 40));
function l6eGraph() {
  if (L6E) return L6E;
  const start = Int16Array.from(solved());
  const index = new Map([[vkey(start), 0]]), states = [start], nb = [];
  for (let i = 0; i < states.length; i++) {
    for (let k = 0; k < MU.length; k++) {
      const t = step(states[i], MU[k]), key = vkey(t);
      let j = index.get(key);
      if (j === undefined) { j = states.length; index.set(key, j); states.push(t); }
      nb[i * MU.length + k] = j;
    }
  }
  const n = states.length;
  const goalEO = new Uint8Array(n), goalUL = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const l = states[i];
    if (sideKept(l) && eoDone(l)) { goalEO[i] = 1; if (ULUR.every((x) => l[x] === x)) goalUL[i] = 1; }
  }
  const bfs = (goal) => {
    const d = new Int8Array(n).fill(-1); let fr = [];
    for (let i = 0; i < n; i++) if (goal(i)) { d[i] = 0; fr.push(i); }
    for (let k = 0; fr.length; k++) { const nx = []; for (const i of fr) for (let m = 0; m < MU.length; m++) { const j = nb[i * MU.length + m]; if (d[j] < 0) { d[j] = k + 1; nx.push(j); } } fr = nx; }
    return d;
  };
  L6E = { index, nb, n, dEO: bfs((i) => goalEO[i]), dUL: bfs((i) => goalUL[i]), dSolved: bfs((i) => i === 0) };
  return L6E;
}
export const preloadL6E = () => { l6eGraph(); };

function descend(i, dist, G) {
  const moves = [];
  while (dist[i] > 0) {
    for (let m = 0; m < MU.length; m++) { const j = G.nb[i * MU.length + m]; if (dist[j] === dist[i] - 1) { moves.push(MU[m]); i = j; break; } }
  }
  return { moves, i };
}

function solveL6E(loc) {
  const G = l6eGraph();
  let i = G.index.get(vkey(loc));
  if (i === undefined || !sideKept(run(loc, ""))) throw new Error("not a last-six-edges position");
  const eo = descend(i, G.dEO, G); i = eo.i;
  // UL/UR keeping edges oriented: walk dUL, but only through EO-done positions
  const ul = (() => { const moves = []; let k = i; while (G.dUL[k] > 0) { let ok = false; for (let m = 0; m < MU.length; m++) { const j = G.nb[k * MU.length + m]; if (G.dUL[j] === G.dUL[k] - 1) { moves.push(MU[m]); k = j; ok = true; break; } } if (!ok) break; } return { moves, i: k }; })();
  i = ul.i;
  let l = run(loc, [...eo.moves, ...ul.moves].join(" "));
  // name the 4c case from the verified H patterns (same length as the optimal path)
  const optimal = descend(i, G.dSolved, G).moves;
  const pick = (() => {
    for (const a of ["", "M", "M2", "M'"]) {
      const t = a ? step(l, a) : l;
      if (t.every((v, x) => v === x)) return { alg: a, name: a ? "Centres only" : "Skip" };
      for (const c of H_PATTERNS) { const alg = `${a} ${c.alg}`.trim(); if (run(l, alg).every((v, x) => v === x)) return { alg, name: c.name, id: c.id }; }
    }
    return null;
  })();
  const four = pick && countMoves(pick.alg) <= optimal.length ? pick : { alg: optimal.join(" "), name: pick ? pick.name : "4c" };
  l = run(l, four.alg);
  return { eo: eo.moves.join(" "), ulur: ul.moves.join(" "), four, loc: l };
}

// ---------------------------------------------------------------- public API
// Describe the same physical cube in a new grip: after rotation r, a sticker's label is its home
// in the new grip, so "solved" is again the identity. n = P ∘ l ∘ P⁻¹.
function reframe(l, r) {
  const P = perm(r), n = new Int16Array(54);
  for (let i = 0; i < 54; i++) n[P[i]] = P[l[i]];
  return n;
}
const ensureSolved = (l) => { if (!l.every((v, i) => v === i)) throw new Error("not solved"); };

export function solve3x3CornersFirst(loc) {
  const corners = solveCorners(loc);
  let l = reframe(corners.loc, "z"); // same cube, now described with white left / yellow right
  const side = solveSideEdges(l); l = side.loc;
  const l6e = solveL6E(l); l = l6e.loc;
  ensureSolved(l);
  const stages = [
    ...corners.stages.map((s) => ({ ...s, phase: "Corners" })),
    { phase: "Turn the cube", stage: "Hold white left", alg: "z", caseName: "White left, yellow right" },
    ...side.stages.map((s) => ({ phase: "U/D edges", stage: s.slot === "back to home grip" ? "Back to home grip" : `Edge ${s.slot}`, alg: s.alg })),
    { phase: "Edge orientation", stage: "EO (Roux)", alg: l6e.eo, caseName: l6e.eo ? "Flip the bad edges" : "Skip" },
    { phase: "Middle slices", stage: "UL / UR (Roux)", alg: l6e.ulur, caseName: l6e.ulur ? "Last two side edges" : "Skip" },
    { phase: "Middle slices", stage: "H pattern (4c)", alg: l6e.four.alg, caseName: l6e.four.name, caseId: l6e.four.id },
  ].map((s) => ({ ...s, moves: tokens(s.alg), count: countMoves(s.alg) }));
  return finish(stages);
}

export function solve2x2Ortega(loc) {
  const c = solveCorners(loc);
  if (!cornersSolved(c.loc)) throw new Error("not solved");
  return finish(c.stages.map((s) => ({ ...s, phase: s.stage, moves: tokens(s.alg), count: countMoves(s.alg) })));
}

function finish(stages) {
  const alg = stages.map((s) => s.alg).filter(Boolean).join(" ");
  return { stages, alg, moveCount: countMoves(alg) };
}

export const scrambleLoc = (alg) => applyAlg(solved(), alg);
