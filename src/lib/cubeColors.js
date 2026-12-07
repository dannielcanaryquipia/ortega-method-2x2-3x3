import { useSyncExternalStore } from "react";

export const DEFAULT_COLORS = { U: "#facc15", D: "#f4f4f2", F: "#22c55e", B: "#3b82f6", R: "#f97316", L: "#ef4444", X: "#7c8591" };
export const FACE_NAME = { U: "Yellow", D: "White", F: "Green", B: "Blue", R: "Orange", L: "Red" };
export const FACE_KEYS = ["U", "D", "F", "B", "R", "L"];

const KEY = "cube-colors-v1";
let colors = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_COLORS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_COLORS, ...parsed };
  } catch {
    return { ...DEFAULT_COLORS };
  }
}

function emit() { for (const l of listeners) l(); }

export function getCubeColors() { return colors; }

export function setCubeColor(face, value) {
  if (!(face in DEFAULT_COLORS)) return;
  colors = { ...colors, [face]: value };
  try { localStorage.setItem(KEY, JSON.stringify(colors)); } catch {}
  emit();
}

export function resetCubeColors() {
  colors = { ...DEFAULT_COLORS };
  try { localStorage.removeItem(KEY); } catch {}
  emit();
}

export function subscribeCubeColors(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useCubeColors() {
  return useSyncExternalStore(subscribeCubeColors, getCubeColors, getCubeColors);
}

// --- 3D sticker painting -------------------------------------------------------------
// cubing.js writes 3D sticker colours to the canvas as raw bytes, with no sRGB encode: a
// material holding (1, 0.6, 0) is drawn as #ff9900. Its own palette is authored for that,
// but three.js converts a hex to linear light on the way in, so setHex(#facc15) stores
// (0.955, 0.604, 0.008) and the canvas draws #f49a02 — orange, not yellow. That is why
// yellow and orange were indistinguishable. Writing the palette bytes straight into the
// working space (setRGB with "srgb-linear") puts the exact colour on screen.
const SRGB_SPACE = "srgb-linear";

// cubing.js `axesInfo` in axis order U, L, F, R, B, D: [face, regular, dim]. Its materials
// hold these as plain sRGB bytes (checked against the live materials), so detection below
// compares bytes. Dim and hint variants are listed too, because masked views swap them in.
const CUBING_FACES = [
  ["U", 0xffffff, 0xdddddd],
  ["L", 0xff9900, 0x885500],
  ["F", 0x00ff00, 0x008800],
  ["R", 0xff0000, 0x660000],
  ["B", 0x2266ff, 0x113388],
  ["D", 0xffff00, 0x888800],
];

// Both players run a `z2` setup, so cubing's internal U face shows as our D and vice versa.
const CUBING_TO_APP = { U: "D", D: "U", F: "F", B: "B", R: "L", L: "R" };

const CUBING_STICKER = new Map();
for (const [face, regular, dim] of CUBING_FACES) {
  CUBING_STICKER.set(regular, { face, kind: "regular" });
  CUBING_STICKER.set(dim, { face, kind: "dim" });
}

const hexToInt = (s) => {
  const m = String(s ?? "").trim();
  if (m[0] !== "#") return null;
  const h = m.slice(1);
  if (h.length !== 3 && h.length !== 6) return null;
  const full = h.length === 3 ? h.split("").map((x) => x + x).join("") : h;
  const n = parseInt(full, 16);
  return Number.isFinite(n) ? n : null;
};

// Darken while keeping the hue, so dimmed (masked) stickers stay readable with custom colours.
const dimHex = (hex) =>
  ((Math.round(((hex >> 16) & 255) * 0.55) << 16) |
    (Math.round(((hex >> 8) & 255) * 0.55) << 8) |
    Math.round((hex & 255) * 0.55)) >>> 0;

const materialHex = (mat) => {
  const { r, g, b } = mat.color;
  return ((Math.round(r * 255) << 16) | (Math.round(g * 255) << 8) | Math.round(b * 255)) >>> 0;
};

/**
 * Paint every sticker material under a cubing.js 3D puzzle object with the app palette.
 *
 * The sticker materials are module-level in cubing.js and shared by every player on the
 * page, so the first caller to reach one tags it (face + kind) and every later caller
 * repaints from that tag. Returns how many materials it changed.
 */
export function applyCubeMaterialColors(obj, colors) {
  if (!obj || typeof obj.traverse !== "function" || !colors) return 0;
  let painted = 0;
  obj.traverse((node) => {
    const list = node.material ? (Array.isArray(node.material) ? node.material : [node.material]) : [];
    for (const mat of list) {
      if (!mat?.color || typeof mat.color.setRGB !== "function") continue;
      let face = mat.userData?.cubingFace;
      let kind = mat.userData?.cubingKind;
      if (!face || !kind) {
        const found = CUBING_STICKER.get(materialHex(mat));
        if (!found) continue; // cube body, ignored/invisible stickerings, mystery stickers
        face = found.face;
        kind = found.kind;
        mat.userData.cubingFace = face;
        mat.userData.cubingKind = kind;
      }
      const base = hexToInt(colors[CUBING_TO_APP[face]]);
      if (base == null) continue;
      const next = kind === "dim" ? dimHex(base) : base;
      // Compare against what we last wrote: mat.color.getHex() round-trips through three's
      // colour management and no longer matches these bytes.
      if (mat.userData.cubingPainted === next) continue;
      mat.color.setRGB(((next >> 16) & 255) / 255, ((next >> 8) & 255) / 255, (next & 255) / 255, SRGB_SPACE);
      // Tone mapping would undo the exact byte above; changing it needs a shader rebuild.
      if (mat.toneMapped) {
        mat.toneMapped = false;
        mat.needsUpdate = true;
      }
      mat.userData.cubingPainted = next;
      painted++;
    }
  });
  return painted;
}
