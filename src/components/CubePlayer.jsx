import { useEffect, useRef, useState, useCallback } from "react";
import { TwistyPlayer } from "cubing/twisty";
import { VStack } from "@astryxdesign/core/Stack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Icon } from "@astryxdesign/core/Icon";
import { SkipBack, CaretLeft, CaretRight, Play, Pause } from "@phosphor-icons/react";
import { parseAlg, moveToString } from "../lib/cube.js";
import { useCubeColors, applyCubeMaterialColors } from "../lib/cubeColors.js";
import Hands from "./Hands.jsx";

const SPEEDS = [0.5, 1, 2, 3, 5, 10];

const MASKS = {
  F2L: "EDGES:----DDDD----,CORNERS:----DDDD,CENTERS:------",
  OLL: "EDGES:DDDDOOOODDDD,CORNERS:DDDDOOOO,CENTERS:DDDDD-",
  PLL: "EDGES:DDDD----DDDD,CORNERS:DDDD----,CENTERS:DDDDD-",
  CORNERS: "EDGES:IIIIIIIIIIII,CORNERS:--------,CENTERS:------",
  // Corners-first phase 2 (used with setup "z": white left, yellow right, green front).
  // cubing.js piece order — EDGES: UF UR UB UL DF DR DB DL FR FL BR BL · CENTERS: U L F R B D.
  // Highlight only the edge being inserted (cubing UR → shown top-left, cubing DR → top-right),
  // dim the solved corners/white/yellow pieces, grey out the middle-slice edges.
  CF_INSERT_LEFT: "EDGES:D-DDDDDDIIII,CORNERS:DDDDDDDD,CENTERS:------",
  CF_INSERT_RIGHT: "EDGES:DDDDD-DDIIII,CORNERS:DDDDDDDD,CENTERS:------",
  // Corners-first phases 3–4 (setup "z"): middle slice bright (cubing FR FL BR BL), rest dimmed.
  CF_MIDDLE: "EDGES:DDDDDDDD----,CORNERS:DDDDDDDD,CENTERS:------",
};

const LONGITUDE = { FR: 31, FL: -31, BR: 149, BL: -149 };

