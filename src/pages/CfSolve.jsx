import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { VStack } from "@astryxdesign/core/Stack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Text } from "@astryxdesign/core/Text";
import { Heading } from "@astryxdesign/core/Heading";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Icon } from "@astryxdesign/core/Icon";
import { Cube, Shuffle, CaretRight, ArrowCounterClockwise } from "@phosphor-icons/react";
import { parseAlg, movesToString, solved, applyAlg, faceOfSlot, SLOTS } from "../lib/cube.js";
import { useCubeColors, FACE_NAME } from "../lib/cubeColors.js";
import NetEditor222 from "../components/NetEditor222.jsx";
import CubeColorSettings from "../components/CubeColorSettings.jsx";
import CubePlayer from "../components/CubePlayer.jsx";

const PUZZLES = [
  { id: "222", label: "2x2 · Ortega", puzzle: "2x2x2" },
  { id: "333", label: "3x3 · Corners-first", puzzle: "3x3x3" },
];

const PAINTS = ["U", "F", "R", "B", "L", "D"];

const INFO = {
  "First face": "Make the white face on the bottom.",
  OLL: "Orient the top — the whole top face yellow.",
  PBL: "Permute both layers in one algorithm.",
  "Turn the cube": "z: white goes to the left, yellow to the right, green stays in front.",
  "U/D edges": "Place a white or yellow edge without moving the corners (slice moves; x tilts the cube).",
  "Edge orientation": "Roux step: flip the bad edges while the last two side edges are still free.",
  "Middle slices": "Roux finish: place UL and UR, then the H pattern (M and U2 only).",
};

// A sticker's colour is the face it belongs to, so a painted net is just "which face is where".
const paintOf = (loc) => { const f = new Array(loc.length); loc.forEach((slot, id) => { f[slot] = faceOfSlot(id); }); return f; };
const SOLVED_PAINT = () => SLOTS.map((_, i) => faceOfSlot(i));

// one shared worker for the page
let worker = null, seq = 0;
const pending = new Map();
function ask(msg) {
  if (!worker) {
    worker = new Worker(new URL("../lib/solver.worker.js", import.meta.url), { type: "module" });
    worker.onmessage = (e) => { const p = pending.get(e.data.id); if (p) { pending.delete(e.data.id); p(e.data); } };
  }
  return new Promise((res) => { const id = ++seq; pending.set(id, res); worker.postMessage({ id, ...msg }); });
}

function Stages({ stages }) {
  return (
    <ol className="stages">
      {stages.map((s, i) => (
        <li key={i} className="stage">
          <HStack gap={2} hAlign="between" className="stage__head">
            <Text as="span" className="stage__name">{s.phase === s.stage ? s.stage : `${s.phase} · ${s.stage}`}</Text>
            {s.caseId
              ? <Link to={s.caseId.startsWith("cf-h-") ? "/cf/middle" : `/case/${s.caseId}`} className="stage__case">{s.caseName}<Icon icon={CaretRight} size="sm" aria-hidden="true" /></Link>
              : s.caseName && <Text as="span" className="stage__case stage__case--muted">{s.caseName}</Text>}
          </HStack>
          {INFO[s.phase] && <p className="stage__desc">{INFO[s.phase]}</p>}
          <HStack gap={1} wrap="wrap" className="stage__moves">
            {s.moves.length ? s.moves.map((m, j) => <Text as="span" key={j} className="stage__move">{m}</Text>) : <Text as="span" color="secondary">skip</Text>}
            <Text as="span" type="supporting" color="secondary">{s.count} move{s.count === 1 ? "" : "s"}</Text>
          </HStack>
        </li>
      ))}
    </ol>
  );
}

