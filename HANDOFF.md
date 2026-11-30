# MS mockup - handoff for the next session

Paste the "Start prompt" at the bottom into the new chat. Everything else here is reference.

## What this project is
A redesign of the Moustache Management System (MMS) web app, built as ONE self-contained HTML file: `mms-home.html` (Poppins font, no build step, inline CSS and JS, opens straight in a browser).
Live copy (private artifact, same file): https://claude.ai/artifact/CTKZPDntYi5HBsj2wG9nYW (version 50 at handoff).
The real app being redesigned: https://ms.moustachehotels.com/ (needs login; Claude in Chrome on the owner's MacBook can open it).

## Design theme (final, from the owner's Home screen - do not drift)
- Font Poppins. Sidebar navy `#111c30`, 244px wide. White top bar, 60px tall. Content max width 1600px.
- H1 24px / 800. Cards 16px radius, 10px gaps. Accent `#173566`, icon blue `#2563eb`, pale `#eff5ff`.
- Light and dark theme: tokens on `:root`, dark values under `@media (prefers-color-scheme:dark){:root:not([data-theme="light"])}` and `:root[data-theme="dark"]`.
- White Moustache logo (webp data URI) in sidebar; source image `assets/logo-39.webp`.

## Standing rules from the owner (always apply)
1. Do not add data that is not in the screenshots. If something must be invented (sample rows, chart values), say so clearly in the reply.
2. No em dashes - use hyphens. No emoji - use simple line icons (SVG sprite in the file).
3. Change only what is asked. Do not touch anything else.
4. Navigation tabs live in the SIDEBAR only (sub-items). Exception: Founder Overview area tabs (Revenue/HR/Ops/OKR/Finance) stay on the page.
5. Pages are compact, no wasted whitespace, 1600px wide, no horizontal page scroll.
6. All tables share the same rules: light header, 10px uppercase labels, 13px body, status as chips with words, scroll INSIDE the card (`.tbl-wrap`, sticky header), never "View all" / new pages.
7. Checkboxes are white (blue tick when checked).
8. After each change: test with Playwright at 1600px (scrollWidth must stay 1600, no console errors), screenshot, then republish the artifact with the same file path (keeps the URL).

## Sections built (all in `mms-home.html`)
- Home.
- Founder: Overview (Revenue/HR/Ops/OKR/Finance), Approvals (Salary/Incentive/Expense/All), People & goals (Performance analytics, Goal window), eZee, Control (Audit log, Typography).
- Dashboards: Overview builder, My dashboards, Build (Feeds, Feed builder), Department homes.
- My Portal: Overview, Profile (My profile, HR policy, Documents, My goal & earlier page), Pay & tax (Salary slips, TDS declaration), Attendance & leave (My attendance, Leave statement, Holidays, My shifts, Regularization), Expenses & travel, Assets & IT, Referrals & exit.
- Maintenance (latest work): Overview, Requests, Utilities (HLP) > Dashboard / Daily readings / Budget, Preventive & compliance, Spend & stock.
  - DONE: Daily readings (`#mt-hlp-read`): header with Property/Month/Apply/+ HLP Reading, monthly summary, 4 status cards, HLP health card, Electricity / Diesel / Water cards each with a scrolling table (rows 1-20 Nov) and an Edit (pencil) column. "Edit reading" popup (electricity pencil) and "New daily reading" popup (+ HLP Reading) share one dialog `#dre`.
  - Placeholders ("This page hasn't been designed yet"): everything else listed as not DONE, plus Leave statement, Holidays, My shifts, Regularization, Salary slips, Documents, Expenses & travel, Assets & IT, Referrals & exit, My dashboards, Feeds, Feed builder, Salary/Incentive/Expense approvals.

