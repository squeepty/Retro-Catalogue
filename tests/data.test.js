import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { systems } from '../src/data/systems.js';
import { images } from '../src/data/images.js';
import { systemResources } from '../src/data/resources.js';
import { systemEmulators } from '../src/data/emulators.js';
import { systemSubreddits } from '../src/data/subreddits.js';
import { systemSpecs } from '../src/data/specs.js';
import { frenchSystems } from '../src/data/systems-fr.js';
import { messages } from '../src/data/messages.js';

// Transcribed from all three pages of retro.pdf. Keep its assigned years,
// including entries which bundle models first released in different years.
const sourceRows = [
  [1976, 'Fairchild Channel F'],
  [1977, 'Atari 2600'],
  [1977, 'TRS-80 & Coco (TRS80 & XRoar)'],
  [1978, 'Magnavox Odyssey 2'],
  [1978, 'Exidy Sorcerer (Mame)'],
  [1978, 'Bally Astrocade (Mame)'],
  [1979, 'Atari 400/800 8-bit computers'],
  [1979, 'TI-99/4A (Mame)'],
  [1979, 'Mattel Intellivision'],
  [1980, 'Vic-20'],
  [1980, 'Game and Watch'],
  [1981, 'ZX 81'],
  [1981, 'BBC Micro'],
  [1982, 'ZX Spectrum'],
  [1982, 'Commodore 64'],
  [1982, 'Tangerine Oric-1 & Atmos'],
  [1982, 'Colecovision'],
  [1982, 'Atari 5200'],
  [1982, 'Vectrex'],
  [1982, 'Dragon 32/64 (Mame) (XRoar)'],
  [1983, 'ASCII MSX'],
  [1983, 'NES'],
  [1983, 'Coleco Adam (ColEm)'],
  [1983, 'Acorn Electron (Retroarch)'],
  [1983, 'SG-1000'],
  [1983, 'Videopac / Videopac+'],
  [1983, 'Othello MultiVision'],
  [1984, 'MO5 TO7/70 TO8'],
  [1984, 'Amstrad CPC'],
  [1985, 'Atari ST'],
  [1985, 'Amiga'],
  [1985, 'Sega Master system'],
  [1986, 'Atari 7800'],
  [1987, 'Sharp X68000'],
  [1987, 'Acorn Archimedes (online em)'],
  [1987, 'PC Engine aka TurboGrafx-16'],
  [1988, 'Sega Genesis'],
  [1989, 'Sam Coupé (Speccy)'],
  [1989, 'GB'],
  [1989, 'Atari Lynx'],
  [1990, 'SNES'],
  [1990, 'Sega Game Gear'],
  [1990, 'NeoGeo (romset)'],
  [1992, 'Supervision'],
  [1993, 'Atari Jaguar'],
  [1993, 'Welback Holdings Mega Duck'],
  [1994, 'Sega Saturn (Yaba Sanshiro 2)'],
  [1994, 'Sony PS1 (DuckStation)'],
  [1996, 'N64 (M6 4Plus FZ)'],
  [1998, 'SNK NeoGeo Pocket + Color'],
  [1998, 'Sega Dreamcast'],
  [1999, 'WonderSwan + WonderSwan Color'],
  [2000, 'Sony PS2 (AetherSX2)'],
];

const normalizeWhitespace = (text) => text.replace(/\s+/g, ' ').trim();
const publicRoot = fileURLToPath(new URL('../public/', import.meta.url));
const pdfSystems = systems.filter(({ source }) => source === undefined);

