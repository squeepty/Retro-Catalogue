# Catalog data and sources

`src/data/systems.js` contains **100 hardware entries** spanning 1972–2000. The collection includes **57 computer entries and 43 console entries**, ten of them handhelds. Each grouped family counts as one entry.

The timeline generally follows the original catalog’s dates and model groupings. Split models and later additions use the historical sources listed here. The entry-level `sourceNote` explains grouped releases, regional names and known discrepancies. The descriptions and manufacturer labels are original editorial text.

## Data contract

| Field | Meaning |
| --- | --- |
| `id` | Stable slug used for filtering, links and the separate image manifest. |
| `year` | Displayed year, which can reflect a specific region or the first model in a group. |
| `name` | Readable system name, with familiar abbreviations expanded where useful. |
| `category` | `computer` or `console`; handhelds are consoles. |
| `formFactor` | Optional `handheld` marker. |
| `manufacturer` | Public-facing manufacturer or platform attribution. The brand filter offers each name separately when the attribution uses a slash, as in `NEC / Hudson Soft`. |
| `description` | Short original description of the system. |
| `wikipediaUrl` | Wikipedia article linked from the timeline. |
| `sourceLabel` | Catalog label or alternate names for the displayed model. Used in search. |
| `source` | Optional provenance marker. `note` identifies the Apple II from the original Retro History note, `addition` identifies later catalog additions, and `model` identifies an extra card split from an original catalog entry. |
| `pdfEntry` | Optional year, label or URL from the original catalog for an entry split into individual models. |
| `sourceUrl` | Original catalog link when it differs from the reader-facing Wikipedia link. |
| `sourceNote` | Explanation of source grouping, date or link differences. |
| `relatedSystems` | Optional list of system IDs for links to related cards on the timeline. |

French entries with `wikipediaTitle: null` retain the English article link while displaying translated card text.

The catalog intentionally contains no DOM, fetching or image-loading behavior. A future CMS or API can supply the same records without changing the timeline's rendering model. Keep IDs stable when enriching an existing entry.

## Hardware specifications

`src/data/specs.js` stores the seven fields shown in each timeline card’s **Specs** dialog. The entries are keyed by system ID and cover CPU, CPU bit width, clock speed, memory, video, sound and media. Use a string for a value shared by both languages or an `[English, French]` pair for translated text. The optional `model` identifies the configuration shown. The optional `reference` provides a specifications link. The dialog uses the system’s Wikipedia link when a reference is absent.

