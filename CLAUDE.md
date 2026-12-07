# Moustache Management System (MS) redesign mockup

One HTML file is the product: `mms-home.html`, plus `mms-home-v2.html`, which since fix137 (7 Dec 2026) has v2-only changes. It holds one `<style>` block, the markup for every page, and one `<script>` block.

## Before any UI change: read the design system

**Always read `docs/design-system/DESIGN_SYSTEM.md` first.** It is the single source of truth for global visual styling (colours, typography, components, layout).

1. Decide if the request is **global** ("all tables", "the font", "graph colours", "buttons") or **page-specific**.
2. **Global:** change the design token or the shared component rule named in the design system. Never apply the same change page by page.
3. **Page-specific:** change that page's rule only, and still use tokens.
4. Do not add raw values to the CSS: no px font sizes (use `--fs-*`), no numeric weights (`--fw-*`), no px radii (`--r-*`), no new hex colours (use or add a token).
5. Do not create duplicate components or conflicting styles. Reuse the shared class (`.btn-solid`, `.fld`, `.card`, `.chip`, `.tbl-wrap`, `.v2-tabs`, `MS.toast`, `combo()` ...).
6. Update `DESIGN_SYSTEM.md` in the same change whenever a token or shared component changes (including its change log).
7. Keep the approved blue theme and the premium, minimal direction. Do not introduce a new theme or accent colour without the user's approval.
8. Verify the change reached every relevant page (see below).

## Standing rules for this mockup

- Preserve page layouts, information architecture, data and behaviour unless a redesign is requested. Do not add data or features that were not asked for.
- One mockup page per live MS page. Each sidebar group is one item; its pages are tabs under the page title.
- Tables fit with no sideways scroll at 1600, 1536, 1440, 1366 and 1280px, and never scroll vertically inside their own box. No overlapping text; controls stay inside their card.
- No real names, emails, phone numbers or employee codes. Use made-up names or placeholders. No em dashes in UI text.
- Live MS (`ms.moustachehotels.com`) is look-only: never click anything there that saves, creates or deletes.
- Make changes with a small script in `tools/` that refuses to run twice. Run it on both files (never copy one file over the other); changes the user asks for on v2 only go in `mms-home-v2.html` only.

## Verify

Use the bundled Node: `export PATH=$PWD/.tooling/node/bin:$PATH PLAYWRIGHT_BROWSERS_PATH=$PWD/.tooling/browsers NODE_PATH=$PWD/.tooling/node_modules`

- `node tools/ds-lint.js mms-home.html --max` : no raw font sizes, weights, radii or duplicate helpers.
- `node tools/ds-snap.js mms-home.html before.json` before and `after.json` after, then `node tools/ds-snap.js --diff before.json after.json` : which pages changed.
- `node tools/chk51.js 1600` (also 1366, 1280) : overlap, clipping, wide tables, inner scrolling.
- `node tools/chkv2.js mms-home.html` : every sidebar group and tab opens the right page.
