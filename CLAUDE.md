# TUFIDC website — project brief

Revamp of the TUFIDC site (Telangana Urban Finance & Infrastructure
Development Corporation Ltd.), built for NIUM.

Five pages — `index.html`, `projects.html`, `gallery.html`, `organisation.html`, `notices.html` — sharing
`assets/site.css` and `assets/site.js`, with images in `assets/`. No build
step, no dependencies, no framework. Serve the folder (`python3 -m http.server`)
and it runs. Only Google Fonts (Ubuntu + Mulish) load from outside.

## Where the design came from

- **Layout and structure** follow nium.org.in — gold/accent eyebrow labels above
  large tight-leading headings, alternating section bands, the horizontal
  accordion with vertical rotated spines, the leadership card pattern, the
  four-column footer.
- **Colour** follows the TUFIDC logo: indigo/navy primary, the logo green as
  the accent, and the swoosh colours (magenta, purple, sky) as secondary.
- **Type and finish** follow invest.telangana.gov.in — Ubuntu over Mulish, soft
  indigo-tinted shadows.

Keep both references in mind before changing visual direction.

## Design tokens

All tokens live in the `:root` block at the top of `assets/site.css`. Change
them there, never inline.

| Token | Value | Use |
|---|---|---|
| `--indigo` | `#2E3191` | primary (logo navy) |
| `--indigo-d` | `#1F2266` | dark surfaces, hero, footer |
| `--indigo-l` | `#4B50B8` | hover |
| `--accent` | `#03A65A` | logo green — bars, rules, dots, fills |
| `--accent-d` | `#037F45` | green for small text on light (eyebrows) — 5.1:1 on white |
| `--accent-l` | `#3DD08A` | green on dark panels (hero, minifigs) |
| `--sky` / `--sky-l` | `#0A7CC0` / `#4CC3F2` | secondary (logo blue swoosh) |
| `--magenta` / `--purple` | `#C8288A` / `#7D3B94` | secondary (logo pink/purple swoosh) |
| `--green` | `#03A65A` | same as `--accent`, used in gradients |
| `--g-line` | magenta → purple → indigo → sky → green | thin rules, progress bar |
| `--paper` / `-2` / `-3` | `#fff` / `#F6F7FC` / `#EDEFF9` | page and section bands |
| `--ink` / `-2` / `-3` / `-4` | `#0A0C2B` → `#9AA0BC` | text scale; `-3` (`#5F6487`) is the lightest for text (≥4.5:1 on all paper bands), `-4` only for lines and decoration |
| `--line` / `-2` / `-3` | `rgba(45,48,143,.13/.07/.22)` | hairline borders |
| `--r` / `--r-lg` | `14px` / `22px` | radii |
| `--sh-1..3` | low-alpha indigo | shadows |
| `--e-out` / `--e-spring` | easings | all motion |

**Matte finish is deliberate.** No glossy gradients on buttons, no hard drop
shadows, no saturated fills. Surfaces are paper tints with hairline borders and
diffuse shadows, plus a fine SVG grain overlay on `body::after`. Keep it that way.

## File structure

- `assets/site.css` — everything shared: tokens, base type, buttons, cards,
  reveal classes, cursor, logo band + nav band, section heading, footer,
  and the sub-page hero (`.ph`, breadcrumb).
- `assets/site.js` — shared behaviour: cursor, sticky masthead (`.mast` wraps both bands; `.is-stuck` slims the logo band past 90px of scroll), progress bar,
  mobile nav, scroll reveal, count-up (`.count`
  animates when it scrolls into view), in-page nav highlighting. Exposes
  `window.TU` (`$`, `$$`, `reduce`, `fine`, `zoomTiles`) for page scripts.
  `TU.zoomTiles` is the one gallery hover zoom: every tile grows to 1.75x,
  used by the home gallery preview and the gallery page. Gallery tiles are all
  the same size (no large feature tile) on both pages, at the client's request.
- `index.html` — sections, each as a `<style>` block immediately followed by
  its HTML: hero · news ticker · key figures · schemes accordion ·
  about (with the VC & MD card; the Leadership section was removed, Dec 2026) · financing model (`#model`) · flagship band · gallery preview · RTI ·
  contact. Page script (hero carousel, accordion, gallery zoom) at the end.
