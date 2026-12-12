# Retro History

A single-page, illustrated timeline of the 53 computer and console entries in `retro.pdf`, spanning 1976–2000. Computers appear to the left of the year axis and consoles to the right. On small screens, the lanes stack beneath each year with explicit platform labels.

## Run locally

Requires **Node.js 20 or later**. There are no npm dependencies to install.

```sh
npm run dev
```

Open **http://127.0.0.1:5173**. To use another port, run `PORT=3000 npm run dev`.

```sh
npm test          # Catalog, source links, image coverage and filtering checks
npm run build    # Produce a standalone static site in dist/
npm run preview  # Serve dist/ at http://127.0.0.1:5173
```

Stop the development server before running preview on the same port. The generated `dist/` directory can be hosted at the root of any static web server. All fonts, system photographs, scripts and the source PDF are served locally; no backend, API key or third-party request is needed to explore the timeline. Wikipedia and attribution links open external websites.

## Explore

- Scroll through chronological years, with four decade shortcuts.
- Filter by computers or consoles; handhelds belong to the console lane.
- Search names, makers, descriptions, original PDF labels and years. Search ignores accents and letter case, and multiple words narrow the results.
- Press `/` to focus search, or `Escape` while searching to clear it.
- Search and platform filters are reflected in the URL, so a filtered view can be bookmarked or shared. Release IDs and decade headings also accept URL fragments, such as `/#commodore-64` and `/#decade-1990`.
- Open a machine's Wikipedia article, expand its catalog note, or open “About the archive” for the original PDF and image credits.

## Structure and extension

```text
index.html                 Page structure and archive information
src/app.js                 Rendering, interactions, URL state and image credits
src/catalog.js             Pure search, grouping and decade helpers
src/styles.css             Responsive design, typography and reduced-motion support
src/data/systems.js        Hardware records, independent of the interface
src/data/images.js         Local image paths, credits, licenses and source links
public/                    Hardware photographs, fonts and favicon
scripts/dev.mjs            Dependency-free local static server
scripts/build.mjs          Static distribution builder
tests/                     Node's built-in test suite
docs/catalog.md            PDF provenance, date conventions and editorial sources
```

To enrich a release, edit its record in `src/data/systems.js`. Keep its ID stable so image mappings and bookmarks continue to work. Add an image record with the same ID in `src/data/images.js`, store the image under `public/images/systems/`, and retain its author, source and license. `docs/catalog.md` documents the record schema and the few corrected source links.

The rendering layer consumes ordinary arrays and objects. To introduce a CMS or API later, replace the data imports with a loading layer that returns the same shape; the filtering and year-grouping functions remain reusable. The current tests deliberately assert the supplied PDF's complete contents, so update those source expectations only when the collection's scope intentionally changes.

## Historical accuracy and attribution

Dates and grouped models follow the supplied PDF, including entries where later variants share an earlier system's year. Those differences appear in expandable catalog notes rather than silently changing the source chronology. There are 21 computer entries and 32 console entries, including eight handheld entries. Each photograph represents one model in its associated entry.

Photographs are from Wikimedia Commons, with per-image authors, source pages and license links available in the site and `src/data/images.js`. Fonts are distributed with their licenses in `public/fonts/`. The supplied PDF remains the authority for the collection's membership and grouping; this is a curated archive rather than a comprehensive list of all hardware releases.
