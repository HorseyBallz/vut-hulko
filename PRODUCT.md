# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Static HTML/CSS/JS, a port of the FSI tracker (../fsi-hulko, itself the FIT tracker's code with a programme layer).
`build.sh` builds `site/`; an assets-only Cloudflare Worker would serve it (fekt.hulko.xyz, not deployed yet: build only until the user says).

## Users
Bachelor's students of FEKT VUT Brno (Faculty of Electrical Engineering and Communication), all twelve bachelor's
programmes, first to third year. They check it often and briefly, on a phone between lectures and on a laptop before
an exam period: what do I still need, what is next, am I on track.

## Product Purpose
An unofficial study tracker: students log points, course credits (zápočty), exams and credits per course and see whether
they meet FEKT's rules. Data stays in the browser. English, Slovak and Czech.

## Positioning
Built from FEKT's own published sources: every programme's 2026/27 plan from vut.cz (courses, PV groups with their credit
minima), FEKT dean's directive 3/2026 and its notices (11 credits after the 1st winter semester and 30 a year in 2026/27,
at most 75 enrolled, 6 second resits for the whole study), and the faculty's published exam dates.

## Operating Context
- Programmes: BPC-AMT, BPC-APE, BPC-AUD (two specialisations), BPC-BTB, BPC-EKT, BPC-EMU, BPC-IBE, BPC-MET, BPC-NCP,
  BPC-SEE, BPC-TLI and BPA-ELE (in English, two specialisations). Source: vut.cz/studenti/programy/program/<id>.
- Course categories: compulsory (P), PV A (field), PV B (other fields), optional (volitelné). PV groups are credit
  minima over the whole study; a shortfall in one group can't be made up in another. An enrolled PV course must be passed.
- Grading: A 1, B 1.5, C 2, D 2.5, E 3, F (fail); weighted average (VSP) = Σ(credits × grade) / Σ credits.
- Exams: a regular term, one resit, and second resits (6 for the whole bachelor's study). A compulsory course failed
  twice (on its repeated enrolment) ends the study.

## Capabilities and Constraints
- Same features as the FSI tracker: statuses, what-if slider, weighted average, dates and calendar export, Studis
  timetable import, layout, data transfer between devices, version history.
- Rule numbers change in 2027/28 (15 credits after the 1st semester, 35 a year, SD 3/2026 art. 61); kept as constants.
- Point layouts: hand-checked only for the 1st-year courses most programmes share; other courses start empty (exam out of 100).

## Brand Commitments
- Part of Hulko, made by Filipko & Claude (FIT tracker fit.hulko.xyz, FSI tracker fsi.hulko.xyz). The Hulko name,
  wordmark lettering and app structure are shared; FEKT gets its own visual identity and its own version line from 1.0.0.
- The FEKT faculty logo is shown as VUT publishes it, never recoloured.
- Always says it is unofficial: not made or run by VUT or FEKT.
- Calm and exact in the default look; the fun effects live in fun mode (inherited).

## Evidence on Hand
- vut.cz programme and course pages (2026/27), FEKT SD 3/2026, vyhláška 8/2026 (1st-year harmonogram),
  9/2026 (Vybrané informace o studiu), 12/2026 (winter exam dates for shared courses).
- No user data, testimonials or usage numbers; none may be invented.

## Product Principles
1. The faculty's published rules are the source of truth; a rule we could not verify is left out, not guessed.
2. Quick to read at a glance: what is next and whether you are on track comes first.
3. Your data never leaves your device unless you move it yourself.

## Surfaces
- Tracker app (the whole of src/): Operate.
