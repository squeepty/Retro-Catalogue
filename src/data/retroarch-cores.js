const documentedCore = (name, slug) => ({ name, url: `https://docs.libretro.com/library/${slug}/` });

const atari800 = documentedCore('Atari800', 'atari800');
const beetleCygne = documentedCore('Beetle Cygne', 'beetle_cygne');
const beetleNeoPop = documentedCore('Beetle NeoPop', 'beetle_neopop');
const beetlePceFast = documentedCore('Beetle PCE FAST', 'beetle_pce_fast');
const blueMsx = documentedCore('blueMSX', 'bluemsx');
const eightyOne = documentedCore('EightyOne', 'eightyone');
const gearColeco = documentedCore('GearColeco', 'gearcoleco');
const gearsystem = documentedCore('Gearsystem', 'gearsystem');
const genesisPlusGx = documentedCore('Genesis Plus GX', 'genesis_plus_gx');
const mesen = documentedCore('Mesen', 'mesen');
const o2em = documentedCore('O2EM', 'o2em');
const snes9x = documentedCore('Snes9x', 'snes9x');
const theodore = documentedCore('Theodore', 'theodore');

// The current MAME core includes computer and console drivers.
// https://github.com/libretro/mame/blob/master/src/mame/mame.lst
const mame = { name: 'MAME (Current)', url: 'https://docs.libretro.com/guides/softwarelist-getting-started/' };

// Prefer an established core dedicated to the system or family when available.
export const systemRetroarchCores = {
  'apple-i': mame,
  'sol-20': mame,
  'channel-f': documentedCore('FreeChaF', 'freechaf'),
  'atari-2600': documentedCore('Stella', 'stella'),
  'trs-80': mame,
  'apple-ii': documentedCore('AppleWin', 'applewin'),
  'heathkit-h8': mame,
  'commodore-pet': documentedCore('VICE xpet', 'vice'),
  'odyssey-2': o2em,
  'videopac-g7000': o2em,
  'exidy-sorcerer': mame,
  'bally-astrocade': mame,
  'atari-400': atari800,
  'atari-400-800': atari800,
  'ti-99-4': mame,
  'ti-99-4a': mame,
  'heathkit-h89': mame,
  'trs-80-model-iii': mame,
  'trs-80-coco': mame,
  intellivision: documentedCore('FreeIntv', 'freeintv'),
  'vic-20': documentedCore('VICE xvic', 'vice'),
  'game-and-watch': mame,
  zx80: eightyOne,
  zx81: eightyOne,
  'osborne-1': mame,
  'bbc-micro': documentedCore('b2', 'b2'),
  'zx-spectrum': documentedCore('Fuse', 'fuse'),
  'jupiter-ace': mame,
  'sord-m5': mame,
  'kaypro-ii': mame,
  'commodore-64': documentedCore('VICE x64sc', 'vice'),
  oric: mame,
  colecovision: gearColeco,
  'atari-5200': atari800,
  vectrex: documentedCore('vecx', 'vecx'),
  'thomson-to7': theodore,
  'dragon-32-64': mame,
  'dragon-64': mame,
  'atari-800xl': atari800,
  msx: blueMsx,
  'memotech-mtx': mame,
  famicom: mesen,
  nes: mesen,
  'coleco-adam': gearColeco,
  'acorn-electron': mame,
  'sg-1000': gearsystem,
  videopac: o2em,
  'othello-multivision': gearsystem,
  'commodore-plus-4': documentedCore('VICE xplus4', 'vice'),
  'oric-atmos': mame,
  thomson: theodore,
  'thomson-to7-70': theodore,
  'amstrad-cpc': documentedCore('Caprice32', 'caprice32'),
  'tatung-einstein': mame,
  'matra-alice-90': mame,
  msx2: blueMsx,
  'atari-130xe': atari800,
  'atari-st': documentedCore('Hatari', 'hatari'),
  amiga: documentedCore('PUAE', 'puae'),
  'thomson-to9': theodore,
  'master-system': genesisPlusGx,
  'atari-7800': documentedCore('ProSystem', 'prosystem'),
  'thomson-mo6': theodore,
  'thomson-to8': theodore,
  'olivetti-pc128': theodore,
  'sharp-x68000': documentedCore('PX68k', 'px68k'),
  'atari-xegs': atari800,
  'pc-engine': beetlePceFast,
  'sega-mega-drive': genesisPlusGx,
  'sega-genesis': genesisPlusGx,
  'turbografx-16': beetlePceFast,
  'sam-coupe': { name: 'SimCoupe', url: 'https://github.com/libretro/libretro-simcoupe' },
  'game-boy': documentedCore('Gambatte', 'gambatte'),
  'atari-lynx': documentedCore('Handy', 'handy'),
  'super-famicom': snes9x,
  snes: snes9x,
  'game-gear': genesisPlusGx,
  'neo-geo': documentedCore('FinalBurn Neo', 'fbneo'),
  supervision: documentedCore('Potator', 'potator'),
  'atari-jaguar': documentedCore('Virtual Jaguar', 'virtual_jaguar'),
  'mega-duck': documentedCore('SameDuck', 'sameduck'),
  'sega-saturn': documentedCore('Beetle Saturn', 'beetle_saturn'),
  playstation: { name: 'SwanStation', url: 'https://github.com/libretro/swanstation' },
  'virtual-boy': documentedCore('Beetle VB', 'beetle_vb'),
  'nintendo-64': documentedCore('Mupen64Plus-Next', 'mupen64plus'),
  'neo-geo-pocket': beetleNeoPop,
  dreamcast: documentedCore('Flycast', 'flycast'),
  'neo-geo-pocket-color': beetleNeoPop,
  wonderswan: beetleCygne,
  'wonderswan-color': beetleCygne,
  'playstation-2': documentedCore('LRPS2', 'lrps2'),
};
