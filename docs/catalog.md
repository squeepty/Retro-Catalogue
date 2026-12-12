# Catalog provenance

`src/data/systems.js` transcribes **all 53 rows** in the supplied `retro.pdf`, in their original order, and includes the **1977 Apple II** from the original Retro History note. The catalog spans 1976–2000 and contains **22 computer entries and 32 console entries**, including **8 handheld entries**. Each grouped family counts as one entry.

The source entries determine grouping and the displayed `year`. The entry-level `sourceNote` explains grouped releases, regional names and known discrepancies. The descriptions and manufacturer labels are original editorial text.

## Data contract

| Field | Meaning |
| --- | --- |
| `id` | Stable slug used for filtering, links and the separate image manifest. |
| `year` | Year listed in the source, which can reflect a specific region or the first model in a group. |
| `name` | Readable system name, with familiar abbreviations expanded where useful. |
| `category` | `computer` or `console`; handhelds are consoles. |
| `formFactor` | Optional `handheld` marker. |
| `manufacturer` | Public-facing manufacturer or platform attribution. MSX explicitly has multiple manufacturers. |
| `description` | Short original description of the system. |
| `wikipediaUrl` | Corresponding Wikipedia article; normally the PDF's exact hyperlink. |
| `sourceLabel` | Original row label, including emulator notes; whitespace and PDF-specific punctuation glyphs normalized. |
| `source` | Optional `note` marker for the Apple II entry. Other entries come from the PDF. |
| `sourceUrl` | Original PDF hyperlink when different from the reader-facing Wikipedia link. |
| `sourceNote` | Explanation of source grouping, date or link differences. |

The catalog intentionally contains no DOM, fetching or image-loading behavior. A future CMS or API can supply the same records without changing the timeline's rendering model. Keep IDs stable when enriching an existing entry.

## Source extraction and link handling

The source was read using both text extraction and embedded hyperlink annotations:

```sh
pdftotext -layout retro.pdf -
pdftohtml -xml -stdout retro.pdf
```

Text extraction alone omits the hyperlink destinations. The XML annotations contain 53 links, including one Sega Retro link. Emulator names in parentheses were retained in `sourceLabel`, rather than being presented as part of hardware names.

Two links need explicit handling:

