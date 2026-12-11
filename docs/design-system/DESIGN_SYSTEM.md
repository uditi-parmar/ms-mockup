# Moustache Management System: Global UI Design System

This is the single source of truth for how MS looks. Read it before any UI change, and update it in the same change whenever a token or a shared component changes.

- **Scope:** the MS redesign mockup, `mms-home.html` and `mms-home-v2.html` (kept identical). It is one HTML file: one `<style>` block, the page markup, one `<script>` block.
- **Theme:** the approved Moustache blue theme (navy sidebar `#111c30`, accent `#173566`, action blue `#2563eb`). Do not introduce a new theme or a new accent without approval. Direction: premium, minimal.
- **Rule:** a global look is changed in ONE place (a token or a shared rule), never page by page.

## 1. How the styling is organised

| Layer | Where | Change it when |
|---|---|---|
| Theme tokens (colours, card shadow, font family) | the first three blocks of `<style>`: `:root`, the `prefers-color-scheme: dark` copy, and `:root[data-theme="dark"]` | a colour or the font changes. Light and dark values live side by side; change both dark copies together. |
| Design tokens (type scale, weights, radius, shadows, charts, component tokens) | the `DESIGN TOKENS` block right after the theme blocks | sizes, weights, corner radius, table / button / field / card / chart styling change globally |
| Shared component rules | plain class rules such as `th`, `td`, `.btn-solid`, `.fld`, `.card`, `.chip`, `.v2-tabs` | a component's structure or behaviour changes |
| Page rules | rules scoped with `#view-…` or a module prefix (`.hr-…`, `.rv-…`, `.bd-…`, `.ol-…`) | only that page needs it. They must use tokens, never raw values. |
| Shared script helpers | `window.MS` at the top of `<script>` (`MS.toast`, `MS.esc`), `combo()` for bar + line charts | behaviour shared by pages |

Changing a token changes every page that uses it. Example: `--table-cell-size` is read by the one `td` rule that every table uses.

## 2. Colour system

All colours are tokens. Light value first, dark value second.

### Brand and action
| Token | Light | Dark | Use |
|---|---|---|---|
| `--accent` | `#173566` | `#2f5bb0` | primary brand blue: solid buttons, selected sidebar item, active tab underline |
| `--accent-ink` | `#173566` | `#9dbcf5` | accent used as text or outline (ghost buttons, links, selected tab text) |
| `--on-accent` | `#ffffff` | `#ffffff` | text and icons on accent or dark fills |
| `--icon-blue` | `#2563eb` | `#7aa7ff` | action blue: icons, focus rings, primary chart series |
| `--accent-hover` | `#132a57` | same | hover / pressed accent |
| `--accent-line` | `#bfd0ea` | same | soft accent border |
| `--pale` | `#eff5ff` | `#1a2a4a` | selected / highlighted background, info chip |

### Backgrounds, surfaces, borders
| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#ffffff` | `#0a0f1c` | page background |
| `--surface` | `#ffffff` | `#111a2e` | cards, fields, menus |
| `--surface-2` | `#f8fafc` | `#16213a` | table header, row hover, tab bar band, segmented control track |
| `--border` | `#e2e8f0` | `#24324d` | card, field and table outline |
| `--border-strong` | `#cbd5e1` | same | checkbox and stronger control outline |
| `--line` | `#f1f5f9` | `#1c2840` | row dividers inside a table or card |
| `--white` | `#fff` | same | fixed white (checkbox face, letter paper) |

### Sidebar
`--side` `#111c30` (background), `--side-2` `#22314b` (hover / group), `--side-line` `#33435e`, `--side-text` `#e2e8f0`, `--side-label` `#8592a8` (section labels), `--side-active` `#173566` (selected item), `--side-edge` transparent (sidebar right edge). Dark: `--side` `#111c30` and `--side-2` `#22314b` (same navy as light mode, lighter than the page), `--side-edge` `#1f2c45`.

### Text
| Token | Light | Use |
|---|---|---|
| `--heading` | `#0b192c` | page titles |
| `--ink` | `#0f172a` | primary text, table cells, field values |
| `--ink-2` | `#1e293b` | strong secondary text |
| `--text` | `#334155` | body text |
| `--sub` | `#475569` | secondary text |
| `--muted` | `#64748b` | labels, helper text, table headers |
| `--faint` | `#94a3b8` | placeholders, disabled text |

### Status
| Meaning | Text token | Background token | Chip class |
|---|---|---|---|
| Success | `--good-fg` `#047857` (`--ok` `#059669` for numbers) | `--good-bg` `#ecfdf5` | `.chip.good` |
| Warning | `--watch-fg` `#b45309` | `--watch-bg` `#fffbeb` | `.chip.watch` |
| Error / needs action | `--act-fg` `#be123c` (`--danger` `#e33d3d` for destructive buttons) | `--act-bg` `#fff1f2` | `.chip.act` |
| Information | `--accent-ink` | `--pale` | `.chip.blue` |
| Neutral / not applicable | `--na-fg` `#64748b` | `--na-bg` `#f1f5f9` | `.chip.na` |

Other status pairs in use: `--alert-*` (approval queue banner), `--miss-*` (missing data), `--hos-*`, `--top-*`, `--sel-*`.

### States
- **Hover:** rows and menu items use `--surface-2`; accent fills use `--accent-hover`.
- **Active / selected:** sidebar item `--side-active` with white text; tabs `--accent-ink` text with a 2px `--accent` underline; segmented controls `--surface` face on a `--surface-2` track (or `--accent` fill with `--on-accent` text for `.pp-seg`).
- **Focus:** 2px outline in `--accent-ink` (global `:focus-visible`), `--icon-blue` on fields.
- **Disabled:** opacity `.45` to `.5`, `cursor: not-allowed`.

## 3. Typography

- **Font family:** `--font`, currently Poppins with system fallbacks. `--font-mono` for codes and ids. Change the family here only.
- **Type scale tokens:** `--fs-<px>` (for example `--fs-12`, `--fs-12-5`). Every font size in the CSS uses one. To scale a size everywhere, change its token.
- **Weights:** `--fw-regular` 400, `--fw-medium` 500, `--fw-semibold` 600, `--fw-bold` 700, `--fw-extrabold` 800.

| Role | Size | Weight | Token / rule |
|---|---|---|---|
| Page title (h1) | 24 | 800 | `--page-title-size`, `--page-title-weight` (`.f-head h1`) |
| Card / section title | 15 to 16 | 600 to 700 | `.mod-h h3` |
| Body | 13 to 14 | 500 | `body`, `--fs-13`, `--fs-14` |
| Table header | 10, uppercase, .06em tracking | 600 | `--table-head-size`, `--table-head-weight` |
| Table cell | 13 | 400 to 500 | `--table-cell-size` |
| Form label | 12 | 500 | `--label-size`, `--label-weight`, `--label-fg` |
| Helper / note text | 12 | 500 | `--helper-size`, `--helper-fg` (`.mt-note`) |
| KPI value | 18 | 600 | `.hlp-kpis b` |
| KPI label | 10, uppercase | 600 | `.hlp-kpis small` |
| Chip | 11 | 600 | `--chip-size`, `--chip-weight` |
| Button | 12 | 600 | `--btn-size`, `--btn-weight` |
| Sidebar item | 14 (sub-items 13 and 12) | 500 (600 selected) | `.nav a`, `.subnav a` |

Numbers use `.num` (tabular figures).

## 4. Components

Use the shared class. Do not write a page-level copy.

