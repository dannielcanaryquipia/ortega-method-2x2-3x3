import CfExplorer from "./CfExplorer.jsx";
import { INSERTS, INSERT_GUIDE } from "../data/cfInserts.js";
import { traceInsert, describeStep } from "../lib/insertTrace.js";

const TABS = [{ id: "left", label: "White slot (left)" }, { id: "right", label: "Yellow slot (right)" }];
const cases = INSERTS.map((c) => ({ ...c, tab: c.side }));
const lines = (c) => traceInsert(c).map((s, i) => (i ? `${i}. ` : "") + describeStep(s, c.side));

// Phase 2: last white/yellow edge inserts.
export default function InsertExplorer() {
  return (
    <CfExplorer
      guide={INSERT_GUIDE}
      tabs={TABS}
      cases={cases}
      lines={lines}
      pickLabel={(t) => `Edge is at · ${t === "left" ? "white" : "yellow"} sticker faces`}
      stickering={(c) => (c.side === "left" ? "CF_INSERT_LEFT" : "CF_INSERT_RIGHT")}
      slot={(c) => (c.side === "left" ? "FL" : "FR")}
      watch="White left, yellow right, green front. The bright edge is the one going in; greyed pieces don't matter yet. The camera faces the side you're filling."
    />
  );
}