test('the catalog preserves the PDF rows and records the source of subsequent entries', () => {
  assert.deepEqual(
    pdfSystems.map(({ year, sourceLabel, pdfEntry }) => [pdfEntry?.year ?? year, normalizeWhitespace(pdfEntry?.label ?? sourceLabel)]),
    sourceRows,
  );
  assert.deepEqual(
    systems.filter(({ source }) => source === 'note').map(({ id, year, category }) => [id, year, category]),
    [['apple-ii', 1977, 'computer']],
  );
  assert.deepEqual(
    systems.filter(({ source }) => source === 'addition').map(({ id, year, category }) => [id, year, category]),
    [
      ['magnavox-odyssey', 1972, 'console'],
      ['intel-intellec-8-mod-80', 1974, 'computer'],
      ['altair-8800', 1975, 'computer'],
      ['imsai-8080', 1975, 'computer'],
      ['atari-home-pong', 1975, 'console'],
      ['apple-i', 1976, 'computer'],
      ['sol-20', 1976, 'computer'],
      ['heathkit-h8', 1977, 'computer'],
      ['commodore-pet', 1977, 'computer'],
      ['heathkit-h89', 1979, 'computer'],
      ['cpt-word-processors', 1980, 'computer'],
      ['trs-80-model-iii', 1980, 'computer'],
      ['zx80', 1980, 'computer'],
      ['osborne-1', 1981, 'computer'],
      ['jupiter-ace', 1982, 'computer'],
      ['sord-m5', 1982, 'computer'],
      ['kaypro-ii', 1982, 'computer'],
      ['thomson-to7', 1982, 'computer'],
      ['atari-800xl', 1983, 'computer'],
      ['memotech-mtx', 1983, 'computer'],
      ['commodore-plus-4', 1984, 'computer'],
      ['tatung-einstein', 1984, 'computer'],
      ['philips-vg5000', 1984, 'computer'],
      ['exelvision-exl-100', 1984, 'computer'],
      ['matra-alice-90', 1984, 'computer'],
      ['msx2', 1985, 'computer'],
      ['atari-130xe', 1985, 'computer'],
      ['thomson-to9', 1985, 'computer'],
      ['thomson-mo6', 1986, 'computer'],
      ['olivetti-pc128', 1986, 'computer'],
      ['atari-xegs', 1987, 'console'],
      ['virtual-boy', 1995, 'console'],
    ],
  );
});

test('individual model cards have their own names and release years', () => {
  const byId = new Map(systems.map((system) => [system.id, system]));
  const models = [
    ['trs-80', 'TRS-80 Model I', 1977],
    ['trs-80-coco', 'TRS-80 Color Computer (CoCo)', 1980],
    ['atari-400', 'Atari 400', 1979],
    ['atari-400-800', 'Atari 800', 1979],
    ['atari-800xl', 'Atari 800XL', 1983],
    ['atari-130xe', 'Atari 130XE', 1985],
    ['atari-xegs', 'Atari XEGS', 1987, 'console'],
    ['ti-99-4', 'TI-99/4', 1979],
    ['ti-99-4a', 'TI-99/4A', 1981],
    ['oric', 'Oric-1', 1983],
    ['oric-atmos', 'Oric Atmos', 1984],
    ['dragon-32-64', 'Dragon 32', 1982],
    ['dragon-64', 'Dragon 64', 1983],
    ['famicom', 'Nintendo Famicom', 1983, 'console'],
    ['nes', 'Nintendo Entertainment System', 1985, 'console'],
    ['videopac-g7000', 'Philips Videopac (G7000)', 1978, 'console'],
    ['videopac', 'Philips Videopac+ (G7400)', 1983, 'console'],
    ['thomson-to7', 'Thomson TO7', 1982],
    ['thomson', 'Thomson MO5', 1984],
    ['thomson-to7-70', 'Thomson TO7/70', 1984],
    ['thomson-to9', 'Thomson TO9', 1985],
    ['thomson-mo6', 'Thomson MO6', 1986],
    ['thomson-to8', 'Thomson TO8', 1986],
    ['olivetti-pc128', 'Olivetti Prodest PC128', 1986],
    ['pc-engine', 'PC Engine', 1987, 'console'],
    ['turbografx-16', 'TurboGrafx-16', 1989, 'console'],
    ['sega-mega-drive', 'Sega Mega Drive', 1988, 'console'],
    ['sega-genesis', 'Sega Genesis', 1989, 'console'],
    ['super-famicom', 'Super Famicom', 1990, 'console'],
    ['snes', 'Super Nintendo', 1991, 'console'],
    ['neo-geo-pocket', 'Neo Geo Pocket', 1998, 'console', 'handheld'],
    ['neo-geo-pocket-color', 'Neo Geo Pocket Color', 1999, 'console', 'handheld'],
    ['wonderswan', 'WonderSwan', 1999, 'console', 'handheld'],
    ['wonderswan-color', 'WonderSwan Color', 2000, 'console', 'handheld'],
  ];
  for (const [id, name, year, category = 'computer', formFactor] of models) {
    const system = byId.get(id);
    assert.ok(system, id);
    assert.deepEqual([system.name, system.year, system.category, system.formFactor], [name, year, category, formFactor], id);
  }
  assert.equal(systems.filter(({ source }) => source === 'model').length, 14);
});

