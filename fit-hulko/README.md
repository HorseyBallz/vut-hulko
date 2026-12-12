<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.svg">
    <img src="docs/logo-light.svg" alt="Hulko" width="360">
  </picture>
</p>

**[🇸🇰 Slovenská verzia nižšie](#slovensky) · [🇨🇿 Česká verze níže](#cesky)**

**Hulko** is a study index for **Bachelor in Information Technology (BIT)** students at the Faculty of Information Technology, Brno University of Technology (FIT VUT / BUT). Enter your points and it works out credits, grades and what you still need.

### ▶ Open it: **[fit.hulko.xyz](https://fit.hulko.xyz)**

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png">
    <img src="docs/screenshot-light.png" alt="Hulko on a computer: the 1st-year winter courses with their points, statuses and what each exam still needs" width="640">
  </picture>
  <img src="docs/screenshot-phone.png" alt="Hulko on a phone" width="170">
</p>

On a phone you can add it to your home screen: it then opens like an app and works offline.

> Unofficial student tool. It is not made or run by VUT or FIT. Always check the official rules and your course pages.

## What it does

- **Every BIT course** of all three years, with its tests, projects and exam terms from the course pages, plus the optional courses you pick from the BIT plan, with the English (B1 or higher) and technical-course requirements checked.
- **Credits and the semester minimum.** A progress bar against the credits you need: 15 in the 1st semester, 30 a year. A countdown runs to the end of the exam period.
- **Automatic statuses.** Course credit reached, passed with a grade (A–F), at risk, or failed. That includes a second zero test in IDM / ILG and three failed exam terms. Failed courses can be retaken next year, or undone if you misclicked.
- **What-if slider.** See which exam score gives which grade.
- **Weighted average** using the BUT formula (A 1 … F 4).
- **Credits.** A semester, a year or the whole study in one window: passed, in progress, planned and failed credits, checked against FIT's rules (at least 30, at most 65 a year).
- **Paste points from Studis.** Copy a course's *Dílčí hodnocení* table and the tracker fills in the matching rows.
- **Dates.** Exam terms and project deadlines with countdowns, all in one list, and *Add all to calendar* (.ics).
- **Average goal.** See what average your remaining courses need.
- **Timetable import.** Load your week from Studis (iCal) and tests and exams get their start time, with hours and minutes in the countdowns.
- **Setup guide** on your first visit: language, theme, year, layout and timetable, step by step.
- **Your own layout.** Drag the windows and course cards into any order, and hide the windows you don't need.
- **English / Slovak**, light / dark theme, and a low-animation mode for slower computers.
- **Version history** inside the app (Settings → About).

## Your data

Your points stay **in your own browser** on your device and are never sent anywhere, unless you turn on **Cloud sync** (Settings → Your data): then they are encrypted on your device with a code only your devices have, and the server keeps only that encrypted copy. Every browser keeps its own copy. To move to another device, use **Settings → Your data → Move to another device** (a code or QR code), or **Backup** to save a file.

## Run it yourself

No build step. Clone the repo and serve the folder with any static server, then open http://localhost:8000:

```sh
git clone https://github.com/HorseyBallz/vut-hulko.git
cd vut-hulko/fit-hulko
python3 -m http.server 8000
```

Opening `index.html` straight from disk does not work, because the page loads one script from `/js/`, a path that only works from a server. Cloud sync needs the hosted site; everything else works locally.

## Project layout

| Path | What it is |
|---|---|
| `index.html` | The tracker page |
| `js/` | App code, one file per area: `app.js` (state), `settings.js`, `features.js`, `strings*.js` (texts), `changelog*.js` (version history) |
| `css/` | `tokens.css` (colours, sizes), `app.css`, `look.css`, `fun.css` |
| `fonts/` | Figtree, self-hosted |
| `functions/` | Cloudflare Pages Functions: the encrypted cloud sync API |
| `img/` | Faculty logos, app icons and favicons |
| `docs/` | The logo and screenshots in this README (not part of the site) |
| `sw.js`, `manifest.webmanifest` | Offline support and the home-screen app |
| `import.html`, `export.html` | Moving saved data from hulko.xyz to fit.hulko.xyz |
| `_headers`, `_routes.json` | Cloudflare Pages security headers and routing |

The site is hosted on Cloudflare Pages.

## Found a mistake?

Wrong points, a rule that doesn't match, or a bug: [open an issue](https://github.com/HorseyBallz/vut-hulko/issues/new?title=%5BFIT%5D%20). The tracker also has a link in **Settings → About**.

## Versions

Every version is its own commit and tag, from `fit-v1.0.0` to the newest, numbered major.minor.patch. See the [tags](https://github.com/HorseyBallz/vut-hulko/tags) or the [commit history](https://github.com/HorseyBallz/vut-hulko/commits/main/fit-hulko).

## Credits

Made by Filipko & Claude ❤️. Rules are based on the BUT Study and Examination Rules and the FIT BIT study plan.

## License

The code is open source under the [MIT License](LICENSE). The faculty logo files (`img/logo-*.webp`) belong to Brno University of Technology / FIT and are not covered by it.

---

<a id="slovensky"></a>

# Hulko (slovensky)

**Hulko** je študijný index pre študentov **bakalárskeho programu Informačné technológie (BIT)** na Fakulte informačních technologií VUT v Brne. Zadáš body a on spočíta kredity, známky a čo ti ešte chýba.

### ▶ Otvoriť: **[fit.hulko.xyz](https://fit.hulko.xyz)**

Na mobile si ho môžeš pridať na plochu: potom sa otvára ako aplikácia a funguje aj offline.

> Neoficiálny študentský nástroj. Nevytvorilo ho ani ho neprevádzkuje VUT ani FIT. Vždy si over oficiálne pravidlá a stránky predmetov.

## Čo vie

- **Všetky predmety BIT** zo všetkých troch ročníkov, s testami, projektmi a termínmi skúšok zo stránok predmetov, plus voliteľné predmety, ktoré si vyberieš z plánu BIT, s kontrolou angličtiny (B1 alebo vyššie) a technického predmetu.
- **Kredity a semestrálne minimum.** Lišta postupu voči potrebným kreditom: 15 v 1. semestri, 30 za ročník. Beží odpočet do konca skúškového.
- **Automatické stavy.** Zápočet, absolvované so známkou (A–F), ohrozené alebo neúspešné. Patrí sem aj druhá nula z testu v IDM / ILG a tri neúspešné termíny. Neúspešný predmet môžeš zopakovať budúci rok alebo vrátiť, ak to bol omyl.
- **Posuvník „čo ak“.** Ukáže, aké body zo skúšky dajú akú známku.
- **Vážený priemer** podľa vzorca VUT (A 1 … F 4).
- **Kredity.** Semester, ročník alebo celé štúdium v jednom okne: získané, prebiehajúce, naplánované a neúspešné kredity, skontrolované podľa pravidiel FIT (aspoň 30, najviac 65 za ročník).
- **Vloženie bodov zo Studisu.** Skopíruj tabuľku *Dílčí hodnocení* predmetu a tracker doplní zodpovedajúce riadky.
- **Dátumy.** Termíny skúšok a odovzdaní s odpočtom, všetky v jednom zozname, a *Pridať všetko do kalendára* (.ics).
- **Cieľový priemer.** Ukáže, aký priemer potrebujú zvyšné predmety.
- **Import rozvrhu.** Načítaj svoj týždeň zo Studisu (iCal) a písomky aj skúšky dostanú čas začiatku, s hodinami a minútami v odpočtoch.
- **Sprievodca nastavením** pri prvej návšteve: jazyk, vzhľad, ročník, rozloženie a rozvrh, krok za krokom.
- **Vlastné rozloženie.** Okná aj karty predmetov poprehadzuješ ťahaním a nepotrebné okná skryješ.
- **Slovenčina / angličtina**, svetlý / tmavý vzhľad a úsporný režim animácií pre slabšie počítače.
- **História verzií** priamo v aplikácii (Nastavenia → O aplikácii).

## Tvoje údaje

Tvoje body ostávajú **v tvojom prehliadači** na tvojom zariadení a nikam sa neposielajú, iba ak zapneš **Synchronizáciu v cloude** (Nastavenia → Tvoje údaje): vtedy sa zašifrujú v zariadení kódom, ktorý majú len tvoje zariadenia, a server uchováva len túto zašifrovanú kópiu. Každý prehliadač má vlastnú kópiu. Na presun do iného zariadenia použi **Nastavenia → Tvoje údaje → Presun na iné zariadenie** (kód alebo QR kód), alebo **Záloha** na uloženie do súboru.

## Spustenie u seba

Netreba nič zostavovať. Naklonuj repozitár, spusti v priečinku ľubovoľný statický server a otvor http://localhost:8000:

```sh
git clone https://github.com/HorseyBallz/vut-hulko.git
cd vut-hulko/fit-hulko
python3 -m http.server 8000
```

Otvoriť `index.html` priamo z disku nefunguje, lebo stránka načítava skripty z `/js/`. Synchronizácia v cloude potrebuje hostovanú stránku, všetko ostatné funguje aj lokálne.

Popis priečinkov je v [anglickej časti](#project-layout).

## Našiel si chybu?

Nesprávne body, pravidlo, ktoré nesedí, alebo chyba: [otvor issue](https://github.com/HorseyBallz/vut-hulko/issues/new?title=%5BFIT%5D%20). Odkaz je aj v trackeri v **Nastavenia → O aplikácii**.

## Verzie

Každá verzia je samostatný commit a tag, od `fit-v1.0.0` po najnovšiu, číslované hlavná.vedľajšia.oprava. Pozri [tagy](https://github.com/HorseyBallz/vut-hulko/tags) alebo [históriu commitov](https://github.com/HorseyBallz/vut-hulko/commits/main/fit-hulko).

## Autori

Made by Filipko & Claude ❤️. Pravidlá vychádzajú zo Studijního a zkušebního řádu VUT a študijného plánu BIT na FIT.

## Licencia

Kód je open source pod [licenciou MIT](LICENSE). Súbory s logom fakulty (`img/logo-*.webp`) patria VUT v Brne / FIT a licencia sa na ne nevzťahuje.

---

<a id="cesky"></a>

# Hulko (česky)

**Hulko** je studijní index pro studenty **bakalářského programu Informační technologie (BIT)** na Fakultě informačních technologií VUT v Brně. Zadáš body a on spočítá kredity, známky a co ti ještě chybí.

### ▶ Otevřít: **[fit.hulko.xyz](https://fit.hulko.xyz)**

Na mobilu si ho můžeš přidat na plochu: pak se otevírá jako aplikace a funguje i offline.

> Neoficiální studentský nástroj. Nevytvořilo ho ani ho neprovozuje VUT ani FIT. Vždy si ověř oficiální pravidla a stránky předmětů.

## Co umí

- **Všechny předměty BIT** ze všech tří ročníků, s testy, projekty a termíny zkoušek ze stránek předmětů, plus volitelné předměty, které si vybereš z plánu BIT, s kontrolou angličtiny (B1 nebo vyšší) a technického předmětu.
- **Kredity a semestrální minimum.** Lišta postupu vůči potřebným kreditům: 15 v 1. semestru, 30 za ročník. Běží odpočet do konce zkouškového.
- **Automatické stavy.** Zápočet, absolvováno se známkou (A–F), ohroženo nebo neúspěšné. Patří sem i druhá nula z testu v IDM / ILG a tři neúspěšné termíny. Neúspěšný předmět můžeš zopakovat příští rok nebo vrátit, pokud to byl omyl.
- **Posuvník „co když“.** Ukáže, jaké body ze zkoušky dají jakou známku.
- **Vážený průměr** podle vzorce VUT (A 1 … F 4).
- **Kredity.** Semestr, ročník nebo celé studium v jednom okně: získané, probíhající, naplánované a neúspěšné kredity, zkontrolované podle pravidel FIT (aspoň 30, nejvýše 65 za ročník).
- **Vložení bodů ze Studisu.** Zkopíruj tabulku *Dílčí hodnocení* předmětu a tracker doplní odpovídající řádky.
- **Data.** Termíny zkoušek a odevzdání s odpočtem, všechny v jednom seznamu, a *Přidat vše do kalendáře* (.ics).
- **Cílový průměr.** Ukáže, jaký průměr potřebují zbývající předměty.
- **Import rozvrhu.** Načti svůj týden ze Studisu (iCal) a písemky i zkoušky dostanou čas začátku, s hodinami a minutami v odpočtech.
- **Průvodce nastavením** při první návštěvě: jazyk, vzhled, ročník, rozložení a rozvrh, krok za krokem.
- **Vlastní rozložení.** Okna i karty předmětů přeházíš tažením a nepotřebná okna skryješ.
- **Slovenština / angličtina**, světlý / tmavý vzhled a úsporný režim animací pro slabší počítače.
- **Historie verzí** přímo v aplikaci (Nastavenia → O aplikácii).

## Tvoje data

Tvoje body zůstávají **v tvém prohlížeči** na tvém zařízení a nikam se neposílají, jen pokud zapneš **Synchronizáciu v cloude** (Nastavenia → Tvoje údaje): pak se zašifrují v zařízení kódem, který mají jen tvoje zařízení, a server uchovává jen tuto zašifrovanou kopii. Každý prohlížeč má vlastní kopii. Pro přesun na jiné zařízení použij **Nastavenia → Tvoje údaje → Presun na iné zariadenie** (kód nebo QR kód), nebo **Záloha** pro uložení do souboru.

## Spuštění u sebe

Není třeba nic sestavovat. Naklonuj repozitář, spusť ve složce libovolný statický server a otevři http://localhost:8000:

```sh
git clone https://github.com/HorseyBallz/vut-hulko.git
cd vut-hulko/fit-hulko
python3 -m http.server 8000
```

Otevřít `index.html` přímo z disku nefunguje, protože stránka načítá skripty z `/js/`. Synchronizace v cloudu potřebuje hostovanou stránku, všechno ostatní funguje i lokálně.

Popis složek je v [anglické části](#project-layout).

## Našel jsi chybu?

Špatné body, pravidlo, které nesedí, nebo chyba: [otevři issue](https://github.com/HorseyBallz/vut-hulko/issues/new?title=%5BFIT%5D%20). Odkaz je i v trackeru v **Nastavenia → O aplikácii**.

## Verze

Každá verze je samostatný commit a tag, od `fit-v1.0.0` po nejnovější, číslované hlavní.vedlejší.oprava. Viz [tagy](https://github.com/HorseyBallz/vut-hulko/tags) nebo [historii commitů](https://github.com/HorseyBallz/vut-hulko/commits/main/fit-hulko).

## Autoři

Made by Filipko & Claude ❤️. Pravidla vycházejí ze Studijního a zkušebního řádu VUT a studijního plánu BIT na FIT.

## Licence

Kód je open source pod [licencí MIT](LICENSE). Soubory s logem fakulty (`img/logo-*.webp`) patří VUT v Brně / FIT a licence se na ně nevztahuje.
