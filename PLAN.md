# Shahzada Taste Point — Lari Adda, Farooka

## Goal and users

Build a one-page mobile-first website for **Shahzada Taste Point (شہزادہ ٹیسٹ پوائنٹ)**, Main Road, Lari Adda, Farooka, Pakistan. Visitors are road-weary bus passengers in Farooka checking the menu on a phone. "Working" means a visitor can see the three menu stops, ask breakfast prices on WhatsApp, build a priced ticket, send the order with name and address to 923005487475, call the shop, and open directions.

## Design brief

- **Who:** hungry travellers and local families arriving at or passing Lari Adda, mostly on mobile data.
- **Job:** let them choose one of three stops, build a ticket, and send it on WhatsApp without hunting.
- **Mood:** road-worn, warm, high-contrast.
- **Direction:** **Departure Board** in deep indigo `#241A6B`, cream `#FFF4DC`, sunrise orange `#F28C13`, chilli red `#B81D1D`, mint `#1F6B3A`; Bungee sign-painted display, IBM Plex Mono board labels, DM Sans body, Noto Nastaliq Urdu.
- **Memorable:** a flip-style terminal board whose three stop rows jump to the menu, paired with a rotating breakfast thali and tear-off ticket menu.

## Scope

### In scope for Phase 1

- Hero with painted sign, Urdu line, generated hero food image, WhatsApp and menu actions, logo.
- Flip-style departure board with three tappable stop rows that jump to each menu section.
- Stop 1 breakfast: rotating round thali of چاول, چنے, مرغ چنے, نان, بیف پائے, each with "Ask price on WhatsApp" (no invented prices).
- Stop 2 Burgers & Fast Food as tear-off bus tickets with exact poster prices: Zinger Burger 300, Zinger Shawarma 300, Chicken Egg Burger 250, Double Egg Burger 200, Chicken Burger 200, Chicken Shawarma 150, Shami Burger 150, Chicken Sandwich 70, Chicken Samosa 50, Samosa Plate 120.
- Stop 3 Rice & Specials: Biryani Full 250, Biryani Half 200, Dahi Bhallay 150, Fruit Chaat 200.
- Free Home Delivery section with a rider travelling a route line on scroll.
- Find Us with address and Google Maps link; Footer with M. Ashraf 0300-5487475, Asif Mujtaba 0307-7272257, breakfast line 0300-8708562, Facebook name.
- Ticket state: + / − on every priced item, fixed Your Ticket bar with count and Rs total, Send Order sheet with name/address validation and WhatsApp deep link.
- Sticky Call and WhatsApp buttons on mobile; reduced-motion support; custom SVG truck-art borders, arches, perforations, plates, route lines and steam.
- Loading skeletons and error photo slots for every image; empty ticket state with a next step.

### Out of scope for now

- Payments, online checkout, delivery tracking, customer accounts, database-backed multi-user CMS.
- Reviews, ratings, opening hours and breakfast prices (not provided; must not be invented).
- The banner's printer number 0300-8702590 and its people photos (excluded).

## Architecture

- **Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4 — adopted from the unpacked Wayfare starter, then fully rewritten. Server routes for orders and the owner desk; no third-party services required.
- **Page:** one route `/` (server component, revalidated every 60 s) composing focused client components in `src/components/shahzada/`. Bundled menu fixtures live in `src/data/menu.ts`; the live menu comes from `src/lib/menu-source.ts`.
- **Menu source:** `getMenu()` reads `MENU_SHEET_CSV_URL` (a published CSV sheet, for example Google Sheets) with a 60 s cache; `src/lib/menu-sheet.ts` parses and validates it and falls back to the built-in menu on any error. Menu items flow from the server page into `OrderProvider`, the board, and both priced stops as props.
- **Orders:** `OrderSheet` posts `{ name, address, items }` to `POST /api/orders`; `src/lib/order-validation.ts` validates it and recomputes prices from the live menu; `src/lib/order-log.ts` appends the record to `data/orders.jsonl` (or `ORDER_LOG_PATH`) and the API returns the canonical `wa.me/923005487475?text=...` link. If the API is unreachable (for example the standalone single-file export), the sheet falls back to a client-built WhatsApp link.
- **Owner desk:** `/admin` (noindex) is gated by `ADMIN_TOKEN` (HMAC session cookie, 8 h); it shows the menu source status, current prices, a "Refresh menu now" control (`revalidateTag` + `revalidatePath("/")`), and the latest 30 logged orders.
- **Design system:** all colour, type, spacing, radius and shadow values are CSS variables in `src/app/globals.css`; Tailwind utilities reference those tokens.
- **State:** ticket and order-sheet state live in `src/components/shahzada/OrderProvider.tsx` (React context, fed with server-fetched items); image and section-rotation state stay local to each section.
- **Imagery:** real restaurant logo and clean crops of the attached breakfast and menu photos in `public/images/`; generated bespoke hero and delivery art; custom SVG motifs; local fonts in `public/fonts/`.
- **Hosting:** preview via the platform; the static single-file export uses the bundled menu. The order log is a local file, so persistent order records need a host with a writable disk (or `ORDER_LOG_PATH` on a persistent volume).

