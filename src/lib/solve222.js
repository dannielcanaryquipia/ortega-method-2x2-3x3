// Optimal 2x2 solver: every one of the 3,674,160 positions is solved in the fewest possible
// moves (half-turn metric, max 11). Standard corner cubie model, DBL corner fixed, moves R U F.
// The distance table is built once (BFS, ~1 s) and cached for the session.

// Corner order: URF UFL ULB UBR DFR DLF DBL DRB. A move = (cp, co): position i takes the piece
// from cp[i] and adds co[i] to its twist.
const MOVE_DEFS = {
  U: { cp: [3, 0, 1, 2, 4, 5, 6, 7], co: [0, 0, 0, 0, 0, 0, 0, 0] },
  R: { cp: [4, 1, 2, 0, 7, 5, 6, 3], co: [2, 0, 0, 1, 1, 0, 0, 2] },
  F: { cp: [1, 5, 2, 3, 0, 4, 6, 7], co: [1, 2, 0, 0, 2, 1, 0, 0] },
  D: { cp: [0, 1, 2, 3, 5, 6, 7, 4], co: [0, 0, 0, 0, 0, 0, 0, 0] },
  L: { cp: [0, 2, 6, 3, 4, 1, 5, 7], co: [0, 1, 2, 0, 0, 2, 1, 0] },
  B: { cp: [0, 1, 3, 7, 4, 5, 2, 6], co: [0, 0, 1, 2, 0, 0, 2, 1] },
};

const multiply = (a, b) => ({ cp: b.cp.map((p) => a.cp[p]), co: b.cp.map((p, i) => (a.co[p] + b.co[i]) % 3) });
const ID = { cp: [0, 1, 2, 3, 4, 5, 6, 7], co: [0, 0, 0, 0, 0, 0, 0, 0] };
const power = (m, n) => { let r = ID; for (let i = 0; i < n; i++) r = multiply(r, m); return r; };
const inverse = (m) => power(m, 3); // face turns have order 4

// Whole-cube rotations, corners only: x = R L', y = U D', z = F B'.
const ROT = {
  x: multiply(MOVE_DEFS.R, inverse(MOVE_DEFS.L)),
  y: multiply(MOVE_DEFS.U, inverse(MOVE_DEFS.D)),
  z: multiply(MOVE_DEFS.F, inverse(MOVE_DEFS.B)),
};
const ALL = { ...MOVE_DEFS, ...ROT };

export function applyMoves222(state, alg) {
  let s = state;
  for (const tok of alg.trim().split(/\s+/).filter(Boolean)) {
    const face = tok[0];
    const n = tok.includes("2") ? 2 : tok.includes("'") ? 3 : 1;
    if (!ALL[face]) throw new Error(`Unknown move ${tok}`);
    s = multiply(s, power(ALL[face], n));
  }
  return s;
}
export const solved222 = () => ({ cp: [...ID.cp], co: [...ID.co] });

// ---- coordinates over the 7 non-DBL corners (positions 0-5 and 7) ----
const SLOTS7 = [0, 1, 2, 3, 4, 5, 7];
const FACT = [1, 1, 2, 6, 24, 120, 720, 5040];
function permIndex(cp) {
  const p = SLOTS7.map((i) => SLOTS7.indexOf(cp[i]));
  let idx = 0;
  for (let i = 0; i < 7; i++) { let c = 0; for (let j = i + 1; j < 7; j++) if (p[j] < p[i]) c++; idx += c * FACT[6 - i]; }
  return idx;
}
function permFromIndex(idx) {
  const left = [0, 1, 2, 3, 4, 5, 6], p = [];
  for (let i = 0; i < 7; i++) { const f = FACT[6 - i], k = Math.floor(idx / f); idx %= f; p.push(left.splice(k, 1)[0]); }
  const cp = [...ID.cp]; SLOTS7.forEach((slot, i) => (cp[slot] = SLOTS7[p[i]]));
  return cp;
}
// twist of the first 6 slots of SLOTS7 (the 7th follows from the total being 0 mod 3)
const oriIndex = (co) => SLOTS7.slice(0, 6).reduce((a, s) => a * 3 + co[s], 0);
function oriFromIndex(idx) {
  const co = [...ID.co]; let sum = 0;
  for (let i = 5; i >= 0; i--) { co[SLOTS7[i]] = idx % 3; sum += idx % 3; idx = Math.floor(idx / 3); }
  co[7] = (3 - (sum % 3)) % 3;
  return co;
}

