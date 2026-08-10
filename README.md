# The 2 A.M. Fridge

**Live:** https://the-2-am-fridge.netlify.app/

*"The one that's just a fridge."*

A pitch-black kitchen. You open the fridge. That rectangle of cold light is the
only illumination for the entire experience, and everything inside it is a
piece of a story about eating alone at night.

Not a restaurant site, not a recipe blog. A single interactive page built
around one mechanic: **the fridge door is a real light source**, and opening
it is the whole interaction model.

## Run it

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static output to ./dist/
npm run test:unit  # Vitest — pure logic only, no browser
npm test           # astro check + Vitest + Playwright/axe-core — spins up a local dev server
```

To run the same test suite against the deployed site instead of a local server,
set `PLAYWRIGHT_BASE_URL` (this skips the local `webServer` step entirely):

```sh
PLAYWRIGHT_BASE_URL=https://the-2-am-fridge.netlify.app npm test
```

## The one-variable architecture

Everything about the light in this page derives from a single custom
property, set by [`fridge-door.ts`](src/scripts/fridge-door.ts) as you drag
or press <kbd>Enter</kbd> on the pull-tab:

```css
@property --light-intensity {
  syntax: "<number>";
  inherits: true;
  initial-value: 0;
}
```

`--light-intensity` (0 → 1) feeds, and only feeds, `opacity`/`filter`/`mask`
consumers — never layout or paint properties:

- the lightwell radial-gradient glow (`.kitchen-lightwell`)
- the door outline's `filter: brightness()`
- every shelf item's cast shadow (`.shelf-item::after`, a blurred, skewed
  duplicate silhouette — no shadow maps)
- the condensation overlay's opacity, gating an SVG `feTurbulence` filter

One value, read in one file, driving the whole scene. That's the authoring
claim — it is *not* a performance claim; see [Performance](#performance)
below for why `backdrop-filter` was deliberately kept out of this set.

## The ending writes itself

The closing line in the last act isn't fixed — it's chosen from ~10
hand-written sentences based on what you actually did during the visit:
which shelves you opened, whether you found the jar hidden behind the ice
tray and peas, whether you closed the fridge door and opened it again,
whether you navigated the whole page by keyboard alone, and where you
lingered longest. Nothing is generated and nothing leaves the browser — it's
a pure decision tree ([`epilogue.ts`](src/scripts/epilogue.ts)) over signals
tracked in memory for the current visit only
([`epilogue-signals.ts`](src/scripts/epilogue-signals.ts)).

- The paragraph's default text is already present in the static HTML
  ([`index.astro`](src/pages/index.astro)); JS swaps it once, if it runs at
  all. If JS fails, the visitor sees exactly what the page shows today.
- The line commits when the visitor scrolls past the freezer act — before
  anyone, sighted or using a screen reader, physically reaches the sentence.
  No `aria-live`, because nothing is interrupting anything already being read.
- The keyboard-only branch exists because a keyboard-only visitor did
  something measurably true (no `pointerdown` fired, but real input did),
  and the accessibility build's own side effects become part of the story
  instead of a separately demoed feature.
- See [`/accessibility`](src/pages/accessibility.astro) for the explicit
  no-persistence guarantee.

## Structure

```
src/
├── components/
│   └── ShelfAct.astro       # one reusable shelf section (heading, intro, item grid)
├── data/
│   └── shelves.ts            # all vignette content — top/middle shelf, drawer, freezer, hidden jar
├── layouts/
│   └── Layout.astro          # document shell, condensation SVG filter, script wiring
├── pages/
│   ├── index.astro           # hero + all five acts
│   └── accessibility.astro   # documents the actual decisions below, cited by WCAG number
├── scripts/
│   ├── fridge-door.ts        # drag/keyboard door state → --light-intensity, --door-angle
│   ├── shelf-story.ts        # item → story View Transition morph
│   ├── shelf-grid-nav.ts     # 2D roving-tabindex grid navigation
│   ├── shelf-nudge.ts        # spring-based neighbour nudge on hover
│   ├── spring.ts             # tiny critically-damped spring integrator, no dependencies
│   ├── jar-puzzle.ts         # the hidden-jar micro-puzzle in the freezer
│   ├── condensation-motion.ts# pauses the SVG SMIL animation under reduced motion
│   ├── motion-toggle.ts      # persisted html[data-motion] state
│   ├── lit-toggle.ts         # persisted "turn on the kitchen light" high-contrast mode
│   ├── epilogue-signals.ts   # in-memory tracker for the closing-line signals
│   ├── epilogue.ts           # pure selectEpilogue(signals) decision tree, unit-tested
│   └── epilogue-init.ts      # wires signals to the DOM, commits the line on freezer-exit
└── styles/
    ├── tokens.css             # OKLCH palette, @property definitions, lit-mode overrides
    ├── base.css               # reset, focus rings, skip link
    ├── motion.css             # prefers-reduced-motion + html[data-motion="off"] rules
    └── fridge.css             # everything else — hero, shelves, freezer, puzzle, close act
