/**
 * Entries follow the original catalog order. Split cards use model release years.
 * `pdfEntry` records original dates, labels, or links changed by a split.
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
    id: 'trs-80', year: 1977, name: 'TRS-80 Model I', category: 'computer', manufacturer: 'Tandy / Radio Shack',
    description: 'The original TRS-80 put a Z80 computer on Radio Shack shelves with built-in BASIC, a separate monochrome monitor and cassette storage.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/TRS-80', sourceLabel: 'TRS-80 Model 1 (TRS80)',
    pdfEntry: { label: 'TRS-80 & Coco (TRS80 & XRoar)' },
  },
  {
    id: 'apple-ii', year: 1977, name: 'Apple II', category: 'computer', manufacturer: 'Apple Computer',
    description: 'Apple paired color graphics and built-in BASIC with a keyboard and eight expansion slots in a single case.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Apple_II', sourceLabel: 'Apple II (Virtual ][)', source: 'note',
    sourceNote: 'The original Retro History note lists the Apple II under Misc. with the Virtual ][ emulator.',
  },
  {
    id: 'commodore-pet', year: 1977, name: 'Commodore PET', category: 'computer', manufacturer: 'Commodore',
    description: 'The original PET 2001 put a monochrome monitor, keyboard and cassette drive in one case, ready to program in BASIC.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Commodore_PET', sourceLabel: 'Commodore PET 2001', source: 'addition',
  },
  {
    id: 'odyssey-2', year: 1978, name: 'Magnavox Odyssey 2', category: 'console', manufacturer: 'Magnavox / Philips',
    description: 'A cartridge console with a built-in keyboard, combining living-room games with a taste of computer-style interaction.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Magnavox_Odyssey_2', sourceLabel: 'Magnavox Odyssey 2',
  },
  {
    id: 'videopac-g7000', year: 1978, name: 'Philips Videopac (G7000)', category: 'console', manufacturer: 'Philips',
    description: 'Philips sold the G7000 as the European member of the Odyssey 2 family. It paired cartridge games with a flat membrane keyboard.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Magnavox_Odyssey_2#Market_life', sourceLabel: 'Philips Videopac G7000', source: 'model',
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
    id: 'atari-400', year: 1979, name: 'Atari 400', category: 'computer', manufacturer: 'Atari',
    description: 'Atari’s lower-cost 8-bit computer had a flat membrane keyboard and a single cartridge slot for games and programming tools.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Atari_8-bit_computers#400_and_800_release', sourceLabel: 'Atari 400 8-bit computer', source: 'model',
  },
  {
    id: 'atari-400-800', year: 1979, name: 'Atari 800', category: 'computer', manufacturer: 'Atari',
    description: 'The higher-end Atari 800 matched color graphics and four joystick ports with a typewriter-style keyboard, two cartridge slots and expandable memory.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Atari_8-bit_computers#400_and_800_release', sourceLabel: 'Atari 800 8-bit computer',
    pdfEntry: { label: 'Atari 400/800 8-bit computers', url: 'https://en.wikipedia.org/wiki/Atari_8-bit_computers' },
  },
  {
    id: 'ti-99-4', year: 1979, name: 'TI-99/4', category: 'computer', manufacturer: 'Texas Instruments',
    description: 'Texas Instruments’ first home computer paired a 16-bit processor with a calculator-style keyboard and software on Solid State Command Modules.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/TI-99/4A#99/4', sourceLabel: 'TI-99/4 (MAME)', source: 'model',
  },
  {
    id: 'ti-99-4a', year: 1981, name: 'TI-99/4A', category: 'computer', manufacturer: 'Texas Instruments',
    description: 'The 4A upgrade brought a typewriter-style keyboard and improved color graphics to Texas Instruments’ cartridge-based home computer.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/TI-99/4A', sourceLabel: 'TI-99/4A (Mame)',
    pdfEntry: { year: 1979 },
    sourceNote: 'The original catalog lists the 4A under 1979, the year of the original TI-99/4. The 4A went on sale in 1981.',
  },
  {
    id: 'trs-80-coco', year: 1980, name: 'TRS-80 Color Computer (CoCo)', category: 'computer', manufacturer: 'Tandy / Radio Shack',
    description: 'The original silver CoCo brought color graphics, Microsoft BASIC and plug-in Program Paks to a Motorola 6809-based home computer.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/TRS-80_Color_Computer#Color_Computer_1_(1980%E2%80%931983)', sourceLabel: 'Tandy CoCo 1 (XRoar)', source: 'model',
  },
  {
    id: 'intellivision', year: 1979, name: 'Mattel Intellivision', category: 'console', manufacturer: 'Mattel',
    description: 'Mattel paired its home game console with disc controllers, numeric keypads and interchangeable overlays for individual games.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Intellivision', sourceLabel: 'Mattel Intellivision',
    sourceNote: 'The original catalog uses the 1979 test-market year. The broader US release followed in 1980.',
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
    id: 'oric', year: 1983, name: 'Oric-1', category: 'computer', manufacturer: 'Tangerine / Oric',
    description: 'The compact Oric-1 offered color graphics, three-channel sound and built-in BASIC in 16 KB and 48 KB versions.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Oric_(computer)#Oric-1', sourceLabel: 'Tangerine Oric-1 Oric 1',
    pdfEntry: { year: 1982, label: 'Tangerine Oric-1 & Atmos', url: 'https://en.wikipedia.org/wiki/Oric_(computer)' },
    sourceNote: 'The original catalog dates this model to 1982. The Oric-1 went on sale in 1983.',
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
    id: 'thomson-to7', year: 1982, name: 'Thomson TO7', category: 'computer', manufacturer: 'Thomson',
    description: 'The TO7 paired a membrane keyboard with a light pen and loaded Microsoft BASIC from a MEMO7 cartridge.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Thomson_TO7', sourceLabel: 'Thomson TO7 (TO-7)', source: 'addition',
  },
  {
    id: 'dragon-32-64', year: 1982, name: 'Dragon 32', category: 'computer', manufacturer: 'Dragon Data',
    description: 'Built in Wales, the Dragon 32 combined a Motorola 6809 processor, 32 KB of RAM and Microsoft Extended Color BASIC.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Dragon_32/64', sourceLabel: 'Dragon 32 (MAME, XRoar)',
    pdfEntry: { label: 'Dragon 32/64 (Mame) (XRoar)' },
  },
  {
    id: 'dragon-64', year: 1983, name: 'Dragon 64', category: 'computer', manufacturer: 'Dragon Data',
    description: 'The Dragon 64 doubled the original machine’s RAM to 64 KB and added a serial port.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Dragon_32/64', sourceLabel: 'Dragon 64 (MAME, XRoar)', source: 'model',
  },
  {
    id: 'msx', year: 1983, name: 'MSX', category: 'computer', manufacturer: 'Multiple manufacturers',
    description: 'A shared home-computer standard promoted by ASCII and Microsoft, bringing compatible software to machines from several manufacturers.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/MSX', sourceLabel: 'ASCII MSX',
    sourceNote: 'MSX is a computer standard used by multiple manufacturers, rather than a single machine made by ASCII.',
  },
  {
    id: 'famicom', year: 1983, name: 'Nintendo Famicom', category: 'console', manufacturer: 'Nintendo',
    description: 'Japan’s red-and-cream Family Computer used top-loading cartridges and two hardwired controllers, with a microphone built into the second controller.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Nintendo_Entertainment_System', sourceLabel: 'Family Computer (Famicom, Japan)', source: 'model',
  },
  {
    id: 'nes', year: 1985, name: 'Nintendo Entertainment System', category: 'console', manufacturer: 'Nintendo',
    description: 'Nintendo redesigned the Famicom for North America with front-loading cartridges and detachable controllers.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Nintendo_Entertainment_System', sourceLabel: 'NES',
    pdfEntry: { year: 1983 },
    sourceNote: 'The original catalog uses the Famicom’s 1983 Japanese launch. This card dates the NES to its 1985 North American debut.',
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
    sourceNote: 'The original catalog’s Electron link mistakenly points to the SG-1000. The Wikipedia link here opens the Acorn Electron article.',
  },
  {
    id: 'sg-1000', year: 1983, name: 'Sega SG-1000', category: 'console', manufacturer: 'Sega',
    description: 'Sega’s first home video game console brought the company’s arcade ambitions into a compact, cartridge-based machine.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/SG-1000', sourceLabel: 'SG-1000',
  },
  {
    id: 'videopac', year: 1983, name: 'Philips Videopac+ (G7400)', category: 'console', manufacturer: 'Philips',
    description: 'The G7400 added detailed background graphics to compatible games and could still play cartridges from the original Videopac.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Philips_Videopac%2B_G7400', sourceLabel: 'Philips Videopac Plus G7400',
    pdfEntry: { label: 'Videopac / Videopac+' },
  },
  {
    id: 'othello-multivision', year: 1983, name: 'Othello Multivision', category: 'console', manufacturer: 'Tsukuda Original',
    description: 'Tsukuda Original’s Japanese console combined a built-in Othello game with hardware based on Sega’s SG-1000 family.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/SG-1000', sourceLabel: 'Othello MultiVision',
    sourceUrl: 'https://segaretro.org/Othello_Multivision',
    sourceNote: 'The original catalog links to Sega Retro. Wikipedia covers the Othello Multivision within its SG-1000 article.',
  },
  {
    id: 'commodore-plus-4', year: 1984, name: 'Commodore Plus/4', category: 'computer', manufacturer: 'Commodore',
    description: 'The Plus/4 paired BASIC 3.5 and a 121-color palette with built-in word processing, spreadsheet, database and graphing tools.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Plus/4', sourceLabel: 'Commodore Plus/4, Plus-4, Plus 4, Plus4', source: 'addition',
  },
  {
    id: 'oric-atmos', year: 1984, name: 'Oric Atmos', category: 'computer', manufacturer: 'Oric',
    description: 'The red-and-black Atmos updated the Oric line with a full-size keyboard and a revised version of its built-in BASIC.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Oric_(computer)#Oric_Atmos', sourceLabel: 'Oric Atmos', source: 'model',
  },
  {
    id: 'thomson', year: 1984, name: 'Thomson MO5', category: 'computer', manufacturer: 'Thomson',
    description: 'With rubber keys and built-in BASIC, the MO5 became a familiar computer in French classrooms through the Informatique pour tous programme.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Thomson_MO5', sourceLabel: 'Thomson MO5',
    pdfEntry: { label: 'MO5 TO7/70 TO8', url: 'https://en.wikipedia.org/wiki/Thomson_TO7/70' },
  },
  {
    id: 'thomson-to7-70', year: 1984, name: 'Thomson TO7/70', category: 'computer', manufacturer: 'Thomson',
    description: 'The TO7/70 expanded the original TO7’s memory and video palette while retaining MEMO7 cartridges and light-pen input.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Thomson_TO7/70', sourceLabel: 'Thomson TO7-70 (TO7 70)', source: 'model',
  },
  {
    id: 'amstrad-cpc', year: 1984, name: 'Amstrad CPC', category: 'computer', manufacturer: 'Amstrad',
    description: 'The CPC 464 packaged a keyboard computer, built-in cassette deck and dedicated monitor into a complete home-computing setup.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Amstrad_CPC', sourceLabel: 'Amstrad CPC',
  },
  {
    id: 'philips-vg5000', year: 1984, name: 'Philips VG5000', category: 'computer', manufacturer: 'Philips',
    description: 'This Z80-based home computer booted straight into BASIC and loaded software from cassette. It was also sold under the Radiola and Schneider brands.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Philips_VG5000', sourceLabel: 'Philips VG5000µ / VG 5000 (VG5K)', source: 'addition',
  },
  {
    id: 'exelvision-exl-100', year: 1984, name: 'Exelvision EXL 100', category: 'computer', manufacturer: 'Exelvision',
    description: 'A French home computer with an infrared keyboard, French speech synthesis, and the ExelBasic programming language on cartridge.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/EXL_100', sourceLabel: 'Exelvision EXL 100 (EXL100)', source: 'addition',
  },
  {
    id: 'matra-alice-90', year: 1984, name: 'Matra Alice 90', category: 'computer', manufacturer: 'Matra-Hachette',
    description: 'The bright red successor to the Alice 32 added a mechanical keyboard and expanded main memory to 32 KB.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Matra_Alice#Successor_Models', sourceLabel: 'Matra-Hachette Alice 90', source: 'addition',
    sourceNote: 'French computing magazines reviewed the Alice 90 in late 1984. Some museum records date it to 1985.',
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
    sourceNote: 'The original catalog dates the Amiga family to the 1985 Amiga 1000. Later models share this entry.',
  },
  {
    id: 'thomson-to9', year: 1985, name: 'Thomson TO9', category: 'computer', manufacturer: 'Thomson',
    description: 'The TO9 had a separate keyboard, a built-in 3.5-inch floppy drive, and office software in ROM alongside two versions of BASIC.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Thomson_TO9', sourceLabel: 'Thomson TO9', source: 'addition',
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
    sourceNote: 'The original catalog uses 1986, the year of the retail launch. Atari planned a test-market launch for 1984, and reports of sales that year are disputed.',
  },
  {
    id: 'thomson-mo6', year: 1986, name: 'Thomson MO6', category: 'computer', manufacturer: 'Thomson',
    description: 'The MO5’s successor added 128 KB of memory, an integrated cassette deck, and Microsoft BASIC 128.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Thomson_MO6', sourceLabel: 'Thomson MO6', source: 'addition',
  },
  {
    id: 'thomson-to8', year: 1986, name: 'Thomson TO8', category: 'computer', manufacturer: 'Thomson',
    description: 'The TO8 combined 256 KB of memory with improved graphics modes and supported an external 3.5-inch floppy drive.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Thomson_TO8', sourceLabel: 'Thomson TO8', source: 'model',
  },
  {
    id: 'olivetti-pc128', year: 1986, name: 'Olivetti Prodest PC128', category: 'computer', manufacturer: 'Olivetti',
    description: 'Olivetti sold this version of Thomson’s MO6 in Italy with a QWERTY keyboard, localized firmware, and a built-in cassette deck.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Thomson_MO6', sourceLabel: 'Olivetti Prodest PC 128', source: 'addition',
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
    id: 'pc-engine', year: 1987, name: 'PC Engine', category: 'console', manufacturer: 'NEC / Hudson Soft',
    description: 'The compact Japanese console ran games from thin HuCards and gained a CD-ROM add-on the following year.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/TurboGrafx-16', sourceLabel: 'PC Engine (Japan)',
    pdfEntry: { label: 'PC Engine aka TurboGrafx-16' },
  },
  {
    id: 'sega-mega-drive', year: 1988, name: 'Sega Mega Drive', category: 'console', manufacturer: 'Sega',
    description: 'Sega’s 16-bit console debuted in Japan with home versions of the arcade games Space Harrier II and Super Thunder Blade.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sega_Genesis', sourceLabel: 'Mega Drive (Japan)', source: 'model',
  },
  {
    id: 'sega-genesis', year: 1989, name: 'Sega Genesis', category: 'console', manufacturer: 'Sega',
    description: 'The North American edition of Sega’s 16-bit console shipped with Altered Beast. Sega later bundled Sonic the Hedgehog.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sega_Genesis', sourceLabel: 'Sega Genesis',
    pdfEntry: { year: 1988 },
    sourceNote: 'The original catalog lists the Genesis under 1988, the year of the Japanese Mega Drive launch. The Genesis reached North America in 1989.',
  },
  {
    id: 'turbografx-16', year: 1989, name: 'TurboGrafx-16', category: 'console', manufacturer: 'NEC / Hudson Soft',
    description: 'The North American version of the PC Engine used a larger black case and TurboChip-branded game cards.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/TurboGrafx-16', sourceLabel: 'TurboGrafx 16 (North America)', source: 'model',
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
    id: 'super-famicom', year: 1990, name: 'Super Famicom', category: 'console', manufacturer: 'Nintendo',
    description: 'The Japanese successor to the Famicom arrived with four colored face buttons, two shoulder buttons and launch games including Super Mario World and F-Zero.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Super_Nintendo_Entertainment_System', sourceLabel: 'Super Family Computer (SFC, Japan)', source: 'model',
  },
  {
    id: 'snes', year: 1991, name: 'Super Nintendo', category: 'console', manufacturer: 'Nintendo',
    description: 'The North American Super NES put Nintendo’s 16-bit hardware in an angular gray case with purple switches and a redesigned controller.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Super_Nintendo_Entertainment_System', sourceLabel: 'SNES',
    pdfEntry: { year: 1990 },
    sourceNote: 'The original catalog uses the Super Famicom’s 1990 Japanese launch. This card dates the Super NES to its 1991 North American debut.',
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
    sourceNote: 'The original catalog names the Neo Geo platform. This entry represents its home-console side alongside the related arcade hardware.',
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
    id: 'virtual-boy', year: 1995, name: 'Virtual Boy', category: 'console', manufacturer: 'Nintendo',
    description: 'Nintendo’s tabletop console used a pair of red LED displays to give cartridge games stereoscopic depth through a stand-mounted viewer.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Virtual_Boy', sourceLabel: 'Nintendo Virtual Boy (VB)', source: 'addition',
  },
  {
    id: 'nintendo-64', year: 1996, name: 'Nintendo 64', category: 'console', manufacturer: 'Nintendo',
    description: 'Nintendo stepped into 3D with cartridge games, four controller ports and a distinctive three-pronged controller with an analog stick.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Nintendo_64', sourceLabel: 'N64 (M6 4Plus FZ)',
  },
  {
    id: 'neo-geo-pocket', year: 1998, name: 'Neo Geo Pocket', category: 'console', formFactor: 'handheld', manufacturer: 'SNK',
    description: 'SNK’s first handheld had a monochrome screen and a clicky directional stick for portable fighting games such as King of Fighters R-1.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Neo_Geo_Pocket', sourceLabel: 'SNK NeoGeo Pocket',
    pdfEntry: { label: 'SNK NeoGeo Pocket + Color' },
  },
  {
    id: 'dreamcast', year: 1998, name: 'Sega Dreamcast', category: 'console', manufacturer: 'Sega',
    description: 'Sega’s final home console combined disc-based games with a modem and memory cards that had their own little screens.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Dreamcast', sourceLabel: 'Sega Dreamcast',
  },
  {
    id: 'neo-geo-pocket-color', year: 1999, name: 'Neo Geo Pocket Color', category: 'console', formFactor: 'handheld', manufacturer: 'SNK',
    description: 'The color-screen successor kept SNK’s distinctive directional stick and ran both original cartridges and new games such as SNK vs. Capcom: Match of the Millennium.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Neo_Geo_Pocket#Color_model', sourceLabel: 'SNK NeoGeo Pocket Color', source: 'model',
  },
  {
    id: 'wonderswan', year: 1999, name: 'WonderSwan', category: 'console', formFactor: 'handheld', manufacturer: 'Bandai',
    description: 'Bandai’s monochrome handheld ran on one AA battery and had two directional pads so games could use the screen horizontally or vertically.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/WonderSwan', sourceLabel: 'Bandai WonderSwan',
    pdfEntry: { label: 'WonderSwan + WonderSwan Color' },
  },
  {
    id: 'wonderswan-color', year: 2000, name: 'WonderSwan Color', category: 'console', formFactor: 'handheld', manufacturer: 'Bandai',
    description: 'A larger color screen and more memory expanded Bandai’s handheld while keeping compatibility with the original WonderSwan cartridges.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/WonderSwan_Color', sourceLabel: 'Bandai WonderSwan Color', source: 'model',
  },
  {
    id: 'playstation-2', year: 2000, name: 'Sony PlayStation 2', category: 'console', manufacturer: 'Sony',
    description: 'Sony brought DVD playback, a new generation of games and compatibility with original PlayStation titles into one console.',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/PlayStation_2', sourceLabel: 'Sony PS2 (AetherSX2)',
  },
];
