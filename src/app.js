import { systems } from './data/systems.js';
import { images } from './data/images.js';
import { systemResources } from './data/resources.js';
import { systemEmulators } from './data/emulators.js';
import { systemRetroarchCores } from './data/retroarch-cores.js';
import { systemSubreddits } from './data/subreddits.js';
import { systemSpecs } from './data/specs.js';
import { frenchSystems } from './data/systems-fr.js';
import { filterSystems, getBrands, groupByYear, getDecades } from './catalog.js';
import { countLabel, initLanguage, language, localizeSystem, t } from './i18n.js';

const $ = (selector) => document.querySelector(selector);
const escape = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const eras = { 1970: 'era1970', 1980: 'era1980', 1990: 'era1990', 2000: 'era2000' };
const searchableSystems = systems.map((system) => ({
  ...system,
  searchDescription: frenchSystems[system.id]?.description,
}));
const systemsById = new Map(systems.map((system) => [system.id, system]));
const decades = getDecades(systems);
const brands = getBrands(systems);
const frenchBrandLabels = new Map(systems.flatMap(({ id, manufacturer }) => {
  const label = frenchSystems[id]?.manufacturer;
  return label ? [[manufacturer, label]] : [];
}));
const state = readFilters();
const timelineSection = $('#timeline');
const timeline = $('#timeline-content');
const timelineYears = $('#timeline-years');
const toolbar = $('.toolbar');
const search = $('#search');
const brandFilter = $('#brand-filter');
const dialog = $('#about-dialog');
const specsDialog = $('#specs-dialog');
const specFields = [
  ['cpu', 'specsCpu'],
  ['cpuBits', 'specsCpuBits'],
  ['clock', 'specsClock'],
  ['memory', 'specsMemory'],
  ['video', 'specsVideo'],
  ['sound', 'specsSound'],
  ['media', 'specsMedia'],
];
let decadeObserver;
let inputTimer;
let filterTransition;

function readFilters() {
  const params = new URLSearchParams(location.search);
  const category = params.get('type');
  const brand = params.get('brand');
  return {
    query: params.get('q') || '',
    category: ['computer', 'console'].includes(category) ? category : 'all',
    brand: brands.includes(brand) ? brand : '',
  };
}

function imageMarkup(system, { hero = false, captioned = false } = {}) {
  const photo = images[system.id];
  if (!photo) return `<span class="image-fallback">${escape(system.name)}<br />${escape(t('missingImage'))}</span>`;
  const description = language === 'fr' ? t('hardwarePhoto', { name: system.name }) : photo.alt;
  const alt = captioned ? '' : description;
  return `<img src=".${escape(photo.src)}" alt="${escape(alt)}" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" width="500" height="360" />`;
}

function cardPhoto(system) {
  const caption = images[system.id]?.caption?.[language === 'fr' ? 1 : 0];
  const photo = `<div class="system-image">${imageMarkup(system, { captioned: Boolean(caption) })}</div>`;
  if (!caption) return photo;
  return `<figure class="card-photo">${photo}<figcaption>${escape(caption)}</figcaption></figure>`;
}

