/** Pure catalog operations. A future API can supply the same array of releases. */
const normalize = (value) => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function filterSystems(systems, { query = '', category = 'all', decade = 'all' } = {}) {
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  return systems.filter((system) => {
    if (category !== 'all' && system.category !== category) return false;
    if (decade !== 'all' && Math.floor(system.year / 10) * 10 !== Number(decade)) return false;
    const searchable = normalize([system.name, system.manufacturer, system.description, system.searchDescription, system.sourceLabel, system.year].join(' '));
    return terms.every((term) => searchable.includes(term));
  });
}

export function groupByYear(systems) {
  const years = new Map();
  for (const system of systems) {
    if (!years.has(system.year)) years.set(system.year, { year: system.year, computers: [], consoles: [] });
    years.get(system.year)[system.category === 'computer' ? 'computers' : 'consoles'].push(system);
  }
  return [...years.values()].sort((a, b) => a.year - b.year);
}

export function getDecades(systems) {
  return [...new Set(systems.map(({ year }) => Math.floor(year / 10) * 10))].sort((a, b) => a - b);
}
