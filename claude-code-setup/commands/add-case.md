---
description: Add an algorithm case I give you (Ortega, CLL or my middle-slice H-move case) and verify it
---

Use the **cube-content** subagent (`.claude/agents/cube-content.md`) for this.

Add this case exactly as I give it: $ARGUMENTS

Steps:
1. Identify the set (Ortega OLL / PBL / CLL / corners-first middle) and give it a prefixed, unique id.
2. Add it to the right array in `src/data/ortega.js` or `src/data/cornersFirst.js` (`MIDDLE_CASES`) with name, group, alg and recognition text.
3. Run `npm run verify:ortega` and paste the output. If it fails, do not "fix" my algorithm — report the failure and ask me.
4. Update the matching table in `docs/03-ORTEGA-CONTENT.md` or `docs/04-CORNERS-FIRST-CONTENT.md`.

If anything is missing (name, group, the alg itself), ask instead of guessing.