function card(system) {
  const label = system.category === 'computer' ? 'computer' : system.formFactor === 'handheld' ? 'handheld' : 'homeConsole';
  const resources = systemResources[system.id] ?? [];
  const subreddit = systemSubreddits[system.id];
  const redditUrl = `https://www.reddit.com/r/${subreddit}/`;
  const { name: emulator, url: emulatorUrl, kind = 'browserEmulator', scope } = systemEmulators[system.id];
  const emulatorLabel = t(kind);
  const core = systemRetroarchCores[system.id];
  const coreLabel = core ? t('retroarchCore', { name: core.name }) : '';
  const resourceLinks = resources.map(([title, url, frenchTitle]) => {
    const name = language === 'fr' ? frenchTitle ?? title : title;
    return `<li><a href="${escape(url)}" target="_blank" rel="noopener" aria-label="${escape(t('resourceLabel', { name }))}">${escape(name)} <span aria-hidden="true">↗</span></a></li>`;
  }).join('');
  const relatedLinks = system.relatedSystems?.map((id) =>
    `<li><a href="?lang=${language}#${escape(id)}">${escape(systemsById.get(id).name)}</a></li>`,
  ).join('');
  return `<article class="system-card category-${system.category}" id="${system.id}" aria-labelledby="name-${system.id}" style="--transition-name:system-${system.id}">
    <div class="card-main">${cardPhoto(system)}<div class="system-info">
      <p class="card-kicker">${escape(system.manufacturer)}</p><h3 id="name-${system.id}">${escape(system.name)}</h3>
      <p class="system-description">${escape(system.description)}</p>
      <div class="card-links">
        <a class="wiki-link" href="${escape(system.wikipediaUrl)}" target="_blank" rel="noopener" aria-label="${escape(t('cardWikiLabel', { name: system.name }))}">${escape(t('cardWiki'))} <span aria-hidden="true">↗</span></a>
        <button class="wiki-link specs-link" type="button" data-specs="${system.id}" aria-haspopup="dialog" aria-controls="specs-dialog" aria-label="${escape(t('specsButtonLabel', { name: system.name }))}">${escape(t('specs'))}</button>
        ${emulatorUrl !== core?.url ? `<a class="emulator-link" href="${escape(emulatorUrl)}" target="_blank" rel="noopener" title="${escape(emulator)}" aria-label="${escape(t('emulatorLinkLabel', { label: emulatorLabel, name: emulator, system: system.name }))}">${escape(emulatorLabel)} <span aria-hidden="true">↗</span></a>` : ''}
        ${core ? `<a class="emulator-link retroarch-core-link" href="${escape(core.url)}" target="_blank" rel="noopener" aria-label="${escape(t('resourceLabel', { name: coreLabel }))}">${escape(coreLabel)} <span aria-hidden="true">↗</span></a>` : ''}
        <a class="wiki-link reddit-link" href="${escape(redditUrl)}" target="_blank" rel="noopener" aria-label="${escape(t('redditLinkLabel', { subreddit }))}">r/${escape(subreddit)} <span aria-hidden="true">↗</span></a>
      </div>
      ${scope ? `<p class="emulator-scope">${escape(t(scope))}</p>` : ''}
    </div></div>
    ${resources.length ? `<div class="system-resources">
      <p>${escape(t('resources'))}</p>
      <ul role="list">${resourceLinks}</ul>
    </div>` : ''}
    ${relatedLinks ? `<div class="system-resources" hidden>
      <p>${escape(t('relatedSystems'))}</p>
      <ul role="list">${relatedLinks}</ul>
    </div>` : ''}
    <div class="card-footer"><span class="card-category"><span class="category-dot ${system.category}-dot" aria-hidden="true"></span>${escape(t(label))}</span><span>${escape(t('catalogYear', { year: system.year }))}</span></div>
    ${system.sourceNote ? `<details class="source-note"><summary>${escape(t('catalogNote'))}<span class="sr-only">${escape(t('noteFor', { name: system.name }))}</span></summary><p>${escape(system.sourceNote)}</p>${system.sourceUrl ? `<a href="${escape(system.sourceUrl)}" target="_blank" rel="noopener">${escape(t('originalLink'))} <span aria-hidden="true">↗</span></a>` : ''}</details>` : ''}
  </article>`;
}