- `projects.html` — Telangana map hero (`#map`), programme cards with animated bars and completion ring,
  household connections, Works by ULB (`#works`: all 26 gallery photos as cards,
  filtered by programme chips and a ULB select), card tilt.
- `gallery.html` — filterable photo grid and an accessible lightbox
  (Esc, ← →, focus kept inside). `gallery.html#<id>` opens that photo; the
  home gallery tiles and the projects page link in this way.
- `organisation.html` — Organogram and Our Team. The organogram follows
  "Organogram of TUFIDC v18.pdf" (Organisational Architecture, Version A):
  Board → VC&MD (+ 3 committees) → Admin Wing (A1–A6) and Projects Wing (P1–P7),
  coloured in the logo palette (`--k-*` vars in the page style map to site tokens).
  Motion (reworked Dec 2026, client found the old one slow and busy): the hero has the calm
  glows plus a "living organogram" SVG tree (`.otree`, hidden below 1100px) that draws itself and
  sends pulses from the Board down to the teams; the organogram top (`.oc`) builds once in ~1.2s;
  wing and team cards fade up as they enter (`.ri` → `.ri--in`, removed afterwards so hover works).
  No endless loops. Hidden start states only apply under `.anim-on` + `prefers-reduced-motion:no-preference`.
  Our Team lists 56 staff: the 53 from the employee list as on 24.10.2026, plus three added to Head
  Office after G. V. V. Subba Rao at the client's request (Dec 2026: S. Rohita, B. Vamshi Krishna, M. Praveen Kumar); grouped
  as in that list; initials avatars, no photos or personal contact details.

- `notices.html` — Tenders & Notifications (moved off the home page at the client's request, Dec 2026;
  "Tenders" in the menu, "Tenders & Notices" in the footer). Tabbed board: Tenders · Notifications ·
  G.O.s & Circulars; `notices.html#tenders|#notifications|#orders` opens a tab. Empty until TUFIDC sends
  items: add `<li class="nb__i">` rows as in the comment inside each list (counts update themselves).
  All lists stay in the HTML (the script hides inactive tabs), so search engines and no-JS visitors see
  everything. No admin console: the client decided against one (Dec 2026); content is edited in the HTML.

**The header (logo band `.hdr` + nav band `.navbar`, wrapped in `.mast`) and footer markup is repeated in all five pages.**
Change it in all five together. The footer's Useful Links column has CDMA pointing to
https://emunicipal.telangana.gov.in/ (client's request). On the sub-pages, home-page anchors are
written as `index.html#section`.

Section CSS stays next to its section. Don't hoist page-specific CSS into
`site.css`.

## Conventions

- CSS is hand-written, BEM-ish (`.fig__num`, `.acc__spine`). No utility classes.
- JS is one IIFE at the bottom, ES5-flavoured, no libraries.
- Watch specificity: rules like `.acc__open>p` and `.nav>a` have bitten colour
  and background overrides before. Three such bugs have already been fixed —
  check computed styles after any colour change.
- Every animation must be disabled under `prefers-reduced-motion: reduce`.

## Accessibility (required — this is a government site)

- Skip link
- Text size: A / A+ / A++ buttons (`.fsz`) at the right of the menu band, added back at the
  client's request (Dec 2026). They set `html[data-fs]` (125% / 137.5%, smaller steps under 420px),
  saved in localStorage `tu-fs` and applied by a head script before first paint. The logo band and
  menu band use px sizes so they don't grow; everything else is rem and scales.
- No contrast themes: the C1/C2/C3 switcher was removed at the client's
  request (Dec 2026). Don't add it back unless asked.
- Small green text on light surfaces uses `--accent-d`, never `--accent`
  (which is only 3.2:1 on white). On dark panels use `--accent-l`.
- Custom cursor is gated to `(hover:hover) and (pointer:fine)` and off under
  reduced motion, so touch and keyboard are untouched.

## Content — do not alter these figures

They come from the live TUFIDC site and are what officers will check:

