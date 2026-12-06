---
name: Hulko FEKT
description: An unofficial study tracker for FEKT VUT bachelor's students, wearing every course's credits as a resistor's colour code.
colors:
  fekt-blue: "#004e9b"
  on-fekt-blue: "#ffffff"
  mark-deep-blue: "#00356c"
  signal-orange: "#e2700b"
  signal-orange-ink: "#b45309"
  cool-ground: "#f8fafd"
  card-white: "#ffffff"
  night-ink: "#0b1a2e"
  slate-muted: "#4a5c72"
  hairline: "#cdd6e2"
  blue-wash: "#e0eaf6"
  pass-green: "#13703a"
  fail-red: "#c3132f"
  risk-amber: "#8a6400"
  resistor-body: "#a7c6e6"
  lead-wire: "#8d97a3"
  band-0-black: "#1d1d1f"
  band-1-brown: "#7b4a1e"
  band-2-red: "#d42a2a"
  band-3-orange: "#ef7d16"
  band-4-yellow: "#f2c40c"
  band-5-green: "#2c9a45"
  band-6-blue: "#2563c9"
  band-7-violet: "#7c3fa3"
  band-8-grey: "#8b9097"
  band-9-white: "#f4f4f2"
  tolerance-gold: "#c9a033"
  tolerance-silver: "#b8bcc2"
typography:
  wordmark:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  display:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  headline:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  body-strong:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
  label:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "12.5px"
    fontWeight: 500
rounded:
  bar: "2px"
  pill: "4px"
  field: "5px"
  sheet: "6px"
  segment: "7px"
  resistor: "9px"
spacing:
  hair: "2px"
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "22px"
  section: "28px"
components:
  button-primary:
    backgroundColor: "{colors.fekt-blue}"
    textColor: "{colors.on-fekt-blue}"
    rounded: "{rounded.sheet}"
    padding: "7px 14px"
  button-plain:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.sheet}"
    padding: "7px 14px"
  button-plain-hover:
    backgroundColor: "{colors.blue-wash}"
  header-band:
    backgroundColor: "{colors.fekt-blue}"
    textColor: "{colors.on-fekt-blue}"
    padding: "22px 0 24px"
  course-card:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.sheet}"
    padding: "16px 18px"
  resistor:
    backgroundColor: "{colors.resistor-body}"
    rounded: "{rounded.resistor}"
    height: "18px"
    padding: "0 12px 0 11px"
  next-up-strip:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.signal-orange-ink}"
    rounded: "{rounded.sheet}"
    padding: "12px 16px"
  chip:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.sheet}"
    padding: "4px 10px"
  segmented-control:
    backgroundColor: "{colors.card-white}"
    rounded: "{rounded.segment}"
    padding: "2px"
  segmented-control-selected:
    backgroundColor: "{colors.fekt-blue}"
    textColor: "{colors.on-fekt-blue}"
    rounded: "{rounded.field}"
  title-block:
    backgroundColor: "{colors.card-white}"
    rounded: "{rounded.sheet}"
    width: "640px"
  title-block-name:
    backgroundColor: "{colors.fekt-blue}"
    textColor: "{colors.on-fekt-blue}"
    padding: "7px 12px"
  programme-option-selected:
    backgroundColor: "{colors.blue-wash}"
    rounded: "{rounded.sheet}"
    padding: "8px 10px"
---

# Design System: Hulko FEKT

## Overview

**Creative North Star: "The Colour Code"**

Every course wears its credits as a resistor's colour bands (IEC 60062): violet is 7, brown black is 10. Every FEKT student reads that code without thinking. The rest of the system stays quiet so the code can speak. A full-width FEKT-blue band carries the mark, the programme line and the tools. Below it sits a near-white ground with a faint blue cast, and white sheets drawn in single 1px hairlines and 6px corners. Every fill is flat. One grotesque, Archivo, sets everything from the wordmark down to the smallest caption.

Density is that of an operating tool for brief checks on a phone between lectures. Each course card has a fixed name plate: code with its resistor, name, status and credits, a points bar, and one line saying what is still needed. Colour is rationed by meaning. Blue is the faculty, orange is the next deadline, green is passed, red is failed, amber is at risk. The band colours stay on resistors.

The system is one layer over the shared Hulko tracker CSS (app.css, look.css, fun.css, inherited from the FIT and FSI trackers). `tokens.css` and `fekt.css` (loaded last) are FEKT's system. Where the base layer still shows through un-overridden, it is inheritance, not FEKT doctrine. Rejected: the category default of grey cards with one blue accent, and FSI's drawing sheet.

