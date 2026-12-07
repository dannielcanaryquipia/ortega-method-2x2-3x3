// Stress-tests the Solve page's solvers on random scrambles, checking every solution with the
// simulator independently of the solvers' own checks.
// Usage: npm run verify:solver [-- N]   (default 20 per puzzle)
import { solved, applyAlg, SLOTS } from "../src/lib/cube.js";
import { solve2x2Ortega, solve3x3CornersFirst } from "../src/lib/cfSolve.js";
import { solve222Optimal, randomScramble222, randomScramble333, distribution222 } from "../src/lib/solve222.js";

const N = Number(process.argv[2] || 20);
const ROTS = []; for (const a of ["", "x", "x2", "x'", "z", "z'"]) for (const b of ["", "y", "y2", "y'"]) ROTS.push(`${a} ${b}`.trim());
const corners = SLOTS.map((_, i) => i).filter((i) => SLOTS[i].p.every((v) => v !== 0));
const solvedUpToRotation = (l, only) => ROTS.some((r) => { const t = r ? applyAlg(l, r) : l; return (only || t.map((_, i) => i)).every((i) => t[i] === i); });

let bad = 0;
const fail = (m) => { bad++; console.log("FAIL", m); };

const KNOWN = { 0: 1, 1: 9, 2: 54, 3: 321, 4: 1847, 5: 9992, 6: 50136, 7: 227536, 8: 870072, 9: 1887748, 10: 623800, 11: 2644 };
const d = distribution222();
if (!Object.entries(KNOWN).every(([k, v]) => d[k] === v)) fail("2x2 optimal table does not match the published distribution");

const sum = { ortega: 0, optimal: 0, cf: 0 };
let worst = 0;
for (let i = 0; i < N; i++) {
  const s2 = randomScramble222();
  const o = solve2x2Ortega(applyAlg(solved(), s2));
  if (!solvedUpToRotation(applyAlg(solved(), `${s2} ${o.alg}`), corners)) fail(`2x2 Ortega: ${s2}`);
  const opt = solve222Optimal(s2);
  if (!solvedUpToRotation(applyAlg(solved(), [s2, opt.rotation, ...opt.moves].join(" ")), corners)) fail(`2x2 optimal: ${s2}`);
  if (opt.length > 11) fail(`2x2 optimal longer than 11: ${s2}`);
  sum.ortega += o.moveCount; sum.optimal += opt.length;

  const s3 = randomScramble333();
  const t = Date.now();
  const r = solve3x3CornersFirst(applyAlg(solved(), s3));
  worst = Math.max(worst, Date.now() - t);
  if (!solvedUpToRotation(applyAlg(solved(), `${s3} ${r.alg}`))) fail(`3x3: ${s3}`);
  sum.cf += r.moveCount;
}
console.log(`${N} scrambles each · 2x2 Ortega avg ${(sum.ortega / N).toFixed(1)} · 2x2 optimal avg ${(sum.optimal / N).toFixed(1)} · 3x3 corners-first avg ${(sum.cf / N).toFixed(1)} moves (slowest ${worst} ms) · problems: ${bad}`);
process.exit(bad ? 1 : 0);
