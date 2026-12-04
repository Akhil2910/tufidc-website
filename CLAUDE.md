# TUFIDC website — project brief

Single-page revamp of the TUFIDC site (Telangana Urban Finance & Infrastructure
Development Corporation Ltd.), built for NIUM-IT.

The whole site is one self-contained file: `index.html`. No build step, no
dependencies, no framework. Open it in a browser and it runs. Only Google Fonts
(Ubuntu + Mulish) load from outside.

## Where the design came from

- **Layout and structure** follow nium.org.in — gold/accent eyebrow labels above
  large tight-leading headings, alternating section bands, the horizontal
  accordion with vertical rotated spines, the leadership card pattern, the
  four-column footer.
- **Colour, type and finish** follow invest.telangana.gov.in — its exact token
  values, Ubuntu over Mulish, soft indigo-tinted shadows.

Keep both references in mind before changing visual direction.

## Design tokens

All tokens live in the `:root` block at the top of `index.html`. Change them
there, never inline.

| Token | Value | Use |
|---|---|---|
| `--indigo` | `#2D308F` | primary |
| `--indigo-d` | `#212463` | dark surfaces, hero, footer |
| `--indigo-l` | `#4A4EC4` | hover |
| `--orange` / `--orange-l` | `#EF6106` / `#FF8534` | accent — eyebrows, figures, rules |
| `--sky` / `--green` | `#0483CE` / `#06A519` | secondary accents |
| `--paper` / `-2` / `-3` | `#fff` / `#F6F7FC` / `#EDEFF9` | page and section bands |
| `--ink` / `-2` / `-3` / `-4` | `#0A0C2B` → `#9AA0BC` | text scale |
| `--line` / `-2` / `-3` | `rgba(45,48,143,.13/.07/.22)` | hairline borders |
| `--r` / `--r-lg` | `14px` / `22px` | radii |
| `--sh-1..3` | low-alpha indigo | shadows |
| `--e-out` / `--e-spring` | easings | all motion |

**Matte finish is deliberate.** No glossy gradients on buttons, no hard drop
shadows, no saturated fills. Surfaces are paper tints with hairline borders and
diffuse shadows, plus a fine SVG grain overlay on `body::after`. Keep it that way.

## File structure

`index.html` is written top to bottom so it renders progressively:

1. `<head>` — shared `:root` tokens, base type, reveal classes, reduced-motion guard
2. Skip link, scroll-progress bar, custom cursor
3. Utility bar → header/nav → hero
4. Sections, each as a `<style>` block immediately followed by its HTML:
   news ticker · key figures · leadership · schemes accordion · about ·
   flagship band · gallery · RTI · contact
5. Footer, accessibility themes, then one `<script>` at the end

Section CSS stays next to its section. Don't hoist it into the head.

## Conventions

- CSS is hand-written, BEM-ish (`.fig__num`, `.acc__spine`). No utility classes.
- JS is one IIFE at the bottom, ES5-flavoured, no libraries.
- Watch specificity: rules like `.acc__open>p` and `.nav>a` have bitten colour
  and background overrides before. Three such bugs have already been fixed —
  check computed styles after any colour change.
- Every animation must be disabled under `prefers-reduced-motion: reduce`.

## Accessibility (required — this is a government site)

- Skip link, working A / A+ / A++ text sizing (drives `--fs`)
- Three contrast themes: `hc1` dark, `hc2` light, `hc3` sepia low-glare.
  Each strips decorative artwork so contrast never depends on imagery.
- Eyebrow labels must stay dark on light surfaces in `hc2`/`hc3` — amber only on
  dark panels.
- Custom cursor is gated to `(hover:hover) and (pointer:fine)` and off under
  reduced motion, so touch and keyboard are untouched.

## Content — do not alter these figures

They come from the live TUFIDC site and are what officers will check:

- TUFIDC Assistance **₹7,000.00 Cr** = G.O.51 ₹5,884.26 Cr + UGD (4) ₹478.73 Cr
  + Water Supply (3) ₹268.76 Cr + State-wide ₹368.25 Cr
- AMRUT 2.0 — **252 projects** (98 water supply, 12 sewerage, 142 water body
  rejuvenation), **₹9,584.26 Cr**, Central Assistance **₹2,788.03 Cr**
- AMRUT — **66 projects** (27 WS ₹1,441.61 Cr, 4 sewerage ₹184.34 Cr,
  35 parks ₹40.31 Cr), **₹1,666.26 Cr**, 99.85% released, 12 cities
- 2.50 lakh house service connections (10 ULBs); 0.56 lakh UGD connections (2 ULBs)
- Incorporated 21 August 2014 under MA&UD
- Office: 4th & 5th Floor, TUFIDC, MA&UD Campus, A.C. Guards, Hyderabad – 500004
  · 040-23435519 · tufidc@gmail.com
- RTI: Dr. T. K. Sreedevi I.A.S. (Appellate), Sri K. Phalgun Kumar (PIO),
  Sri V. V. Arun Kumar (APIO)
- Footer credit: "Designed & developed by NIUM-IT"

Use ₹ notation throughout.

## Open task — photo slots

The page has no photographs yet. Every image position is a labelled placeholder:

- Gallery: 7 tiles, each `.gal__i` with a `data-slot` label
- Leadership: 2 portraits, `.lead__ph` with `data-slot`
- Hero: an inline SVG infrastructure motif in `.hero__bg`

The originals live on the current site (Armoor, Khammam running track,
Ramagundam, Suryapet, and the AMRUT / AMRUT 2.0 works photos). To wire them in,
replace each placeholder's background with the real image and drop the
`data-slot` label and its `::before` rule.
