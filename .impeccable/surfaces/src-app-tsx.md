---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface Brief: SilverCoffee Mobile Brew App

- **Scope:** Single-page mobile-first coffee brewing workflow (`src/App.tsx`, method/style/dose pickers, recipe summary & prep checklist, live guided timer, conclusion & troubleshooting)
- **Mode:** Operate
- **Audience:** Home specialty coffee brewers using a valved pour-over / immersion dripper and digital scale on a kitchen counter
- **Job:** Pick a tested recipe (4 methods x Hot/Iced x 12g/16g), verify prep, follow a drift-free timed brew guide with screen wake lock, and troubleshoot drawdown/taste afterward
- **Proof:** All 16 tested recipes and troubleshooting fixes from `Docs/Coffee Brewing Recipe Guide.pdf`
- **Constraints:** Cozy dark coffee/cafe aesthetic; mobile portrait ergonomics (>= 48px touch targets); Screen Wake Lock active while timing; hosted on Cloudflare Workers Static Assets

## Direction contract

- **THESIS:** SilverCoffee owns a warm walnut-and-crema Kissaten mobile brew workspace where every second of a pour-over or hybrid brew reads at arm's length through a segmented phase ring, refusing cold monochrome SaaS timers and cluttered coffee-calculator dashboards.
- **OWN-WORLD:** Deep walnut-espresso ground (`#15100D`), warm roasted surface cards (`#211915`, `#1B1511`), subtle cocoa borders (`#312620`), steamed-oat primary ink (`#F4ECE4`), roasted-crema amber (`#DF934E`) for active pours and primary actions, sage-leaf (`#84CCA2`) for Valve Open, terracotta (`#E07A5F`) for Valve Closed, and cool glacial mist (`#7BB2C9`) for Iced Flash Brew badges; Plus Jakarta Sans UI typography paired with IBM Plex Mono strictly for tabular timer and gram readouts.
- **STORY:** The brewer immediately recognizes their dripper method, selects Hot or Iced and 12 g or 16 g in three fast taps, checks off prep (filter rinse, ice, valve position, tare), taps Start Brew (activating Screen Wake Lock and the segmented phase ring), follows each cumulative scale target and valve transition hands-free, taps Finish Brew on drawdown completion, and gets automatic time-based and taste-based troubleshooting.
- **FIRST VIEWPORT:** Mobile portrait (`390x844`) shell with a compact top header (SilverCoffee wordmark + 4-step progress indicator), a clear prompt heading, and four tappable method cards stacked cleanly inside the viewport with flavor profiles and valve-style cues; on the Timer view, the segmented phase ring anchors the upper half above the active step card (Valve badge, target gram weight, step instruction), an Up Next strip, and bottom-anchored Pause / Finish Brew pill controls.
- **FORM:** Kissaten Ring (re-roll round 1 safer register, grounded candidate 1 adapted onto #3 base per user selection), `seed:c81a467cd91939df`.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