export default function CubePlayer({ alg, puzzle = "3x3x3", stickering = "full", anchor = "end", autoLoop = false, compact = false, slot, setup = "", showFingers = false, phases = null }) {
  const host = useRef(null);
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [elapsedMs, setElapsedMs] = useState(0);
  const timerRef = useRef({ running: false, startedAt: 0, base: 0, raf: 0 });
  const moves = parseAlg(alg).map(moveToString);
  const cubeColors = useCubeColors();

  const stopTimer = useCallback(() => {
    const t = timerRef.current;
    if (t.running) {
      t.base += performance.now() - t.startedAt;
      t.running = false;
    }
    if (t.raf) { cancelAnimationFrame(t.raf); t.raf = 0; }
    setElapsedMs(t.base);
  }, []);

  const tickTimerRef = useRef(() => {});
  tickTimerRef.current = () => {
    const t = timerRef.current;
    if (!t.running) return;
    setElapsedMs(t.base + (performance.now() - t.startedAt));
    t.raf = requestAnimationFrame(tickTimerRef.current);
  };

  const startTimer = useCallback(() => {
    const t = timerRef.current;
    if (t.running) return;
    t.running = true;
    t.startedAt = performance.now();
    if (t.raf) cancelAnimationFrame(t.raf);
    t.raf = requestAnimationFrame(tickTimerRef.current);
  }, []);

  const resetTimer = useCallback(() => {
    const t = timerRef.current;
    t.running = false;
    t.startedAt = 0;
    t.base = 0;
    if (t.raf) { cancelAnimationFrame(t.raf); t.raf = 0; }
    setElapsedMs((prev) => (prev === 0 ? prev : 0));
  }, []);

  let phaseLabel = null;
  if (phases && phases.length) {
    let acc = 0;
    for (const p of phases) { acc += p.len; if (index < acc) { phaseLabel = p.label; break; } }
    if (!phaseLabel) phaseLabel = phases[phases.length - 1].label;
  }

  const applyCubeColors = useCallback((p, c) => {
    if (!p) return;
    const map = { U: c.U, D: c.D, F: c.F, B: c.B, L: c.L, R: c.R };
    for (const [face, val] of Object.entries(map)) {
      const k = face.toLowerCase();
      p.style.setProperty(`--color-${k}`, val);
      p.style.setProperty(`--${k}-color`, val);
    }
    // 3D stickers: the shared helper writes the exact palette bytes (see lib/cubeColors.js).
    const applyToObject = (obj) => applyCubeMaterialColors(obj, c);
    const tryApply3D = async () => {
      if (typeof p.experimentalCurrentThreeJSPuzzleObject !== "function") return;
      for (let i = 0; i < 8; i++) {
        try {
          const obj = await p.experimentalCurrentThreeJSPuzzleObject();
          applyToObject(obj);
        } catch {}
        await new Promise((r) => setTimeout(r, 120));
      }
    };
    void tryApply3D();
  }, []);

  useEffect(() => { applyCubeColors(player.current, cubeColors); }, [cubeColors, applyCubeColors]);

  useEffect(() => {
    const p = new TwistyPlayer({
      puzzle,
      alg,
      experimentalSetupAlg: setup ? `z2 ${setup}` : "z2",
      experimentalSetupAnchor: anchor,
      ...(puzzle === "2x2x2" && stickering !== "full" ? {} : (MASKS[stickering] ? { experimentalStickeringMaskOrbits: MASKS[stickering] } : {})),
      background: "none",
      controlPanel: "none",
      hintFacelets: "none",
      tempoScale: speed,
      viewerLink: "none",
      ...(slot && slot !== "FR" ? { cameraLongitude: LONGITUDE[slot] } : {}),
    });
    p.style.width = "100%";
    p.style.height = "100%";
    applyCubeColors(p, cubeColors);
    host.current.appendChild(p);
    player.current = p;
    resetTimer();
    const model = p.experimentalModel;
    const onTime = async (info) => {
      const indexer = await model.indexer.get();
      const n = indexer.numAnimatedLeaves();
      let done = 0;
      while (done < n && indexer.indexToMoveStartTimestamp(done) + indexer.moveDuration(done) <= info.timestamp) done++;
      setIndex(info.atEnd ? n : done);
      if (info.atEnd) stopTimer();
    };
    const onPlay = (info) => {
      setPlaying(info.playing);
      if (info.playing) startTimer();
      else stopTimer();
    };
    model.detailedTimelineInfo.addFreshListener(onTime);
    model.playingInfo.addFreshListener(onPlay);
    let loopTimer;
    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (autoLoop && !prefersReducedMotion) {
      const onEnd = (info) => {
        if (info.atEnd) { clearTimeout(loopTimer); loopTimer = setTimeout(() => { p.jumpToStart(); p.play(); }, 900); }
      };
      model.detailedTimelineInfo.addFreshListener(onEnd);
      setTimeout(() => p.play(), 400);
    }
    const timer = timerRef.current;
    return () => {
      clearTimeout(loopTimer);
      if (timer.raf) { cancelAnimationFrame(timer.raf); timer.raf = 0; }
      model.detailedTimelineInfo.removeFreshListener(onTime);
      model.playingInfo.removeFreshListener(onPlay);
      p.remove();
      player.current = null;
    };
  // oxlint-disable-next-line react-hooks/exhaustive-deps -- speed/cubeColors are synced by dedicated effects; recreating the player on them would break playback
  }, [alg, puzzle, stickering, anchor, autoLoop, slot, setup, resetTimer, startTimer, stopTimer, applyCubeColors]);

  useEffect(() => { if (player.current) player.current.tempoScale = speed; }, [speed]);

  const step = useCallback((dir) => {
    const p = player.current; if (!p) return;
    p.pause();
    p.controller.animationController.play({ direction: dir, untilBoundary: "move", autoSkipToOtherEndIfStartingAtBoundary: false });
  }, []);
  const jumpTo = useCallback(async (i) => {
    const p = player.current; if (!p) return;
    p.pause();
    const indexer = await p.experimentalModel.indexer.get();
    const n = indexer.numAnimatedLeaves();
    if (i <= 0) resetTimer();
    if (i >= n) { stopTimer(); p.jumpToEnd(); return; }
    p.experimentalModel.timestampRequest.set(indexer.indexToMoveStartTimestamp(i));
  }, [resetTimer, stopTimer]);
  const toggle = () => {
    const p = player.current; if (!p) return;
    if (!playing && index >= moves.length) { resetTimer(); p.jumpToStart(); }
    p.togglePlay();
  };

  useEffect(() => {
    if (compact) return;
    const onKey = (e) => {
      if (e.target.closest("input, textarea")) return;
      if (e.key === " ") { e.preventDefault(); toggle(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      else if (e.key === "Home") jumpTo(0);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <VStack className={`player ${compact ? "player--compact" : ""}`}>
      {phaseLabel && <VStack className="player__phase">{phaseLabel}</VStack>}
      <VStack className="player__stage" ref={host} />
      {!compact && (
        <ol className="moves" aria-label="Moves">
          {moves.map((m, i) => (
            <li key={i}>
              <button
                className={`move ${i < index ? "move--done" : ""} ${i === index && index < moves.length ? "move--next" : ""}`}
                onClick={() => jumpTo(i)} title={`Go to move ${i + 1}`}
              >{m}</button>
            </li>
          ))}
        </ol>
      )}
      <HStack gap={2} wrap="wrap" className="controls">
        <button className="ctl" onClick={() => jumpTo(0)} aria-label="Restart" title="Restart (Home)">
          <Icon icon={SkipBack} size="md" weight="fill" />
        </button>
        {!compact && <button className="ctl" onClick={() => step(-1)} aria-label="Previous move" title="Previous move (←)">
          <Icon icon={CaretLeft} size="md" weight="bold" />
        </button>}
        <button className="ctl ctl--main" onClick={toggle} aria-label={playing ? "Pause" : "Play"} title="Play / pause (space)">
          {playing ? <Icon icon={Pause} size="md" weight="fill" /> : <Icon icon={Play} size="md" weight="fill" />}
        </button>
        {!compact && <button className="ctl" onClick={() => step(1)} aria-label="Next move" title="Next move (→)">
          <Icon icon={CaretRight} size="md" weight="bold" />
        </button>}
        {!compact && (
          <HStack gap={1} className="speed" role="group" aria-label="Speed">
            {SPEEDS.map((s) => (
              <button key={s} className={`chip chip--sm ${s === speed ? "chip--on" : ""}`} onClick={() => setSpeed(s)}>{s}×</button>
            ))}
          </HStack>
        )}
        {!compact && <Text as="span" className="counter">{index} / {moves.length} · {(elapsedMs / 1000).toFixed(2)}s</Text>}
      </HStack>
      {showFingers && <Hands move={moves[index]} />}
    </VStack>
  );
}