## Risks, assumptions and open questions

- **Full page in Phase 1:** the brief mentions showing hero + one menu first, but this Auto run has no approval gate and the selected Departure Board direction includes all three stops; build the complete one-pager now.
- **Single HTML vs starter:** the required starter is a Next.js app, so the site stays a single page route with local CSS/JS/assets rather than one literal HTML file; a standalone inline export can be added in Phase 2 if needed.
- **Poster photo labels:** crops must exclude old poster labels; if a crop cannot be clean, use a clearly marked photo slot instead.
- **Facebook URL:** only the page name was provided, so link to a Facebook search for "Shahzada Taste Point Farooka" rather than inventing a page URL.
- **Fruit Chaat spelling:** brief says "Fruit Chaat"; poster prints "Froot Chat"; use the brief's spelling.
- **Assumed:** WhatsApp number is `923005487475` (from 0300-5487475), because the brief specifies it.

## Phases

## Phase 1: Departure Board one-pager

Goal: a polished, fully usable single-page site with all sections, ordering and responsive states.

- [x] Unpack the closest starter (`nexus/wayfare`) and inspect its structure.
- [x] Write tokens, self-hosted fonts and tailored signage primitives.
- [x] Prepare the logo, clean food crops, generated hero/delivery imagery and labelled menu fixtures.
- [x] Build the hero, flip departure board, and three menu stops with custom SVG details.
- [x] Build delivery route, Find Us and footer, including only verified contact details.
- [x] Build ticket state, order sheet, WhatsApp message and sticky mobile call/WhatsApp actions.
- [x] Add loading, empty and error states, keyboard focus, reduced motion and responsive layouts.
- [x] Run build, type check, and browser checks at 390 px and 1280 px; fix issues.
- [x] Tick this plan and summarize outcomes and open items.

Acceptance: opening the preview on a phone or desktop shows the full Departure Board page, every board row jumps to its stop, breakfast asks price on WhatsApp, priced items update Your Ticket, and Send Order opens WhatsApp with the full order.

## Phase 2: Performance and offline polish

Goal: make the site faster on weak mobile data and installable.

- [x] Audit and optimise generated and cropped images; add explicit sizes and lazy loading.
- [x] Add PWA manifest/offline cache and a standalone single-file export if the shop needs one.
- [x] Run Lighthouse mobile and accessibility checks; fix regressions.

Acceptance: key pages load from cache offline and mobile Lighthouse scores are recorded.

Notes:
- Images: generated art converted to WebP at 480/800/1110 px (hero) and 640/960/1280 px (delivery, Lari Adda) with `srcSet`/`sizes`; dish crops capped at 240 px wide; logo 192 px; unused Noto Nastaliq 700 face removed. `Photo` keeps explicit width/height and lazy-loads everything except the hero.
- JS: framer-motion removed (Reveal, ThaliStop, TicketBar, OrderSheet, DeliveryRoute now use CSS transitions/keyframes and one passive scroll listener); initial JS dropped from 250 KB to 192 KB gzipped.
- PWA: `src/app/manifest.ts`, `public/icons/*`, `public/sw.js` (shell precache, network-first navigations with offline fallback, cache-first hashed assets) registered only in production.
- Single-file export: `npm run export:single` builds and writes `dist/shahzada-taste-point.html` (~2.1 MB) with CSS, JS chunks, fonts and images inlined; it hydrates and the ticket works when opened from disk. Known limit: Next still probes three already-inlined lazy chunk URLs, so the browser console shows three 404s in that file only.
- Accessibility fixes: call link label/visible text mismatch, `main` landmark for the order sheet, quick-contact bar wrapped in `<nav>`. axe-core (WCAG 2 A/AA + best practice) reports 0 violations at 390 px.
- Performance budget: initial transfer ≤ 400 KB gzipped JS, ≤ 600 KB total on mobile home, LCP ≤ 2.0 s and CLS ≤ 0.05 on throttled mobile; any new dependency must not push JS over 400 KB gzipped.

Measured (`npx next build && npx next start -p 3100`, then `lighthouse http://127.0.0.1:3100` default mobile preset and `--preset=desktop`, Lighthouse 13.6, headless Chromium 1248):

| Metric (mobile) | Before | After |
| --- | --- | --- |
| Performance / A11y / Best practices / SEO | 92 / 100 / 100 / 100 | 93–95 / 100 / 100 / 100 |
| FCP / LCP | 0.8 s / 0.8 s | 0.9 s / 0.9 s |
| Total blocking time | 330 ms | 250–300 ms |
| CLS | 0.05 | 0.05 |
| Page weight | 994 KiB | 563 KiB |
| Image savings flagged | 466 KiB | 74 KiB |
| Unused JS flagged | 77 KiB | 52 KiB |