```

Each shelf act is a `<section>` with its own `<h2>` — the page is a linear,
five-chapter document with CSS off. The dark kitchen and the door light are
entirely decorative layers on top of that document, not a replacement for it.

## Accessibility

Full decisions and WCAG citations live at [`/accessibility`](src/pages/accessibility.astro) —
written to be read, not skimmed past. Summary:

- **Every dragging interaction has a non-dragging equivalent** (WCAG 2.5.7).
  The door opens on drag *or* <kbd>Enter</kbd>/<kbd>Space</kbd>.
- **Motion is a CSS state**, `html[data-motion]`, not a one-time
  `document.getAnimations()` sweep — a sweep only catches animations that
  exist at the moment it runs and misses rAF loops and SVG SMIL entirely.
  The one exception that *needs* JS is the condensation filter's SMIL
  `<animate>`, which CSS media queries cannot reach — that one is paused
  explicitly via `SVGSVGElement.pauseAnimations()`, watched against both the
  toggle and `prefers-reduced-motion`.
- **Shelf grids are real 2D widgets**: roving `tabindex`, arrow keys,
  <kbd>Home</kbd>/<kbd>End</kbd>.
- **The jar-in-the-back puzzle** is two ordinary buttons — no drag, no
  timing, no pointer-only path.
- **A fully lit, 7:1-contrast alternative** ("Turn on the kitchen light") is
  one click away, and is the same token set, reassigned — not a maintained-on
  -the-side theme. The same reassignment happens automatically under
  `prefers-contrast: more` and `forced-colors: active`.

## Testing

```sh
npm test
```

Vitest unit tests in [`src/scripts/`](src/scripts/):

- `epilogue.test.ts` — one assertion per branch of `selectEpilogue`, pure
  logic, no DOM, no browser.

Playwright specs in [`tests/`](tests/):

- `accessibility.spec.ts` — axe-core, zero violations, checked in four states
  (default, accessibility page, door open, story panel open) plus a
  reduced-motion assertion that the door pre-opens with no swing.
- `fridge-door.spec.ts` — keyboard open/close, `aria-live` announcements,
  the reheat-and-scroll-to-top reset.
- `shelf-story.spec.ts` — the View Transition item→story morph and focus
  return, roving-tabindex arrow navigation, the jar puzzle's gating logic.
- `mobile.spec.ts` — iPhone 13 viewport: no horizontal overflow, header
  controls don't collide with the hero note, tap-to-open works, and shelf
  items/reheat button meet the 24×24 CSS px minimum target size.
- `epilogue.spec.ts` — end-to-end proof of two full paths: a keyboard-only
  visit that solves the jar, and a scroll-through with nothing opened —
  each asserting the correct emergent closing line.

## Performance

- LCP element (the hero fridge door) is server-rendered HTML/CSS — zero JS
  required to paint it.
- Everything animated (`--light-intensity`, `--door-angle`, shadow opacity,
  condensation opacity) feeds only `transform`/`opacity`/`filter` consumers.
  `backdrop-filter` is deliberately never driven by a scroll or state
  variable — it's one of the most expensive animatable properties there is.
- The shelf-nudge spring runs a `requestAnimationFrame` loop only while a
  spring is unsettled, and stops itself (`rafId = null`) the instant every
  item returns to rest — it does not run continuously.
- Motion-gated effects (nudge, condensation SMIL) check both the persisted
  toggle and `prefers-reduced-motion` before ever starting, so reduced-motion
  visitors never pay for work whose result they won't see.

## What's not here yet

- Final art direction / photography pass (currently a text-only build)
- Self-hosted, subset fonts (currently system font stack)
- Lighthouse report committed to the repo
- Mobile/touch interaction pass beyond desktop pointer events
