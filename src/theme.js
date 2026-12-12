(() => {
  const storageKey = 'retro-history-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let preference;
  let toggle;
  let resumeTransitions;

  function applyTheme() {
    const dark = preference === 'dark' || (preference !== 'light' && systemTheme.matches);
    const theme = dark ? 'dark' : 'light';
    if (root.dataset.theme && root.dataset.theme !== theme) {
      // Recolor controls together so hover transitions don't leave mismatched text and fills.
      root.classList.add('theme-changing');
      cancelAnimationFrame(resumeTransitions);
      resumeTransitions = requestAnimationFrame(() => {
        resumeTransitions = requestAnimationFrame(() => root.classList.remove('theme-changing'));
      });
    }
    root.dataset.theme = theme;
    themeColor.content = dark ? '#172019' : '#f2f0e8';

    if (toggle) {
      const label = root.lang === 'fr'
        ? (dark ? 'Passer en mode clair' : 'Passer en mode sombre')
        : (dark ? 'Switch to light mode' : 'Switch to dark mode');
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
    }
  }

  function restoreTheme() {
    try {
      preference = localStorage.getItem(storageKey);
    } catch {
      // The toggle still works when browser settings block storage.
    }
    applyTheme();
  }

  // Set the saved or system theme before the stylesheet paints.
  restoreTheme();
  systemTheme.addEventListener('change', applyTheme);
  document.addEventListener('retro-language-change', applyTheme);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) restoreTheme();
  });
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) {
      preference = event.newValue;
      applyTheme();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('[data-theme-toggle]');
    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the new theme active on this page.
      }
      applyTheme();
    });
  });
})();