`cpuBits` describes the main processor and calls out differences in register, data bus or graphics widths where relevant. The Super Nintendo lists a 16-bit CPU with an 8-bit data bus. The PC Engine and TurboGrafx-16 list the 8-bit HuC6280 and identify the 16-bit video controller. [Ricoh 5A22](https://en.wikipedia.org/wiki/Ricoh_5A22) · [PC Engine hardware](https://www.copetti.org/writings/consoles/pc-engine/)

## Source links

- **Acorn Electron** keeps the original SG-1000 destination in `sourceUrl`. The timeline points to the machine’s own Wikipedia article. [Acorn Electron](https://en.wikipedia.org/wiki/Acorn_Electron)
- **Othello Multivision** keeps its Sega Retro destination in `sourceUrl`. The timeline points to the SG-1000 Wikipedia article, which covers the Othello Multivision in its history section. [Sega Retro](https://segaretro.org/Othello_Multivision) · [SG-1000](https://en.wikipedia.org/wiki/SG-1000)
- The **Thomson TO8** card links to wide-dot and its TO JE emulator. [wide-dot](https://www.wide-dot.com/) · [TO JE](https://www.wide-dot.com/toje/)
- The **TO7, TO9, MO6 and Olivetti Prodest PC128** cards link to the DCMOTO desktop emulator. The **MO5 and TO7/70** cards link to browser emulators. [DCMOTO](https://dcmoto.pages-perso.free.fr/emulateur/index.html) · [YAME for MO5](https://scemino.github.io/yame_wp/) · [TO7/70 on TO7.fr](https://to7.fr/demarrage)

## Dates and system names

Some entries use a single year for several models or pair an early release year with a later regional name. The rows below now have a card for each model or regional release.

### Split models

| Original catalog entry | Individual cards |
| --- | --- |
| 1977 · TRS-80 & CoCo | TRS-80 Model I (1977), TRS-80 Color Computer (1980). [TRS-80 Model I](https://www.trs-80.org/model-1/) · [Radio Shack Color Computer manual](https://www.videohistoryproject.org/tandy-corporation-radio-shack-trs-80-color-computer-operation-manual-catalog-no-26-30013002) |
| 1979 · Atari 400/800 | Atari 400 (1979), Atari 800 (1979). [Computer History Museum](https://www.computerhistory.org/timeline/1979/) |
| 1979 · TI-99/4A | TI-99/4 (1979), TI-99/4A (1981). [Centre for Computing History](https://www.computinghistory.org.uk/det/1344/TI-99-4A/) |
| 1982 · Oric-1 & Atmos | Oric-1 (1983), Oric Atmos (1984). [Centre for Computing History](https://www.computinghistory.org.uk/det/66083/Oric-1-16k/) |
| 1982 · Dragon 32/64 | Dragon 32 (1982), Dragon 64 (1983). [Dragon 32](https://www.computinghistory.org.uk/det/1337/Dragon-32/) · [Dragon 64](https://www.computinghistory.org.uk/det/5772/Dragon-64/) |
| 1983 · Videopac / Videopac+ | Philips Videopac G7000 (1978), Philips Videopac+ G7400 (1983). [G7000](https://www.computinghistory.org.uk/det/2788/Philips-Videopac-G7000/) · [G7400](https://www.computinghistory.org.uk/det/61004/Philips-Videopac-G7400/) |
| 1983 · Nintendo Entertainment System | Famicom (1983, Japan), NES (1985, North America). [Nintendo of America](https://press.nintendo.com/CompanyHistory) |
| 1984 · MO5 TO7/70 TO8 | Thomson MO5 (1984), Thomson TO7/70 (1984), Thomson TO8 (1986). [Thomson chronology](https://www.histoireinformatique.info/wp-content/uploads/1984/03/thomson-mo5-to7-to8-histoire.pdf#page=76) |
| 1987 · PC Engine / TurboGrafx-16 | PC Engine (1987, Japan), TurboGrafx-16 (1989, North America). [Retro Console Museum](https://retro.chiba.tw/en/consoles/pc-engine/) |
| 1988 · Sega Genesis | Sega Mega Drive (1988, Japan), Sega Genesis (1989, North America). [Sega history](https://www.sega.jp/history/companyTimeline/en/) |
| 1990 · Super Nintendo | Super Famicom (1990, Japan), Super NES (1991, North America). [Nintendo Japan](https://iwataasks.nintendo.com/interviews/wii/nsmb/1/0/) · [Nintendo of America](https://press.nintendo.com/CompanyHistory) |
| 1998 · Neo Geo Pocket & Color | Neo Geo Pocket (1998), Neo Geo Pocket Color (1999). [Neo Geo Pocket model history](https://manicemu.site/History-NGP/) · [SNK](https://www.snk-corp.co.jp/official/ngpcs/) |
| 1999 · WonderSwan & Color | WonderSwan (1999), WonderSwan Color (2000). [WonderSwan hardware guide](https://swanrevival.com/hardware/consoles/) · [Bandai announcement](https://www.bandai.co.jp/releases/images/3/204.pdf) |

### Model years

| Entry in the app | Release years |
| --- | --- |
| 1974–1975 · Intellec, Altair and IMSAI | The 1974 entry is the 8080-based Intellec 8/MOD 80. The Altair 8800 and the compatible IMSAI both date to 1975. [Museums Victoria](https://collections.museumsvictoria.com.au/items/1172747) · [Computer History Museum](https://www.computerhistory.org/timeline/1975/) · [Smithsonian IMSAI](https://www.si.edu/object/imsai-8080-microcomputer:nmah_1422364) |
| 1976 · Processor Technology Sol-20 | The timeline uses the first shipments in December 1976. Zimul80r lists the machine under 1977. [January 1977 advertisement and shipping history](https://nosher.net/archives/computers/byte_1977-01-00_002a?idx=PROM) · [Zimul80r timeline](https://sarahdragon.com/zimul80r/timeline/) |
| 1977 · Commodore PET | The first PET 2001 combined a monochrome monitor, cassette drive and keyboard. [Computer History Museum](https://www.computerhistory.org/timeline/1977/) |
| 1980 · CPT Word Processors | The CPT 8100 represents the family. Its display year reflects the Science Museum Group’s approximate date. The photo shows a museum example dated to around 1982. [Science Museum Group](https://collection.sciencemuseumgroup.org.uk/objects/co433422/word-processing-system-by-cpt-corp-model-cpt8100) · [Museums Victoria](https://collections.museumsvictoria.com.au/items/1394129) |
| 1982 · Kaypro II | Zimul80r’s timeline and a December 1982 review support 1982. The emulator’s Kaypro page heading uses 1983. [Zimul80r timeline](https://sarahdragon.com/zimul80r/timeline/) · [Contemporary Kaypro II review](https://retrocmp.de/kaypro/1982-12-00_Microcomputing_1982_December_OCR.pdf#page=4) |
| 1982–1986 · Other Thomson and Olivetti models | The TO7 launched in 1982, the TO9 in 1985, and the MO6 and Italian Olivetti Prodest PC128 in 1986. [Thomson chronology](https://www.histoireinformatique.info/wp-content/uploads/1984/03/thomson-mo5-to7-to8-histoire.pdf#page=76) · [HomeComputerMuseum PC128](https://www.homecomputermuseum.nl/en/collectie/olivetti/olivetti-prodest-pc-128/) |
| 1983–1987 · Atari XL, XE and XEGS | The 800XL (1983) represents the XL computers. The 130XE (1985) represents the XE computers. The XEGS (1987) is a console based on the 65XE and uses Atari 8-bit computer cartridges. [Atari 8-bit FAQ](https://atarimuseum.ctrl-alt-rees.com/archives/atari-8-bit-faq/faq-doc-2.html) · [Atari XEGS manual](https://www.atarimania.com/documents/atari-xegs.pdf#page=27) |
| 1984 · Matra Alice 90 | French magazines reviewed the Alice 90 in late 1984. The Vintage Computer Museum dates it to 1985. [Science & Vie Micro, December 1984](https://www.oric.org/ftp/ceo/ceomag/downloads/svm/1984/SVM-12ocr.pdf#page=18) · [Vintage Computer Museum](https://vintagecomputermuseum.com/collection/matra-hachette-alice-90/) |
| 1984 · Commodore Plus/4 | Commodore’s 64 KB model in the TED family came with the 3-Plus-1 software suite in ROM. [Vintage Computer Museum](https://vintagecomputermuseum.com/collection/commodore-plus-4/) |
| 1985 · Commodore Amiga | The 1985 Amiga 1000 debut represents the family. |
| 1995 · Virtual Boy | Nintendo introduced its stereoscopic tabletop system in Japan and North America in 1995. [Nintendo of America](https://press.nintendo.com/CompanyHistory) · [Planet Virtual Boy](https://www.virtual-boy.com/hardware/virtual-boy/) |

### Names and regional launches

| Entry in the app | Name and launch timing |
| --- | --- |
| 1976 · Fairchild Channel F | It launched in 1976 as the **Video Entertainment System** and became Channel F in 1977. [Kingston University archive](https://www.arcatku.org/exhibit/fairchild-channel-f) |
| 1977 · Atari 2600 | It launched in 1977 as the **Atari VCS**. The Atari 2600 name dates to 1982. [Centre for Computing History](https://www.computinghistory.org.uk/det/71805/Atari-launches-the-VCS-2600-console/) |
| 1978 · Bally Astrocade | The **Bally Professional Arcade** reached stores in 1978. The Astrocade name followed in 1982. [HCI Museum](https://interfacemuseum.com/exhibits/bally-professional-arcade/) |
| 1980 · Commodore VIC-20 | The **VIC-1001** debuted in Japan in 1980. The VIC-20 reached the US and Europe in 1981. [Centre for Computing History](https://www.computinghistory.org.uk/det/65596/Commodore-VIC-1001-RTO/) |
| 1985 · Sega Master System | The **Sega Mark III** launched in Japan in 1985. The Master System branding followed in North America in 1986. [Sega history](https://www.sega.jp/history/companyTimeline/en/) · [Centre for Computing History](https://www.computinghistory.org.uk/det/4034/sega-master-system/) |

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
- The 1984 VG5000 used a Z80 and had built-in BASIC. The catalog photo shows the Schneider-branded version. [Philips technical manual](https://www.valoroso.it/file-share/documenti-manuali/Philips-VG-5000-technical-manual.pdf#page=4) · [HomeComputerMuseum](https://www.homecomputermuseum.nl/en/collectie/philips/philips-vg5000/) · [Photo](https://commons.wikimedia.org/wiki/File:Vg5000.jpg)
- A 1984 trade magazine profiled the EXL 100. The Exelvision archive documents its infrared keyboard and French speech synthesizer. [Électronique Pratique, May 1984](https://www.worldradiohistory.com/INTERNATIONAL/Electronique-Pratique/Electronique-Pratique-071-1984-05.pdf#page=8) · [Exelvision archive](https://p7398.webmo.fr/httpdocs/exelvision/website/index.php?page=exl100)

### Museum records and additional date context

- [Vintage Computer Museum collection](https://vintagecomputermuseum.com/collection/)
- [Computer History Museum: Fairchild Channel F](https://www.computerhistory.org/revolution/digital-logic/12/284/1562) identifies the removable ROM cartridge milestone.
- [Centre for Computing History: 1981 timeline](https://www.computinghistory.org.uk/cgi/computing-timeline.pl?year=1981) places the TI-99/4A release in 1981.
- [Centre for Computing History: Oric-1](https://www.computinghistory.org.uk/det/66083/Oric-1-16k/) records the 1983 Oric-1 and 1984 Atmos.
- [Centre for Computing History: Dragon 32](https://www.computinghistory.org.uk/det/1337/Dragon-32/) records the 1982/1983 model dates and memory-based naming.
- [Centre for Computing History: Vectrex](https://www.computinghistory.org.uk/sec/15376/Vectrex/) describes the integrated vector monitor and screen overlays.
- [Centre for Computing History: VIC-1001](https://www.computinghistory.org.uk/det/65596/Commodore-VIC-1001/) distinguishes the 1980 Japanese model from later VIC-20 releases.
- [The Archive of Retro Computing at Kingston University: SAM Coupé](https://www.arcatku.org/exhibit/sam-coupe) provides collection context for the late British 8-bit machine.

Descriptions avoid sales totals, exact launch prices and detailed performance claims. Card captions identify representative hardware, regional variants, and relevant details such as the TO9’s separate keyboard. Image provenance is recorded in the image manifest and the site’s credits.
