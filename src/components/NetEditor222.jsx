import { VStack } from "@astryxdesign/core/Stack";
import { slotAt } from "../lib/cube.js";
import { useCubeColors } from "../lib/cubeColors.js";

// Unfolded 2x2 net. Four cells per face, none fixed — a 2x2 has no centres.
// Net layout:   U
//            L  F  R  B
//               D
const FACES = ["U", "L", "F", "R", "B", "D"];
const AXIS = { U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1], R: [1, 0, 0], L: [-1, 0, 0] };

// r, c in {0, 1}; the face is read from outside, like looking at the unfolded net.
function cell(face, r, c) {
  const x = c * 2 - 1, y = 1 - r * 2;
  const p = {
    F: [x, y, 1], U: [x, 1, -y], D: [x, -1, y],
    R: [1, y, -x], L: [-1, y, x], B: [-x, y, -1],
  }[face];
  return slotAt(p, AXIS[face]);
}

const GRID = Object.fromEntries(FACES.map((f) => [f, [0, 1].flatMap((r) => [0, 1].map((c) => ({ slot: cell(f, r, c), r, c })))]));

export default function NetEditor222({ color, onPaint }) {
  const COLORS = useCubeColors();
  return (
    <VStack className="net net--222" role="group" aria-label="2x2 cube net — click a sticker to paint it">
      {FACES.map((f) => (
        <VStack className={`net-face net-face--${f}`} key={f}>
          {GRID[f].map(({ slot, r, c }) => (
            <button
              key={slot}
              type="button"
              className="net-cell"
              style={{ background: COLORS[color[slot]] || "var(--surface-2)" }}
              onClick={() => onPaint(slot)}
              aria-label={`${f} face, row ${r + 1}, column ${c + 1}`}
            />
          ))}
        </VStack>
      ))}
    </VStack>
  );
}
