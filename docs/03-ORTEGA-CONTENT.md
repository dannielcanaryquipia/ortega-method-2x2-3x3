# Ortega Content (2x2)

Source of truth: `src/data/ortega.js`. All 12 algorithms below pass `npm run verify:ortega` on the site's simulator — each one orients/solves its case and lands in the group it is filed under. Copy is written in the CFOP site's voice: short, direct, second person.

## Step 1 — First face

> Solve the white face only — the side colours do not have to match. Plan it in inspection; most first faces take 4–6 moves.

Lesson tips (bullets on the page):
- Start from a side that already has two white stickers next to each other.
- Build the face on top where you can see it, then turn the cube over (z2).
- You do not need a full first layer — that is what makes Ortega faster than layer by layer.

## Step 2 — OLL (orient the top)

| Id | Name | Group | Algorithm | Recognition |
|---|---|---|---|---|
| ortega-oll-sune | Sune | 1 corner oriented | `R U R' U R U2 R'` | One corner shows yellow on top. |
| ortega-oll-antisune | Antisune | 1 corner oriented | `R U2 R' U' R U' R'` | One corner yellow on top — mirror of Sune. |
| ortega-oll-h | H | 0 corners oriented | `R2 U2 R U2 R2` | No yellow on top; two pairs face left and right. |
| ortega-oll-pi | Pi | 0 corners oriented | `F R U R' U' R U R' U' F'` | No yellow on top; one pair left, the others front and back. |
| ortega-oll-u | U | 2 corners oriented | `F R U R' U' F'` | Two adjacent yellow on top; the other two face the same way. |
| ortega-oll-t | T | 2 corners oriented | `R U R' U' R' F R F'` | Two adjacent yellow on top; the other two face opposite ways. |
| ortega-oll-l | L | 2 corners oriented | `F R' F' R U R U' R'` | Two diagonal yellow on top. |

## Step 3 — PBL (permute both layers)

> Check each layer for headlights — two matching colours on one side. Adjacent = headlights; diagonal = none.

| Id | Name | Top | Bottom | Algorithm |
|---|---|---|---|---|
| ortega-pbl-adj-top | Adjacent swap (top) | adjacent | solved | `R U2 R' U' R U2 L' U R' U' L` |
| ortega-pbl-diag-top | Diagonal swap (top) | diagonal | solved | `F R U' R' U' R U R' F' R U R' U' R' F R F'` |
| ortega-pbl-adj-adj | Double adjacent | adjacent | adjacent | `R2 U' B2 U2 R2 U' R2` |
| ortega-pbl-diag-diag | Double diagonal | diagonal | diagonal | `R2 F2 R2` |
| ortega-pbl-adj-diag | Adjacent / diagonal | adjacent | diagonal | `R U' R F2 R' U R'` |

Page note: "Only the bottom is wrong, or the bottom has headlights and the top doesn't? Flip the cube with z2 and use the matching case. Finish with a U or D turn."

## Hold positions

The verifier proves each alg solves its case, but **not** which way to hold the headlights first. The CasePage 3D player shows it: the case is set up from the inverse alg, so whatever the player shows at move 0 *is* the correct hold. The diagram (`CaseImage view="ortega"`) is drawn from the same state, so it always matches.

## Later: CLL

CLL (42 algs) replaces OLL + PBL with one look after the first face. Add it as set `ortega-cll`, grouped by the 7 OLL shapes, only after the core site ships. Every CLL alg must pass the verifier: case = first face solved, result = all corners solved.