**Key Characteristics:**
- A FEKT-blue header band, full bleed, white type and white-outlined square tools on it.
- White sheets on a cool ground, 1px hairlines, 6px corners, no shadows.
- A resistor on every course card, its last band gold once passed, silver while running, absent when failed.
- Signal orange for the next deadline only.
- Archivo throughout, tabular figures for every number.

## Colors

A faculty blue and a cool neutral ground, with saturated colour reserved for the resistor code and a few state roles.

### Primary
- **FEKT Blue** (fekt-blue): the faculty logo's blue. It fills the header band, the title-block name cell, primary buttons, the selected segment, the selected programme's border and version-history majors. In dark mode the band keeps this exact blue while interactive primaries lift to a lighter blue (#3f8ee0) so they read on the dark ground.
- **Mark Deep Blue** (mark-deep-blue): the mark's tile on the header band only, a shade deeper so the tile edge still shows against the band.

### Secondary
- **Signal Orange** (signal-orange, signal-orange-ink): the hairline frame of the next-up strip, plus the label and date of the next deadline in orange ink. The first date in the up-next list takes the same ink.

### Tertiary: the colour code
- **Bands 0–9** (band-0-black … band-9-white): the IEC 60062 digits. They are the same in light and dark, because a resistor doesn't change colour at night.
- **Tolerance Gold / Silver**: the last band. Gold means passed, silver means in progress.
- **Resistor Body** and **Lead Wire**: the pale-blue metal-film body and its grey leads (body #6f93b8 and lead #5d6b7c in dark).

### Neutral
- **Cool Ground** (cool-ground): the page background, a near-white with a faint blue cast (it was a blue-grey #edf1f6 until 1.1.1, which read as grey rather than light).
- **Card White** (card-white): sheets, cards, plain buttons, chips.
- **Night Ink** (night-ink): text, focus outlines, pass-mark ticks on bars, the frame of an open card (ink mixed 38% into the hairline).
- **Slate Muted** (slate-muted): secondary text, group headings, meta lines.
- **Hairline** (hairline): every 1px border.
- **Blue Wash** (blue-wash): hover fill on plain controls, selected programme row.

### State
- **Pass Green**, **Fail Red**, **Risk Amber**: passed, failed, and due-soon-or-at-risk. Amber also colours an at-risk course code and its points fill.

### Named Rules
**The Band Colours Live On Resistors Rule.** The ten band colours, gold and silver appear only on resistors: the course-card resistor and the mark's resistor (brown grey brown gold, 180 credits). They never style chrome, text or charts.

**The One Signal Rule.** In the default look, signal orange marks the next deadline and nothing else. Due-soon and at-risk are amber, a separate role. Orange elsewhere in the interface dilutes the one thing it is for.

**The Red And Green Are States Rule.** Outside resistor bands, red means failed and green means passed, including the fail and pass ends of the grade scale. The official FEKT logo keeps its own published red. Otherwise neither is used for decoration.

**The Logo Untouched Rule.** The official FEKT faculty logo appears on the entry screen and in the footer only, exactly as VUT publishes it. It never goes on the blue band, where it would have to be recoloured.

## Typography

**Display Font:** Archivo (self-hosted variable woff2, weights 300–900; fallback system-ui, -apple-system, Segoe UI, sans-serif)
**Body Font:** Archivo
**Label/Mono Font:** Archivo with tabular figures. There is no separate mono face.

**Character:** One sturdy grotesque at every size. Hierarchy comes from weight (800 for codes, 600 for titles, 400 body) and tight negative tracking on large sizes, never from a second face.

### Hierarchy
- **Wordmark** (700, 34px mobile / 44px from 761px, line-height 1, -0.025em): the entry screen's Hulko heading. The header wordmark is drawn as SVG paths.
- **Display** (800, 24px, 1.1, -0.02em, tabular): the course code on each card, the name plate's anchor.
- **Headline** (600, 24px, -0.01em): section titles (Progress, Dates). Dialogs use 22px.
- **Title** (600, 18px): the up-next title and card-level headings.
- **Body** (400, 15px, 1.5): running text. Notes cap at 70ch.
- **Body strong** (600, 13.5px): the "what is still needed" line on a card.
- **Label** (500, 12–12.5px): meta lines, legends, chips, the next-up key (12.5px, +0.01em). Never uppercase.

### Named Rules
**The One Face Rule.** Archivo for everything, served with the app so it works offline. Numbers use tabular figures in the same face, never a mono font.

## Layout

There is one centred column, max 1080px wide, with at least 16px of side padding (respecting safe-area insets) and 28px between sections. The header band escapes the column to the full window width, through a pseudo-element inset to the viewport edges, so its content stays aligned with the column. Course cards sit in a grid with 16px gaps: three across on desktop, one on mobile. Each card has 16px × 18px of padding inside. Desktop layout starts at 761px and mobile below 760px. The footer title block reflows from three columns to two below 560px. The page never scrolls horizontally (overflow-x clipped).

## Elevation & Depth

The system is flat. Surfaces have no shadow at rest, on hover, or when open. Depth comes from the hairline and the white-on-cool-ground contrast. An open course card darkens its frame toward ink instead of lifting. A planned course is drawn with a dashed hairline and its resistor at 55% opacity.

### Named Rules
**The Flat Fill Rule.** Fills are flat colour. No glows or halos, no striped or gradient fills: planned and in-progress credits are flat tints (the fill at 42%, muted at 30–38%), and a version major is a flat blue tile. A failed state may flash a 2px solid red ring as an outline, never a blur.

## Shapes

Corners are quiet and uniform. Sheets, cards, buttons, square tool buttons, chips and footer cells take 6px. Pills, status tags, grade marks and the next-up key take 4px. Inputs take 5px. The segmented control takes 7px around a 5px thumb. Points bars take 2–3px. The one soft silhouette is the resistor: a 9px-radius capsule, 18px tall, with 2px lead wires reaching 10px out each side. Borders are always a single 1px hairline. Dashed lines mean "not yet real": planned cards and the no-programme note.

## Components

### Buttons
- **Shape:** gently squared (6px).
- **Primary:** FEKT blue fill, white text, 600 weight, 7px × 14px padding.
- **Plain:** card white with a hairline and ink text. Hover fills with blue wash.
- **Danger:** fail-red fill or red outline, for destructive confirmations only.
- **Focus:** 2px ink outline, 2px offset.

### Header tools
- Square 38px tool buttons on the band. Their fill is white at 8% and their border white at 38%; hover raises the fill to 16%. Focus draws a 2px white outline.

### Chips and pills
- **Chips:** card white, hairline, muted 12px text, 6px corners, no shadow.
- **Status pills:** 4px corners, soft state tint (blue wash for in progress, red fill for failed, green text for passed).

### Cards / Containers
- **Corner Style:** 6px.
- **Background:** card white on cool ground.
- **Shadow Strategy:** none (see Elevation).
- **Border:** 1px hairline. Ink-tinted when open, dashed when planned, red-tinted when failed.
- **Internal Padding:** 16px × 18px on course cards.

### Inputs / Fields
- **Style:** hairline stroke, card fill, 5px corners.
- **Programme picker:** radio rows (6px, hairline, 8px × 10px) whose selected row takes a FEKT-blue border on blue wash. Focus is a 2px ink outline.

### Navigation
- **Segmented control:** card-white track with a hairline, 2px inset, and a sliding FEKT-blue thumb with white text. No shadow on the thumb.

### Signature: the resistor
The resistor follows the code on every course card's first line. Its credit digits are bands in the colour code, 5px wide, with a final tolerance band set 7px apart: gold once passed, silver while running, none when failed. The mark is the same resistor, white on a flat FEKT-blue tile, banded brown grey brown gold (180 credits, the whole bachelor's).

### Signature: the next-up strip
A full-width white sheet framed in a signal-orange hairline. Its key ("Next up") and its date are in orange ink, and the rest is ink and muted.

### Signature: the points bar
An 8px flat bar on one scale per course, 2px corners. The track is ink at 9%. The pass marks are 2px ink ticks at 80%. The fill is slate in progress, green once passed, amber at risk.

### Signature: the title block
The footer credits are laid out like a component label: ruled hairline cells (name, author, unofficial note, version, report link) with the name cell in FEKT blue. It is 640px wide at most and stacks below 560px.

## Do's and Don'ts

### Do:
- **Do** give every course card its resistor, with the credits in IEC 60062 bands and the tolerance band showing the status.
- **Do** keep the header band FEKT blue (#004e9b) in both themes; lift only interactive primaries in dark.
- **Do** draw every sheet with one 1px hairline and 6px corners on the cool ground.
- **Do** set numbers in Archivo with tabular figures.
- **Do** dress seasonal decoration (the December lights) in white and FEKT blues, so red and green stay with the resistors.

### Don't:
- **Don't** use signal orange for anything but the next deadline in the default look.
- **Don't** use band colours, gold or silver outside a resistor.
- **Don't** use red or green except as resistor bands, pass/fail states, or in the official FEKT logo as published.
- **Don't** add shadows, glows, halos, gradient fills or striped fills.
- **Don't** place or recolour the FEKT faculty logo anywhere but the entry screen and footer.
- **Don't** introduce a second typeface or a mono font.
