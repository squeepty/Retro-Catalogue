import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { systems } from '../src/data/systems.js';
import { images } from '../src/data/images.js';
import { systemResources } from '../src/data/resources.js';
import { systemEmulators } from '../src/data/emulators.js';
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
const pdfSystems = systems.filter(({ source }) => source !== 'note');

test('the catalog preserves every PDF row and adds only the 1977 Apple II from the original note', () => {
  assert.deepEqual(
    pdfSystems.map(({ year, sourceLabel }) => [year, normalizeWhitespace(sourceLabel)]),
    sourceRows,
  );
  assert.deepEqual(
    systems.filter(({ source }) => source === 'note').map(({ id, year, category }) => [id, year, category]),
    [['apple-ii', 1977, 'computer']],
  );
});

test('all releases have unique stable identifiers and useful metadata', () => {
  assert.equal(new Set(systems.map(({ id }) => id)).size, systems.length);
  for (const system of systems) {
    assert.match(system.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, system.name);
    for (const field of ['name', 'manufacturer', 'description', 'sourceLabel']) {
      assert.equal(typeof system[field], 'string', `${system.id}.${field}`);
      assert.ok(system[field].trim().length > 0, `${system.id}.${field} is empty`);
    }
    assert.ok(['computer', 'console'].includes(system.category), system.id);
    assert.ok(Number.isInteger(system.year) && system.year >= 1976 && system.year <= 2000, system.id);
    const wikipedia = new URL(system.wikipediaUrl);
    assert.equal(wikipedia.protocol, 'https:', system.id);
    assert.equal(wikipedia.hostname, 'en.wikipedia.org', system.id);
    assert.ok(wikipedia.pathname.startsWith('/wiki/'), system.id);
  }
  assert.equal(systems.filter(({ category }) => category === 'computer').length, 22);
  assert.equal(systems.filter(({ category }) => category === 'console').length, 32);
});

test('source links correspond to the PDF and corrected destinations remain documented', async () => {
  const pdf = await readFile(new URL('../retro.pdf', import.meta.url), 'latin1');
  // The source PDF contains plain URI annotations, repeated in a second object
  // collection. Parentheses inside Wikipedia titles use PDF backslash escapes.
  const sourceLinks = [...pdf.matchAll(/\/URI\s*\(((?:\\.|[^\\)])*)\)/g)]
    .slice(0, sourceRows.length)
    .map(([, url]) => url.replace(/\\([\\()])/g, '$1'));
  assert.equal(sourceLinks.length, sourceRows.length);
  assert.deepEqual(pdfSystems.map((system) => system.sourceUrl ?? system.wikipediaUrl), sourceLinks);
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

test('every card has a distinct emulator link with bilingual labels', () => {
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
  assert.equal(systemEmulators.thomson.url, 'https://www.wide-dot.com/toje/');
});

test('every system has a French description and article, with catalogue notes where applicable', () => {
  assert.deepEqual(Object.keys(frenchSystems).sort(), systems.map(({ id }) => id).sort());
  for (const { id, description, sourceNote } of systems) {
    const translation = frenchSystems[id];
    assert.ok(translation.description.trim().length > 0, id);
    assert.notEqual(translation.description, description, id);
    assert.ok(translation.wikipediaTitle.trim().length > 0, id);
    if (sourceNote) {
      assert.ok(translation.sourceNote.trim().length > 0, id);
      assert.notEqual(translation.sourceNote, sourceNote, id);
    }
  }
});

test('every release has a distinct local system image with attribution', async () => {
  assert.deepEqual(Object.keys(images).sort(), systems.map(({ id }) => id).sort());
  assert.equal(new Set(Object.values(images).map(({ src }) => src)).size, systems.length);

  await Promise.all(systems.map(async ({ id }) => {
    const image = images[id];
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
