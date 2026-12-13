import test from 'node:test';
import assert from 'node:assert/strict';
import { filterSystems, getBrands, getDecades, groupByYear } from '../src/catalog.js';

const sampleSystems = [
  {
    id: 'sam-coupe', year: 1989, name: 'SAM Coupé', category: 'computer',
    manufacturer: 'Miles Gordon Technology', description: 'A British home computer.',
    sourceLabel: 'Sam Coupé (Speccy)',
  },
  {
    id: 'channel-f', year: 1976, name: 'Fairchild Channel F', category: 'console',
    manufacturer: 'Fairchild Semiconductor', description: 'An early cartridge system.',
    sourceLabel: 'Fairchild Channel F',
  },
  {
    id: 'atari-lynx', year: 1989, name: 'Atari Lynx', category: 'console',
    manufacturer: 'Atari', description: 'A handheld with a color display.',
    sourceLabel: 'Atari Lynx',
  },
  {
    id: 'game-boy', year: 1989, name: 'Game Boy', category: 'console',
    manufacturer: 'Nintendo', description: 'A portable monochrome game system.',
    sourceLabel: 'GB',
  },
  {
    id: 'playstation-2', year: 2000, name: 'PlayStation 2', category: 'console',
    manufacturer: 'Sony', description: 'A DVD-based home console.',
    sourceLabel: 'Sony PS2 (AetherSX2)',
  },
];

const ids = (systems) => systems.map(({ id }) => id);

test('default and blank filters include every system in source order', () => {
  assert.deepEqual(filterSystems(sampleSystems), sampleSystems);
  assert.deepEqual(filterSystems(sampleSystems, { query: '   ' }), sampleSystems);
});

test('search matches names regardless of case and diacritics', () => {
  assert.deepEqual(ids(filterSystems(sampleSystems, { query: 'SAM COUPE' })), ['sam-coupe']);
  assert.deepEqual(ids(filterSystems(sampleSystems, { query: 'sam coupe\u0301' })), ['sam-coupe']);
  assert.deepEqual(ids(filterSystems(sampleSystems, { query: '  channel f  ' })), ['channel-f']);
});

test('search covers manufacturer, description, original PDF label, and year', () => {
  for (const [query, expected] of [
    ['Miles Gordon', ['sam-coupe']],
    ['monochrome', ['game-boy']],
    ['AetherSX2', ['playstation-2']],
    ['1989', ['sam-coupe', 'atari-lynx', 'game-boy']],
  ]) {
    assert.deepEqual(ids(filterSystems(sampleSystems, { query })), expected, query);
  }
});

test('category, decade, and query filters intersect', () => {
  assert.deepEqual(ids(filterSystems(sampleSystems, { category: 'computer' })), ['sam-coupe']);
  assert.deepEqual(ids(filterSystems(sampleSystems, { decade: 1980 })), ['sam-coupe', 'atari-lynx', 'game-boy']);
  assert.deepEqual(ids(filterSystems(sampleSystems, { decade: '1980', category: 'console', query: 'atari' })), ['atari-lynx']);
  assert.deepEqual(filterSystems(sampleSystems, { decade: 1970, category: 'computer' }), []);
  assert.deepEqual(filterSystems(sampleSystems, { query: 'does not exist' }), []);
});

test('brand filtering includes each credited manufacturer and combines with the other filters', () => {
  const systems = [
    { id: 'vg5000', manufacturer: 'Philips', year: 1984, category: 'computer' },
    { id: 'odyssey-2', manufacturer: 'Magnavox / Philips', year: 1978, category: 'console' },
    { id: 'videopac', manufacturer: 'Philips', year: 1983, category: 'console' },
  ];
  assert.deepEqual(getBrands(systems), ['Magnavox', 'Philips']);
  assert.deepEqual(ids(filterSystems(systems, { brand: 'Philips' })), ids(systems));
  assert.deepEqual(ids(filterSystems(systems, { brand: 'Magnavox' })), ['odyssey-2']);
  assert.deepEqual(ids(filterSystems(systems, { brand: 'Philips', category: 'console', decade: 1980, query: '1983' })), ['videopac']);
  assert.deepEqual(filterSystems(systems, { brand: 'Philip' }), []);
});

test('decades include the first and last year and exclude neighboring decades', () => {
  const boundaries = [1979, 1980, 1989, 1990].map((year) => ({
    ...sampleSystems[0], id: String(year), year,
  }));
  assert.deepEqual(ids(filterSystems(boundaries, { decade: '1980' })), ['1980', '1989']);
});

test('grouping sorts years and splits both categories while preserving source order', () => {
  assert.deepEqual(groupByYear(sampleSystems), [
    { year: 1976, computers: [], consoles: [sampleSystems[1]] },
    { year: 1989, computers: [sampleSystems[0]], consoles: [sampleSystems[2], sampleSystems[3]] },
    { year: 2000, computers: [], consoles: [sampleSystems[4]] },
  ]);
});

test('decades are unique and numerically ordered', () => {
  assert.deepEqual(getDecades(sampleSystems), [1970, 1980, 2000]);
});

test('catalog helpers handle empty results and do not mutate their input', () => {
  assert.deepEqual(filterSystems([]), []);
  assert.deepEqual(groupByYear([]), []);
  assert.deepEqual(getDecades([]), []);

  const frozen = Object.freeze(sampleSystems.map((system) => Object.freeze({ ...system })));
  const before = structuredClone(frozen);
  filterSystems(frozen, { query: '1989' });
  groupByYear(frozen);
  getDecades(frozen);
  assert.deepEqual(frozen, before);
});
