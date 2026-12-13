import { systems } from './data/systems.js';
import { filterSystems } from './catalog.js';
import { countLabel, initLanguage, localizeSystem, t } from './i18n.js';

const entries = [...systems].sort((left, right) => left.year - right.year);
const years = new Set(entries.map(({ year }) => String(year)));
const tableBody = document.getElementById('catalogue-rows');
const tableRegion = document.querySelector('.catalogue-table-scroll');
const summary = document.getElementById('catalogue-summary');
const empty = document.getElementById('catalogue-empty');
const yearFilter = document.getElementById('catalogue-year');
const typeFilter = document.getElementById('catalogue-type');

for (const year of years) yearFilter.add(new Option(year, year));

function renderCatalogue() {
  const params = new URLSearchParams(location.search);
  const requestedYear = params.get('year');
  const requestedType = params.get('type');
  const selectedYear = years.has(requestedYear) ? requestedYear : '';
  const selectedType = ['computer', 'console'].includes(requestedType) ? requestedType : '';
  yearFilter.value = selectedYear;
  typeFilter.value = selectedType;
  const byYear = selectedYear ? entries.filter(({ year }) => String(year) === selectedYear) : entries;
  const matches = selectedType ? filterSystems(byYear, { category: selectedType }) : byYear;

  if (selectedYear || selectedType) {
    const count = countLabel(selectedType ? `${selectedType}Count` : 'machineCount', matches.length);
    summary.textContent = selectedYear ? t('catalogueYearSummary', { matches: count, year: selectedYear }) : count;
  } else {
    summary.textContent = t('catalogueSummary', { count: entries.length, first: entries[0].year, last: entries.at(-1).year });
  }
  empty.hidden = matches.length > 0;
  tableRegion.hidden = matches.length === 0;
  tableBody.replaceChildren();

  for (const system of matches) {
    const { year, name, category, formFactor, description, wikipediaUrl } = localizeSystem(system);
    const row = tableBody.insertRow();
    row.insertCell().textContent = year;

    const nameCell = document.createElement('th');
    nameCell.scope = 'row';
    nameCell.textContent = name;
    const type = document.createElement('span');
    type.className = 'catalogue-row-type';
    type.textContent = t(category === 'computer' ? 'computer' : formFactor === 'handheld' ? 'handheld' : 'homeConsole');
    nameCell.append(type);
    row.append(nameCell);

    row.insertCell().textContent = description;

    const link = document.createElement('a');
    link.textContent = t('wikipedia');
    link.href = wikipediaUrl;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', t('catalogueWikiLabel', { name }));
    row.insertCell().append(link);
  }
}

for (const [parameter, select] of [['year', yearFilter], ['type', typeFilter]]) {
  select.addEventListener('change', () => {
    const url = new URL(location.href);
    if (select.value) url.searchParams.set(parameter, select.value);
    else url.searchParams.delete(parameter);
    history.pushState(history.state, '', url);
    renderCatalogue();
  });
}

initLanguage(renderCatalogue);
window.addEventListener('popstate', renderCatalogue);
document.querySelector('.catalogue-filters').hidden = false;