| Component | Shared class / helper | Tokens that control it |
|---|---|---|
| Tables | `.tbl-wrap > table` (`table.compact` for dense), `th`, `td`, `.r` (right align), `.num` | `--table-head-*`, `--table-cell-*`, `--table-pad-x`, `--table-pad-y`, `--table-compact-pad-y`, `--table-line`, `--table-row-hover`, `--table-radius` |
| Buttons | `.btn-solid` (primary), `.btn-ghost` (secondary), `.sm` (small), `.link` (text button), `.hr2-ico` (icon button) | `--btn-h`, `--btn-pad-x`, `--btn-radius`, `--btn-size`, `--btn-weight`, `--btn-solid-*`, `--btn-ghost-*` |
| Dropdowns / selects | `.fld > select` (native select with the shared chevron) | `--control-*` |
| In-table dropdowns | `.tbl-sel` (compact select inside a table cell, e.g. Employee type) | `--control-*` |
| Input fields | `.fld > input`, `.fld > textarea` | `--control-h`, `--control-pad-x`, `--control-radius`, `--control-line`, `--control-bg`, `--control-fg`, `--control-size` |
| Search bars | `.fld > input[type=search]`; the header search is `.top .search` | `--control-*` |
| Filters | a `.hlp-ctl` row of `.fld` controls, optional `.btn-solid` Apply | `--control-*`, `--label-*` |
| Date pickers | Any `input[type=date]`, `[type=month]` or `[type=datetime-local]`. Nothing to add: the calendar icon (`--date-icon`) and the shared calendar popup (`.cal-pop`, one per page, from the fix173 script) apply to every such field on their own, including fields added later. Never use the browser's own calendar or a separate icon button. | `--date-icon`, `--control-*`, `--icon-blue`, `--accent` |
| Back button | `<a class="pg-back" href="#list">Back to List name</a>`, placed just before the `h1` in `.f-head`. Use it on every form or detail page that opens from a list. | `--border`, `--accent-ink`, `--r-pill` |
| Cards | `.card` (surface), `.card.panel` (padded section), `.mod-h` (card header row) | `--card-*`, `--panel-pad`, `--panel-radius` |
| KPI strips | `.hlp-kpis` (+ `.mt-k3`, `.mt-k4`, `.hr-k6`, `.hr-k7` for column count) | type scale |
| Graphs / charts | `combo(wrap, cfg)` for bar + line; SVG parts use `.grid`, `.ax`, `.mx`, series classes. Horizontal bar charts (`.risk`) show the value at the end of each bar (`.risk-v`) and the same value in a hover / focus tooltip (`.tip`). Every chart shows its numbers on hover. | `--chart-grid`, `--chart-guide`, `--chart-axis`, `--chart-1` (primary series), `--chart-2` (secondary), `--chart-3`, `--chart-neg`, `--cat-1` to `--cat-6` (category colours) |
| Status badges | `.chip` + `.good` / `.watch` / `.act` / `.blue` / `.na`, `.nodot` to hide the dot | `--chip-*`, status colour tokens |
| Expandable card table | a `.link` toggle with `aria-expanded` + `aria-controls` that opens a `.tbl-wrap` table inside the card (Founder Revenue FY breakdown, `.fy-tg` / `.fy-bd`) | table tokens |
| Tree table | rows indented 28px per level; `.tr` rail cells (`pipe`, `tee`, `elbow`) draw guide lines under the parent toggle; bulk actions live in the column header (Goal window) | `--border-strong` |
| Tabs | page tabs under the title: `.v2-tabs` (built automatically from the sidebar groups, with a More menu); in-card tabs: `.as-tabs`; segmented switches: `.seg`, `.pp-seg` | accent tokens, `--surface-2` |
| Modals / dialogs | `.scrim` + `.drawer` (side drawer), `.dre` (dialog) | `--shadow-modal`, `--surface`, `--border` |
| Sidebar | `.side`, `.nav a`, `.subnav a` (one item per group; group pages are tabs) | `--side-*` |
| Navigation menus | `.v2-menu` (More menu), `.hr-pick` (pick list) | `--shadow-menu`, `--surface`, `--border` |
| Pagination | `.pgr` (`.pgr.mini` in small cards): count, rows per page, page buttons. Use it for any list that can grow without limit (Travel, fix164), so only one page of rows is drawn. Lists of a fixed size still show all rows. | `--pale`, `--accent-ink`, `--r-8` |
| Tooltips | `.tip` (chart tooltip), native `title` for icon buttons | `--surface`, `--border` |
| Toast notifications | `MS.toast('message')`, styled by `.toast` | `--r-12`, `--on-accent` |
| Empty states | `.mt-empty` | `--empty-pad`, `--empty-size`, `--empty-fg` |
| Loading states | not present in the mockup (static data). When added, use one shared `.skeleton` class driven by `--surface-2`; do not add per-page spinners. | - |
| Notes / helper text | `.mt-note` | `--helper-*` |

## 5. Layout and spacing

- **App shell:** sidebar 244px + fluid content. The whole app renders at 90% (`html{zoom:.9}`) with no maximum width.
- **Header:** sticky, 48px min height. Page tabs (`.v2-tabs`) stick directly under it, 48px tall.
- **Page padding:** 16px on small screens, 32px from 900px wide (`.content`, `.top`).
- **Section spacing:** 20px between sections of a page (`.content` gap); 14px between blocks inside a panel.
- **Component spacing:** the spacing scale in use is 2, 4, 6, 8, 10, 12, 14, 16, 20, 24. Prefer 8, 12 and 16.
- **Grid:** `.mt-g2` (two equal columns), `.mt-g21` (2 : 1), KPI strips as equal columns; all collapse to one column on narrow screens.
- **Border radius:** `--r-8` controls inside tables, `--r-10` fields, `--r-12` tables and tiles, `--r-16` cards, `--r-24` panels, `--r-pill` buttons and chips, `--r-round` avatars and dots.
- **Shadows:** `--shadow` (cards, off in dark), `--shadow-xs` (segmented control face), `--shadow-menu` (menus), `--shadow-pop` (popovers), `--shadow-modal` (dialogs).
- **Dividers:** 1px `--border` around components, 1px `--line` between rows.
- **Responsive behaviour:** designed for 1280 to 1600px wide. Tables must fit with no sideways scroll at 1600, 1536, 1440, 1366 and 1280. No inner vertical table scrolling. Text must not overlap; controls must not spill out of their card. Breakpoints in use: 1360, 1100 (sidebar hides), 900, 720.

## 6. Rules for changing the UI

1. Decide whether the request is global or page-specific.
2. Global: change the token or the shared rule listed above. Do not touch individual pages.
3. Page-specific: change that page's rule, still using tokens.
4. Never add a raw px font size, numeric font weight, px radius or new hex colour to the CSS. Add or reuse a token.
5. Never copy a component's rule for one page. Extend the shared class or add a variant class.
6. Update this document in the same change.
7. Verify (section 7).

Examples:
- "Change the font to a more modern font": change `--font` (and the Google Fonts link in `<head>`).
- "Make all tables more compact": lower `--table-pad-y`, `--table-compact-pad-y`, `--table-head-pad-y`.
- "Change the graph colours": change `--chart-1`, `--chart-2`, `--chart-3`, `--chart-neg`, `--cat-*`.
- "Make all dropdowns cleaner": change `--control-*` or the one `.fld select` rule.
- "Rounder buttons / squarer buttons": change `--btn-radius`.

## 7. Verifying a change

Run from the repo root with the bundled Node (`.tooling/node/bin/node`):

- `node tools/ds-lint.js mms-home.html --max` fails if raw font sizes, weights, radii, JS colour literals or toast copies come back.
- `node tools/ds-snap.js mms-home.html out.json` hashes a screenshot of every page (light, plus a dark sample); `node tools/ds-snap.js --diff before.json after.json` lists the pages that changed. A token change should change every page that uses it and no others.
- `node tools/chk51.js <width>` scans every page for overlap, clipped text, wide tables and inner scrolling. `node tools/chkv2.js mms-home.html` clicks every tab.
- Keep `mms-home.html` and `mms-home-v2.html` identical unless told otherwise.

## 8. Known exceptions (not yet on tokens)

Measured by `tools/ds-lint.js` on 3 Dec 2026:

- **Page-only colours:** 71 hex uses (42 distinct) remain in page rules: the ID card gold palette, the letter paper preview (black on white, Times), category dots, a few one-off warm tints. They do not follow the dark theme.
- **`rgba()` literals:** 25, mostly white overlays on the sidebar and scrims.
- **Control heights:** fields are 40px by default (`--control-h`), but filter rows use 36px, table cells 30 to 32px, set per context (about 35 rules).
- **Tab-like components:** five implementations (`.v2-tabs`, `.as-tabs`, `.seg`, `.pp-seg`, the `.ol-seg` pills). They share tokens but not one class.
- **Chart rules:** grid, axis and series colours are tokens, but each chart still has its own selector block (`#rev-chart`, `#mth-chart`, `#view-perf svg`, `#view-hr-overview svg`, ...).
- **Spacing:** gaps and paddings are literal px on the scale in section 5, not tokens.
- **Inline styles:** 62 in markup and 35 in script templates (mostly computed bar widths).
- **`!important`:** 72 uses, mostly table fit overrides and the v2 layout layer.
- **Page-scoped rules:** 162 rules start with `#view-…`.

## 9. Change log

