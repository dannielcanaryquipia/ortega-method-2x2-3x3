// 2x2 Ortega method: first face (intuitive), OLL (7 cases), PBL (5 cases).
// Every alg here passes scripts/verify-ortega.mjs on the site's sticker simulator
// (corners of the 3x3 model = a 2x2). Orientation matches the rest of the site:
// white face on the bottom, yellow on top, green in front.

const oll = (id, name, group, alg, recog) => ({ id: `ortega-oll-${id}`, name, group, alg, recog });
const pbl = (id, name, group, alg, recog) => ({ id: `ortega-pbl-${id}`, name, group, alg, recog });

export const ORTEGA_OLL = [
  oll("sune", "Sune", "1 corner oriented", "R U R' U R U2 R'", "One corner shows yellow on top."),
  oll("antisune", "Antisune", "1 corner oriented", "R U2 R' U' R U' R'", "One corner shows yellow on top — mirror of Sune."),
  oll("h", "H", "0 corners oriented", "R2 U2 R U2 R2", "No yellow on top; two pairs of yellow stickers face left and right."),
  oll("pi", "Pi", "0 corners oriented", "F R U R' U' R U R' U' F'", "No yellow on top; one pair faces left, the other two face front and back."),
  oll("u", "U", "2 corners oriented", "F R U R' U' F'", "Two adjacent corners show yellow on top; the other two face the same way."),
  oll("t", "T", "2 corners oriented", "R U R' U' R' F R F'", "Two adjacent corners show yellow on top; the other two face opposite ways."),
  oll("l", "L", "2 corners oriented", "F R' F' R U R U' R'", "Two diagonal corners show yellow on top."),
];

// PBL = permute both layers. "Adjacent" = one side shows matching colours (headlights);
// "Diagonal" = no side matches. Cases with only the bottom wrong: flip with z2 first.
export const ORTEGA_PBL = [
  pbl("adj-top", "Adjacent swap (top)", "Top layer only", "R U2 R' U' R U2 L' U R' U' L", "Top: headlights on one side. Bottom: solved."),
  pbl("diag-top", "Diagonal swap (top)", "Top layer only", "F R U' R' U' R U R' F' R U R' U' R' F R F'", "Top: no headlights. Bottom: solved."),
  pbl("adj-adj", "Double adjacent", "Both layers", "R2 U' B2 U2 R2 U' R2", "Headlights on both layers."),
  pbl("diag-diag", "Double diagonal", "Both layers", "R2 F2 R2", "No headlights on either layer."),
  pbl("adj-diag", "Adjacent / diagonal", "Both layers", "R U' R F2 R' U R'", "Top: headlights. Bottom: no headlights."),
];

export const ORTEGA_STEPS = [
  { n: 1, title: "First face", sub: "Make the white face", body: "Solve the white face only — the side colours do not have to match. Plan it in inspection; most first faces take 4–6 moves." },
  { n: 2, title: "OLL", sub: "Orient the top", body: "Make the top face yellow with one of 7 algorithms. Count the yellow stickers on top to find the group." },
  { n: 3, title: "PBL", sub: "Permute both layers", body: "Check each layer for headlights, then solve both layers with one of 5 algorithms. Finish with a U or D turn." },
];