- **Acorn Electron:** the PDF hyperlink mistakenly points to the SG-1000 article. `wikipediaUrl` opens [Acorn Electron](https://en.wikipedia.org/wiki/Acorn_Electron); `sourceUrl` preserves the original SG-1000 destination.
- **Othello Multivision:** the PDF points to [Sega Retro](https://segaretro.org/Othello_Multivision). That original link is preserved in `sourceUrl`; `wikipediaUrl` opens [SG-1000](https://en.wikipedia.org/wiki/SG-1000), whose history section covers the Othello Multivision. This is a shared article, not an invented standalone Wikipedia page. Sega Retro returned HTTP 403 during research; its URL was read directly from the PDF.

All other PDF entries preserve their embedded Wikipedia destinations, including percent-encoded punctuation. The Apple II uses the Wikipedia link from the original note.

## Dates and system names

The clearest mismatches are the **TI-99/4A**, shown as 1979 and released in 1981, and **Oric-1 & Atmos**, shown as 1982 with releases in 1983 and 1984. Other entries use a single year for several models or pair an early release year with a later regional name.

### Model years

| Entry in the app | Release years |
| --- | --- |
| 1977 · TRS-80 & CoCo | The original TRS-80 dates to 1977. The Color Computer followed in **1980**. [Radio Shack manual archive](https://www.videohistoryproject.org/tandy-corporation-radio-shack-trs-80-color-computer-operation-manual-catalog-no-26-30013002) |
| 1979 · TI-99/4A | **1979** belongs to the TI-99/4. The TI-99/4A arrived in **1981**. [Centre for Computing History](https://www.computinghistory.org.uk/det/1344/TI-99-4A/) |
| 1982 · Oric-1 & Atmos | The Oric-1 went on sale in **1983** and the Atmos in **1984**. [Centre for Computing History](https://www.computinghistory.org.uk/det/66083/Oric-1-16k/) |
| 1982 · Dragon 32 / 64 | The Dragon 32 dates to 1982 and the Dragon 64 to **1983**. [Dragon 32](https://www.computinghistory.org.uk/det/1337/Dragon-32/) · [Dragon 64](https://www.computinghistory.org.uk/det/5772/Dragon-64/) |
| 1983 · Videopac / Videopac+ | The original G7000 dates to **1978**. The Videopac+ G7400 dates to 1983. [G7000](https://www.computinghistory.org.uk/det/2788/Philips-Videopac-G7000/) · [G7400](https://www.computinghistory.org.uk/det/61004/Philips-Videopac-G7400/) |
| 1984 · Thomson MO5 / TO7/70 / TO8 | The MO5 and TO7/70 date to 1984. The TO8 followed in **1986**. [Thomson chronology](https://www.histoireinformatique.info/wp-content/uploads/1984/03/thomson-mo5-to7-to8-histoire.pdf#page=76) |
| 1985 · Commodore Amiga | The 1985 Amiga 1000 debut represents the family. |
| 1998 · Neo Geo Pocket & Color | The original dates to 1998. The Color model arrived in **1999**. [SNK](https://www.snk-corp.co.jp/official/ngpcs/) |
| 1999 · WonderSwan & Color | The original dates to 1999. The Color model arrived in **2000**. [Bandai](https://www.bandai.co.jp/releases/images/3/204.pdf) |

### Names and regional launches

| Entry in the app | Name and launch timing |
| --- | --- |
| 1976 · Fairchild Channel F | It launched in 1976 as the **Video Entertainment System** and became Channel F in 1977. [Kingston University archive](https://www.arcatku.org/exhibit/fairchild-channel-f) |
| 1977 · Atari 2600 | It launched in 1977 as the **Atari VCS**. The Atari 2600 name dates to 1982. [Centre for Computing History](https://www.computinghistory.org.uk/det/71805/Atari-launches-the-VCS-2600-console/) |
| 1978 · Bally Astrocade | The **Bally Professional Arcade** reached stores in 1978. The Astrocade name followed in 1982. [HCI Museum](https://interfacemuseum.com/exhibits/bally-professional-arcade/) |
| 1980 · Commodore VIC-20 | The **VIC-1001** debuted in Japan in 1980. The VIC-20 reached the US and Europe in 1981. [Centre for Computing History](https://www.computinghistory.org.uk/det/65596/Commodore-VIC-1001-RTO/) |
| 1983 · Nintendo Entertainment System | The **Famicom** launched in Japan in 1983. The NES arrived in North America in 1985. [Nintendo](https://press.nintendo.com/CompanyHistory) |
| 1985 · Sega Master System | The **Sega Mark III** launched in Japan in 1985. The Master System branding followed in North America in 1986. [Sega history](https://www.sega.jp/history/companyTimeline/en/) · [Centre for Computing History](https://www.computinghistory.org.uk/det/4034/sega-master-system/) |
| 1987 · PC Engine / TurboGrafx-16 | The PC Engine launched in Japan in 1987 and the TurboGrafx-16 in North America in 1989. [Retro Console Museum](https://retro.chiba.tw/en/consoles/pc-engine/) |
| 1988 · Sega Genesis / Mega Drive | The Mega Drive launched in Japan in 1988 and the Genesis in North America in 1989. [Sega](https://www.sega.jp/history/companyTimeline/en/) |
| 1990 · Super Nintendo | The **Super Famicom** launched in Japan in 1990. The Super NES arrived in North America in 1991. [Nintendo UK](https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Nintendo-History-625945.html) · [Nintendo of America](https://press.nintendo.com/CompanyHistory) |

### Test markets, rentals and retail launches

| Entry in the app | Availability |
| --- | --- |
| 1979 · Mattel Intellivision | Test-marketed in 1979 and widely released in 1980. [Intellivision launch records](https://www.atariarchive.org/mattel-intellivision-game-release-dates/) |
| 1986 · Atari 7800 | Atari planned a test-market launch in 1984. Reports of 1984 sales are disputed, and retail records date the launch to 1986. [Atari Archive](https://www.atariarchive.org/atari-7800-game-release-dates/) |
| 1990 · SNK Neo Geo | The platform debuted in 1990. The home AES was initially available through rental and went on public sale in 1991. [SNK Neo Geo Museum](https://neogeomuseum.snk-corp.co.jp/english/whats/index.php) |

## Supporting research

The linked Wikipedia articles remain the reader-facing reference requested by the project. Manufacturer histories, original manuals and museum collection records were also consulted for context and the above source notes. These links are editorial references, not runtime dependencies.

### Manufacturer histories and original documents

- [Nintendo's official history](https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Nintendo-History-625945.html) describes Game & Watch, the Famicom and Nintendo's later hardware generations.
- [Sega's official timeline](https://www.sega.jp/history/companyTimeline/) distinguishes the 1983 SG-1000, 1985 Mark III, 1988 Mega Drive and 1989 Genesis. The [Mark III hardware page](https://www.sega.jp/history/hard/segamark3/index.html) includes original product brochures and card/cartridge details.
- [Sony Interactive Entertainment's company history](https://sonyinteractive.com/en/our-company/company-history/) and [official PlayStation retrospective](https://www.playstation.com/en-us/playstation-history/1994-ps-one/) document the PlayStation hardware generations.
- [SNK's official history](https://www.snk-corp.co.jp/snk-history/history/) and [Neo Geo museum](https://neogeomuseum.snk-corp.co.jp/english/whats/index.php) describe the arcade/home platform. [SNK's Neo Geo Pocket Color page](https://www.snk-corp.co.jp/official/ngpcs/) explicitly dates the Color model to 1999.
- [Bandai's August 2000 press release](https://www.bandai.co.jp/releases/images/3/204.pdf) announces the WonderSwan Color for December 2000.
- [Radio Shack's 1980 Color Computer operation manual](https://www.videohistoryproject.org/tandy-corporation-radio-shack-trs-80-color-computer-operation-manual-catalog-no-26-30013002), preserved by the Video History Project, documents the later Color Computer and its keyboard, television, joystick and cassette interfaces.
- [Oric Owner issue 6](https://www.defence-force.org/computing/oric/library/lib_magazine/oricowner/files/OricOwner_06.pdf) carries the contemporary Atmos launch announcement and keyboard/case description.
- [Exidy's 1979 Sorcerer software manual](https://bitsavers.computerhistory.org/pdf/exidy/Sorcerer_Software_Manual_Apr79.pdf) documents its ROM-based software, alongside the [Smithsonian's physical Sorcerer collection record](https://www.si.edu/object/exidy-sorcerer-microcomputer%3Anmah_334653).
- [Miles Gordon Technology's SAM Coupé technical manual](https://sam.speccy.cz/systech/sam-coupe_tech-man_v3-0.pdf) documents the computer and manufacturer.
- [Philips' original Videopac+ G7400 instructions](https://www.manualslib.de/manual/1153786/Philips-Videopacplus-G7400.html) document the hardware and operation.

### Museum records and additional date context

- [Computer History Museum: Fairchild Channel F](https://www.computerhistory.org/revolution/digital-logic/12/284/1562) identifies the removable ROM cartridge milestone.
- [Centre for Computing History: 1981 timeline](https://www.computinghistory.org.uk/cgi/computing-timeline.pl?year=1981) places the TI-99/4A release in 1981.
- [Centre for Computing History: Oric-1](https://www.computinghistory.org.uk/det/66083/Oric-1-16k/) records the 1983 Oric-1 and 1984 Atmos.
- [Centre for Computing History: Dragon 32](https://www.computinghistory.org.uk/det/1337/Dragon-32/) records the 1982/1983 model dates and memory-based naming.
- [Centre for Computing History: Vectrex](https://www.computinghistory.org.uk/sec/15376/Vectrex/) describes the integrated vector monitor and screen overlays.
- [Centre for Computing History: VIC-1001](https://www.computinghistory.org.uk/det/65596/Commodore-VIC-1001/) distinguishes the 1980 Japanese model from later VIC-20 releases.
- [The Archive of Retro Computing at Kingston University: SAM Coupé](https://www.arcatku.org/exhibit/sam-coupe) provides collection context for the late British 8-bit machine.

Descriptions avoid sales totals, exact launch prices and detailed performance claims. Photographs are representative of the named hardware or family; image provenance belongs in the separate image manifest and image-credit documentation.