Desktop: Performance 96 → 99, LCP 1.2 s → 0.9 s, TBT 100 ms → 40 ms, weight 1297 KiB → 639 KiB.

## Phase 3: Menu management and order log

Goal: let the shop update prices without editing code and keep a record of sent orders.

- [x] Choose and connect a lightweight CMS or sheet-backed menu source.
- [x] Add server-side validation and an order log (with the owner's approval for any live data).

Acceptance: an owner-edited price appears on the site without a rebuild.

Notes:

- **Menu source:** a published CSV sheet (for example Google Sheets, template in `public/menu-sheet-template.csv` with columns `id,name,price,stop,code,note`) read server-side by `src/lib/menu-source.ts` from `MENU_SHEET_CSV_URL`. `src/lib/menu-sheet.ts` parses and validates every row (unique id, name, whole-rupee price 1–100000, stop `burgers`/`rice`, code, note) and falls back to the built-in menu in `src/data/menu.ts` on any error, with the error shown in the owner desk. `/` revalidates every 60 s, so price edits appear without a rebuild. Images are kept from the built-in item with the same `id`.
- **Orders:** `OrderSheet` posts `{ name, address, items }` to `POST /api/orders`. `src/lib/order-validation.ts` checks name (2–60), address (4–240), 1–50 known menu items with whole quantities 1–99, recomputes every price and the total from the live menu (client prices are ignored), caps the total at Rs 500,000, and rate-limits to 20 orders per IP per 10 minutes. `src/lib/order-log.ts` appends one JSONL record per order to `ORDER_LOG_PATH` (default `data/orders.jsonl`, mode 0600, gitignored); the API returns the server-built `wa.me` link. If the API is unreachable (standalone single-file export), the sheet falls back to the client-built WhatsApp link.
- **Owner desk:** `/admin` (noindex, dynamic) is gated by `ADMIN_TOKEN` (at least 8 characters; HMAC session cookie for 8 h, timing-safe token check, 5 sign-in attempts per IP per 5 min). It shows menu source status, current prices, a "Refresh menu now" button (`revalidateTag` + `revalidatePath("/")`), and the latest 30 orders. Without `ADMIN_TOKEN` it shows a setup note and nothing else.
- **Verified in production build (`next start`, sheet served over local HTTP):** bundled 300 → admin refresh showed sheet 350 → sheet edited to 375 → page showed Rs 375 after the 60 s revalidation with no rebuild; invalid sheet row fell back to built-in 300 and recovered; order with tampered client price logged server total Rs 950; 10 invalid payloads returned 422/415/413 with no new log lines; 21st request returned 429; log at mode 0600; admin login/logout, wrong token, disabled mode and no-leak of orders to signed-out visitors verified over HTTP. Playwright + axe-core at 390 px and 1280 px: 0 axe violations on home, admin login and owner desk, no overflow, no console errors; keyboard-only add → open ticket → focus trap → Escape → inline validation → submit → saved status passed.

## Phase 4: Urdu-first mode and local SEO

Goal: serve Urdu-speaking walk-in traffic and improve local discovery.

- [x] Add a full Urdu toggle and RTL layout review.
- [x] Add structured data, local business metadata and a verified Facebook page link.

Acceptance: the page can switch fully to Urdu and search metadata reflects the shop.

Notes:

- **Urdu toggle:** `LanguageProvider` (`src/lib/i18n.ts` copy + `src/data/menu.ts` Urdu dish names) switches all public copy, menu labels, order message and validation messages to Urdu, sets `lang="ur-PK"` and `dir="rtl"`, persists in `localStorage` (`stp-lang`), and starts in Urdu for Urdu browser locales. A bootstrap script applies the stored direction before paint. RTL uses logical spacing (`start`/`end`, `border-e`), mirrored arrows and route rider, and Nastaliq for Urdu text; the desk `/admin` stays English.
- **SEO:** `layout.tsx` sets title, description, keywords, canonical, Open Graph and Twitter cards with the hero image; `src/lib/seo.ts` builds a schema.org `Restaurant` JSON-LD (address, geo, phone, menu sections and PKR offers); `robots.ts` and `sitemap.ts` are generated. `NEXT_PUBLIC_SITE_URL` sets the public origin. `NEXT_PUBLIC_FACEBOOK_URL` accepts a real Facebook page URL, which is shown in the footer and added to `sameAs`; without a verified page URL the footer falls back to the Facebook search link and leaves `sameAs` out.
- **Verified in production build (`next start` at 390 px and 1280 px, Playwright + axe-core):** EN and UR have no horizontal overflow, 0 axe violations, and no console errors; Urdu toggle switches html lang/dir, survives reload, switches back to English, adds an item, opens the ticket, validates and saves an Urdu order, and the order JSONL stores it; rider moves right-to-left in RTL; robots.txt and sitemap.xml render; canonical/OG/Twitter tags and Restaurant JSON-LD parse correctly. With a sample `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_FACEBOOK_URL` the canonical/og URLs and `sameAs` point at them; the shipped build has no Facebook page URL because none could be verified publicly.
