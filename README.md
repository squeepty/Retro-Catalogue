# Retro-Catalogue

Retro-Catalogue is an illustrated timeline and catalogue of 100 classic hardware entries from 1972 to 2000. The collection includes 57 computers and 43 consoles, ten of them handhelds. Computers appear to the left of the year axis and consoles to the right. On small screens, the lanes stack beneath each year.

Online here https://squeepty.github.io/Retro-Catalogue/ 🔥

## Run locally

Requires **Node.js 20 or later**. There are no npm dependencies to install.

```sh
npm run dev
```

Open `http://127.0.0.1:5173/timeline.html` for the timeline or `http://127.0.0.1:5173/catalogue.html` for the catalogue. The local server redirects `/` to `/timeline.html`. To use another port, run `PORT=3000 npm run dev`.

The site serves scripts, fonts and hardware photographs locally. Wikipedia, emulator and other resource links open external websites.

Run `npm run build` to generate both pages and their assets in `dist/`. Serve that directory from the web server root or run `npm run preview`, then open `/timeline.html` or `/catalogue.html`.

Run `npm test` to check the catalogue data, filters, specifications and local assets.

## Explore

- In the timeline, jump to a decade or combine the brand and machine type filters with search. Search matches names, makers, descriptions, alternative labels and years. It ignores accents and letter case and matches every word you enter.
- In the catalogue, combine the **Year** and **Type** filters. **Consoles** includes handhelds on both pages.
- Press `/` to focus search, or `Escape` while searching to clear it.
- Share a filtered view using its URL, or link directly to an entry or decade at `/timeline.html#commodore-64` or `/timeline.html#decade-1990`.
- Open Wikipedia, emulator and related resource links from each timeline card. Expand a catalog note where available for context on dates, names or grouped models.
- Open **Specs** on any timeline card to see the processor, CPU bit width, clock speed, memory, video, sound and media for the listed configuration.
- Use the header controls to switch between English and French or between light and dark themes. Open “About the archive” for image credits.

## Structure and extension

```text
timeline.html, catalogue.html  Timeline and catalogue pages
src/app.js                     Timeline rendering, interactions and URL state
src/catalogue.js               Catalogue table, filters and URL state
src/catalog.js                 Search, brand, grouping and decade helpers
src/i18n.js, src/theme.js       Language and appearance controls
src/styles.css                 Responsive layout, typography and reduced-motion support
src/data/                      Hardware records, specifications, translations, images and links
public/                        Hardware photographs, fonts and favicon
scripts/dev.mjs                Local static server
scripts/build.mjs              Static distribution builder
tests/                         Node's built-in test suite
docs/catalog.md                Catalog data, date conventions and historical sources
docs/fonts.md                  Bundled fonts, licensing and provenance
```

Edit hardware records in `src/data/systems.js`, French translations in `src/data/systems-fr.js` and Specs values in `src/data/specs.js`. Emulator and related resource links live in `src/data/emulators.js` and `src/data/resources.js`. Keep each entry’s ID stable so bookmarks, images and resource links continue to work.

Store new photographs under `public/images/systems/` and record their author, source and license in `src/data/images.js`. Add an English and a French `caption` to the image record and `scripts/image-sources.json` when a photo shows a representative model or a different variant.

## Historical accuracy and attribution

Some entries group related models under a single year. Catalog notes explain differences in release dates and regional names. Photo captions identify which model or variant is pictured. [Date conventions and historical sources](docs/catalog.md)

Photographs are from Wikimedia Commons and Museums Victoria, with per-image authors, source pages and license links available on the site and in `src/data/images.js`. Fonts are distributed with their licenses in `public/fonts/`.
