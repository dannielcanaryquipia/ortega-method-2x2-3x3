import { useEffect, useRef } from "react";
import { TwistyPlayer } from "cubing/twisty";
import { useCubeColors, applyCubeMaterialColors } from "../lib/cubeColors.js";

const SCRAMBLE_SETUP = "z2 F R U' R' F R U' R' F R U' R' F R U' R'";
const SOLVE_ALG = "R U R' F' R U R' F' R U R' F' R U R' F'";

export default function BootLoader({ onDone }) {
  const host = useRef(null);
  const doneRef = useRef(false);
  const colors = useCubeColors();
  const colorsRef = useRef(colors);
  colorsRef.current = colors;

  useEffect(() => {
    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      onDone?.();
    };

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      const id = setTimeout(finish, 150);
      return () => clearTimeout(id);
    }

    const p = new TwistyPlayer({
      puzzle: "3x3x3",
      alg: SOLVE_ALG,
      experimentalSetupAlg: SCRAMBLE_SETUP,
      experimentalSetupAnchor: "start",
      background: "none",
      controlPanel: "none",
      hintFacelets: "none",
      tempoScale: 10,
      viewerLink: "none",
    });
    p.style.width = "100%";
    p.style.height = "100%";

    // Apply custom/default cube colors to 3D materials
    const applyColors = async (c) => {
      try {
        if (typeof p.experimentalCurrentThreeJSPuzzleObject !== "function") return;
        const obj = await p.experimentalCurrentThreeJSPuzzleObject();
        applyCubeMaterialColors(obj, c);
      } catch {}
    };

    host.current.appendChild(p);
    const applyWithRetry = async () => {
      for (let i = 0; i < 8; i++) {
        await applyColors(colorsRef.current);
        await new Promise((r) => setTimeout(r, 120));
      }
    };
    void applyWithRetry();

    const model = p.experimentalModel;
    const onTime = (info) => { if (info.atEnd) setTimeout(finish, 250); };
    model.detailedTimelineInfo.addFreshListener(onTime);

    const startTimer = setTimeout(() => p.play(), 100);
    const fallback = setTimeout(finish, 5000);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(fallback);
      model.detailedTimelineInfo.removeFreshListener(onTime);
      p.remove();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "var(--bg, #f5f3ee)", fontFamily: "Rubik,system-ui,-apple-system,Segoe UI,Roboto,sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }} role="status" aria-label="Loading">
        <div ref={host} style={{ width: 180, height: 180 }} />
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--muted, #646b75)", letterSpacing: ".01em" }}>Solving…</span>
      </div>
    </div>
  );
}
