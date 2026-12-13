# Bundled fonts

The UI fonts are bundled as normal-style, variable-weight WOFF2 files. Both cover weights **400–700**, including intermediate DM Sans weights such as 450, 550 and 650. They use Google's Latin subsets, including the accented letters used by names such as “SAM Coupé”. Other scripts fall back to the configured system font.

| Family | Asset | Size | License |
| --- | --- | --- | --- |
| DM Sans | `public/fonts/dm-sans-latin-variable.woff2` | 36,980 bytes | `public/fonts/DM-Sans-OFL.txt` |
| Space Grotesk | `public/fonts/space-grotesk-latin-variable.woff2` | 22,320 bytes | `public/fonts/Space-Grotesk-OFL.txt` |

The font binaries total **59,300 bytes**. Both retain their original SIL Open Font License 1.1 copyright notices and license texts alongside the assets. Downloaded binaries have not been modified.

## CSS integration

The timeline and catalogue both load `src/styles.css`. Its font URLs resolve relative to the stylesheet. The development server serves the font files from `public/fonts/`, and the build copies them to `dist/fonts/`.

```css
@font-face {
  font-family: 'DM Sans';
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
  src: url('../fonts/dm-sans-latin-variable.woff2') format('woff2');
}

@font-face {
  font-family: 'Space Grotesk';
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
  src: url('../fonts/space-grotesk-latin-variable.woff2') format('woff2');
}
```

## Provenance

Retrieved on 2026-10-11 using [Google Fonts' variable-weight CSS endpoint](https://fonts.googleapis.com/css2?family=DM+Sans:wght@400..700&family=Space+Grotesk:wght@400..700&display=swap) with a modern Chrome user agent. The response declares both fonts at `font-weight: 400 700`; only the Latin subset of each family is bundled.

- [DM Sans Latin WOFF2, version 17](https://fonts.gstatic.com/s/dmsans/v17/rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu0-K6z9mXg.woff2)
- [Space Grotesk Latin WOFF2, version 22](https://fonts.gstatic.com/s/spacegrotesk/v22/V8mDoQDjQSkFtoMM3T6r8E7mPbF4C_k3HqU.woff2)
- [DM Sans original license in Google's fonts repository](https://github.com/google/fonts/blob/main/ofl/dmsans/OFL.txt)
- [Space Grotesk original license in Google's fonts repository](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/OFL.txt)

The `file` utility recognized both assets as valid WOFF2/TrueType containers. Weight coverage is taken from Google's returned CSS metadata. No request to Google Fonts is needed at runtime once the local declarations are in use.