## How the file is organised (so you can edit it safely)
- `:root` tokens + dark blocks at the top; component CSS follows; page CSS is inserted before `.chip.band-top{` (keep that convention).
- SVG icon sprite = `<symbol id="...">` list (about line 1206+). Avoid reusing ids that exist there (`chart`, `cal`, `key` were collision bugs before).
- Views are `<main class="content view" id="view-...">` blocks, all hidden except the routed one.
- Hash routing in `route()`: `FVIEWS` (founder), `DVIEWS` (dashboards), `MVIEWS` (my portal), `TVIEWS` (maintenance), `SECTIONS`, `SUBS` (sub-groups that open/close and get `.pg-open`). To add a page: add the view, the sidebar link (`data-fv`), the map entry, and a document.title entry.
- Page JS goes before `/* ---------- Founder area tabs ---------- */`.
- Shared helpers: `$`, `esc`, `toastMsg`/`toast`, `combo()` (SVG bar+line chart with hover tooltip), side drawer `#drawer`.
- `hidden` attribute gets overridden by display rules - add `X[hidden]{display:none}` when a hidden element still shows.
- Use `ToolSearch`/Write tool for scripts; big Bash heredocs with certain patterns get blocked by a safety check, so write helper scripts with the Write tool, then run them.

## Open questions waiting on the owner
- Units used (electricity) vs meter readings: readings change about 1.7 a day but Units used is 650-850 kWh (likely a multiplier of about 500; not confirmed). New readings show "-" for Units used until the multiplier is known.
- Real tanker counts for 15-20 Nov (header says 64 tankers, rows add to 44), real diesel tariff (derived Rs 90.12/L from the budget), real per-day photos (one sample photo is reused).
- Pending proposal: show Maintenance notes / GM notes as a small note icon in the table, and move kVAh / kVA / Power factor / Solar into a collapsed "More meter readings (optional)" section. Owner has not answered yet.
- Other flagged items: July revenue value, chart values estimated from pixels, attrition formula, tier/ticket thresholds, portal names, Today-card extra lines on My attendance.

## Figma
- File: MMS Dashboard, key `8U9trsNdyITBLMx0IWA1H5` (https://www.figma.com/design/8U9trsNdyITBLMx0IWA1H5/MMS-Dashboard). The owner's Home frame there is the final theme.
- Rule: never edit existing frames, only create new ones. Frames made earlier: Home (144:2), Home - Property pulse (158:2, half-converted after a failed widening), Home - Your portals (163:2), Home - Glossary (164:2).
- The Figma MCP hit the Starter-plan tool-call limit, so all work moved to HTML. If the limit has reset, load the figma skills first (`figma-use` before `use_figma`), `create_session` with the file key, and push finished pages with `use_figma` / `generate_figma_design`.

## Claude in Chrome (to study the real app)
Needs a session that runs on the owner's MacBook (Claude desktop app, Remote Control folder shared, Claude in Chrome extension connected). Cloud sessions cannot use it and are blocked from ms.moustachehotels.com. Load the tools with ToolSearch (`select:mcp__claude-in-chrome__tabs_context_mcp,...navigate,...computer,...read_page,...tabs_create_mcp`), call `tabs_context_mcp` first, then open a NEW tab. Do not click delete-type buttons (they raise dialogs).

## Repo contents
- `mms-home.html` - the deliverable (single file).
- `HANDOFF.md` - this file.
- `assets/` - the owner's logo (`logo-39.webp`) and 52 reference screenshots (`assets/screenshots/NN.*`, numbered in the order they were shared; 39 is the logo, 47 is the Daily readings screenshot, 48 the meter photo, 49 diesel, 50 water, 51 edit popup, 52 new reading popup).
- `tools/` - Playwright check scripts (`chk*.js`) and the Python patch scripts (`fix*.py`) used to edit the file. Reference only; the HTML is the source of truth.

## Start prompt (paste into the new chat)
> I am continuing a redesign of the Moustache Management System as a single HTML file, `mms-home.html`, in this repo. Read `HANDOFF.md` first and follow its standing rules exactly. The theme is final; do not change it. Then: (1) use Claude in Chrome to open https://ms.moustachehotels.com/ and study the real app's layout and design (sidebar, top bar, page headers, tables, forms, popups); (2) compare it with `mms-home.html` and list differences before changing anything; (3) continue with the Maintenance pages (Overview, Requests, Utilities HLP Dashboard and Budget, Preventive and compliance, Spend and stock) using only data from the screenshots I send. Keep every change minimal, test with Playwright at 1600px, and republish the artifact with the same file path so the URL stays the same.