function render({ updateUrl = false } = {}) {
  const results = filterSystems(searchableSystems, state).map(localizeSystem);
  const groups = groupByYear(results);
  const availableDecades = getDecades(results);
  timelineSection.dataset.filter = state.category;
  brandFilter.value = state.brand;
  let previousDecade;
  timelineYears.innerHTML = groups.map(({ year, computers, consoles }) => {
    const decade = Math.floor(year / 10) * 10;
    let heading = '';
    if (decade !== previousDecade) {
      heading = `<div class="era-heading" id="decade-${decade}" data-decade="${decade}" style="--transition-name:decade-${decade}"><div class="era-label"><span>${String(decades.indexOf(decade) + 1).padStart(2, '0')}</span><h3>${escape(t('decade', { year: decade }))}</h3></div><p>${escape(t(eras[decade] ?? 'eraFallback'))}</p></div>`;
      previousDecade = decade;
    }
    return `${heading}<section class="year-row" id="year-${year}" aria-labelledby="label-${year}"><h3 class="year-mark" id="label-${year}" style="--transition-name:year-${year}">${year}</h3><div class="system-lane computer-lane" role="group" aria-label="${escape(t('yearGroup', { category: t('computers'), year }))}">${computers.map(card).join('')}</div><div class="system-lane console-lane" role="group" aria-label="${escape(t('yearGroup', { category: t('consoles'), year }))}">${consoles.map(card).join('')}</div></section>`;
  }).join('');

  const computers = results.filter((system) => system.category === 'computer').length;
  const consoles = results.length - computers;
  $('#result-count').textContent = t('results', {
    count: results.length,
    matches: countLabel('machineCount', results.length),
    total: systems.length,
    computers: countLabel('computerCount', computers),
    consoles: countLabel('consoleCount', consoles),
  });
  $('#empty-state').hidden = results.length > 0;
  timeline.hidden = results.length === 0;
  $('.column-headings').hidden = results.length === 0;
  $('.timeline-end').hidden = results.length === 0;
  document.querySelectorAll('[data-category]').forEach((button) => {
    const active = button.dataset.category === state.category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  $('#decade-nav').innerHTML = `<span class="decade-label" aria-hidden="true">${escape(t('jumpTo'))}</span>` + decades.map((year) => {
    const label = escape(t('shortDecade', { year }));
    return availableDecades.includes(year)
      ? `<a href="#decade-${year}" data-decade-link="${year}" aria-label="${escape(t('decade', { year }))}">${label}</a>`
      : `<span class="unavailable" aria-label="${escape(t('unavailableDecade', { year }))}">${label}</span>`;
  }).join('');
  observeDecades();
  if (updateUrl) {
    const url = new URL(location.href);
    if (state.query) url.searchParams.set('q', state.query); else url.searchParams.delete('q');
    if (state.category !== 'all') url.searchParams.set('type', state.category); else url.searchParams.delete('type');
    if (state.brand) url.searchParams.set('brand', state.brand); else url.searchParams.delete('brand');
    // A filtered-out release or decade must not remain a misleading permalink.
    if (url.hash) {
      try { if (!document.getElementById(decodeURIComponent(url.hash.slice(1)))) url.hash = ''; }
      catch { url.hash = ''; }
    }
    history.replaceState(null, '', url);
  }
}

function renderFilters({ updateUrl = false, keepYear = false } = {}) {
  filterTransition?.skipTransition();
  filterTransition = null;
  if (!keepYear) {
    render({ updateUrl });
    return;
  }

  const update = () => {
    // Keep the current year in view when filtering from the sticky toolbar.
    const { top, bottom } = toolbar.getBoundingClientRect();
    const currentYear = top <= 0
      ? [...timelineYears.querySelectorAll('.year-row')].find((row) => row.getBoundingClientRect().bottom > bottom)
      : null;
    const offset = currentYear && Math.max(bottom, currentYear.getBoundingClientRect().top);

    render({ updateUrl });

    if (currentYear) {
      const years = [...timelineYears.querySelectorAll('.year-row')];
      const target = years.find((row) => row.id >= currentYear.id) ?? years.at(-1);
      if (target) window.scrollBy({ top: target.getBoundingClientRect().top - offset, behavior: 'instant' });
    }
  };

  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }

  const transition = document.startViewTransition(() => {
    if (filterTransition === transition) update();
  });
  filterTransition = transition;
  transition.finished.then(() => {
    if (filterTransition === transition) filterTransition = null;
  });
}

function observeDecades() {
  decadeObserver?.disconnect();
  if (!('IntersectionObserver' in window)) return;
  decadeObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (!visible.length) return;
    const decade = visible[0].target.dataset.decade;
    document.querySelectorAll('[data-decade-link]').forEach((link) => {
      const current = link.dataset.decadeLink === decade;
      link.classList.toggle('current', current);
      if (current) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-110px 0px -45% 0px' });
  document.querySelectorAll('[data-decade]').forEach((element) => decadeObserver.observe(element));
}

function setHero(container, id, label) {
  const system = systems.find((entry) => entry.id === id);
  if (system) $(container).innerHTML = `${imageMarkup(system, { hero: true })}<span class="hero-image-label">${escape(label)}</span>`;
}

function renderCredits() {
  const entries = systems.filter((system) => images[system.id]);
  $('#credit-count').textContent = `(${entries.length})`;
  $('#image-credits').innerHTML = entries.map((system) => {
    const photo = images[system.id];
    const licenseName = photo.license === 'Public domain' ? t('publicDomain') : photo.license || t('missingLicense');
    const license = photo.licenseUrl ? `<a href="${escape(photo.licenseUrl)}" target="_blank" rel="noopener">${escape(licenseName)}</a>` : escape(licenseName);
    return `<li><a href="${escape(photo.sourceUrl)}" target="_blank" rel="noopener">${escape(system.name)} ↗</a><p>${escape(photo.credit || t('missingCredit'))} · ${license}</p></li>`;
  }).join('');
}

timelineYears.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-specs]');
  if (!trigger || specsDialog.open) return;

  const system = localizeSystem(systems.find(({ id }) => id === trigger.dataset.specs));
  const specs = systemSpecs[system.id];
  const localizedValue = (value) => Array.isArray(value) ? value[language === 'fr' ? 1 : 0] : value;
  $('#specs-title').textContent = system.name;
  const model = $('#specs-model');
  model.hidden = !specs.model;
  model.textContent = specs.model ? t('specsModel', { model: localizedValue(specs.model) }) : '';
  $('#specs-list').innerHTML = specFields.map(([field, label]) => (
    `<div><dt>${escape(t(label))}</dt><dd>${escape(localizedValue(specs[field]))}</dd></div>`
  )).join('');
  $('#specs-reference').href = specs.reference ?? system.wikipediaUrl;

  trigger.focus({ preventScroll: true });
  specsDialog.showModal();
  specsDialog.scrollTop = 0;
});

