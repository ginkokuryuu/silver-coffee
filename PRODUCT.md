# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: React 19 + TypeScript + Vite + Tailwind CSS v4, hosted on Cloudflare Workers (Static Assets via `@cloudflare/vite-plugin` and `wrangler.jsonc`)

## Users

Home specialty coffee brewers using a V60 / valved immersion dripper (such as a Hario Switch), a digital scale, and a gooseneck kettle on a kitchen counter, glancing at a mobile phone mid-pour.

## Product Purpose

SilverCoffee guides a brewer through 16 tested hot and iced coffee recipes without mental math. The user picks a brew method, hot or iced style, and coffee dose (12 g or 16 g), reviews the recipe summary and prep checklist, starts a live timer that tells them exactly what to do at each second (target scale weight, pour technique, and dripper valve state), and finishes on a conclusion and troubleshooting screen.

## Positioning

A focused, glanceable mobile brew timer built specifically for valved pour-over and immersion/hybrid recipes (Classic V60, Immersion Steep, Hybrid Bloom Steep, Reverse Hybrid) in tested 12 g and 16 g doses—combining real-time target scale weights, explicit valve open/closed state cues, screen-awake reliability, and taste/drawdown troubleshooting in one linear flow.

## Operating Context

- Used in mobile portrait orientation next to a coffee scale and kettle, often one-handed or hands-free while pouring.
- Screen must stay awake automatically while the timer runs (Screen Wake Lock API with visibility re-acquisition).
- Used in cozy morning or evening kitchen light; user explicitly requested a cozy dark coffee/cafe theme.

## Capabilities and Constraints

- Exact 6-step flow: Method -> Hot or Iced -> Coffee Dose (12 g or 16 g) -> Recipe Summary & Prep -> Active Brew Timer & Guided Steps -> Conclusion & Troubleshooting.
- Only 12 g and 16 g doses are offered because those are the two tested doses in the recipe guide.
- All 16 recipes (4 methods x 2 temperatures x 2 doses) and troubleshooting guidance come strictly from `Docs/Coffee Brewing Recipe Guide.pdf`.
- Prevent device sleep / screen turn-off whenever the timer is running.
- Hosted on Cloudflare Workers as a static SPA (no backend database or authentication).
- Binding aesthetic constraint: cozy dark coffee/cafe theme.

## Brand Commitments

- Name: SilverCoffee
- Cozy dark coffee/cafe atmosphere (user-confirmed binding constraint).

## Evidence on Hand

- `Docs/Coffee Brewing Recipe Guide.pdf` — complete source of truth for all 16 recipes (yields, ratios, grind sizes, water temperatures, target brew times, step-by-step timings, cumulative scale weights, valve states) and the Quick Troubleshooting Reference (By Taste and By Brew Time).
- No external backend, user accounts, or brew-history database yet.

## Product Principles

1. **Glanceable under kettle in hand:** Timer, current action, target scale weight, and valve state must read instantly from arm's length on a phone screen.
2. **Zero mental math:** Every dose and temperature variant presents its own exact gram targets, timings, and valve states directly from the tested guide.
3. **Uninterrupted brewing:** Keep the screen awake while timing, keep the timer drift-free, and provide clear transitions between pours and waits.
4. **Actionable post-brew feedback:** Compare actual drawdown time against the recipe's target window and surface relevant troubleshooting fixes immediately.

## Accessibility & Inclusion

- High-contrast text and controls legible in dim kitchen lighting (WCAG AA >= 4.5:1 body, >= 3:1 large text).
- Thumb-friendly touch targets (>= 48px) and tabular numerals (`tabular-nums`) for live time and weight readouts.
- Reduced-motion respected (`prefers-reduced-motion`).
