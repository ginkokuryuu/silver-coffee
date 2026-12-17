# Design System: SilverCoffee (Kissaten Ring)

<!-- impeccable:design-schema 1 -->

## Visual World

**Kissaten Ring** — a cozy dark specialty-coffee brewing workspace built for mobile portrait use on a kitchen counter under warm morning or evening light. Grounded in deep walnut-espresso surfaces (`#15100D` / `#211915`), roasted-crema amber (`#DF934E`), and calm semantic state pills so live timings, cumulative target weights, and dripper valve transitions read cleanly from arm's length.

## Color Tokens

| Role | Token | Value | Usage |
|---|---|---|---|
| Ground | `--bg-espresso` | `#15100D` | App shell & primary dark ground |
| Surface | `--bg-surface` | `#211915` | Method cards, active step card, recipe summary |
| Subtle Surface | `--bg-surface-subtle` | `#1B1511` | Nested spec cells, Up Next bar, timeline preview |
| Surface Hover | `--bg-surface-hover` | `#29201B` | Interactive card hover state |
| Border | `--border-cocoa` | `#312620` | 1px card & divider hairlines |
| Strong Border | `--border-cocoa-strong` | `#46362D` | Secondary button borders & checkbox outlines |
| Primary Ink | `--ink-oat` | `#F4ECE4` | Headings, active copy, primary timer digits |
| Secondary Ink | `--ink-secondary` | `#C2B5A9` | Descriptions, step instructions |
| Muted Ink | `--ink-muted` | `#9E8E80` | Metadata labels, completed step timestamps |
| Primary Accent | `--accent-crema` | `#DF934E` | Active ring segment, primary CTAs, scale targets, Awake badge |
| Completed Accent | `--accent-roast` | `#8C5931` | Completed ring segments & progress bar steps |
| Valve Open | `--state-open-ink` | `#84CCA2` | `Valve Open` pill & on-target finish badge |
| Valve Closed | `--state-closed-ink` | `#F09278` | `Valve Closed` pill & over-target time pill |
| Iced Flash Brew | `--state-iced-ink` | `#8EC5DC` | Iced style badge & ice weight accent |

## Typography

- **UI Family:** `Plus Jakarta Sans`, system sans fallback — headings (`24px` / `-0.02em`), card titles (`16px`–`18px`), body copy (`14px`, `1.5` line-height).
- **Numeric / Measurement Family:** `IBM Plex Mono` with `font-variant-numeric: tabular-nums` — reserved strictly for elapsed timers (`46px`), target gram weights (`18px`–`24px`), and step timestamps (`12px`).

## Signature Component

- **Kissaten Ring (`src/components/KissatenRing.tsx`):** A `232px` SVG ring divided into proportional rounded arc segments—one per timed brew phase—filling smoothly in `#DF934E` for the active step while completed phases rest in `#8C5931` and upcoming phases wait in `#2A201B`, framing the centered `tabular-nums` elapsed timer and target brew window.

## Layout & Ergonomics

- Mobile portrait container (`max-w-md mx-auto min-h-dvh`), safe-area top/bottom padding (`env(safe-area-inset-*)`).
- Cards use `16px` (`rounded-2xl`) radii with `1px` cocoa borders; small controls and primary CTAs use full pill radii (`rounded-full`) and >= `48px` touch targets.
- Motion stays between `150ms–200ms` for state feedback and respects `prefers-reduced-motion: reduce`.
