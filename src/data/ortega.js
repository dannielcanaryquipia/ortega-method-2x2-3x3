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
  {
    n: 1, title: "First face", sub: "Make the white face",
    body: "Build the white face on one side of the 2x2. Unlike a 3x3 cross, you’re solving four corner pieces — their white stickers must all face the same way, and the side colours don’t need to match yet. Most first faces take 4–6 moves and can be planned in inspection.",
    tips: [
      { t: "Hold white down", d: "Keep the white face on the bottom (D) so you can see the pieces you’re placing. This matches the rest of the site’s orientation." },
      { t: "Plan in inspection", d: "Look for an easy white corner to start with, then track where the other three need to go. A full first-face plan in inspection saves time." },
      { t: "No side matching yet", d: "Only the white face matters here. The side colours get fixed in PBL — don’t waste moves trying to permute them now." },
      { t: "Use simple inserts", d: "Bring a white corner above its spot in the top layer, then insert with R U R', R U' R', or similar short triggers." },
    ],
  },
  {
    n: 2, title: "OLL", sub: "Orient the top",
    body: "Orient the last layer: make the whole top face yellow. After the first face, there are only 7 possible OLL cases. Count how many yellow stickers are on top, then look at the side stickers to identify the exact case.",
    tips: [
      { t: "Count top yellows", d: "1 yellow on top = Sune/Antisune. 0 on top = H/Pi. 2 on top = U/T/L. This quickly narrows to a group." },
      { t: "Check the sides", d: "Side yellow stickers distinguish cases within a group (e.g. H vs Pi, U vs T vs L)." },
      { t: "Learn in groups", d: "Start with Sune and Antisune, then the 0-yellow pair, then the 2-yellow cases. The 7 algs are short and fast." },
    ],
  },
  {
    n: 3, title: "PBL", sub: "Permute both layers",
    body: "Permute both layers: solve the positions of the top and bottom corners in one algorithm. Look for headlights — two matching colours on one side — on the top and bottom layers, then pick the PBL case.",
    tips: [
      { t: "Find headlights", d: "Headlights = two adjacent corners on a layer show the same side colour. A layer with no headlights is a diagonal swap." },
      { t: "Check both layers", d: "Top and bottom can each be adjacent or diagonal. That gives 5 total cases: adj-top, diag-top, adj-adj, diag-diag, adj-diag." },
      { t: "AUF finish", d: "After PBL, do a U or D turn to align the solved cube with the centres/front colour." },
      { t: "After Ortega: CLL", d: "Once Ortega is automatic, CLL (42 algs) replaces OLL + PBL with one look. The same algorithms solve the corners phase of my 3x3 method." },
    ],
  },
];
