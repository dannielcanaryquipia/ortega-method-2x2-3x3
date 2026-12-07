// Verifies the 2x2 Ortega data (and any 3x3 corners-first cases) on the site's
// sticker simulator. A 2x2 is modelled as the 8 corners of the 3x3 model.
// Run: node scripts/verify-ortega.mjs   (wired as `npm run verify:ortega`)
import { SLOTS, applyAlg, caseFromAlg, solved } from "../src/lib/cube.js";
import { ORTEGA_OLL, ORTEGA_PBL } from "../src/data/ortega.js";
import { MIDDLE_CASES } from "../src/data/cornersFirst.js";
import { INSERTS } from "../src/data/cfInserts.js";
import { H_PATTERNS } from "../src/data/cfMiddle.js";
import { EO_CASES } from "../src/data/cfEO.js";
import { flippedOf } from "../src/lib/cfTrace.js";

const isCorner = (i) => SLOTS[i].p.every((v) => v !== 0);
const corners = SLOTS.map((_, i) => i).filter(isCorner);
const ud = corners.filter((i) => SLOTS[i].n[1] !== 0); // white/yellow corner stickers
const oriented = (loc, layer) =>
  ud.filter((i) => layer == null || SLOTS[i].n[1] === layer).every((i) => SLOTS[loc[i]].n[1] === SLOTS[i].n[1]);
const cornersSolved = (loc) => corners.every((i) => loc[i] === i);
const AUF = ["", "U", "U2", "U'"], ADF = ["", "D", "D2", "D'"];
const yellowUp = (loc) => ud.filter((i) => SLOTS[i].n[1] === 1 && SLOTS[loc[i]].n[1] === 1).length;
const EXPECT_UP = { "1 corner oriented": 1, "0 corners oriented": 0, "2 corners oriented": 2 };

function layerType(loc, y) {
  const turns = y === 1 ? AUF : ADF;
  const layer = corners.filter((i) => SLOTS[i].p[1] === y && SLOTS[i].n[1] !== 0);
  for (const a of turns) if (layer.every((i) => applyAlg(loc, a)[i] === i)) return "solved";
  for (const a of turns) {
    const t = applyAlg(loc, a);
    const wrong = layer.filter((i) => SLOTS[t[i]].p.join() !== SLOTS[i].p.join()).map((i) => SLOTS[i].p);
    if (wrong.length === 2 && (wrong[0][0] === wrong[1][0] || wrong[0][2] === wrong[1][2])) return "adjacent";
  }
  return "diagonal";
}

let bad = 0;
const ids = new Set();
const fail = (msg) => { console.log("FAIL", msg); bad++; };

for (const c of [...ORTEGA_OLL, ...ORTEGA_PBL, ...MIDDLE_CASES, ...INSERTS, ...H_PATTERNS, ...EO_CASES]) {
  if (ids.has(c.id)) fail(`duplicate id ${c.id}`);
  ids.add(c.id);
}

for (const c of ORTEGA_OLL) {
  const st = caseFromAlg(c.alg);
  if (!oriented(st, -1)) fail(`${c.name}: case breaks the white face`);
  if (!oriented(applyAlg(st, c.alg))) fail(`${c.name}: does not orient both layers`);
  if (yellowUp(st) !== EXPECT_UP[c.group]) fail(`${c.name}: group "${c.group}" but case has ${yellowUp(st)} yellow-up corners`);
}

for (const c of ORTEGA_PBL) {
  const st = caseFromAlg(c.alg);
  if (!oriented(st)) fail(`${c.name}: case is not oriented`);
  if (!cornersSolved(applyAlg(st, c.alg))) fail(`${c.name}: does not solve the corners`);
  const top = layerType(st, 1), bottom = layerType(st, -1);
  const want = { "adj-top": ["adjacent", "solved"], "diag-top": ["diagonal", "solved"], "adj-adj": ["adjacent", "adjacent"], "diag-diag": ["diagonal", "diagonal"], "adj-diag": ["adjacent", "diagonal"] }[c.id.replace("ortega-pbl-", "")];
  if (want && (want[0] !== top || want[1] !== bottom)) fail(`${c.name}: expected top ${want[0]}/bottom ${want[1]}, got ${top}/${bottom}`);
}

// Corners-first middle cases must leave every corner where it is (net-zero rule).
for (const c of MIDDLE_CASES) {
  if (!c.alg) { fail(`${c.id}: empty alg`); continue; }
  if (!cornersSolved(applyAlg(solved(), c.alg))) fail(`${c.name || c.id}: moves corners — breaks the net-zero rule`);
}

// Corners-first phase 2 inserts (white layer = left/x=-1, yellow = right/x=+1, held sideways):
// the case may disturb only the target edge among corners + both side layers, and the alg
// must put every corner and side-layer sticker back.
const sideLayers = SLOTS.map((_, i) => i).filter((i) => isCorner(i) || SLOTS[i].p[0] !== 0);
for (const c of INSERTS) {
  const st = caseFromAlg(c.alg);
  const off = sideLayers.filter((i) => st[i] !== i);
  const tx = c.side === "left" ? -1 : 1;
  const onlyTarget = off.length === 2 && off.every((i) => SLOTS[i].p.join() === [tx, 1, 0].join());
  if (!onlyTarget) fail(`${c.id}: case should disturb only the ${c.side} top edge`);
  if (!sideLayers.every((i) => applyAlg(st, c.alg)[i] === i)) fail(`${c.id}: does not finish the side layers`);
}

// Corners-first phases 3–4: the case keeps corners + both side layers solved, its middle
// centres are lined up, and the algorithm solves the cube completely.
const sideAndCentres = sideLayers.concat(SLOTS.map((_, i) => i).filter((i) => SLOTS[i].p.filter((v) => v !== 0).length === 1));
const fullySolved = (l) => l.every((v, i) => v === i);
for (const c of [...H_PATTERNS, ...EO_CASES]) {
  const st = caseFromAlg(c.alg);
  if (!sideAndCentres.every((i) => st[i] === i)) fail(`${c.id}: case should only scramble the middle-slice edges`);
  if (!fullySolved(applyAlg(st, c.alg))) fail(`${c.id}: does not solve the cube`);
}
for (const c of H_PATTERNS) if (flippedOf(caseFromAlg(c.alg)).length) fail(`${c.id}: H pattern should have no flipped edges`);
for (const c of EO_CASES) {
  const f = flippedOf(caseFromAlg(c.alg));
  if (f.join() !== [...c.flipped].join()) fail(`${c.id}: declared flipped ${c.flipped} but simulator says ${f}`);
}

console.log(`${ORTEGA_OLL.length} OLL, ${ORTEGA_PBL.length} PBL, ${MIDDLE_CASES.length} middle cases, ${INSERTS.length} inserts, ${H_PATTERNS.length} H patterns, ${EO_CASES.length} EO cases checked, problems: ${bad}`);
process.exit(bad ? 1 : 0);
