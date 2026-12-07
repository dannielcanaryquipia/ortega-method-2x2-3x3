---
description: Pick up the next unfinished ticket from the build plan and implement it
---

Use the **cube-builder** subagent (`.claude/agents/cube-builder.md`) for this.

Open `docs/06-BUILD-PLAN.md`. Find the first ticket whose "Done when" is not yet met (check git log and the code). State which ticket it is and what "done" means, then implement it following `AGENTS.md`. Finish by running that ticket's gates from `docs/07-VERIFICATION.md` and pasting the output. Do not start a second ticket. $ARGUMENTS