export default function CfSolve() {
  const [kind, setKind] = useState("333");
  const [scramble, setScramble] = useState("");
  const [typed, setTyped] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [view, setView] = useState("method"); // 2x2: "method" | "optimal"
  const [color, setColor] = useState(SOLVED_PAINT);
  const [paint, setPaint] = useState("U");
  const COLORS = useCubeColors();
  const ready = useRef(false);

  useEffect(() => { ask({ type: "preload" }).then(() => { ready.current = true; }); }, []);

  const pick = (k) => { setKind(k); setScramble(""); setResult(null); setErr(""); };
  const randomize = async () => {
    if (busy) return;
    setBusy(true); setErr(""); setResult(null); setScramble("");
    const r = await ask({ type: "scramble", scramble: kind });
    setBusy(false);
    if (!r.ok) { setErr("Couldn't make a scramble: " + r.error); return; }
    setScramble(r.result);
    if (kind === "222") setColor(paintOf(applyAlg(solved(), r.result)));
  };
  const apply = () => {
    const moves = parseAlg(typed);
    if (!moves.length) { setErr("Enter moves like R U R' U2 F"); return; }
    setErr(""); setResult(null);
    const alg = movesToString(moves);
    setScramble(alg);
    if (kind === "222") setColor(paintOf(applyAlg(solved(), alg)));
  };
  const onPaint = (slot) => {
    setResult(null); setErr(""); setScramble("");
    setColor((c) => c.map((v, i) => (i === slot ? paint : v)));
  };
  const reset = () => { setColor(SOLVED_PAINT()); setScramble(""); setTyped(""); setResult(null); setErr(""); };
  const solve = async () => {
    if (kind === "333" && !scramble) { setErr("Make or type a scramble first."); return; }
    setBusy(true); setResult(null); setErr("");
    const r = kind === "222" ? await ask({ type: "222paint", paint: color }) : await ask({ type: "333", scramble });
    setBusy(false);
    if (!r.ok) { setErr("Couldn't solve that cube: " + r.error); return; }
    setResult(r.result);
  };

  const puzzle = PUZZLES.find((p) => p.id === kind).puzzle;
  const shown = result && (kind === "333" ? result.method
    : view === "method" ? result.ortega
    : { stages: [{ phase: "Optimal", stage: "Fewest moves", alg: [result.optimal.rotation, ...result.optimal.moves].filter(Boolean).join(" "), moves: [result.optimal.rotation, ...result.optimal.moves].filter(Boolean).flatMap((t) => t.split(" ")), count: result.optimal.length, caseName: result.optimal.rotation ? `hold: ${result.optimal.rotation}` : "" }], alg: [result.optimal.rotation, ...result.optimal.moves].filter(Boolean).join(" "), moveCount: result.optimal.length });
  const setup = kind === "222" ? result?.setup || "" : scramble;

  return (
    <VStack>
      <Heading level={1}>Solve <Text as="span" color="secondary">Any scramble, solved my way</Text></Heading>
      <Text type="body" color="secondary">Pick the puzzle, then paint the cube or make a scramble (hold white on the bottom, green in front) and get a step-by-step solution with a 3D replay. Every solution is checked to finish the cube.</Text>

      <HStack gap={2} wrap="wrap" className="chips--scroll">
        {PUZZLES.map((p) => <Button key={p.id} label={p.label} variant={kind === p.id ? "primary" : "secondary"} size="sm" onClick={() => pick(p.id)} />)}
      </HStack>

      <Grid columns={{ minWidth: 340, max: 2 }} gap={3} className={`solve-bento bento-list ${result ? "solve-bento--result" : ""}`}>
        <VStack gap={2} className="bento-cell solve__editor">
          <Text weight="bold">{kind === "222" ? "Cube editor" : "Scramble"}</Text>
          {kind === "222" && (
            <>
              <HStack gap={2} wrap="wrap" className="palette" role="group" aria-label="Pick a colour">
                {PAINTS.map((f) => (
                  <button key={f} className={`swatch ${paint === f ? "swatch--on" : ""}`} onClick={() => setPaint(f)}
                    style={{ background: COLORS[f] }} aria-label={FACE_NAME[f]} title={FACE_NAME[f]} />
                ))}
              </HStack>
              <NetEditor222 color={color} onPaint={onPaint} />
            </>
          )}
          <HStack gap={2} wrap="wrap" className="solve__actions">
            <Button label={busy ? "Solving…" : "Solve"} variant="primary" icon={<Icon icon={Cube} size="sm" weight="fill" />} isDisabled={busy || (kind === "333" && !scramble)} onClick={solve} />
            <Button label={kind === "222" ? "Scramble" : "Random scramble"} variant="secondary" size="sm" isDisabled={busy} icon={<Icon icon={Shuffle} size="sm" />} onClick={randomize} />
            {kind === "222" && <Button label="Reset" variant="secondary" size="sm" icon={<Icon icon={ArrowCounterClockwise} size="sm" />} onClick={reset} />}
          </HStack>
          {scramble && <p className="scramble-line"><Text as="span">Scramble</Text> <code className="mono">{scramble}</code></p>}
          <form className="try" onSubmit={(e) => { e.preventDefault(); apply(); }}>
            <TextInput label="Or type a scramble in notation" value={typed} onChange={(v) => setTyped(v)} onEnter={apply} placeholder={kind === "222" ? "R U2 F' R2 U …" : "R U R' U' F2 L D2 …"} width="100%" />
            <HStack gap={2}><Button label={kind === "222" ? "Paint it" : "Use this scramble"} variant="primary" size="sm" onClick={apply} /></HStack>
          </form>
          {kind === "222" && <VStack className="editor-colors"><CubeColorSettings /></VStack>}
          {err && <Text as="span" className="note note--warn">{err}</Text>}
          {kind === "333" && scramble && !result && (
            <VStack gap={1}>
              <Text weight="bold">Scrambled cube</Text>
              <CubePlayer key={kind + scramble} alg="" setup={scramble} puzzle={puzzle} anchor="start" compact />
            </VStack>
          )}
        </VStack>

        {!result && (
          <VStack gap={2} className="bento-cell solve__hint">
            <Text weight="bold">How it solves</Text>
            {kind === "222" ? (
              <>
                <Text type="body">Two answers for every 2x2 position:</Text>
                <Text type="body" color="secondary"><b>Ortega</b> — first face, then one of the 7 OLL and 5 PBL algorithms on this site.</Text>
                <Text type="body" color="secondary"><b>Optimal</b> — the fewest moves possible. All 3,674,160 positions are mapped; none needs more than 11 moves.</Text>
                <Text type="supporting" color="secondary">Paint the net to match the cube in your hands, or press Scramble for a random position.</Text>
              </>
            ) : (
              <>
                <Text type="body">My corners-first method, with the Roux ending:</Text>
                <Text type="body" color="secondary"><b>1. Corners</b> — Ortega: first face, OLL, PBL.</Text>
                <Text type="body" color="secondary"><b>2. U/D edges</b> — z to hold white left / yellow right, then six white/yellow edges with slice moves (shortest insert each time).</Text>
                <Text type="body" color="secondary"><b>3. Edge orientation (Roux)</b> — flip bad edges while the last two side edges are still free.</Text>
                <Text type="body" color="secondary"><b>4. Middle slices (Roux)</b> — UL/UR, then the H pattern.</Text>
                <Text type="supporting" color="secondary">Why Roux's order: over all 46,080 last-six-edge positions it averages 15.6 moves vs 17.3 when the side edges are finished first.</Text>
              </>
            )}
          </VStack>
        )}

        {result && shown && (
          <VStack gap={2} className="bento-cell cfsolve__panel">
            <HStack gap={2} wrap="wrap" hAlign="between" vAlign="center">
              <Text weight="bold">Solution</Text>
              <Text as="span" className="solve__summary"><b>{shown.moveCount}</b> moves · {shown.stages.length} steps · {result.ms} ms</Text>
            </HStack>
            {kind === "222" && (
              <HStack gap={2} wrap="wrap">
                <Button label={`Ortega (${result.ortega.moveCount})`} variant={view === "method" ? "primary" : "secondary"} size="sm" onClick={() => setView("method")} />
                <Button label={`Optimal (${result.optimal.length})`} variant={view === "optimal" ? "primary" : "secondary"} size="sm" onClick={() => setView("optimal")} />
              </HStack>
            )}
            <VStack className="solve__player">
              <CubePlayer key={kind + view + shown.alg + setup} alg={shown.alg} setup={setup} puzzle={puzzle} anchor="start" showFingers
                phases={shown.stages.map((s) => ({ label: s.phase === s.stage ? s.stage : `${s.phase} · ${s.stage}`, len: s.moves.length }))} />
            </VStack>
          </VStack>
        )}

        {result && shown && (
          <GridSpan columns="full">
            <VStack gap={2} className="solve__stages-wrap">
              <Text weight="bold">Steps</Text>
              <Stages stages={shown.stages} />
            </VStack>
          </GridSpan>
        )}
      </Grid>
    </VStack>
  );
}
