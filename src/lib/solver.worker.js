// Runs the solvers off the main thread so the page never freezes.
// in:  { id, type: "preload" | "scramble" | "222" | "222paint" | "333", scramble | paint }
//      "scramble" takes "222" | "333"; "222paint" takes color[slot] face letters from the net editor.
// out: { id, ok, result | error }
import { solved, applyAlg, parseAlg, invertMoves, movesToString } from "./cube.js";
import { solve2x2Ortega, solve3x3CornersFirst, preloadL6E } from "./cfSolve.js";
import { solve222Optimal, preload222, randomScramble222, randomScramble333 } from "./solve222.js";
import { locFromPaint } from "./paint222.js";

self.onmessage = (e) => {
  const { id, type, scramble, paint } = e.data;
  try {
    if (type === "preload") { preload222(); preloadL6E(); self.postMessage({ id, ok: true }); return; }
    if (type === "scramble") { self.postMessage({ id, ok: true, result: scramble === "222" ? randomScramble222() : randomScramble333() }); return; }
    const t0 = performance.now();
    if (type === "222paint") {
      // A painted 2x2: solve it first, then read that solution backwards as the scramble that
      // reaches the painted position, so the 3D player starts from exactly what was painted.
      const painted = locFromPaint(paint);
      const ortega = solve2x2Ortega(painted);
      const setup = movesToString(invertMoves(parseAlg(ortega.alg)));
      const optimal = solve222Optimal(setup);
      self.postMessage({ id, ok: true, result: { setup, ortega, optimal, ms: Math.round(performance.now() - t0) } });
      return;
    }
    const loc = applyAlg(solved(), scramble);
    if (type === "222") {
      const ortega = solve2x2Ortega(loc);
      const optimal = solve222Optimal(scramble);
      self.postMessage({ id, ok: true, result: { setup: scramble, ortega, optimal, ms: Math.round(performance.now() - t0) } });
    } else {
      const method = solve3x3CornersFirst(loc);
      self.postMessage({ id, ok: true, result: { method, ms: Math.round(performance.now() - t0) } });
    }
  } catch (err) {
    self.postMessage({ id, ok: false, error: String(err && err.message ? err.message : err) });
  }
};
