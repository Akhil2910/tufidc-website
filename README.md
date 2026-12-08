# TUFIDC Website

Revamp of the TUFIDC site — Telangana Urban Finance & Infrastructure Development
Corporation Limited, Municipal Administration & Urban Development Department,
Government of Telangana.

Prepared by NIUM.

## Running it

No build step. Images live in `assets/`, so serve the folder rather than
opening the file directly:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## What's here

| File | |
|---|---|
| `index.html` | Home page |
| `projects.html` | Projects — programmes, connections, featured works |
| `gallery.html` | Photo gallery with filter and lightbox |
| `organisation.html` | Organogram and Our Team (placeholders until TUFIDC confirms details) |
| `assets/site.css`, `assets/site.js` | Styles and behaviour shared by all pages |
| `assets/` | Logos (Telangana emblem, TUFIDC, Telangana Rising 2047) and leadership portraits |
| `CLAUDE.md` | Design system, conventions and content rules |

## Design

Layout follows the NIUM site; colours follow the TUFIDC logo; typography and
the matte finish follow Invest Telangana. Indigo `#2E3191` with the logo green
`#03A65A` as accent and the logo's magenta/purple/sky swoosh as secondary
colours, Ubuntu over Mulish, soft indigo-tinted shadows and a fine grain overlay.

## Sections

Home: hero (5 rotating slides) · news ticker · key figures · leadership ·
schemes accordion (TUFIDC Assistance, AMRUT, AMRUT 2.0, UCF & EAPs) · about with
vision and mission · financing model and key functions · AMRUT 2.0 flagship
band · photo gallery preview · RTI Act · contact · footer.

Projects and Photo Gallery are separate pages, linked from the main nav.

## Accessibility

Skip link. All motion respects `prefers-reduced-motion`. The custom cursor is
limited to fine-pointer devices.

## Still to do

Gallery photographs. The 7 gallery tiles are labelled placeholders — see the
open task in `CLAUDE.md`.
