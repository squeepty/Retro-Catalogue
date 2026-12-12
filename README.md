# Retro History

Retro History is an illustrated timeline and catalogue of 54 classic hardware entries from 1976 to 2000. The collection includes 22 computers and 32 consoles, eight of them handhelds. Computers appear to the left of the year axis and consoles to the right. On small screens, the lanes stack beneath each year.

## Run locally

Requires **Node.js 20 or later**. There are no npm dependencies to install.

```sh
npm run dev
```

Open `http://127.0.0.1:5173/retro-history/` for the timeline or `/retro-history/catalogue.html` for the catalogue. To use another port, run `PORT=3000 npm run dev`.

The site serves scripts, fonts and hardware photographs locally. Wikipedia, emulator and other resource links open external websites.

Run `npm run build` to generate the static site in `dist/`. Serve that directory from the web server root or run `npm run preview`, then open `/retro-history/`.

## Explore

- Use the timeline’s decade shortcuts or browse the catalogue as a chronological table.
- Filter the timeline by computers or consoles. Handhelds belong to the console lane.
- Search names, makers, descriptions, alternative labels and years. Search ignores accents and letter case, and matches every word you enter.
- Press `/` to focus search, or `Escape` while searching to clear it.
- Share a filtered view using its URL, or link directly to an entry or decade at `/retro-history/#commodore-64` or `/retro-history/#decade-1990`.
- Open Wikipedia, emulator and related resource links from each timeline card. Expand a catalog note where available for context on dates, names or grouped models.
- Use the header controls to switch between English and French or between light and dark themes. Open “About the archive” for image credits.

## Structure and extension

```text
index.html, catalogue.html  Timeline and catalogue pages
src/app.js                  Timeline rendering, interactions and URL state
src/catalogue.js            Catalogue table rendering
src/catalog.js              Search, grouping and decade helpers
src/i18n.js, src/theme.js    Language and appearance controls
src/styles.css              Responsive layout, typography and reduced-motion support
src/data/                   Hardware records, French copy, images and resource links
public/                     Hardware photographs, fonts and favicon
scripts/dev.mjs             Local static server
scripts/build.mjs           Static distribution builder
tests/                      Node's built-in test suite
docs/catalog.md             Catalog data, date conventions and historical sources
```

Edit hardware records in `src/data/systems.js` and their French translations in `src/data/systems-fr.js`. Keep each entry’s ID stable so bookmarks, images and resource links continue to work. Store new photographs under `public/images/systems/` and record their author, source and license in `src/data/images.js`.

## Historical accuracy and attribution

Some entries group related models under a single year. Catalog notes explain differences in release dates and regional names. Each photograph represents one model in its associated entry. [Date conventions and historical sources](docs/catalog.md)

Photographs are from Wikimedia Commons, with per-image authors, source pages and license links available on the site and in `src/data/images.js`. Fonts are distributed with their licenses in `public/fonts/`.