- TUFIDC Assistance **₹7,000.00 Cr** = G.O.51 ₹5,884.26 Cr + UGD (4) ₹478.73 Cr
  + Water Supply (3) ₹268.76 Cr + State-wide ₹368.25 Cr. At the client's request
  this total is **not shown** in the key figures or the hero; it appears only in
  the schemes accordion.
- AMRUT 2.0 — **252 projects** (98 water supply, 12 sewerage, 142 water body
  rejuvenation), **₹9,584.26 Cr**, Central Assistance **₹2,788.03 Cr**
- AMRUT — **66 projects** (27 WS ₹1,441.61 Cr, 4 sewerage ₹184.34 Cr,
  35 parks ₹40.31 Cr), **₹1,666.26 Cr**, 99.85% released, 12 cities
- 2.50 lakh house service connections (10 ULBs); 0.56 lakh UGD connections (2 ULBs)
- Incorporated 21 August 2014 under MA&UD
- Office: 4th & 5th Floor, TUFIDC, MA&UD Campus, A.C. Guards, Hyderabad – 500004
  · 040-23435519 · tufidc@gmail.com
- RTI: designated officers table (Appellate Authority Dr. T. K. Sreedevi, PIO
  Sri K. Phalgun Kumar, APIO Sri V. V. Arun Kumar; all 040-23435519), restored at the
  client's request (Dec 2026), beside the RTI Handbook and RTI Act PDFs in `assets/docs/`.
- Footer credit: "Designed & developed by" + the colour NIUM logo (`assets/nium-logo.png`),
  kept small (26px) on a white tab in `.ft__nium` (the client rejected a white version), linked to https://nium.org.in/

Use ₹ notation throughout.

## Financing model (`#model`)

One money-flow diagram (`.fx`): four funding sources → curves → TUFIDC hub
→ loans out / repayments back → Urban Local Bodies and their works (the
Government of Telangana block and its step were removed at the client's request,
Dec 2026). Below it, three step buttons
(`.fxs__b`) set `data-step` on `.fx`, which dims every `[data-s]` part that
isn't in that step. **Click only — no auto-play** (client's request): a step
button, or a diagram part with `data-go`, selects it; clicking it again shows
the whole model. Each step has its own motion (CSS on `.fx[data-step=n]`):
1 the hub pulses and its role tags light in turn, 2 the inflow thickens and
sources pulse, 3 loans/repayments speed up and the works chips pop in.
The hub stays centred on the curves because `.fx__mid` has the same top
padding as `.fx__srcs`; keep those in step. Then Functions (5 cards) and
Institutional roles (CDMA / TUFIDC / ULBs).

## SEO

Each page head carries a title, meta description, canonical, Open Graph and
Twitter tags (`assets/og-image.jpg`, 1200×630), the favicon (`assets/favicon.png`)
and JSON-LD: `GovernmentOrganization` on the home page, `BreadcrumbList` on the
sub-pages, plus `ImageGallery` (gallery), `ItemList` of `GovernmentService` for AMRUT /
AMRUT 2.0 (projects), `AboutPage` (organisation) and `CollectionPage` (notices). Keep
their figures in step with the page. Gallery photos are real `<img>` in the HTML (not
script-inserted) so search engines index them; every gallery `<img>` has width/height.
Generic links ("View photo", "View scheme") carry a hidden `.sr` suffix naming the target.
`404.html` (noindex, root-relative `/` links so it works at any path) needs the host to
serve it for missing pages (Apache: `ErrorDocument 404 /404.html`; most static hosts
pick it up). `sitemap.xml` has `lastmod` on every page (update it when a page changes)
and the 26 gallery photos as image entries. The home page has one `h1` (slide 1); slides 2–5 are `h2.hero__h`.
`sitemap.xml` and `robots.txt` use the placeholder `https://SITE-DOMAIN`: the
site is still in development. At launch, replace it there and make the
canonical, `og:url` and `og:image` URLs absolute.

## Images (`assets/`)

- `telangana-emblem.png`, `tufidc-logo.jpg`, `telangana-rising-2047.png` —
  logo band (emblem + TUFIDC logo left; Rising 2047 + CM photo right) and the footer logo strip