search.value = state.query;
for (const brand of brands) brandFilter.add(new Option(brand, brand));

search.addEventListener('input', () => {
  clearTimeout(inputTimer);
  // Give typing a short pause before rebuilding the timeline and announcing results.
  inputTimer = setTimeout(() => { state.query = search.value; renderFilters({ updateUrl: true }); }, 120);
});
brandFilter.addEventListener('change', () => {
  clearTimeout(inputTimer);
  state.query = search.value;
  state.brand = brandFilter.value;
  renderFilters({ updateUrl: true, keepYear: true });
});
document.querySelectorAll('[data-category]').forEach((button) => button.addEventListener('click', () => {
  clearTimeout(inputTimer);
  const keepYear = state.category !== button.dataset.category;
  state.query = search.value;
  state.category = button.dataset.category;
  renderFilters({ updateUrl: true, keepYear });
}));
$('#reset-filters').addEventListener('click', () => {
  clearTimeout(inputTimer);
  const keepYear = state.category !== 'all' || Boolean(state.brand);
  state.query = ''; state.category = 'all'; state.brand = ''; search.value = '';
  renderFilters({ updateUrl: true, keepYear }); search.focus({ preventScroll: true });
});
document.addEventListener('keydown', (event) => {
  if (dialog.open || specsDialog.open) return;
  const typing = event.target instanceof HTMLElement && (event.target.matches('input, textarea, select') || event.target.isContentEditable);
  if (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) { event.preventDefault(); search.focus(); }
  if (event.key === 'Escape' && document.activeElement === search) {
    clearTimeout(inputTimer); search.value = ''; state.query = ''; renderFilters({ updateUrl: true });
  }
});
document.querySelectorAll('[data-about]').forEach((button) => button.addEventListener('click', () => dialog.showModal()));
$('#close-about').addEventListener('click', () => dialog.close());
for (const modal of [dialog, specsDialog]) {
  modal.addEventListener('click', (event) => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
}
document.addEventListener('error', (event) => {
  if (!(event.target instanceof HTMLImageElement)) return;
  const caption = event.target.closest('.card-photo')?.querySelector('figcaption');
  if (caption) caption.hidden = true;
  const fallback = document.createElement('span'); fallback.className = 'image-fallback'; fallback.textContent = t('missingImage');
  event.target.replaceWith(fallback);
}, true);
window.addEventListener('popstate', () => {
  clearTimeout(inputTimer);
  const next = readFilters();
  const keepYear = next.category !== state.category || next.brand !== state.brand;
  // Hash navigation should preserve the DOM and the browser's scroll target.
  if (next.query === state.query && !keepYear) return;
  Object.assign(state, next);
  search.value = state.query; renderFilters({ keepYear });
});

$('#total-machines').textContent = systems.length;
$('#all-count').textContent = systems.length;
initLanguage(() => {
  if (specsDialog.open) specsDialog.close();
  for (const option of brandFilter.options) {
    if (option.value) option.textContent = language === 'fr' ? frenchBrandLabels.get(option.value) ?? option.value : option.value;
  }
  setHero('#hero-computer', 'commodore-64', 'COMMODORE 64 / 1982');
  setHero('#hero-console', 'atari-2600', 'ATARI 2600 / 1977');
  renderCredits();
  renderFilters();
});
if (location.hash) requestAnimationFrame(() => {
  try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); } catch { /* Ignore malformed incoming fragment identifiers. */ }
});
