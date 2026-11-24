# Verification Gates

Nothing is "done" until its gates pass. Paste the command output in the ticket/commit message.

| Gate | Command | Passes when |
|---|---|---|
| Build | `npm run build` | exits 0 |
| Lint | `npm run lint` | no errors |
| CFOP data still valid | `npm run verify` | problems: 0 (CFOP sets stay in the repo) |
| Ortega + CF data | `npm run verify:ortega` | problems: 0 |
| UI smoke | `npm run dev` then `npm run verify:ui` | no console errors on the new routes |
| Responsive | `node scripts/responsive-check.mjs http://localhost:5173` | no overflow at any width it tests (320–1920 px) |

Both browser scripts are copied from cube-platform and still test CFOP routes (`/solve`, `/f2l`…). Ticket T4 rewrites their route lists to the new site map; until then they will fail on removed routes.
| Astryx | `npx astryx doctor --built dist` | passes |
| Graph | `graphify update .` | graph rebuilt after code changes |

## What `verify:ortega` checks

- Every OLL alg keeps the white face and orients both layers, and its case has the number of yellow-up corners its group says (1 / 0 / 2).
- Every PBL alg starts from an oriented case and solves all 8 corners, and its case matches its name (adjacent / diagonal on top and bottom).
- No duplicate case ids.
- Every corners-first middle case leaves all 8 corners solved (the net-zero rule).

It does **not** check hold angles — use the 3D player for that (see `03-ORTEGA-CONTENT.md`).

## Rule for algorithm changes

An algorithm may only be added or changed together with a passing `verify:ortega` run. Never hand-edit an alg because it "looks right".
