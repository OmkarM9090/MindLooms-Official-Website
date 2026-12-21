# Design System — Mineral & Copper

All visual tokens are centralized in `src/app/globals.css` (`@theme` and `:root` / `[data-theme="dark"]`) and mirrored for JS/Three.js consumers in `src/config/tokens.ts`.

## Colour Tokens

### Surfaces & Text (Light — Default `:root`)
| Token | Hex | Role |
| --- | --- | --- |
| `--c-bg` | `#FFFFFF` | Main website canvas |
| `--c-surface` | `#FAF9F6` | Elevated light surface (cards) |
| `--c-surface-2` | `#F5F3EF` | Warm porcelain subtle surface |
| `--c-text` | `#111111` | Signature black primary text |
| `--c-text-secondary` | `#414440` | Secondary body text |
| `--c-muted` | `#62645F` | Muted metadata & captions |
| `--c-border` / `--c-border-strong` | `#E3E1DB` / `#C9C7C0` | Hairline & strong borders |

### Surfaces & Text (Dark — `[data-theme="dark"]`)
| Token | Hex | Role |
| --- | --- | --- |
| `--c-bg` | `#1C1D1B` | Deep carbon background |
| `--c-surface` | `#292B28` | Elevated dark surface |
| `--c-text` | `#FAFAF8` | Inverse primary text |
| `--c-text-secondary` | `#C5C7C1` | Inverse secondary text |
| `--c-border` | `#41433E` | Dark border |

### Complementary Creative Accents
| Token | Hex | Usage |
| --- | --- | --- |
| `--color-copper` | `#A85D3A` | Burnished copper (material highlight, SVG accent, borders) |
| `--color-copper-dark` | `#85462B` | Dark copper (light-surface eyebrows, process numbers, 6.4:1 contrast on `#FFFFFF`) |
| `--color-copper-soft` | `#C48A67` | Soft copper (dark-surface accents, 3D trim) |
| `--color-champagne` | `#D9C5AA` | Champagne (hero ribbon, 3D roof/canopy highlights) |
| `--color-mineral` | `#526B60` | Mineral green (product status, checkmarks, architectural landscaping) |
| `--color-sage` | `#DCE5DC` | Soft sage (product badge background, subtle architectural glass) |

## Typography

- **Display**: `GeistSans` (`--font-display`)
- **Body / UI**: `Inter` (`--font-sans`, `src/app/fonts/Inter-Variable.woff2`)
- **Technical Labels**: `GeistMono` (`--font-mono`)
- **Fluid Scale**: `--text-display` (`clamp(2.25rem, 1.5rem + 3.8vw, 5.625rem)`), `--text-h1` (`clamp(2rem, 1.35rem + 2.6vw, 4rem)`), `--text-h2` (`clamp(1.875rem, 1.35rem + 2vw, 3.25rem)`), `--text-h3`, `--text-lead`, `--text-body` (`16px`).

## Spacing, Radii & Buttons

- **Spacing**: 4px base grid; section vertical rhythm `clamp(3.5rem, 6vw + 1.5rem, 8.5rem)`.
- **Radii**: `4px` (`xs`), `8px` (`sm`), `12px` (`md`), `16px` (`lg`).
- **Buttons**: `.btn-primary` (`#111111` bg / `#FFFFFF` text on light; `#FAF9F6` bg / `#111111` text on dark), `.btn-secondary` (outlined), `.btn-quiet` (inline link action). Minimum `44×44px` touch target.

## Homepage composition

Centre the hero over the full-height Liquid Light field. A radial mask protects the headline and actions. Use a two-line headline on wide screens and three lines on phones. Round the primary navigation and hero actions. Apply translucent surfaces to the navigation and secondary action. The dark product preview and technology strip sit inside the Hero area.

The process sits on porcelain with a copper progress rule, mineral review marks and an exploded diagram for each stage. The dark footer shows the approved Mumbai office and the original full lockup. Keep the animated and resting silhouettes at 592 by 93. Cap the desktop lockup at 68% of its container and 54rem. Phones use 88%. The white SVG is the resting state.