test('all releases have unique stable identifiers and useful metadata', () => {
  const ids = new Set(systems.map(({ id }) => id));
  assert.equal(ids.size, systems.length);
  for (const system of systems) {
    assert.match(system.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, system.name);
    for (const field of ['name', 'manufacturer', 'description', 'sourceLabel']) {
      assert.equal(typeof system[field], 'string', `${system.id}.${field}`);
      assert.ok(system[field].trim().length > 0, `${system.id}.${field} is empty`);
    }
    assert.ok(['computer', 'console'].includes(system.category), system.id);
    assert.ok(Number.isInteger(system.year) && system.year >= 1972 && system.year <= 2000, system.id);
    const wikipedia = new URL(system.wikipediaUrl);
    assert.equal(wikipedia.protocol, 'https:', system.id);
    assert.equal(wikipedia.hostname, 'en.wikipedia.org', system.id);
    assert.ok(wikipedia.pathname.startsWith('/wiki/'), system.id);
    for (const relatedId of system.relatedSystems ?? []) {
      assert.ok(ids.has(relatedId) && relatedId !== system.id, `${system.id}: invalid related system ${relatedId}`);
    }
  }
  assert.equal(systems.filter(({ category }) => category === 'computer').length, 57);
  assert.equal(systems.filter(({ category }) => category === 'console').length, 43);
});

