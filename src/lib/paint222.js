// Turns a painted 2x2 net into the site's 54-sticker position, so a hand-painted cube can go
// through the same solvers and the same 3D player. A 2x2 is the 8 corners of the 3x3 model;
// edges and centres stay solved (a 2x2 has none).
import { solved, slotAt } from "./cube.js";

export const CORNER_NAMES = ["URF", "UFL", "ULB", "UBR", "DFR", "DLF", "DBL", "DRB"];
// What each corner is called on screen, for the messages a painter actually sees.
const CORNER_LABEL = [
  "top-right-front", "top-left-front", "top-left-back", "top-right-back",
  "bottom-right-front", "bottom-left-front", "bottom-left-back", "bottom-right-back",
];
export const CORNER_POS = [[1, 1, 1], [-1, 1, 1], [-1, 1, -1], [1, 1, -1], [1, -1, 1], [-1, -1, 1], [-1, -1, -1], [1, -1, -1]];
// The three faces of each corner in twist order (0, 1, 2) reading clockwise from outside.
export const CORNER_FACES = [
  ["U", "R", "F"], ["U", "F", "L"], ["U", "L", "B"], ["U", "B", "R"],
  ["D", "F", "R"], ["D", "L", "F"], ["D", "B", "L"], ["D", "R", "B"],
];
export const NORMAL = { U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1], R: [1, 0, 0], L: [-1, 0, 0] };

// A corner is named by its three colours, so a painted corner says which piece it is.
const PIECE_OF_COLORS = new Map(CORNER_NAMES.map((_, i) => [CORNER_FACES[i].slice().sort().join(""), i]));

export const sticker = (pos, face) => slotAt(pos, NORMAL[face]);

// color[slot] = the face colour painted on that sticker. Throws when the painting can't be a cube.
export function locFromPaint(color) {
  const loc = Int16Array.from(solved());
  const used = new Array(8).fill(false);
  let twist = 0;
  for (let i = 0; i < 8; i++) {
    const pos = CORNER_POS[i], faces = CORNER_FACES[i];
    const shows = faces.map((f) => color[sticker(pos, f)]);
    if (new Set(shows).size !== 3) throw new Error(`the ${CORNER_LABEL[i]} corner shows the same colour twice — a corner has three different colours`);
    const piece = PIECE_OF_COLORS.get(shows.slice().sort().join(""));
    if (piece === undefined) throw new Error(`the ${CORNER_LABEL[i]} corner has three colours that never meet on a 2x2`);
    if (used[piece]) throw new Error(`two corners are painted as the same piece (${CORNER_LABEL[piece]})`);
    used[piece] = true;
    // Which of the three faces holds this piece's white (or yellow) sticker says its twist.
    const upDown = CORNER_POS[piece][1] === 1 ? "U" : "D";
    twist += faces.indexOf(faces.find((f) => color[sticker(pos, f)] === upDown));
    // Every sticker goes to the slot that shows its own colour.
    for (const f of faces) {
      const home = sticker(CORNER_POS[piece], color[sticker(pos, f)]);
      loc[home] = sticker(pos, f);
    }
  }
  if (twist % 3 !== 0) throw new Error("one corner is twisted the wrong way — turn a single corner in the painting and try again");
  return loc;
}
