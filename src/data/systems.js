/**
 * All rows in retro.pdf, in source order, plus the Apple II from the original note.
 * `year` deliberately preserves the PDF's year, including grouped families.
 * `sourceLabel` retains the source's names and emulator annotations.
 * See docs/catalog.md for editorial choices and verification sources.
 * Images live separately in images.js so this catalog can later come from an API.
 */
export const systems = [
  {
    id: 'channel-f', year: 1976, name: 'Fairchild Channel F', category: 'console', manufacturer: 'Fairchild',
    description: 'The first console with interchangeable ROM cartridges opened the door to a library of games in your living room.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Fairchild_Channel_F', sourceLabel: 'Fairchild Channel F',
  },
  {
    id: 'atari-2600', year: 1977, name: 'Atari 2600', category: 'console', manufacturer: 'Atari',
    description: 'Woodgrain styling, a single-button joystick and swappable cartridges became defining images of home video gaming.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Atari_2600', sourceLabel: 'Atari 2600',
  },
  {
    id: 'trs-80', year: 1977, name: 'TRS-80 & CoCo', category: 'computer', manufacturer: 'Tandy / Radio Shack',
    description: 'Radio Shack brought personal computing to its shop counters with the TRS-80 and, later, the Color Computer.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/TRS-80', sourceLabel: 'TRS-80 & Coco (TRS80 & XRoar)',
    sourceNote: 'The PDF groups these systems under 1977, the original TRS-80 year. The Color Computer followed in 1980.',
  },
  {
    id: 'apple-ii', year: 1977, name: 'Apple II', category: 'computer', manufacturer: 'Apple Computer',
    description: 'Apple paired color graphics and built-in BASIC with a keyboard and eight expansion slots in a single case.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Apple_II', sourceLabel: 'Apple II (Virtual ][)', source: 'note',
    sourceNote: 'The original Retro History note lists the Apple II under Misc. with the Virtual ][ emulator.',
  },
  {
    id: 'odyssey-2', year: 1978, name: 'Magnavox Odyssey 2', category: 'console', manufacturer: 'Magnavox / Philips',
    description: 'A cartridge console with a built-in keyboard, combining living-room games with a taste of computer-style interaction.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Magnavox_Odyssey_2', sourceLabel: 'Magnavox Odyssey 2',
  },
  {
    id: 'exidy-sorcerer', year: 1978, name: 'Exidy Sorcerer', category: 'computer', manufacturer: 'Exidy',
    description: 'Arcade company Exidy entered home computing with a keyboard computer and plug-in ROM-Pac software cartridges.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Exidy_Sorcerer', sourceLabel: 'Exidy Sorcerer (Mame)',
  },
  {
    id: 'bally-astrocade', year: 1978, name: 'Bally Astrocade', category: 'console', manufacturer: 'Bally',
    description: 'A compact game system with a front-mounted keypad and distinctive controllers that combine a joystick with a rotating knob.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Bally_Astrocade', sourceLabel: 'Bally Astrocade (Mame)',
  },
  {
    id: 'atari-400-800', year: 1979, name: 'Atari 400 / 800', category: 'computer', manufacturer: 'Atari',
    description: 'Atari brought its gaming heritage to a family of home computers with color graphics, sound and cartridge software.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Atari_8-bit_computers', sourceLabel: 'Atari 400/800 8-bit computers',
  },
  {
    id: 'ti-99-4a', year: 1979, name: 'TI-99/4A', category: 'computer', manufacturer: 'Texas Instruments',
    description: 'A home computer from Texas Instruments, pairing a full keyboard with BASIC programming and a slot for cartridge software.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/TI-99/4A', sourceLabel: 'TI-99/4A (Mame)',
    sourceNote: '1979 is retained from the PDF and refers to the TI-99/4. The revised TI-99/4A was released in 1981.',
  },
  {
    id: 'intellivision', year: 1979, name: 'Mattel Intellivision', category: 'console', manufacturer: 'Mattel',
    description: 'Mattel paired its home game console with disc controllers, numeric keypads and interchangeable overlays for individual games.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Intellivision', sourceLabel: 'Mattel Intellivision',
    sourceNote: 'The PDF uses the 1979 test-market year; the broader US release followed in 1980.',
  },
  {
    id: 'vic-20', year: 1980, name: 'Commodore VIC-20', category: 'computer', manufacturer: 'Commodore',
    description: 'A friendly keyboard computer that connected to a television, putting colorful games and BASIC programming within reach.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/VIC-20', sourceLabel: 'Vic-20',
    sourceNote: 'The source uses 1980, the Japanese VIC-1001 debut; the VIC-20 reached other markets in 1981.',
  },
  {
    id: 'game-and-watch', year: 1980, name: 'Game & Watch', category: 'console', formFactor: 'handheld', manufacturer: 'Nintendo',
    description: 'Nintendo combined a dedicated LCD game with a digital clock in a series made for playing on the move.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Game_%26_Watch', sourceLabel: 'Game and Watch',
  },
  {
    id: 'zx81', year: 1981, name: 'Sinclair ZX81', category: 'computer', manufacturer: 'Sinclair',
    description: 'A small black case, membrane keyboard and BASIC prompt offered a remarkably simple introduction to home computing.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/ZX81', sourceLabel: 'ZX 81',
  },
  {
    id: 'bbc-micro', year: 1981, name: 'BBC Micro', category: 'computer', manufacturer: 'Acorn',
    description: 'Built for the BBC Computer Literacy Project, Acorn’s machine became closely associated with programming and British classrooms.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/BBC_Micro', sourceLabel: 'BBC Micro',
  },
  {
    id: 'zx-spectrum', year: 1982, name: 'ZX Spectrum', category: 'computer', manufacturer: 'Sinclair',
    description: 'A rainbow stripe, rubber keys and colorful games made Sinclair’s compact computer an unmistakable part of the home-computing era.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/ZX_Spectrum', sourceLabel: 'ZX Spectrum',
  },
  {
    id: 'commodore-64', year: 1982, name: 'Commodore 64', category: 'computer', manufacturer: 'Commodore',
    description: 'The familiar breadbin-shaped computer combined a typewriter-style keyboard with colorful games and the distinctive sound of its SID chip.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Commodore_64', sourceLabel: 'Commodore 64',
  },
  {
    id: 'oric', year: 1982, name: 'Oric-1 & Atmos', category: 'computer', manufacturer: 'Tangerine / Oric',
    description: 'Compact British home computers with color graphics and BASIC, distinguished by the Atmos model’s red-and-black case and improved keyboard.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Oric_(computer)', sourceLabel: 'Tangerine Oric-1 & Atmos',
    sourceNote: 'The PDF groups both models under 1982. The Oric-1 reached the market in 1983 and the Atmos in 1984.',
  },
  {
    id: 'colecovision', year: 1982, name: 'ColecoVision', category: 'console', manufacturer: 'Coleco',
    description: 'Coleco brought arcade favorites home with a cartridge console remembered for its bundled version of Donkey Kong.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/ColecoVision', sourceLabel: 'Colecovision',
  },
  {
    id: 'atari-5200', year: 1982, name: 'Atari 5200', category: 'console', manufacturer: 'Atari',
    description: 'Atari’s larger follow-up console paired cartridge games with analog joysticks, numeric keypads and dedicated pause buttons.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Atari_5200', sourceLabel: 'Atari 5200',
  },
  {
    id: 'vectrex', year: 1982, name: 'Vectrex', category: 'console', manufacturer: 'General Consumer Electronics',
    description: 'A console with its own vector monitor, drawing luminous lines beneath colorful plastic screen overlays.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Vectrex', sourceLabel: 'Vectrex',
  },
  {
    id: 'dragon-32-64', year: 1982, name: 'Dragon 32 / 64', category: 'computer', manufacturer: 'Dragon Data',
    description: 'These Welsh home computers offered full keyboards and BASIC, with their names reflecting 32 or 64 kilobytes of memory.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Dragon_32/64', sourceLabel: 'Dragon 32/64 (Mame) (XRoar)',
    sourceNote: 'The PDF groups the Dragon 32 and 64 under 1982. The Dragon 64 followed in 1983.',
  },
  {
    id: 'msx', year: 1983, name: 'MSX', category: 'computer', manufacturer: 'Multiple manufacturers',
    description: 'A shared home-computer standard promoted by ASCII and Microsoft, bringing compatible software to machines from several manufacturers.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/MSX', sourceLabel: 'ASCII MSX',
    sourceNote: 'MSX is a computer standard used by multiple manufacturers, rather than a single machine made by ASCII.',
  },
  {
    id: 'nes', year: 1983, name: 'Nintendo Entertainment System', category: 'console', manufacturer: 'Nintendo',
    description: 'The Famicom and its international NES counterpart built a cartridge library around the now-familiar directional pad and two action buttons.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Nintendo_Entertainment_System', sourceLabel: 'NES',
    sourceNote: '1983 is the Japanese Famicom release year. The NES debuted in North America in 1985.',
  },
  {
    id: 'coleco-adam', year: 1983, name: 'Coleco Adam', category: 'computer', manufacturer: 'Coleco',
    description: 'Coleco’s home-computer package brought together a keyboard, digital tape storage and a printer for games and everyday work.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Coleco_Adam', sourceLabel: 'Coleco Adam (ColEm)',
  },
  {
    id: 'acorn-electron', year: 1983, name: 'Acorn Electron', category: 'computer', manufacturer: 'Acorn',
    description: 'Acorn brought BBC BASIC to a smaller, lower-cost computer designed for the growing home market.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Acorn_Electron', sourceLabel: 'Acorn Electron (Retroarch)',
    sourceUrl: 'https://en.wikipedia.org/wiki/SG-1000',
    sourceNote: 'The PDF’s Electron link mistakenly points to the SG-1000. The Wikipedia link here opens the Acorn Electron article.',
  },
  {
    id: 'sg-1000', year: 1983, name: 'Sega SG-1000', category: 'console', manufacturer: 'Sega',
    description: 'Sega’s first home video game console brought the company’s arcade ambitions into a compact, cartridge-based machine.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/SG-1000', sourceLabel: 'SG-1000',
  },
  {
    id: 'videopac', year: 1983, name: 'Videopac / Videopac+', category: 'console', manufacturer: 'Philips',
    description: 'Philips extended its keyboard-equipped Videopac family with the G7400, adding detailed backgrounds to compatible games.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Philips_Videopac%2B_G7400', sourceLabel: 'Videopac / Videopac+',
    sourceNote: 'The PDF groups Videopac models under the 1983 Videopac+ G7400 year; the original Videopac belongs to the Odyssey 2 family.',
  },
  {
    id: 'othello-multivision', year: 1983, name: 'Othello Multivision', category: 'console', manufacturer: 'Tsukuda Original',
    description: 'Tsukuda Original’s Japanese console combined a built-in Othello game with hardware based on Sega’s SG-1000 family.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/SG-1000', sourceLabel: 'Othello MultiVision',
    sourceUrl: 'https://segaretro.org/Othello_Multivision',
    sourceNote: 'The PDF links to Sega Retro. Wikipedia covers the Othello Multivision within its SG-1000 article.',
  },
  {
    id: 'thomson', year: 1984, name: 'Thomson MO5 / TO7/70 / TO8', category: 'computer', manufacturer: 'Thomson',
    description: 'A family of French home computers combining built-in keyboards with colorful graphics and BASIC programming.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Thomson_TO7/70', sourceLabel: 'MO5 TO7/70 TO8',
    sourceNote: 'The PDF groups three Thomson models under 1984 and links to the TO7/70. The TO8 was released in 1986.',
  },
  {
    id: 'amstrad-cpc', year: 1984, name: 'Amstrad CPC', category: 'computer', manufacturer: 'Amstrad',
    description: 'The CPC 464 packaged a keyboard computer, built-in cassette deck and dedicated monitor into a complete home-computing setup.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Amstrad_CPC', sourceLabel: 'Amstrad CPC',
  },
  {
    id: 'atari-st', year: 1985, name: 'Atari ST', category: 'computer', manufacturer: 'Atari',
    description: 'A mouse-driven desktop and built-in MIDI ports made the ST a versatile machine for games, creativity and music.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Atari_ST', sourceLabel: 'Atari ST',
  },
  {
    id: 'amiga', year: 1985, name: 'Commodore Amiga', category: 'computer', manufacturer: 'Commodore',
    description: 'Colorful graphics, sampled sound and a multitasking desktop made the Amiga a home for games and digital creativity.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Amiga', sourceLabel: 'Amiga',
    sourceNote: 'The PDF dates the Amiga family to the 1985 Amiga 1000; later models share this entry.',
  },
  {
    id: 'master-system', year: 1985, name: 'Sega Master System', category: 'console', manufacturer: 'Sega',
    description: 'Sega’s colorful 8-bit platform supported cartridge games and, on the original models, thin Sega Card software.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Master_System', sourceLabel: 'Sega Master system',
    sourceNote: 'The source uses 1985, the Japanese Sega Mark III debut. The Master System branding followed in 1986.',
  },
  {
    id: 'atari-7800', year: 1986, name: 'Atari 7800', category: 'console', manufacturer: 'Atari',
    description: 'Atari’s next cartridge console offered new arcade-style games while keeping compatibility with most of the Atari 2600 library.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Atari_7800', sourceLabel: 'Atari 7800',
    sourceNote: '1986 is the wider release used by the PDF; a limited initial launch took place in 1984.',
  },
  {
    id: 'sharp-x68000', year: 1987, name: 'Sharp X68000', category: 'computer', manufacturer: 'Sharp',
    description: 'Sharp’s Japanese personal computer paired a distinctive twin-tower case with a library celebrated for its arcade conversions.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/X68000', sourceLabel: 'Sharp X68000',
  },
  {
    id: 'acorn-archimedes', year: 1987, name: 'Acorn Archimedes', category: 'computer', manufacturer: 'Acorn',
    description: 'Acorn’s ARM-powered computer family brought a new processor architecture to desktop computing, education and games.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Acorn_Archimedes', sourceLabel: 'Acorn Archimedes (online em)',
  },
  {
    id: 'pc-engine', year: 1987, name: 'PC Engine / TurboGrafx-16', category: 'console', manufacturer: 'NEC / Hudson Soft',
    description: 'A compact Japanese console with thin HuCard games, later reaching North America in a larger case as the TurboGrafx-16.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/TurboGrafx-16', sourceLabel: 'PC Engine aka TurboGrafx-16',
    sourceNote: '1987 is the Japanese PC Engine release. The TurboGrafx-16 arrived in North America in 1989.',
  },
  {
    id: 'sega-genesis', year: 1988, name: 'Sega Genesis / Mega Drive', category: 'console', manufacturer: 'Sega',
    description: 'Sega’s 16-bit console carried arcade energy into the home and became the platform for Sonic the Hedgehog.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sega_Genesis', sourceLabel: 'Sega Genesis',
    sourceNote: 'The PDF uses the 1988 Japanese Mega Drive release. The Genesis launched in North America in 1989.',
  },
  {
    id: 'sam-coupe', year: 1989, name: 'SAM Coupé', category: 'computer', manufacturer: 'Miles Gordon Technology',
    description: 'A late British 8-bit home computer that carried the tradition of keyboard-based gaming and BASIC into the 16-bit era.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/SAM_Coup%C3%A9', sourceLabel: 'Sam Coupé (Speccy)',
  },
  {
    id: 'game-boy', year: 1989, name: 'Nintendo Game Boy', category: 'console', formFactor: 'handheld', manufacturer: 'Nintendo',
    description: 'A monochrome screen, interchangeable cartridges and a pocketable design made Nintendo’s handheld a familiar companion for portable play.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Game_Boy', sourceLabel: 'GB',
  },
  {
    id: 'atari-lynx', year: 1989, name: 'Atari Lynx', category: 'console', formFactor: 'handheld', manufacturer: 'Atari',
    description: 'Atari took color gaming on the move with a backlit screen and controls designed for either left- or right-handed play.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Atari_Lynx', sourceLabel: 'Atari Lynx',
  },
  {
    id: 'snes', year: 1990, name: 'Super Nintendo', category: 'console', manufacturer: 'Nintendo',
    description: 'Nintendo’s 16-bit generation paired colorful cartridge games with a controller that added shoulder buttons to the familiar directional pad.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Super_Nintendo_Entertainment_System', sourceLabel: 'SNES',
    sourceNote: '1990 is the Japanese Super Famicom release. The Super Nintendo reached North America in 1991.',
  },
  {
    id: 'game-gear', year: 1990, name: 'Sega Game Gear', category: 'console', formFactor: 'handheld', manufacturer: 'Sega',
    description: 'Sega’s handheld brought a backlit color screen and cartridge games to a wide, two-handed portable design.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Game_Gear', sourceLabel: 'Sega Game Gear',
  },
  {
    id: 'neo-geo', year: 1990, name: 'SNK Neo Geo', category: 'console', manufacturer: 'SNK',
    description: 'SNK connected arcade and living-room play with closely related hardware and a library of fighting games and action classics.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Neo_Geo', sourceLabel: 'NeoGeo (romset)',
    sourceNote: 'The PDF names the Neo Geo platform. This entry represents its home-console side alongside the related arcade hardware.',
  },
  {
    id: 'supervision', year: 1992, name: 'Watara Supervision', category: 'console', formFactor: 'handheld', manufacturer: 'Watara',
    description: 'A monochrome handheld with interchangeable cartridges, joining the growing field of portable game systems in the early 1990s.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Watara_Supervision', sourceLabel: 'Supervision',
  },
  {
    id: 'atari-jaguar', year: 1993, name: 'Atari Jaguar', category: 'console', manufacturer: 'Atari',
    description: 'Atari’s final home console paired cartridge games with a distinctive controller featuring a numeric keypad beneath its action buttons.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Atari_Jaguar', sourceLabel: 'Atari Jaguar',
  },
  {
    id: 'mega-duck', year: 1993, name: 'Mega Duck', category: 'console', formFactor: 'handheld', manufacturer: 'Welback Holdings',
    description: 'A cartridge-based monochrome handheld also sold as the Cougar Boy, with a directional pad and two main action buttons.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Mega_Duck', sourceLabel: 'Welback Holdings Mega Duck',
  },
  {
    id: 'sega-saturn', year: 1994, name: 'Sega Saturn', category: 'console', manufacturer: 'Sega',
    description: 'Sega’s CD-based console carried its arcade heritage into a generation of detailed 2D games and emerging 3D worlds.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sega_Saturn', sourceLabel: 'Sega Saturn (Yaba Sanshiro 2)',
  },
  {
    id: 'playstation', year: 1994, name: 'Sony PlayStation', category: 'console', manufacturer: 'Sony',
    description: 'Sony’s first PlayStation made CD-based games and polygonal worlds central to a new generation of living-room entertainment.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/PlayStation_(console)', sourceLabel: 'Sony PS1 (DuckStation)',
  },
  {
    id: 'nintendo-64', year: 1996, name: 'Nintendo 64', category: 'console', manufacturer: 'Nintendo',
    description: 'Nintendo stepped into 3D with cartridge games, four controller ports and a distinctive three-pronged controller with an analog stick.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Nintendo_64', sourceLabel: 'N64 (M6 4Plus FZ)',
  },
  {
    id: 'neo-geo-pocket', year: 1998, name: 'Neo Geo Pocket & Color', category: 'console', formFactor: 'handheld', manufacturer: 'SNK',
    description: 'SNK shrank its arcade spirit into a handheld family known for a clicky directional stick and portable fighting games.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Neo_Geo_Pocket', sourceLabel: 'SNK NeoGeo Pocket + Color',
    sourceNote: 'The PDF groups both handhelds under the original’s 1998 debut. Neo Geo Pocket Color followed in 1999.',
  },
  {
    id: 'dreamcast', year: 1998, name: 'Sega Dreamcast', category: 'console', manufacturer: 'Sega',
    description: 'Sega’s final home console combined disc-based games with a modem and memory cards that had their own little screens.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Dreamcast', sourceLabel: 'Sega Dreamcast',
  },
  {
    id: 'wonderswan', year: 1999, name: 'WonderSwan & Color', category: 'console', formFactor: 'handheld', manufacturer: 'Bandai',
    description: 'Bandai’s compact handheld family supported games played horizontally or vertically, with monochrome and later color-screen models.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/WonderSwan', sourceLabel: 'WonderSwan + WonderSwan Color',
    sourceNote: 'The PDF groups both models under the original’s 1999 debut. WonderSwan Color followed in 2000.',
  },
  {
    id: 'playstation-2', year: 2000, name: 'Sony PlayStation 2', category: 'console', manufacturer: 'Sony',
    description: 'Sony brought DVD playback, a new generation of games and compatibility with original PlayStation titles into one console.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/PlayStation_2', sourceLabel: 'Sony PS2 (AetherSX2)',
  },
];
