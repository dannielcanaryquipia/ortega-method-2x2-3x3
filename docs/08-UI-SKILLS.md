# UI Skills — what to use where

The goal is **identical to Layer by Layer**, which is built on Astryx (no Tailwind, no raw `<div>`, tokens only) with cubing.js for the 3D cube. So this project's precedence differs from my global `suiss-ui`-first rule:

| Priority | Skill (in `~/.opencode/skills/`) | Use it for | Don't use it for |
|---|---|---|---|
| 1 | `astryx` | Every page, layout, button, card, chip, input — the site's real component system. Run `npx astryx build`, `template`, `component <Name>` before writing UI. | — |
| 2 | `design-phase` | Lock the screen map + inventory for the new pages (Lesson, Trainer) before coding. | Existing pages (already designed). |
| 3 | `minimalist-ui` (bento grids) | Bento layout for the Home step cards — built from Astryx `Grid` / `GridSpan` + `Card`, not new CSS. | Anything that needs gradients or heavy shadows. |
| 4 | `threeui-integration`, `3d-web-experience` | Optional animated shader/3D **background** on Home's hero only, lazy-loaded, reduced-motion gated. | The cube itself — that stays cubing.js `TwistyPlayer` in `CubePlayer.jsx`. |
| 5 | `suiss-ui` → `radix-ui` / `ui-styling` (shadcn) | Only if Astryx has **no** matching component (check `npx astryx search "<thing>"` first). Wrap it so it reads Astryx tokens. | Replacing an Astryx component; anything needing Tailwind setup. |
| 6 | `web-animation` | Small transitions (card hover, page enter), CSS-first. | GSAP — only `gsap-core` if a timeline is truly needed, never both for one effect. |
| 7 | `impeccable-design-polish`, `web-design-guidelines` | Final pass on changed pages (T8). | Early tickets. |
| — | `modern-web-guidance` | Consult before any HTML/CSS/client JS change. | — |
| — | `archify` | Any architecture/flow diagram for the docs. | — |

**Bento UI note:** there is no `bentoui` skill installed. Bento layouts come from `minimalist-ui` + Astryx `Grid`. If I install a dedicated bento skill later, it slots in at priority 3.

## The one rule

If a change would make the new site look different from Layer by Layer, it needs my approval first. Same theme (`src/themes/cube`), same fonts, same spacing, same sidebar.
