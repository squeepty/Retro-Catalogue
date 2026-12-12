import { systems } from './data/systems.js';
import { initLanguage, localizeSystem, t } from './i18n.js';

const entries = [...systems].sort((left, right) => left.year - right.year);
const tableBody = document.getElementById('catalogue-rows');
const summary = document.getElementById('catalogue-summary');

initLanguage(() => {
  summary.textContent = t('catalogueSummary', {
    count: entries.length,
    first: entries[0].year,
    last: entries.at(-1).year,
  });
  tableBody.replaceChildren();

  for (const system of entries) {
    const { year, name, description, wikipediaUrl } = localizeSystem(system);
    const row = tableBody.insertRow();
    row.insertCell().textContent = year;

    const nameCell = document.createElement('th');
    nameCell.scope = 'row';
    nameCell.textContent = name;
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
});