- `leader-chief-minister.webp` (240×288, header) and `leader-vc-md.webp` — leadership
  portraits, cut out of the original photos (transparent) so both sit on the same indigo
  backdrop drawn by `.lead__ph`. Served as WebP (11 KB / 22 KB, Dec 2026); the transparent
  `.png` masters and `.jpg` originals are kept but unused — re-export from the PNGs.
- Telangana map (`#map`, the **Projects page hero** — moved off the home page
  at the client's request, Dec 2026; dark variant via `.tmh` overrides): inline
  SVG outline traced from the
  map in the Rising 2047 logo. **It shows State-wide reach first**: a wave
  spreads from the Hyderabad office and lights a field of dots over the whole
  State (the dots are abstract coverage, not ULB locations). Each of the 17
  ULBs with photographed works has one camera marker, placed from lat/long over
  the State's extent (77.23–81.33°E, 15.83–19.92°N; a few close pairs are
  nudged apart), with a count badge when it has more than one work. Names
  show on hover/selection in one top layer (`.tm__tip`) so markers never cover
  them. Selecting a marker filters `#works` to that ULB (`data-ulb`); select it
  again or use "Show all ULBs" to clear. The marker list and works cards are
  generated from one list — keep `data-ulb` on cards and markers in step.
  Don't go back to lines to named towns only: it read as "TUFIDC funds only
  these ULBs". Marked "not to scale · locations indicative". All motion is off
  under reduced motion.
  Next step if TUFIDC supplies a ULB-wise sanction list: markers for every
  sanctioned ULB, coloured by scheme.
- Hero: five inline SVG illustrations in `.hero__vis` (`.hv`), one per slide,
  switched by the carousel script; hidden below 1100px

## Gallery photos

All photos are in `assets/gallery/<id>.webp` (max 1600px wide, WebP ~78%; converted from the JPEGs, Dec 2026, which halved the folder to 2.4 MB),
taken from the photos the client sent and the reference gallery at
bluehaven-gov-site.lovable.app/gallery, which was imported in full (Dec 2026).
The gallery page has 26 tiles in the source's order: Town Projects 5, AMRUT 5,
AMRUT 2.0 16 (the filter counts are hard-coded in the chip buttons; update them
when adding tiles). The home preview and Projects works show the 7 featured works.
To add one: home `.gal__i` gets `<img class="gal__ph" src alt>` (no `data-slot`);
gallery `.gp__btn` (class `has-img`) gets the path in `data-src` and an
`<img src width height alt loading="lazy">` first child; Projects `.wk__vis` gets
`has-img` and an `<img>` first child, and loses `data-slot`.

## Content to verify with TUFIDC

- "Smart Cities Mission" under What TUFIDC does (financing model section) came
  from the client brief; the rest of the site names TUFIDC as State Mission
  Directorate for AMRUT and AMRUT 2.0 only.
- Leadership cards carry no quotes on purpose: the earlier ones had no known
  source. Add a quote only with a cited source (speech, press release).

The originals live on the current site (Armoor, Khammam running track,
Ramagundam, Suryapet, and the AMRUT / AMRUT 2.0 works photos). To wire them in,
replace each placeholder's background with the real image and drop the
`data-slot` label and its `::before` rule.

## Client decisions (Dec 2026)

- Base type is 18px (`html{font-size:112.5%}`); the client found 16px too small. Most sizes are rem.
- Projects hero: the old moving lines were rejected. It now has `.ph__bg--calm` (drifting glows,
  light sweep over a dot grid) plus a canvas "fund network" (`.cnet`, inline script in projects.html):
  nodes, links, pulses along links, ripples; pauses off-screen; still frame for reduced motion.
- Projects "Works by ULB" shows 8 works until "Show all" (LIMIT in the works script); any
  filter shows every match. Assistance streams sit in two columns. Both keep the page short.
- The Projects map shows exactly 132 dots, one per ULB in Telangana, spaced evenly
  (not at real locations; the caption says so). Regenerate them if the state outline changes.
- Footer line reads "An initiative under Municipal Administration Department, Government of Telangana."
  The Contact section's first link column is "Important Links" and includes NIUM (nium.org.in).
