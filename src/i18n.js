import { messages } from './data/messages.js';
import { frenchSystems } from './data/systems-fr.js';

const storageKey = 'retro-history-language';
const pluralRules = { en: new Intl.PluralRules('en'), fr: new Intl.PluralRules('fr') };
export let language = 'en';

export function t(key, values = {}) {
  return messages[key][language === 'fr' ? 1 : 0].replace(/\{(\w+)\}/g, (_, name) => values[name]);
}

export function countLabel(key, count) {
  const suffix = pluralRules[language].select(count) === 'one' ? '' : 'Plural';
  return t(key + suffix, { count });
}

export function localizeSystem(system) {
  const translation = frenchSystems[system.id];
  if (language === 'en' || !translation) return system;
  const { description, manufacturer, sourceNote, wikipediaTitle } = translation;
  const [article, anchor] = wikipediaTitle?.split('#') ?? [];
  const wikipediaUrl = article
    ? 'https://fr.wikipedia.org/wiki/' + encodeURIComponent(article.replaceAll(' ', '_')) + (anchor ? '#' + encodeURIComponent(anchor) : '')
    : system.wikipediaUrl;
  return {
    ...system,
    description,
    manufacturer: manufacturer ?? system.manufacturer,
    sourceNote,
    wikipediaUrl,
  };
}

function readLanguage() {
  const requested = new URLSearchParams(location.search).get('lang');
  if (requested === 'en' || requested === 'fr') return requested;

  try {
    return localStorage.getItem(storageKey) === 'fr' ? 'fr' : 'en';
  } catch {
    return 'en';
  }
}

export function initLanguage(render) {
  const button = document.querySelector('[data-language-toggle]');
  const translatedAttributes = [['aria-label', 'label'], ['placeholder', 'placeholder'], ['content', 'content']];

  const apply = (nextLanguage) => {
    language = nextLanguage;
    document.documentElement.lang = language;
    for (const element of document.querySelectorAll('[data-i18n]')) {
      element.textContent = t(element.dataset.i18n);
    }
    for (const [attribute, suffix] of translatedAttributes) {
      for (const element of document.querySelectorAll(`[data-i18n-${suffix}]`)) {
        element.setAttribute(attribute, t(element.getAttribute(`data-i18n-${suffix}`)));
      }
    }
    for (const link of document.querySelectorAll('[data-language-link]')) {
      const url = new URL(link.href);
      url.searchParams.set('lang', language);
      link.href = url.href;
    }
    button.textContent = t('languageCode');
    button.setAttribute('aria-label', t('switchLanguage'));
    button.title = t('switchLanguage');
    button.hidden = false;
    document.dispatchEvent(new Event('retro-language-change'));
    render();
  };

  apply(readLanguage());
  button.addEventListener('click', () => {
    const nextLanguage = language === 'en' ? 'fr' : 'en';
    const url = new URL(location.href);
    url.searchParams.set('lang', nextLanguage);
    history.replaceState(history.state, '', url);

    try {
      localStorage.setItem(storageKey, nextLanguage);
    } catch {
      // The URL still carries the selected language when storage is unavailable.
    }
    apply(nextLanguage);
  });

  const restore = () => {
    const nextLanguage = readLanguage();
    if (language !== nextLanguage) apply(nextLanguage);
  };
  window.addEventListener('popstate', restore);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) restore();
  });
}
