<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/hulko-dark.svg">
    <img src="docs/hulko-light.svg" alt="Hulko" width="360">
  </picture>
</p>

# Hulko for VUT

**[🇨🇿 Česká verze níže](#cesky)**

**Hulko** is an unofficial study index for students at Brno University of Technology (VUT): enter your points and it works out course credits, grades, credits and what you still need. Your data stays in your own browser.

This repository holds all nine trackers, one folder each; every folder's README has the details in English, Slovak and Czech. Eight of them build and deploy on their own (`./build.sh`, then `npm run deploy`). `fit-hulko/` is different: it is the FIT tracker exactly as deployed (no build step), copied here at each release.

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

All nine are listed at [hulko.xyz](https://hulko.xyz). FIT, FSI and FEKT came from their own repositories with their whole history. Release notes are in this repository's [releases](https://github.com/HorseyBallz/vut-hulko/releases). The old [fit-hulko](https://github.com/HorseyBallz/fit-hulko) repository is discontinued; FIT lives here now.

Found a wrong rule or points scheme? [Open an issue](https://github.com/HorseyBallz/vut-hulko/issues/new) and put the faculty in the title, e.g. `[FCH]`.

Versions are tagged per tracker: `fit-v5.1.0`, `fsi-v1.1.0`, `fa-v1.0.0` and so on.

Made by Filipko & Claude. MIT License, see [LICENSE](LICENSE); faculty logo files and fonts keep their own terms (see each folder's README).

---

<a id="cesky"></a>

# Hulko pro VUT (česky)

**Hulko** je neoficiální studijní index pro studenty Vysokého učení technického v Brně (VUT): zadáš body a on spočítá zápočty, známky, kredity a co ti ještě chybí. Tvoje data zůstávají v tvém prohlížeči.

Tento repozitář obsahuje všech devět trackerů, každý ve vlastní složce; README v každé složce má podrobnosti anglicky, slovensky a česky. Osm z nich se sestavuje a nasazuje samostatně (`./build.sh`, potom `npm run deploy`). `fit-hulko/` je jiný: je to tracker pro FIT přesně tak, jak je nasazený (bez sestavování), zkopírovaný sem při každém vydání.

| Fakulta | Otevřít | Složka |
|---|---|---|
| FIT, Fakulta informačních technologií | [fit.hulko.xyz](https://fit.hulko.xyz) | [`fit-hulko/`](fit-hulko) |
| FSI, Fakulta strojního inženýrství | [fsi.hulko.xyz](https://fsi.hulko.xyz) | [`fsi-hulko/`](fsi-hulko) |
| FEKT, Fakulta elektrotechniky a komunikačních technologií | [fekt.hulko.xyz](https://fekt.hulko.xyz) | [`fekt-hulko/`](fekt-hulko) |
| FA, Fakulta architektury | [fa.hulko.xyz](https://fa.hulko.xyz) | [`fa-hulko/`](fa-hulko) |
| FaVU, Fakulta výtvarných umění | [favu.hulko.xyz](https://favu.hulko.xyz) | [`favu-hulko/`](favu-hulko) |
| FAST, Fakulta stavební | [fast.hulko.xyz](https://fast.hulko.xyz) | [`fast-hulko/`](fast-hulko) |
| FCH, Fakulta chemická | [fch.hulko.xyz](https://fch.hulko.xyz) | [`fch-hulko/`](fch-hulko) |
| FP, Fakulta podnikatelská | [fp.hulko.xyz](https://fp.hulko.xyz) | [`fp-hulko/`](fp-hulko) |
| ÚSI, Ústav soudního inženýrství | [usi.hulko.xyz](https://usi.hulko.xyz) | [`usi-hulko/`](usi-hulko) |

Všech devět je na [hulko.xyz](https://hulko.xyz). FIT, FSI a FEKT přišly z vlastních repozitářů i s celou historií. Poznámky k vydáním jsou v [releases](https://github.com/HorseyBallz/vut-hulko/releases) tohoto repozitáře. Starý repozitář [fit-hulko](https://github.com/HorseyBallz/fit-hulko) je ukončený; FIT je teď tady.

Našel jsi špatné pravidlo nebo bodování? [Otevři issue](https://github.com/HorseyBallz/vut-hulko/issues/new) a do názvu dej fakultu, např. `[FCH]`.

Verze mají tagy podle trackeru: `fit-v5.1.0`, `fsi-v1.1.0`, `fa-v1.0.0` a tak dále.

Made by Filipko & Claude. Licence MIT, viz [LICENSE](LICENSE); soubory s logy fakult a písma mají vlastní podmínky (viz README v každé složce).