const SEARCH = ["U", "U2", "U'", "R", "R2", "R'", "F", "F2", "F'"];
let TABLE = null;
function table() {
  if (TABLE) return TABLE;
  const mvs = SEARCH.map((m) => applyMoves222(solved222(), m));
  const NP = 5040, NO = 729;
  const pMove = new Uint16Array(NP * 9), oMove = new Uint16Array(NO * 9);
  for (let i = 0; i < NP; i++) { const s = { cp: permFromIndex(i), co: [...ID.co] }; mvs.forEach((m, k) => (pMove[i * 9 + k] = permIndex(multiply(s, m).cp))); }
  for (let i = 0; i < NO; i++) { const s = { cp: [...ID.cp], co: oriFromIndex(i) }; mvs.forEach((m, k) => (oMove[i * 9 + k] = oriIndex(multiply(s, m).co))); }
  const dist = new Uint8Array(NP * NO).fill(255);
  let frontier = [0]; dist[0] = 0;
  for (let d = 0; frontier.length; d++) {
    const next = [];
    for (const s of frontier) {
      const p = (s / NO) | 0, o = s % NO;
      for (let k = 0; k < 9; k++) { const t = pMove[p * 9 + k] * NO + oMove[o * 9 + k]; if (dist[t] === 255) { dist[t] = d + 1; next.push(t); } }
    }
    frontier = next;
  }
  TABLE = { pMove, oMove, dist, NO };
  return TABLE;
}
export const preload222 = () => { table(); };

// 24 whole-cube orientations, as rotation strings, for normalising the DBL corner home.
const ORIENTS = (() => {
  const out = [];
  for (const a of ["", "x", "x2", "x'", "z", "z'"]) for (const b of ["", "y", "y2", "y'"]) out.push(`${a} ${b}`.trim());
  return out;
})();

// Optimal solution for a 2x2 scramble (any notation incl. L D B and rotations).
// Returns { rotation, moves: string[], length }: hold the cube per `rotation`, then do `moves`.
export function solve222Optimal(scramble) {
  const T = table();
  const st0 = applyMoves222(solved222(), scramble);
  let best = null;
  for (const rot of ORIENTS) {
    const s = rot ? applyMoves222(st0, rot) : st0;
    if (s.cp[6] !== 6 || s.co[6] !== 0) continue;
    let p = permIndex(s.cp), o = oriIndex(s.co);
    const moves = [];
    while (T.dist[p * T.NO + o] > 0) {
      const d = T.dist[p * T.NO + o];
      for (let k = 0; k < 9; k++) {
        const np = T.pMove[p * 9 + k], no = T.oMove[o * 9 + k];
        if (T.dist[np * T.NO + no] === d - 1) { moves.push(SEARCH[k]); p = np; o = no; break; }
      }
    }
    if (!best || moves.length < best.moves.length) best = { rotation: rot, moves };
  }
  return { ...best, length: best.moves.length };
}

// Distribution of optimal solution lengths over all positions (for the docs/page).
export function distribution222() {
  const T = table(), h = {};
  for (let i = 0; i < T.dist.length; i++) h[T.dist[i]] = (h[T.dist[i]] || 0) + 1;
  return h;
}

// Random-state 2x2 scramble (like WCA): pick any of the 3,674,160 positions uniformly,
// then give the reverse of its optimal solution. Uses R U F only, at most 11 moves.
export function randomScramble222(rand = Math.random) {
  const T = table();
  let p, o;
  do { p = Math.floor(rand() * 5040); o = Math.floor(rand() * 729); } while (T.dist[p * T.NO + o] < 4); // skip trivially short ones
  const moves = [];
  while (T.dist[p * T.NO + o] > 0) {
    const d = T.dist[p * T.NO + o];
    for (let k = 0; k < 9; k++) { const np = T.pMove[p * 9 + k], no = T.oMove[o * 9 + k]; if (T.dist[np * T.NO + no] === d - 1) { moves.push(SEARCH[k]); p = np; o = no; break; } }
  }
  return moves.reverse().map((m) => (m.endsWith("2") ? m : m.endsWith("'") ? m[0] : m + "'")).join(" ");
}

// 25-move random-turn 3x3 scramble (no face twice in a row, no A B A on one axis).
export function randomScramble333(n = 25, rand = Math.random) {
  const faces = ["U", "D", "R", "L", "F", "B"], axis = { U: 0, D: 0, R: 1, L: 1, F: 2, B: 2 };
  const out = [];
  while (out.length < n) {
    const f = faces[Math.floor(rand() * 6)];
    const a = out[out.length - 1]?.[0], b = out[out.length - 2]?.[0];
    if (f === a || (a && b && axis[f] === axis[a] && axis[a] === axis[b])) continue;
    out.push(f + ["", "2", "'"][Math.floor(rand() * 3)]);
  }
  return out.join(" ");
}
