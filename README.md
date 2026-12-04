# TUFIDC Website

Revamp of the TUFIDC site — Telangana Urban Finance & Infrastructure Development
Corporation Limited, Municipal Administration & Urban Development Department,
Government of Telangana.

Prepared by NIUM-IT.

## Running it

No build step. Open `index.html` in a browser.

For a local server:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## What's here

| File | |
|---|---|
| `index.html` | The entire site — markup, styles and script in one file |
| `CLAUDE.md` | Design system, conventions and content rules |

## Design

Layout follows the NIUM site; colour, typography and the matte finish follow
Invest Telangana. Indigo `#2D308F` with an orange `#EF6106` accent, Ubuntu over
Mulish, soft indigo-tinted shadows and a fine grain overlay.

## Sections

Hero (5 rotating slides) · news ticker · key figures · leadership · schemes
accordion (TUFIDC Assistance, AMRUT, AMRUT 2.0, UCF & EAPs) · about with vision
and mission · AMRUT 2.0 flagship band · photo gallery · RTI Act · contact ·
footer.

## Accessibility

Skip link, three text sizes, and three contrast themes (dark, light, and sepia
low-glare). All motion respects `prefers-reduced-motion`. The custom cursor is
limited to fine-pointer devices.

## Still to do

Photographs. Every image position is a labelled placeholder — see the open task
in `CLAUDE.md`.
