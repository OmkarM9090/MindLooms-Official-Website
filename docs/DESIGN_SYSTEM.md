# Design System

Source of truth: `src/app/globals.css` (`@theme`, semantic roles, components layer) mirrored for JS in `src/config/tokens.ts`.

## Colour tokens
| Role | Light | Dark region (`data-theme="dark"`) |
| --- | --- | --- |
| `--c-bg` | Porcelain `#F7F8FA` (`white` theme: `#FFF`) | Obsidian `#101828` |
| `--c-surface` / `-2` | `#FFF` / `#F2F4F7` | `#182230` / `#1D2939` (elevated) |
| `--c-text` | Obsidian | `#F7F8FA` |
| `--c-muted` | `#667085` (4.5:1 on porcelain & white) | `#98A2B3` (≥6:1) |
| `--c-border` / `-strong` | `#E4E7EC` / `#8791A3` (3:1 for controls) | `#2A3649` / `#667085` |
| `--c-accent` | Cobalt `#1746D1` (7.4:1 on white) | `#7A9DFF` |
| `--c-focus` | Cobalt | `#A9C0FF` |
| success / warning / error | `#067647` / `#B54708` / `#B42318` + tinted backgrounds | |

Azure `#4A78FF` is decorative/graphic (3.9:1 on white) and used as text only on dark (4.6:1).
Interactive states: primary button cobalt → `#1239A8` hover → `#0E2D87` active; on dark the primary is white/obsidian.

## Type scale (fluid `clamp`)
display 40→112px · h1 40→80 · h2 32→64 · h3 24→36 · h4 20 · lead 18→21 · body 16 · label 13 (mono). Negative tracking on large sizes (−0.025 to −0.045em); body line-height 1.5–1.6; measure 56–68ch.

## Spacing, radii, elevation
4px base (Tailwind scale). Radii 4/8/12/16 (nested: inner = outer − padding). Shadows: `raise` and `float` only, low opacity. 1px borders.

## Components
`Button`/`ButtonLink` (primary, secondary, quiet; hover/focus/active/disabled/loading), form controls (label, hint, inline error with icon, invalid, disabled), eyebrow, hairline rules, skip link, focus ring (2px, offset 3px), min 44px targets.

## Layering rule
`@layer base` and `@layer components` hold custom CSS so Tailwind utilities always win. Do not add unlayered rules for elements/classes that utilities may override.
