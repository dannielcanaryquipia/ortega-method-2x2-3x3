import CfExplorer from "./CfExplorer.jsx";
import { H_PATTERNS, H_GUIDE } from "../data/cfMiddle.js";
import { traceMiddle } from "../lib/cfTrace.js";

const TABS = [{ id: "Swaps", label: "Swaps (no edge home)" }, { id: "3-cycles", label: "3-cycles (one edge home)" }];
const cases = H_PATTERNS.map((c) => ({ ...c, tab: c.group }));

// Phase 4: the H phase — middle-slice edges with white left, yellow right.
export default function MiddleExplorer() {
  return (
    <CfExplorer
      guide={H_GUIDE}
      tabs={TABS}
      cases={cases}
      lines={traceMiddle}
      extra={(c) => c.recog}
      stickering={() => "CF_MIDDLE"}
      watch="White left, yellow right, green front. The bright pieces are the middle slice; everything else is already solved and dimmed."
    />
  );
}
