import CfExplorer from "./CfExplorer.jsx";
import { EO_CASES, EO_GUIDE } from "../data/cfEO.js";
import { traceEO } from "../lib/cfTrace.js";

const TABS = [{ id: "Diagonal", label: "Diagonal pairs" }, { id: "Same side", label: "Same-side pairs" }];
const cases = EO_CASES.map((c) => ({ ...c, tab: c.group }));

// Phase 3: flipped middle edges, fixed while the white and yellow layers stay solved.
export default function EOExplorer() {
  return (
    <CfExplorer
      guide={EO_GUIDE}
      tabs={TABS}
      cases={cases}
      lines={traceEO}
      extra={(c) => `Flipped: ${c.flipped.join(" and ")}. The diagonal pairs are the shortest (9 moves).`}
      stickering={() => "CF_MIDDLE"}
      watch="White left, yellow right, green front. Watch the red/orange stickers on the bright middle edges: at the end they all face up or down."
    />
  );
}
