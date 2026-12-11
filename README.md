# The Order of the Iron Flame

Static site built from the Claude Design project "The Order of the Iron Flame".

- `site/index.html` — The Flamekeeper's Ledger (daily, weekly, monthly, quarterly and yearly observances; data kept in the browser's localStorage)
- `site/doctrine.html` — The Doctrine, bound as a turnable book
- `site/embers.html` — The Book of Embers

No build step: `site/` is served as-is. Preview locally with `python3 -m http.server -d site`.

## How it is put together

- The Ledger's markup is the design's template, kept verbatim in a `<template>` element. `site/assets/dc.js` renders its `{{bindings}}`, `<sc-if>` and `<sc-for>` with Preact (vendored in `site/assets/vendor/`).
- `site/assets/ledger-component.js` is the design's component logic, unchanged.
- `site/assets/site.js` adds the Black vellum / Bright vellum toggle (both grounds come from the design), remembered per browser.
- `site/assets/book.js` + `book.css` bind the Doctrine as a book: the folio's content is paginated into fixed pages at the current screen size (two-page spreads on wide screens, one page on narrow ones), with a leather cover, endpapers, running heads, folio numbers and page numbers in the contents. Turn with the buttons, arrow keys, Home/End, a click on a page or a swipe. `#page-N` and section ids (`#laws`) open the book at that place. The original folio stays in the page for no-JS and print.
- `tools/build-from-design.mjs <design-dir>` regenerates the three pages and the component from fresh exports of `Main.dc.html`, `Doctrine.dc.html` and `Embers.dc.html`.

## Deploy

`.github/workflows/pages.yml` publishes `site/` to GitHub Pages on push. Pages must be set to deploy from **GitHub Actions** (Settings → Pages → Build and deployment → Source).