test('source links correspond to the PDF when the source file is available', async (t) => {
  let pdf;
  for (const location of ['../retro.pdf', '../tmp/evernote/retro.pdf']) {
    try {
      pdf = await readFile(new URL(location, import.meta.url), 'latin1');
      break;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  if (pdf === undefined) {
    t.skip('The original retro.pdf is not included in the checkout.');
    return;
  }
  // The source PDF contains plain URI annotations, repeated in a second object
  // collection. Parentheses inside Wikipedia titles use PDF backslash escapes.
  const sourceLinks = [...pdf.matchAll(/\/URI\s*\(((?:\\.|[^\\)])*)\)/g)]
    .slice(0, sourceRows.length)
    .map(([, url]) => url.replace(/\\([\\()])/g, '$1'));
  assert.equal(sourceLinks.length, sourceRows.length);
  assert.deepEqual(pdfSystems.map((system) => system.pdfEntry?.url ?? system.sourceUrl ?? system.wikipediaUrl), sourceLinks);
});

test('corrected Wikipedia destinations retain their original source links and notes', () => {
  const electron = systems.find(({ id }) => id === 'acorn-electron');
  assert.equal(electron.wikipediaUrl, 'https://en.wikipedia.org/wiki/Acorn_Electron');
  assert.match(electron.sourceNote, /SG-1000/);
  const multivision = systems.find(({ id }) => id === 'othello-multivision');
  assert.equal(multivision.sourceUrl, 'https://segaretro.org/Othello_Multivision');
  assert.match(multivision.sourceNote, /SG-1000/);
});

test('every system has one to five dedicated sites with distinct names and URLs', () => {
  assert.deepEqual(Object.keys(systemResources).sort(), systems.map(({ id }) => id).sort());
  for (const { id, wikipediaUrl } of systems) {
    const links = systemResources[id];
    assert.ok(links.length >= 1 && links.length <= 5, id);
    assert.equal(new Set(links.map(([label]) => label)).size, links.length, id);
    assert.equal(new Set(links.map(([, url]) => url)).size, links.length, id);
    for (const [label, url] of links) {
      assert.ok(label.trim(), id);
      assert.equal(new URL(url).protocol, 'https:', id);
      assert.notEqual(url, wikipediaUrl, id);
    }
  }
});

test('every card has an emulator link with bilingual labels', () => {
  assert.deepEqual(Object.keys(systemEmulators).sort(), systems.map(({ id }) => id).sort());
  for (const { id, wikipediaUrl } of systems) {
    const { name, url, kind = 'browserEmulator', scope } = systemEmulators[id];
    assert.ok(name.trim(), id);
    assert.equal(new URL(url).protocol, 'https:', id);
    assert.notEqual(url, wikipediaUrl, id);
    assert.ok(systemResources[id].every(([, resourceUrl]) => resourceUrl !== url), id);
    for (const key of scope ? [kind, scope] : [kind]) {
      assert.ok(messages[key]?.length === 2 && messages[key].every((label) => label.trim()), key);
    }
  }
  assert.equal(systemEmulators['thomson-to8'].url, 'https://www.wide-dot.com/toje/');
});

test('every card has a subreddit and the Thomson family shares its community', () => {
  assert.deepEqual(Object.keys(systemSubreddits).sort(), systems.map(({ id }) => id).sort());
  for (const { id, manufacturer } of systems) {
    const subreddit = systemSubreddits[id];
    assert.match(subreddit, /^[A-Za-z0-9_]{3,21}$/, id);
    if (manufacturer === 'Thomson' || id === 'olivetti-pc128') {
      assert.equal(subreddit, 'Thomson_TO7_MO5', id);
    }
  }
  assert.equal(messages.redditLinkLabel.length, 2);
  for (const label of messages.redditLinkLabel) assert.match(label, /r\/\{subreddit\}/);
});

test('every system has a French description and a localized article or explicit English fallback', () => {
  assert.deepEqual(Object.keys(frenchSystems).sort(), systems.map(({ id }) => id).sort());
  for (const { id, description, sourceNote } of systems) {
    const translation = frenchSystems[id];
    assert.ok(translation.description.trim().length > 0, id);
    assert.notEqual(translation.description, description, id);
    assert.ok(translation.wikipediaTitle === null || translation.wikipediaTitle?.trim().length > 0, id);
    if (sourceNote) {
      assert.ok(translation.sourceNote.trim().length > 0, id);
      assert.notEqual(translation.sourceNote, sourceNote, id);
    }
  }
});

test('every timeline system has complete specifications with usable English and French values', () => {
  assert.deepEqual(Object.keys(systemSpecs).sort(), systems.map(({ id }) => id).sort());
  for (const [id, specs] of Object.entries(systemSpecs)) {
    const fields = ['cpu', 'cpuBits', 'clock', 'memory', 'video', 'sound', 'media'];
    if (specs.model !== undefined) fields.push('model');
    for (const field of fields) {
      const value = specs[field];
      if (Array.isArray(value)) assert.equal(value.length, 2, `${id}.${field}`);
      for (const detail of Array.isArray(value) ? value : [value]) {
        assert.equal(typeof detail, 'string', `${id}.${field}`);
        assert.ok(detail.trim(), `${id}.${field} is empty`);
      }
    }
    if (specs.reference) assert.equal(new URL(specs.reference).protocol, 'https:', id);
  }
});

test('every release has a distinct local system image with attribution', async () => {
  assert.deepEqual(Object.keys(images).sort(), systems.map(({ id }) => id).sort());
  assert.equal(new Set(Object.values(images).map(({ src }) => src)).size, systems.length);

  const imageSources = JSON.parse(await readFile(new URL('../scripts/image-sources.json', import.meta.url), 'utf8'));
  assert.deepEqual(imageSources.map(({ id }) => id).sort(), systems.map(({ id }) => id).sort());
  const sourcesById = new Map(imageSources.map((source) => [source.id, source]));
  await Promise.all(systems.map(async ({ id }) => {
    const image = images[id];
    const source = sourcesById.get(id);
    assert.deepEqual(image.caption, source.caption, `${id}.caption differs from its source`);
    if (source.imageUrl) {
      assert.equal(new URL(source.imageUrl).protocol, 'https:', id);
      for (const field of ['credit', 'sourceUrl', 'license', 'licenseUrl']) {
        assert.equal(image[field], source[field], `${id}.${field} differs from its source`);
      }
    }
    if (image.caption !== undefined) {
      assert.ok(Array.isArray(image.caption) && image.caption.length === 2, `${id}.caption needs two languages`);
      assert.ok(image.caption.every((line) => typeof line === 'string' && line.trim()), `${id}.caption is empty`);
    }
    assert.match(image.src, /^\/images\/systems\/[a-z0-9-]+\.(?:png|jpg|jpeg|webp|svg)$/i, id);
    for (const field of ['alt', 'credit', 'sourceUrl']) {
      assert.equal(typeof image[field], 'string', `${id}.${field}`);
      assert.ok(image[field].trim().length > 0, `${id}.${field} is empty`);
    }
    assert.equal(new URL(image.sourceUrl).protocol, 'https:', id);
    const file = path.resolve(publicRoot, `.${image.src}`);
    assert.ok(file.startsWith(publicRoot), id);
    const contents = await readFile(file);
    assert.ok(contents.length > 0, `${id}: empty image`);
    const extension = path.extname(file).toLowerCase();
    if (extension === '.png') {
      assert.deepEqual(contents.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), `${id}: invalid PNG`);
    } else if (extension === '.jpg' || extension === '.jpeg') {
      assert.equal(contents.subarray(0, 3).toString('hex'), 'ffd8ff', `${id}: invalid JPEG`);
    } else if (extension === '.webp') {
      assert.equal(contents.subarray(0, 4).toString(), 'RIFF', `${id}: invalid WebP`);
      assert.equal(contents.subarray(8, 12).toString(), 'WEBP', `${id}: invalid WebP`);
    } else {
      assert.match(contents.toString(), /<svg\b/, `${id}: invalid SVG`);
    }
  }));
});
