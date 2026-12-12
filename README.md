<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/hulko-dark.svg">
    <img src="docs/hulko-light.svg" alt="Hulko" width="360">
  </picture>
</p>

# Hulko for VUT

**Hulko** is an unofficial study index for students at Brno University of Technology (VUT): enter your points and it works out course credits, grades, credits and what you still need. Your data stays in your own browser.

This repository holds all nine trackers, one folder each; every folder's README has the details in English and Slovak. Eight of them build and deploy on their own (`./build.sh`, then `npm run deploy`). `fit-hulko/` is different: it is the FIT tracker exactly as deployed (no build step), copied here at each release.

| Faculty | Open it | Folder |
|---|---|---|
| FIT, Faculty of Information Technology | [fit.hulko.xyz](https://fit.hulko.xyz) | [`fit-hulko/`](fit-hulko) |
| FSI, Faculty of Mechanical Engineering | [fsi.hulko.xyz](https://fsi.hulko.xyz) | [`fsi-hulko/`](fsi-hulko) |
| FEKT, Faculty of Electrical Engineering and Communication | [fekt.hulko.xyz](https://fekt.hulko.xyz) | [`fekt-hulko/`](fekt-hulko) |
| FA, Faculty of Architecture | [fa.hulko.xyz](https://fa.hulko.xyz) | [`fa-hulko/`](fa-hulko) |
| FaVU, Faculty of Fine Arts | [favu.hulko.xyz](https://favu.hulko.xyz) | [`favu-hulko/`](favu-hulko) |
| FAST, Faculty of Civil Engineering | [fast.hulko.xyz](https://fast.hulko.xyz) | [`fast-hulko/`](fast-hulko) |
| FCH, Faculty of Chemistry | [fch.hulko.xyz](https://fch.hulko.xyz) | [`fch-hulko/`](fch-hulko) |
| FP, Faculty of Business and Management | [fp.hulko.xyz](https://fp.hulko.xyz) | [`fp-hulko/`](fp-hulko) |
| ÚSI, Institute of Forensic Engineering | [usi.hulko.xyz](https://usi.hulko.xyz) | [`usi-hulko/`](usi-hulko) |

All nine are listed at [hulko.xyz](https://hulko.xyz). FIT, FSI and FEKT came from their own repositories with their whole history. FSI and FEKT release notes are in this repository's [releases](https://github.com/HorseyBallz/vut-hulko/releases); FIT's up to 5.1.0 stay on the old [fit-hulko](https://github.com/HorseyBallz/fit-hulko/releases) repository.

Found a wrong rule or points scheme? [Open an issue](https://github.com/HorseyBallz/vut-hulko/issues/new) and put the faculty in the title, e.g. `[FCH]`.

Versions are tagged per tracker: `fit-v5.1.0`, `fsi-v1.1.0`, `fa-v1.0.0` and so on.

Made by Filipko & Claude. MIT License, see [LICENSE](LICENSE); faculty logo files and fonts keep their own terms (see each folder's README).