- **fix183 (11 Dec 2026):** New file `mms-travel.html`, the Travel module on its own. Travel changes go there. Adds Approve and Reject (`.trv-dec`), names with roles in the approval chain, and calendar limits (no dates outside `min` and `max` can be reached).
- **fix182 (11 Dec 2026):** Back button spacing: 8px extra under the tab strip and 4px above the title, so it sits with its title.
- **fix181 (11 Dec 2026):** Travel table headings: the plane icon is replaced by `#file` (request lists) and the new `#pin` icon (people on travel now). The plane stays on the Travel sidebar item.
- **fix180 (10 Dec 2026):** New shared back button `.pg-back` above the title on 26 form and detail pages. It replaces the header back buttons on the travel request and property handover pages.
- **fix179 (10 Dec 2026):** Travel › New: Travel by is now the first field of each ticket row. No style changes.
- **fix178 (10 Dec 2026):** Travel › New: the "You have selected" list and its `.trv-sel` styles (fix176) are removed.
- **fix177 (10 Dec 2026):** Travel › New: each ticket row has a dropdown for how that leg is travelled, listing the picked transport modes (`.trv-row.r5`). Page-specific, shared select style.
- **fix176 (10 Dec 2026):** Travel › New: Purpose ends level with the destination description, "Other" transport opens a text field, and the Admin section lists what is selected (`.trv-sel`). Page-specific, tokens only.
- **fix175 (10 Dec 2026):** The sidebar collapses to a 68px icon rail and expands again (`#side-tg` in `.brand`, state class `.app.rail`, icon `#panel`; remembered in the browser). Travel › New: transport takes several picks and Purpose is a fixed box limited to 100 words.
- **fix174 (10 Dec 2026):** Travel › New: The trip is 3 rows of 2 fields with no Department field, and the mode switch (`.trv-seg`) fills its column. New icon `#ticket`, used on the Tickets card.
- **fix173 (10 Dec 2026):** One calendar for the whole of MS. Every date, month and date-time field has the same icon (new theme token `--date-icon`) and opens the shared popup `.cal-pop` (day, month and year views, time for date-time fields, Today and Clear, keyboard support). The browser's own calendar, the `.dp-btn` button and the B2B month icon are gone. Date fields widened slightly on NC & Discount and the Travel Tickets and Stay rows.
- **fix172 (10 Dec 2026):** Travel › New: Departure and Return use the shared date field (`.dp` + `.dp-btn`), so the calendar icon shows in both themes. No new styles.
- **fix171 (10 Dec 2026):** Dark theme: `--check-off-bg` is now transparent and `--check-off-line` a light outline (45% of `--ink`), so an empty checkbox has no fill.
- **fix170 (10 Dec 2026):** New tokens `--check-off-bg` and `--check-off-line` for an empty checkbox (light: transparent with `--border-strong`; dark: a soft lighter fill and outline mixed from `--ink`). Used by the Admin cards on Travel › New (`.trv-opt`).
- **fix169 (10 Dec 2026):** Travel › New, the Admin cards (`.trv-opt`): new checkbox. Ticked is a solid `--accent` box with a white tick, not ticked is an empty outline.
- **fix168 (10 Dec 2026):** Travel › New: the Return date can be typed again (the form was clearing it on each keystroke). No style changes.
- **fix167 (10 Dec 2026):** Travel › New: submitting with an empty ticked Admin box moves the cursor to that box's first field. No style changes.
- **fix166 (10 Dec 2026):** Travel › New: Department is a read-only field filled from the person's profile, instead of a dropdown. No style changes.
- **fix165 (10 Dec 2026):** Travel: My requests and History no longer share one table. My requests shows Waiting for and Bookings (pending, upcoming and current trips); History shows Nights and Cost (finished trips only). No style changes.
- **fix164 (10 Dec 2026):** Travel works end to end and stays clean with bulk data: one data store (30 live requests plus 570 sample ones), search, filters, sorting and paging on My requests, History and the Booking queue; small pagers in the Overview and On travel cards; long text is cut with dots or Show all. New shared pager `.pgr` (Pagination row in section 4). Page-scoped `.trv-l`, `.trv-t`, `.trv-el`, `.trv-tools`, `.trv-bl`.
- **fix163 (10 Dec 2026):** Travel › Overview rebuilt as a real overview (on live MS it opens My requests): totals, Still to arrange, Travelling now, My travel, requests by month, department and place, all worked out from the Booking queue. Page-scoped `.tvo-*`; reuses `.hlp-kpis`, `.mt-g21`, `.mt-g3`, `.tm-pg`, `.hbar`, `--chart-1`. No token changes.
- **fix162 (10 Dec 2026):** Travel › Admin: Open in the Booking queue now opens the request detail page (`#view-tv-req`, one link per request `#tv-req-TR-…`): status strip, Trip details, HOD and Founder approval, Booking, Timeline. Queue refreshed to the 30 live requests. Page-scoped `.trv-rst`, `.trv-kv`, `.trv-rnote`, `.trv-tl`; reuses `.trv-new`, `.chip`. No token changes.
- **fix161 (8 Dec 2026):** Revenue › Rate Shopper: added the live sections under the property table: Recent Run-now requests (table), Alert emails and How it runs (`.mt-g2` cards), Worker log (table, latest 20 rows with a Show all 150 button instead of an inner scroll box). Page-scoped `#view-rv-shopper .rvsh-*` rules, tokens only.
- **fix160 (8 Dec 2026):** Revenue › Rate Shopper: clicking a property row opens its competitor list (Competitor, Set, Booking.com page, Today, Next 14, Next 30, Last captured, In pricing), data from live MS. Page-scoped `#view-rv-shopper .rvsh-*` rules, tokens only. No token changes.
- **fix159 (8 Dec 2026):** Dark theme option A (user pick): sidebar uses the light-mode navy (`--side` #111c30, `--side-2` #22314b), page `--bg` #0a0f1c, cards `--surface` #111a2e.
- **fix158 (8 Dec 2026):** Dark theme reversed per review: the page is now darker than the sidebar. Dark `--bg` → #05080f, `--surface` back to #111a2e, `--side` → #0d1526.
- **fix157 (8 Dec 2026):** Theme button shows a moon in light mode and a sun in dark mode (new `#sun` symbol; label says which mode it switches to). Dark theme tokens: `--bg` #0b1220 → #0e1729, `--surface` #111a2e → #131d33, `--side` #0a1222 → #070c18, so the sidebar sits darker than the page. New token `--side-edge` (light: transparent, dark: #1f2c45) draws the sidebar right edge.
- **fix156 (8 Dec 2026):** Operations › Rooms Ops group added (Overview, Guest profiling, Room list, Reports; `#view-op-ro*`, `.rov`) and Laundry gains the live linen stock tabs (Purchase Request, Stock Take, Reports, Configuration; `#view-op-ld{pr,tk,srep,set}`, same layout as the Consumables pages). Page-scoped `.ro-*` helpers use tokens only. Guest names are placeholders and booking ids are masked.
- **fix155 (8 Dec 2026):** Operations › Room inventory group added, as on live MS: Room inventory hub, Room inventory tracker, Inventory Budgets, Items, Periods, Standards, Variance (`#view-op-ri*`, `.riv`). Reuses `.ld-cards`/`.ld-card`, `.hlp-kpis`, `.fld`, `.tbl-wrap`, `.chip`; page-scoped `.ri-*` helpers use tokens only. Replaces the placeholder Room inventory link.
- **fix154 (8 Dec 2026):** Operations › Laundry: removed the Laundry hub tab and page (`#view-op-ld`). The Laundry group and the Operations overview "Open Laundry" button now open Daily tracker (`#op-ldtrk`). No style changes.
- **fix153 (8 Dec 2026):** Sidebar property picker takes several properties: tick boxes (`.sp-o`), Select all / Clear (`.sp-acts`), Apply (`.sp-foot`, `btn-solid sm`). The button shows All properties, the one name, or N properties with N on the badge. Top bar search `#q-global` now lists matching sidebar pages as you type (`.q-res` under `.search`, `--shadow-menu`, `--r-12`); arrows, Enter or click open the page, Esc closes.
- **8 Dec 2026 (Sidebar property picker, Download the app):** `fix152`, both files. Under the logo the sidebar now has the live property picker (`.side-prop`: `--icon-blue` "All" badge, name, count, caret) between two `--side-line` rules; it opens a list with a filter box (`.sp-menu`, `.sp-q`, `.sp-list`) and picking a property updates the button. No second search box: the top bar already has one. The foot card "Upgrade Plan" is now "Download the app" (`a.upgrade`, `.app-ic` on `--icon-blue`).
- **8 Dec 2026 (What's new width, logout popup):** `fix151`, both files. What's new cards now use the full page width. The Log Out popup is a centred confirm (`.lo-body`: logout icon on `--act-bg` / `--act-fg`, title, one-line note; `.lo-foot`: Cancel and Logout as two equal buttons), 360px wide, no header bar.
- **8 Dec 2026 (What's new, Log Out):** `fix150`, both files. The sidebar ends, as on live, with What's new and Log Out below a rule (`.nav-end`, `--side-line`). What's new (`#wn`, `.wnv`) lists the 32 newest live updates as cards (`.wn-c`: title with a Latest chip on the newest, date, where in MS, bullet points). Log Out opens a small confirm dialog (`.lo-dlg`, shared `.hlp-photo.dre` markup) with Cancel and Logout; Logout only shows a note in the mockup. New icon `#logout` in the sprite.
- **8 Dec 2026 (Overview pages removed):** `fix149`, both files. Settings and Properties no longer have an Overview page: Settings opens on Master Data, Properties on All properties. Master Data's "Edit properties" link goes to All properties.
- **8 Dec 2026 (Properties section):** `fix148`, both files. New sidebar item TECH & CONTROL > Properties after Settings, as on live: All properties (KPIs, Model / Status filters, Sync all from eZee, spaces table with a `tfoot` Total row, All sections card), Assets (asset register list) and a Property handover link to the existing module. Manage opens the property page as a dialog (`.pr-dlg`: counts, Property record `.pr-dl`, Spaces catalogue table) filled from the row. Views carry `.itv .setv .prv`; segment shown with the shared `.tier` chip; property names use `td.wrap` so long names wrap. Tables fit at 1280 to 1600.
- **8 Dec 2026 (Settings Design: Preview & Audit, Festive dates):** `fix147`, both files. Preview & Audit as on live: every primitive shown in a Light and a Dark side (`.st-pvg`, `.st-pv`), then the Drift audit card (table plus `.st-bars`). The sides use the real theme tokens: the light token block now also applies to `.st-lt`, the dark block to `.st-dk`, and the component token block (table, control, button) to both, so a dark preview renders on a light page with no new colours. Festive dates gains the live table (Festival, Date, Look from, Greeting, On) with a small read-only on switch `.st-on` (`--good-fg` rail).
- **8 Dec 2026 (Settings: Ezee, Access, Design):** `fix146`, both files. Ezee is one card per property as on live (`.st-ez`, 3-column `.st-ezg` fields, Optimus box on `.it-panel`). Access > Roles is a two-column grid (`.st-acc`): Role Library left, Role Builder and Assignment & Guardrails right in a sticky stack; guardrails and current assignments are small `.it-t` tables. Design shows colour swatches: `.st-sw` strips on theme presets, `.st-chip` / `.st-dot` swatches on the Colour tab. Swatch colours come from an inline `--sw` custom property (data, not CSS hex). The Light / Dark switch swaps the palette presets (`data-st-mode` / `data-st-th`).
- **8 Dec 2026 (Item List tabs):** `fix145`, both files. On Settings > Item List (global) the count card (Item list, Missing SKU, Consumable, Non consumable, Fixed Asset) is now a row of standard `.pp-seg` tabs with the count in each label; each tab shows its own list (`.st-pane`, switched by `data-st-tabs`). The Inventory type select is removed. No new styles.
- **7 Dec 2026 (Settings section):** `fix144` (+ `fix144-data.js`), both files. New sidebar item TECH & CONTROL > Settings (`data-view="set"`, `#cog`) after IT, with live's sub-modules: Overview, Master data (Master Data, Item List (global), Time zone), Integrations (Integrations, Ezee), Access, Design, Support (MS Issues, Tracker). 10 views, built from a read-only look at live; people masked (Person A, B, ...). Views carry `.itv` to reuse the IT filters, search, `.it-t` fixed tables, `.it-acts` and `data-it-open` dialogs, plus `.setv` page rules: `.st-grid`/`.st-tile` (Overview directory), `.st-tags` (master lists), `.st-igrid`/`.st-int`/`.st-dl` (integration cards), `.st-list`, `.st-log` (access changes), `.st-opts`/`.st-opt`/`.st-knobs` (MS Config presets), and in-page tabs (`data-st-tabs` segment + `.st-pane`). Tokens only; tables fit at 1280 to 1600.
- **7 Dec 2026 (Offboarding view buttons):** `fix143`, both files. On IT > Access Offboarding, "Leaving" and "All with access" are two buttons as on live (`.it-btns`: the chosen one `.btn-solid`, the other `.btn-ghost`, swapped on click), not a `.pp-seg` tab control.
- **7 Dec 2026 (Access requests quick links removed):** `fix142`, both files. The row of quick-link chips on IT > Access requests is removed; those pages are already tabs and sidebar items.
- **7 Dec 2026 (IT overview, tables, Access tabs):** `fix141`, both files. IT Overview is now a dashboard of the whole IT section, built like the Audit overview (view also gets `.auv` to reuse `.au-dash`, `.au-2`/`.au-col`, `.au-bars`, `.au-list`, `.au-st`): KPI strip (assets, issued, lost/damaged, bulk items, access catalog), then Assets by status, Asset value by property, Needs attention, Requests and upkeep, Assets by category, Asset movements, IT tickets by issue category and Access catalog by category, each linking to its page; every figure is read from the IT pages. Issue Categories and Asset Categories tables use column shares sized to content, with Order, Tickets and Active centred (`.fn-c`), so gaps are even. The section tabs are removed from Access requests.
- **7 Dec 2026 (IT section):** `fix139` (data from `tools/fix139-build.js` into `tools/fix139-data.json`, masked), applied to both files. New TECH & CONTROL sidebar label and IT section as on live: Overview, and groups Access (Access requests, Access Offboarding, Access Catalog, Catalog), Requests (Pending Asset Requests, Issue Categories), Assets (Asset Dashboard, Asset Register, Bulk Asset Register, Asset Inventory, Labels, Assets by Location, Assets by Employee, Room Assets, Asset Reports), Asset upkeep (Movement Ledger, Repair Bucket, Scrap Requests, Approvals, Physical Audits, Warranty · AMC) and Setup (Vendors, Asset Categories, Software Licences, IT Settings). Pages use class `.itv` with the Admin Billing helpers (`.abv`: `.ab-tools`, `.ab-h`, `.ab-i`, dialogs) and shared parts: `.hlp-kpis` (with an `em` sub-line), `.opx-bars`/`.hbar` charts, `.fn-t` tables with fixed layout and column shares, `.pp-seg` segments, `.opx-in` filters, `details.it-acc` for the inventory groups, `.it-lbls` label cards with a new `#qr` placeholder icon, and a new `#chip` icon for IT. People are Person A, B, ...; phone numbers and serials keep their last four characters. Filters, search, segments, inline forms (New asset, Request scrap, Add category) and four dialogs (Grant IT access, Add room asset, New vendor, Add software licence) work; saving, exporting and printing only show a note.
- **7 Dec 2026 (Profile card simplified, v2 file only):** `fix140`, `mms-home-v2.html` only. The profile card no longer has the Overview entry or the tabs-and-pages layout of fix137: it is one short list (`.pf-list`) of My Portal's groups (Profile, Pay & tax, Attendance & leave, Expenses & travel, Assets & IT, Referrals & exit), and each opens its group's first page straight away, since every My Portal page already shows its group's pages as tabs. Card width 280px. `.pf-b`, `.pf-tabs` and `.pf-pane` are gone.
- **7 Dec 2026 (My Portal moved into the profile card, v2 file only):** `fix138`, `mms-home-v2.html` only. The sidebar no longer shows My Portal or its group list; its pages are reached from the profile card (`.pf-card`, fix137). The sidebar markup stays, hidden with `.nav a.parent[data-view="portal"],.nav #mp-sub{display:none !important}`, because each My Portal page builds its tab bar from that group. The main file still shows My Portal in the sidebar.
- **7 Dec 2026 (Profile card, v2 file only):** `fix137`, applied to `mms-home-v2.html` only (the main file is unchanged). The top-bar profile button (`.who`, now a `<button id="pf-btn">`) opens `.pf-card`: a header with the avatar and name, then My Portal's live groups (Overview, Profile, Pay & tax, Attendance & leave, Expenses & travel, Assets & IT, Referrals & exit) as vertical tabs (`.pf-tabs`) with the selected group's pages listed beside them (`.pf-pane`). Each page link opens the same page as the sidebar. Closes on a page click, outside click or Esc; Up/Down arrows move between tabs. Panes use `role="group"` because the home tab script hides every `role=tabpanel`. Tokens only: `--surface`, `--surface-2`, `--border`, `--r-8/10/16`, `--shadow-pop`, `--shadow-xs`, `--fs-10-5/12/13/13-5/14`. The sidebar My Portal is unchanged.
- **7 Dec 2026 (Admin Billing Connections spacing):** `fix136`. The Connections table (`.ab-ct`) had a wide empty gap in the middle because its "For" column was the only wrapping text column, so automatic layout gave it all spare width. It now uses the fixed layout with set column shares like the other Admin Billing tables, with extra left padding on Last bill so it does not sit against the Bills count.
- **7 Dec 2026 (Admin Billing column spacing):** `fix135`. The Admin Billing Overview table (`.ab-ovt`), its connection details table (`.ab-dett`) and the Zoho posting table (`.ab-zt`) use a fixed layout with set column shares, so the gaps between columns are even; headings may wrap, amounts stay on one line, and the Overview Remark column gets extra left padding (with `!important`, as the global table rule sets 4px side padding with `!important`).
- **7 Dec 2026 (Admin Billing section):** `fix134`. New ADMIN sidebar label and Admin Billing section as on live: Overview (utility bills by property, with a View/Hide details row of each connection's monthly bills), Bills (status filter, Raise bill form), Setup group with Connections (type filter, search, Add/Edit connection form) and Zoho posting (readiness filter, Map to Zoho journal form). Built from shared parts: `.tbl-wrap table.compact.fn-t`, the segment switch (`.pp-seg.opx-seg.fn-seg.bc-seg`, here with `data-ab-f` row filtering), chips, `.btn-ghost.sm`, and the dialog (`.hlp-photo.dre`). Page rules are scoped to `.abv` / `.ab-dlg`: info marker `.ab-i`, toolbar `.ab-tools`, month cells `.ab-m` (paid `--good-fg`, overdue `--act-fg`), `+ Add bill` links `.ab-add` (past month `--act-fg`, this month `--accent-ink`), missing values `.ab-miss`, and fixed column shares on the Bills table so it fits at 1280. Account numbers are masked to the last four digits; payers are Person A / Person B.
- **7 Dec 2026 (Broker Portal section):** `fix133`. The Broker Portal sidebar item (a dead link before) is now a section as on live: Overview, My leads (sub-group: My leads, + Submit lead) and Profile (`bk-*` views, `.bkv`). Overview, My leads and Submit lead show live's "account isn't fully set up" message in `.empty-s`, as live does for this account; Profile reuses the My Portal detail list (`.mp-dl`, empty values `dd.nul`) with live's note. No new CSS.
- **7 Dec 2026 (Property Handover single page):** `fix132`. The Property Handover Overview page is removed. With one page left, the sidebar item is a plain link (no caret, no sub-list) to Handovers, highlighted (`.nav a.on`) on Handovers and on both handover detail pages. Detail-page crumbs and "All handovers" buttons now point at Handovers.
- **7 Dec 2026 (Heat-map headings horizontal):** `fix131`. The Risk Heat-map department headings are horizontal again (the vertical `.au-hd span` rule from fix130 is removed). They wrap onto up to three lines; Engineering and Housekeeping carry soft hyphens so they break cleanly at narrow widths, and Overall, H and evidence get narrow fixed widths (`.au-w1`, `.au-w2`) so all 16 columns fit at 1280.
- **7 Dec 2026 (Risk audit tables):** `fix130`. Risk audits now use the shared table (`.tbl-wrap table.compact.fn-t`) where live's page code has one. Assessments: a "Risk by department" table (Department, High, Medium, Low) for the 12 Risk Template departments, and the cycle's property list as a table (Property, Tier, Status, Overall rating). Dashboard: the heat-map table (`.au-hm`: Property, one column per department, Overall, H, evidence) with a "High-risk count" footer; department headers are set vertically (`.au-hd`) so 16 columns fit at 1280. Bodies are empty or zero, as live shows for Head Office.
- **7 Dec 2026 (Audit overview columns):** `fix129`. The six Audit Overview cards now sit in two independent columns (`.au-col` inside `.au-2`), so a short card no longer leaves a gap under it (Needs attention starts right under Audit scores). Content is unchanged.
- **7 Dec 2026 (Audit overview with lists and charts):** `fix128`. The Audit Overview is now a data overview built from what the section holds: a KPI strip (`.hlp-kpis`), shared bar lists (`.opx-bars` + `.hbar`) for audit scores and risk points by bank, a stacked bar (`.au-stk`, pass `--good-fg`, fail `--act-fg`, NA `--na-fg`; parameters Operational `--icon-blue`, Financial `--watch-fg`, Compliance `--na-fg`) with legend (`.au-lg`), and status lists (`.au-list` for needs attention, `.au-st` for action points and risk assessment). A zero value draws no bar. The fix127 page-guide cards and their `.au-ovl` rules are removed.
- **7 Dec 2026 (Audit overview):** `fix127`. The Audit Overview is now a guide to the section: one shared overview card (`.bc-ovc`) per sidebar group (Audits, Action points, Risk audits, Question bank), each listing its pages with live's descriptions (`.au-ovl`). The shortcut card and the Recent audits table are removed from Overview (the audit list stays on All audits); the unused `.au-lnks` rule is removed.

- **7 Dec 2026 (Laundry chart card class):** `fix126`. The Laundry Analytics chart hover card is now `.bc-ctip`. It had used `.bc-tip`, the class of the Laundry Daily tracker's "Tip: how the balance works" box, which made that box float over the page tabs.

- **7 Dec 2026 (Property Handover section):** `fix125`. New Property Handover sidebar group from live MS (`.phv` views): Overview and Handovers (the same in-handover list, as on live), plus one page per handover with the live tabs Handover Gates, Requirements & Assets, Inspections & Snag Register and Completion & Document. Start handover opens the shared dialog (`.hlp-photo.dre`). Page rules: `.ph-hd` header with `.ph-ready`, `.ph-gate`/`.ph-items` gate checklists (Required uses chip `act`), `.ph-chk` completion checklist (pass `--good-fg`, fail `--act-fg`), `.ph-rd` ready bar on the shared `.hbar`.

- **7 Dec 2026 (Audit section):** `fix124`. New Audit sidebar group from live MS (`.auv` views): Overview; Audits (All audits, Start New Audit); Action points (Action Points, Dashboard); Risk audits (Assessments, Dashboard, Trends, Risk Template); Question bank. Reuses the shared card, KPI strip, segment, chip, table and Business Control overview-card components. Page rules: `.au-2` two-column grid, `.au-scope`/`.au-opt` scope choice cards, `.au-areas`/`.au-area` area checkboxes, `.au-rtt` risk point table, `.au-rtf` add point and CSV template boxes. Risk parameters use chips: Operational `blue`, Financial `watch`, Compliance `na`; risk ratings use High `act`, Medium `watch`, Low `good`, Pending `na`.

- **7 Dec 2026 (Laundry trend like live):** `fix123`. The Laundry Analytics Trend chart (`.bc-trend4`) now works like live MS: every property with laundry cost is a faint line in its own colour; pointing at a point brings that line forward with a dashed month guide, a bold month label and a tooltip card (`.bc-tip`) with the figures, the rank that month and the sum behind cost per room-night. Legend names (`.bc-lg4`) follow one property on click; the measure switch works. Adds 16 series colours `--series-1`..`--series-16` on `.bcv` (spread hues, 68% saturation, 50% lightness). Removes the fix121 org-average compare chart and ranked bars.

- **7 Dec 2026 (Settings save bar):** `fix122`. The NC & Discount Settings save bar (`.bc-save`) is no longer sticky: it covered the cap table headers while scrolling. It sits at the end of the page.

- **7 Dec 2026 (Simpler Laundry trend, sidebar row):** `fix121`. Laundry Analytics Trend (`.bc-trend3`) shows one line by default, the org average in `--ink` with its value on every month. "Compare with" (`.bc-cmp`) adds one property in `--icon-blue`; the scale fits what is shown, org labels that would collide are dropped, and each month has a hover tooltip with both values. Below it, "Average by property" (`.bc-bars`, `.bc-bl`) is a ranked bar list with the org average as a dashed marker; bars above the org average are blue, the rest grey, and clicking one compares it. Replaces the grey-lines chart from `fix120` (its `.bc-trend2` / `.bc-plist` / `.bc-follow` rules are removed). Sidebar: the "Business Control Team" row grows to two lines (auto height, `line-height:1.25`) instead of spilling out of its 29px box.

- **7 Dec 2026 (Settings remove icon, Laundry trend chart):** `fix120`. NC & Discount Settings: the remove control on category rows is a plain x icon (`.bc-x`, `#x` symbol, muted, red on hover) instead of an outlined button. Laundry Analytics Trend (`.bc-trend2`): every property is a thin grey line (`--chart-guide`), the org average is the one bold `--ink` line labelled at its end, and hovering or clicking a property brings it forward in `--icon-blue` with points and values. A key (`.bc-tkey`) explains the two line styles and shows "Following <property> · average" with Clear. The property list (`.bc-plist`) is a 4-column grid sorted by average cost; properties with no cost are one muted sentence. This also removes the filled shapes caused by line colours `c5`/`c6` having no `fill:none`.

- **7 Dec 2026 (NC & Discount filters match live):** `fix119`. Live has no Monthly / Quarterly switch, so the Period switch and Quarter field from `fix117` are removed from NC & Discount Summary, Property Entries and Queries. The filter card keeps the live controls: Financial year, Month, From / To date range (`.bc-rng`) and Quick range, with the eZee line below. The `data-bc-per` script is removed.

- **7 Dec 2026 (NC & Discount tabs):** `fix118`. NC & Discount in the sidebar is now a tab group as on live: Summary, Property Entries, Queries, Import (backup), Settings. Property Entries and Queries reuse the Summary filter card. New page-only rules: `.bc-k5` (5-up KPI row), `.bc-capt` (fixed-layout monthly cap table with compact inputs so 11 columns fit at 1280), `.bc-set` / `.bc-dset` (editable category tables), `.bc-sub` (sub-section inside a card), `.bc-ta` (labelled textareas in the portal font), `.bc-drop` (reuses the shared `.rvm-drop` upload box), `.bc-save` (sticky save bar), and a disabled state for `.btn-ghost` inside these pages. eZee hotel codes are masked.

- **7 Dec 2026 (NC & Discount filters):** `fix117`. The NC & Discount filter row and eZee line are one filter card (`.bc-per .bc-ncf`) in the same style as Cashbook Summary. New Period switch (Monthly / Quarterly / Multiple months, standard segmented control, requested by the user; live has none) shows the matching field: Month, Quarter, or a From / To date range (`.bc-rng`). Quick range is a segmented control. Selects and date fields use `--seg-h` so every control in the row is the same height. "Showing December 2026" leads the eZee line, which sits below a divider (`.bc-ncez`). Hidden field groups use `.bc-pg[hidden]`.

- **7 Dec 2026 (Cashbook Issues and Summary):** `fix116`. Issues cards show who each question was sent to (`.bc-sent`, `--fs-12`, muted), as on live, with placeholder names. The Summary period row is one filter card (`.bc-per`): Period, Month and Quick range each get a small uppercase label (`.bc-pg`, `.bc-pl`, same style as the KPI labels), Quick range is a standard segmented control instead of loose buttons, the Month field matches the segment height (`--seg-h`), and "Showing December 2026" sits on the right.

- **7 Dec 2026 (Business Control Team section):** `fix115`. New sidebar item Business Control Team with Overview, Cashbook (Budget, Issues, Summary tabs), NC & Discount and Laundry (Daily tracker, Monthly Summary, Monthly Calendar, Consumption / RN, Analytics, Custom Period Report tabs). Pages are scoped by `.bcv` and reuse `.card`, `.chip`, `.pp-seg`, `.hlp-kpis`, `.bp-alert` and the `.bp-chw` charts. Page-only rules: `.bc-k7` (7-up KPI row), wrapping text cells in the NC tables, and a fixed-layout Laundry calendar (`.bc-cal`, `col.bc-c0`, `col.bc-cm`, `--fs-11`) split into days 1 to 15 and 16 to 31 so it fits at 1280.

- **7 Dec 2026 (Excel Import back link):** `fix114`. The Excel Import panel in Transformation > Projects starts with a "Back to Projects" link in the shared `.link` style with a left arrow (`.tf-back`, `--fs-13`).

- **7 Dec 2026 (Transformation sidebar link):** `fix113`. Transformation has one page, so its sidebar item is a plain link to Projects (no dropdown or caret), highlighted by the shared `.nav a.on` rule. No new styles.

- **7 Dec 2026 (Transformation, one page):** `fix112`. The Excel Import tab is removed; Transformation has one page, Projects. Excel Import opens as a panel inside Projects (`data-fn-p="imp"`) from the header button and the Quick links button, like New project, with Cancel back to the list. No new styles.

- **7 Dec 2026 (Transformation section):** `fix111`. New sidebar item Transformation (page scope `.tfv`) with the two live pages, Projects and Excel Import. Projects: six KPIs (`.hr-k6`), Attention needed filter chips (`.tf-ac`, pressed state outlined in `currentColor`), filter row `.tf-flt` (uses the `--control-*` field tokens), status tabs in the standard `.pp-seg`, and the 53-project list with a status-coloured left edge (`--good-fg`, `--watch-fg`, `--act-fg`, `--icon-blue`), owner initials `.tf-av` (`--pale`, `--accent-ink`) and an expandable detail row `.tf-dr`. Completed status chip `.chip.done` (`--pale`, `--accent-ink`). Summary row `.tf-sum` (status table, Project Mix bars on `--chart-1`, quick links). New project opens as a form pane in Projects (`.tf-form`, `.tf-g2`, `.tf-g3`, footer `.tf-foot`). Excel Import: three paste cards in `.tf-imp`. Owners, approvers and vendors are placeholders.

- **7 Dec 2026 (Standard sheet tabs, file fields):** `fix110`. P&L Sheet and Variance sheet tabs go back to the portal's standard segmented tabs (`.pp-seg`, in a `.bp-sheetrow` / `.bp-sheets` single row), replacing the underlined `.as-tabs` look from fix108 / fix109. File fields (global `.fld input[type=file]`): the choose-file button and file name sit vertically centred; the button uses `--surface-2`, `--border`, `--r-8`, `--fs-12`, `--fw-semibold`.

- **7 Dec 2026 (Variance tabs, P&L Analysis views, mapping buttons):** `fix109`. Variance sheet tabs use the P&L Sheet style (`.as-tabs` in `.bp-tabcard`); its Find a row search moves into the page controls (`.bp-findf`). P&L Analysis gets the Budget vs actual and Data sources views with live data (no new styles; achieved % and gaps use `good` / `bad`). Zoho Mapping row buttons sit in `.bp-rbtns` with a 12px gap.

- **7 Dec 2026 (P&L Sheet toolbar and Edit):** `fix108`. P&L Sheet actions sit in one actions bar `.bp-acts` with labelled groups `.bp-ag` / `.bp-al` (Sheet, Zoho) and square-cornered icon buttons `.bp-btn` (`--r-10`, neutral `--border` outline), so they no longer look like tabs; Edit is the solid primary. Edit mode as on live: Save / Cancel replace Edit, the Zoho group hides, Freeze month and Explanation are disabled, editable rows (`tr[data-bp-ed]`) turn into `.bp-cell` inputs on a `--pale` band, with a `.bp-editnote` strip. Sheet tabs are underlined in-card tabs (`.as-tabs` in `.bp-tabcard`) with an icon Download button. The Direct Exp split warning is a `.bp-alert` box (`--watch-*`).

- **5 Dec 2026 (P&L Analysis views and charts):** `fix107`. P&L Analysis Overview, Properties, Cost structure and Monthly trend switch with the shared `data-fn-sw` switch; new live data for Properties, Cost structure and Monthly trend. Charts (page-scoped under `.bpv`, tokens only): `.bp-chw` / `.bp-ch` SVG charts (line, horizontal bar, stacked bar) with `.bp-bar` bars (not `.bar`, which is a global HTML bar rule), series colours `.s1`-`.s3` (`--chart-1..3`) and `.c1`-`.c6` (`--cat-1..6`), legend `.bp-lg`, hover / focus tooltip reuses `.tip`. Sheet tab strips on P&L Sheet, Variance and P&L Analysis (`.bp-lines`) are an even-column grid so the wrapped rows line up.

- **5 Dec 2026 (Revenue Budget month tabs):** `fix106`. Revenue Budget shows one month at a time: a month tab strip (Apr 26 to Mar 27, then FY Summary) switches the panes with the shared `data-fn-sw` switch, instead of 13 stacked cards. No new styles.

- **5 Dec 2026 (Salary Budget):** `fix105`. Budgets gets the Salary Budget tab. Live shows it to founders only, so the page shows the access screen (reuses `.mt-empty.pp-big` with the `lock` icon). No new styles.

- **5 Dec 2026 (Budget and P&L):** `fix104`. New sidebar section Budget and P&L (Overview; Budgets: Revenue Budget; P&L: P&L Sheet, Actuals, Variance, Corporate Salary Allocation, P&L Analysis; Setup: Setup, Zoho Mapping, Excel Import), copied from live. Pages use `.fnv` (Finance styles) plus page-scoped `.bpv` rules: `.bp-12` dense 14-column month tables (`--fs-11`), `.bp-sum` total rows, `.bp-grp` category rows, `.bp-sec` collapsible line-item sections, `.bp-note` "What changed" cards. Tokens only.

- **5 Dec 2026 (Segmented tab height):** `fix103`. New tokens `--seg-h` (44px bar) and `--seg-btn-h` (36px button). Every segmented tab bar (`.pp-seg` and its variants `.opx-seg`, `.rvm-seg`, `.crm-seg`, `.hr2-seg`, `.hr-subt`, `.fn-seg`, and `.seg` except `.seg.sm`) uses them, so all tab switches across the dashboard are the same, taller height. Wrapping bars grow by whole rows of the same button height.
- **5 Dec 2026 (Finance, sub-tabs and alignment):** `fix102`. Airpay and Paytm reconciliation get their live sub-tabs (`data-fn-sw` + `.fn-pane`): Airpay 1 Recon Status, 2 Ezee <> Airpay, 3 Airpay <> Bank, 4 Transaction <> Batch, 5 Pending, 6 Sync Status; Paytm 1 Sync Status, 2 Recon Status, 3 Ezee <> Paytm, 4 Paytm <> Bank, 5 Transaction <> Batch, 6 Transactions (MakeMyTrip, Agoda, Expedia, Cleartrip and Airbnb have no sub-tabs on live). Guest and staff names are placeholders, merchant IDs masked. Finance filter cards (`.fn-filters`) now lay out fields from the left, each field filling the row, controls at `--control-h`, actions on the right. Finance table headers follow their cells (left, `th.r` right, `th.fn-c` centre). New PO button is back on Purchase Orders. Checkboxes `.opx-ck` and all Finance checkboxes are white with a blue tick (same as `.emp-tbl`). Locked month mark `.fn-mk i.lk` (`--surface-2`).
- **5 Dec 2026 (Finance, back to live structure):** `fix101` replaces `fix100` (run on the pre-fix100 file). Finance follows the live MS groups and tab names again: Overview, Payments (6), Banking (4), Reconciliation (18), Purchasing (5), Bills & expenses (7), Franchise billing, Setup; 43 pages. Added the live pages that were missing: Daily Receipts sub-tabs, Guest Receipts Summary and month switch, MakeMyTrip/Agoda/Expedia New, Airpay Settings, Paytm Settings, Paytm API settings, Cashbook, Cashbook requests, Credit Card. Kept from the simple-flow rule: a page is reached from one tab only, so the live Reconciliation link page, the New PO/Bill/Expense buttons and the form Cancel links (all duplicates of a tab) are gone; live Dashboards only show the Finance hub to the capture account, so they are not added. Overview shows live figures only (no computed totals) in two independent columns (`.fn-cols`/`.fn-col`) so cards sit close with no gaps. New page-scoped classes: `.fn-pane` (sub-tab panel), `.fn-code` (code block, `--surface-2`, `--fs-12`), `.fn-list`, `.fn-ck`, `.fn-wide`. Secrets, card numbers and merchant IDs are masked.
- **5 Dec 2026 (Finance, simple flow):** Finance rebuilt as 24 pages in 8 sidebar items (`fix100`). **Rule: every page is reachable from exactly one tab; a button on a page opens a form, a switch or a detail, never another tab.** Overview is now a real summary (figure strip plus six cards, each with a total row and one link). Payments: Waiting for Finance, Waiting for BC Head, To be paid, Paid, with a "Raised by" filter and a New request button (Pending and My payment requests removed). Receipts & banking: Guest receipts, Unpaid bookings, Zoho posting, Bank statements. Reconciliation: Exceptions, Gateways (Airpay/Paytm switch), OTAs (five-site switch), Settlements, Analytics; the hub is gone. Purchasing: Purchase orders, Vendors. Bills & expenses: Bills, Expenses. New PO, bill and expense open their form inside the list page. Setup gathers Zoho & Drive, PO types, Approval rules, Merchant mapping and Import. New page-scoped classes: `.fn-pane` (switch panel), `.fn-phead` (panel heading, `--fs-18`). Hooks: `[data-fn-sw]`/`[data-fn-p]`, `[data-fn-new]`/`[data-fn-cancel]` with `[data-fn-list]`/`[data-fn-form]`.
- **5 Dec 2026 (Finance, batches 2-3):** Reconciliation group, 13 pages (`fix98`): hub, Airpay, Paytm, MakeMyTrip, Agoda, Expedia, Cleartrip, Airbnb, Matches, Settlements, Merchants, Import, Analytics. Purchasing (5 pages), Bills & expenses (4 pages), Franchise billing and Setup (`fix99`). New page-scoped classes: month marks `.fn-mk` (✓ `--good-fg`, ✕ `--act-fg`, others `--faint`), run dot `.fn-dot` (`--icon-blue`), month calendar `.fn-calg`/`.fn-cd`, form grid `.fn-form` (3 columns, `.fn-full` spans), textarea `.fn-ta` (control tokens), totals line `.fn-sum`. Not built: Dashboards (not visible to the capture account) and the OTA "New" / gateway "Settings" sub-forms.
- **5 Dec 2026 (Finance, batch 1):** New FINANCE section and "Finance" item (`fix97`), copied from live: Overview tiles (reuses `.ld-cards`/`.ld-card`), Payments group (Finance approval, Business Control Head, Payment to be processed, Pending, Paid, My payment requests) and Banking group (Daily Receipts, Banking, Guest Receipts, Unpaid bookings). Page-scoped under `.fnv`: filter card `.fn-filters` with day stepper `.fn-day`, tables `table.fn-t` (headings centred, two-line cells `.fn-v`/`.fn-s`), dense variant `.fn-dense` (`--fs-12`), posting grid `.fn-grid`, auto-post log `.fn-ap`. Red uses `--act-fg`, Missing uses `--faint`. Person names are placeholders.
- **5 Dec 2026 (Operations sidebar):** Operations sidebar reduced from 10 items to 8 in the brief's confirmed order (`fix96`): Overview, Laundry, Room inventory (toast, no pages yet), Housekeeping, Deep cleaning, SOP & checklists, SOP setup, Stock and assets (Registers + Consumables + Non-Consumables + Fixed Assets). Page tabs are unchanged. Absorbed groups keep their sub2 but hide their sidebar head (`.subnav a.v2-in`); Stock and assets shows an area switch under the tabs (`nav.pp-seg.v2-areas`, reuses `.pp-seg a`). `tools/chkv2.js` reaches absorbed groups through that switch.
- **5 Dec 2026 (Operations > Laundry):** New Laundry group, second under Operations, with nine pages from live (`fix95`): hub, daily tracker, calendar, monthly summary, cross-property analytics, consumption / RN, custom period report, item catalogue, standard consumption. Page-scoped under `.ldv`: hub cards `.ld-cards` / `.ld-card`, laundry tables `table.ld-t` (headings centred, bold total row), `Missing` text `.ld-miss` (`--faint`), alert `.ld-alert` (`--act-*`), calendar `.ld-cal` (given over received in one cell per day), analytics table `.ld-ana` and trend chart `.ld-chart` (grey lines, `--accent` org line, `--icon-blue` highlight). Overview Laundry card now opens the hub.
- **5 Dec 2026 (Operations overview):** Operations Overview now follows the agreed layout (`fix94`): period switch and property picker, a six-tile strip (`.hlp-kpis.card.hr-k6`), and six summary cards in `.opx-2`, each with a total row (`table.opx-ovt`, wrapper `.opx-ov`). Red and missing values use `--act-fg` and `--faint`. Open buttons for pages not built yet show a toast (`[data-opx-na]`).
- **4 Dec 2026 (Spend & stock):** Removed the "Spend vs Budget: full page" tab and page from Maintenance > Spend & stock (`fix93`). No style changes.
- **4 Dec 2026 (Maintenance additions):** New Maintenance request page in the Requests group and Standards, Consumption / RN and Variance pages in Utilities (HLP), from live (`fix92`). Page-scoped bits: request form `.mtn` (suggestion chips `.mtn-sug`, media box `.mtn-drop`, submit row `.mtn-sub`), one-column `.pp-form.one`, standards table `.mts-tbl` / `.mts-foot`, consumption table `.mtc-tbl` (shaded Σ column `.mtc-s`, metric colours `.mtc-1` / `.mtc-2` on tokens), warning line `.mtv-warn`. The existing Maintenance request buttons now open the new page.
- **4 Dec 2026 (Operations):** Operations section added from live (Command Center plus 8 groups, 46 pages, `fix91`). New page-scoped bits under `.opv`: area switch `.opx-cc`, link tiles `.opx-tiles` / `.opx-tile`, filter row `.opx-filt`, two-column card grid `.opx-2`, list rows `.opx-list`, label/bar/value rows `.opx-bars` (reuses the shared `.hbar`), in-table inputs `.opx-in`, approval-tree chips `.opx-tree`; KPI strip column count comes from `--opx-n`. All on existing tokens.

- **4 Dec 2026 (B2C CRM as live):** CRM tables never scroll inside their box (`.crmv .tbl-wrap{max-height:none}`); `table.crm-fix` uses fixed column widths from a `<colgroup>` so wide tables fit. Leads board is 6 columns with no inner scroll; cards (`.crm-lc`) open the lead popup `#crm-ld` (reuses `.hlp-photo.dre`). New charts use tokens only: `.crm-rg` (revenue vs target line), `.crm-db` (daily bars), `.crm-hb` (horizontal bars). `.crm-days` day filters on receipt lists. Portfolio cards carry a photo (`.crm-pim`, embedded as data URIs). New icons: `phone`, `refresh`, `msg`. Discounts page removed (now a tab in My bookings); Sessions is its own item; Templates moved under Leads.
- **4 Dec 2026 (B2C CRM pass 2):** `.crmv .crm-t .gl` adds a wider gap before a column (By agent Remark, Month view Guests, Receipts Allocated %, Receipt lists Status). Revenue Summary: progress bar only in the Remaining tile (`.crm-rem`); line chart and Target ring side by side (`.crm-rv2`, `.crm-ring`); `.crm-db`/`.crm-hb` removed. Lead popup: logo block `.crm-logo`, cards `.crm-ldc`/`.crm-ld2`, steppers `.crm-step`. Leads list view (`.crm-llist`) with stage counts. Email templates editor. Settings System controls cards open popups (`dialog.crm-sd`). Day filters on Unpaid bookings use `.crm-chipf`. Discounts tab removed from My bookings.
- **4 Dec 2026 (Revenue review fixes):** Chart hover popups (`.tip`, every graph) keep each line on one line (`white-space:nowrap`). Checkboxes inside Revenue tables stay 18px squares (`.rvm-tw input[type=checkbox]`). New `copy` icon symbol, used on the Complimentary Settings copy buttons. Pricing page holds the live in-page tabs (Property Pricing, Month View, Competitors, Rate Shopper, Push Readiness, Push log) as a `.crm-tabs` / `.crm-seg` block (`#rvpt`), with the header note and buttons switching per tab (`data-rvpt-note` / `data-rvpt-ctl`); Pricing & inventory keeps 4 sub-pages. Moustache GMV shows any month next to the FY total through a month selector. New page-level classes, tokens only: `.rvbu-*` (Budget page laid out as live: full-width upload card, every-month tables with a Revenue / Room nights / ADR switch, recent uploads with paging), `.rvba-*` (Booking Audit table with two-line cells).
- **4 Dec 2026 (B2B CRM review fixes):** Department dashboard holds one `.b2b-ov` block per date basis and period (`data-ob` / `data-op` segments switch them); the period segments match the date field height (`--control-h`). Revenue bar labels sit inside the bar in `--on-accent` when the bar is tall enough. New page-level classes, tokens only: `.b2b-ld` / `.b2b-kv` (lead popup with label tiles), `.b2b-rct` (two-row-header receipts table with day rows that open), `.b2b-sk` (KPI cards with sparklines), `.b2b-dn` (donut), `.b2b-gg` (half gauge), `.b2b-lg` (chart legend), `.b2b-dtw` (date or month field with a calendar icon that shows in every browser).

- **4 Dec 2026 (B2B CRM section):** New sidebar group B2B CRM (Overview plus Sales, Money, Events & marketing, Performance, Settings, 26 pages as tabs). Pages carry `.crmv .b2bv` and reuse the CRM table, KPI, segment and panel components. New page-level classes, tokens only: `.b2b-bars` (daily revenue bars), `.b2b-fun` (funnel), `.b2b-g21`/`.b2b-g11`/`.b2b-g3` (panel grids), `.b2b-board`/`.b2b-lc` (5-stage lead board), `.b2b-bc` (brand and agent tiles), `.b2b-mods` (module tiles), `.b2b-mrow`/`.b2b-mo` (season month picker), `.b2b-th` (field grid), `.b2b-phone` (WhatsApp preview), `.b2b-icb` (icon-only table button). B2B Portfolio copies the B2C Portfolio cards at load (same catalogue, no second copy of the photos).

- **3 Dec 2026 (B2C CRM):** new section with `.crmv` pages. Shared bits: `.crm-seg` (segmented tabs; with `data-cp` / `data-cpp` they switch in-page panels inside a `[data-cps]` box), `.crm-t` (compact table, cells stay on one line), `.hlp-kpis.crm-k5` (5 tiles), `.crm-prog` (target progress bar), `.crm-board` (lead board on the `.bdm-*` kanban), `.crm-pf` / `.crm-pc` (property cards), `.crm-set` (settings link cards), `.crm-kv` (label and value list), `.crm-tpl` (template list and editor). All colours and sizes are tokens.

- **3 Dec 2026 (tab numbers):** page-strip tabs (`.hr-subrow`) show the page name only; the 2.1 / 3.1 / 4.1 numbers and the `.hr-subrow .num` rule are removed.

- **3 Dec 2026 (Workforce pages as live):** `.wfi-g` lays out the Workforce Insights tables in a 3-column grid (2 columns at 1400px and below). `.wf-pick` is the centred empty state for Property detail when Location is All properties. The Exits & Resignations page is removed (not on live).

- **3 Dec 2026 (HR follow-up):** `.hr-subrow` is the page strip under a header when one tab holds several pages (Workforce & Attrition, the 5 Uniforms sections). IT Access uses a 3-step explainer `.ia-how` and link cards `.ia-other` (the earlier `.ia-sec` / `.ia-grp` are removed). Location HR overview: `.lh-g` layout, `.lh-bar` fill bar, `.lh-att` attention list. `.tip-i` is a small info icon with a hover note.

- **3 Dec 2026 (HR, match live):** no box inside a page scrolls on its own: lists (`.hr-scroll`, `.hr-list`, `.hr-pick`), BD card columns and side panels grow with their content (text editors excepted). New shared bits: grouped section links `.ia-sec` / `.ia-grp` (IT Access), roster shift pills `.lr-s` (m / e / n / off / ns / add), 24-hour coverage strip `.lr-hrs`, form grid `.lr-form`, paper-form grid `.us-g`. All colours and sizes are tokens.

- **3 Dec 2026 (HR hiring):** `.pp-seg` also takes links (`a` / `a.on`), used as the page switch for Candidates, Offers and Add New Employee; checkboxes in `.pp-chk` are square in every form (no inherited field padding); Edit employee popup reuses the `.dre` dialog.

- **3 Dec 2026 (HR):** shared in-table dropdown `.tbl-sel`; HR Overview chart tooltip lines stay on one line.

- **3 Dec 2026 (Founder):** shared date field `.dp` with calendar button; horizontal bar chart value labels and tooltip; expandable card table (FY breakdown); tree table with aligned guide lines and header bulk actions. Tables show all rows.

- **3 Dec 2026:** design system set up. Token block added; 613 font sizes, 469 weights, 319 radii, 45 font shorthands, 69 colours, 42 chart colours and 6 shadows moved to tokens; 16 core component rules pointed at component tokens; 15 toast copies replaced by `MS.toast`; JS category colours moved to `--cat-*`. No visual change.
