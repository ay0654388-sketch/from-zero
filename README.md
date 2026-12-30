# From Zero / من الصفر

A static, bilingual (Arabic + English) guide to starting a subject from zero, with a working
study-plan builder. No build step, no framework, no dependencies, no tracking.

## Files

```
index.html                 language picker (redirects to the saved language if there is one)
ar/index.html              Arabic page shell: <html lang="ar" dir="rtl">
en/index.html              English page shell: <html lang="en" dir="ltr">
assets/site.css            one stylesheet for both directions (logical properties only)
assets/app.js              renderer + study-plan builder, language-agnostic
assets/share-image.js      draws the built plan onto a 1080x1350 canvas, for sharing
assets/languages.js        the list of languages (code, label, direction)
assets/content/ar.js       ALL Arabic copy: meta, UI strings, sections, footer
assets/content/en.js       ALL English copy: same shape
```

The page shells contain no copy. Each shell loads its content file, the language list, then
`app.js`, which renders the page into `<body>`.

## Adding a language

1. Copy `assets/content/en.js` to `assets/content/<code>.js`, translate every string, and change
   `code`, `name`, `dir` and `locale` at the top (the `locale` is what formats dates and numbers).
2. Copy `ar/index.html` to `<code>/index.html` and change three things: `lang="<code>"`,
   `dir="<dir>"`, and the content script path.
3. Add one line to `assets/languages.js`: `{ code: "<code>", name: "<native name>", dir: "<dir>" }`.

That is it. The language switcher, `hreflang` links, plan builder, styles and layout all read from
those three places. No rebuild, no bundler, no code changes.

## The plan builder

Inputs: exam date, hours per day, amount of material (chapters / pages / lectures / topics), and a
weekly rest day. It computes, in the browser:

- days from today up to the day before the exam, minus the weekly rest day (the last day is never
  a rest day);
- the final 18% of study days (between 1 and 6) reserved for revision, ending with a full mock exam
  and a light day before the exam;
- the remaining days split evenly across the material, with exact chapter/page ranges;
- spare days become review days when there is less material than time;
- warnings when the daily load is unrealistic, the run-up is shorter than a week, there is no rest
  day, or the plan runs past four months.

Every number is recomputed from the inputs; nothing is hard-coded. All dates, weekdays and numbers
are formatted with the active language's `Intl` locale.

## The plan as an image

One control sits at the top of a generated plan: it turns that plan into a PNG.

- Drawn in the browser with the canvas 2D API, using the site's own colours and its own
  fonts (waited for with `document.fonts`), so it works offline like the rest of the site.
  No library, no network call, nothing uploaded.
- 1080x1350, which is 4:5: the largest size a feed post shows edge to edge, and still a whole
  story with nothing cropped.
- It carries the four headline numbers, the exam date, the per-day load, and a weekday-aligned
  grid of every day of the plan (new material, revision, mock exam, rest), so the shape of the
  weeks reads at a glance. The address sits in a full-width band at the bottom, set as large
  as the width allows.
- On a phone that can share files it opens the native share sheet; anywhere else the PNG
  downloads. Both paths say what happened, and a failure says so instead of doing nothing.
- Arabic is drawn right to left with the same content mirrored; the address stays left to right.

## The resources library

`ar/library.html` and `en/library.html` are the library pages. They share `assets/library.js`; every
word and every entry lives in `assets/content/library-ar.js` / `library-en.js`, so no copy sits in the
HTML shells.

- 46 entries in 7 categories (school curricula, university and research, languages, programming and
  computer skills, maths and science, study and organisation, free certificates).
- Each entry: title, a one-line description written for this site, who it suits, level, resource
  language, cost, and a direct outbound link. Links open in a new tab with `rel="noopener noreferrer"`.
- Others' material is only ever linked out to; nothing is copied or embedded.
- Category chips and a search box filter the list live. Search is Arabic-aware (ignores diacritics and
  tatweel, folds أ إ آ to ا, ى to ي, ة to ه) and matches title, description, audience and language.
- Every URL was fetched with a Chrome user agent following redirects; 43 of 46 answered 200. The other
  three (nagwa.com, open.edu/openlearn, learnenglish.britishcouncil.org) answered with bot challenges
  to a plain client and were confirmed live by reading the page content instead.
- Adding a language: create `assets/content/library-<code>.js` with the same keys and the same URLs,
  copy `ar/library.html` changing `lang`, `dir` and the data script, and add the language to
  `assets/languages.js`.


## Notes

- Fonts: Cairo for Arabic, IBM Plex Sans for English, from Google Fonts, with system fallbacks.
- `hreflang` and `canonical` links are written by `app.js` at runtime from the page URL, so they are
  correct on whatever domain the site is deployed to. If the site moves behind a path prefix, they
  follow automatically.
- Tested at 360px and 390px wide in Chrome; no horizontal page overflow in either language.
