# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Single-page static marketing site for DJ Lee & Voices of Judah (gospel ministry, Gary, Indiana). All site files live under `public/`: `public/index.html`, `public/assets/css/styles.css`, `public/assets/js/site.js`. No package manager, no framework, no build step, no dependencies. Must remain openable via `file://` (open `public/index.html` directly) as well as served over HTTP.

The `public/` directory exists so Cloudflare Workers Static Assets can deploy the site root as-is via `wrangler.jsonc` at the repo root, without uploading repo metadata (docs, scripts, agent notes). A thin Worker (`src/worker.js`) serves those assets and adds exactly one dynamic route — `POST /api/booking` (see **Booking flow**).

`AGENTS.md` is the existing contributor brief; this file complements it with the architectural detail Claude needs to be productive.

## Commands

- `node scripts/check-site.mjs` — static contract validation. Run after **every** change to HTML/CSS/JS/media. Exits non-zero on any failure; the rules it enforces are documented below.
- `python3 -m http.server 8080 -d public` — static local server at `http://localhost:8080/`. Good for nav/focus/details verification. Note: it does **not** run the Worker, so `POST /api/booking` 404s and the booking form exercises only its mailto fallback.
- `npx wrangler dev` — run the Worker + `public/` assets together (default `http://localhost:8787/`); the only way to exercise the real `/api/booking` endpoint locally. `npx wrangler tail` streams production Worker logs.
- `npx wrangler deploy` — deploy the Worker (`src/worker.js`) **and** `public/` (Static Assets, via the `ASSETS` binding) to Cloudflare. Config is `wrangler.jsonc` at the repo root; no `package.json` is required.

There are no unit tests, no linter, no formatter. `check-site.mjs` is the only automated gate.

## Architecture

### The contract test is load-bearing

`scripts/check-site.mjs` is not just a smoke test — it encodes the site's design contract. Before changing copy, markup, CSS, or media, read it. It enforces, in three layers:

1. **Required media files** (`public/assets/media/*`) — every responsive variant must exist and meet a minimum byte size (5KB for `-320.*`, 20KB for the rest, 100B for favicon). Deleting or shrinking an image will fail the test.
2. **Required HTML strings** — exact substrings the page must contain (brand name, CTAs, section headings, streaming URLs, form field labels, specific class names like `event-card__status` and `hero-photo-accent--portrait`). These pin the IA in place.
3. **Forbidden HTML strings** — drift markers including placeholder content (`TODO`, `Lorem ipsum`), legacy brand spellings (`DJ Lee & The Voices of Judah`, `D.J. Lee`, `Est. 2008`), removed UI patterns (`hero-widgets`, `mini-panel`, `button--gold`, `Send Booking Request`), and dead URLs (`tickets.djleevoices.com`, `form.djleevoices.com`).
4. **Structural invariants** — hero section must precede `quick-lanes`; `#social` must precede `#booking`; exactly one `<form>` on the page; each of the eight `<h2 id="...-title">` anchors must exist; hero image must have `fetchpriority="high"`; hero accents and ≥6 below-fold images must be `loading="lazy"`; ≥6 `srcset` usages; exactly one `<details class="testimonial-extra">` and one `<details class="gallery-extra">`; three `.track-card` articles each with a linked `.track-card__media`.
5. **Forbidden CSS patterns** — no `font-size` scaled with `vw`, no negative `letter-spacing`, no `border-radius: 9999px`, no `bokeh`/`orb` tokens. Required CSS rules: 760px mobile breakpoint, `prefers-reduced-motion` block, `section { scroll-margin-top: 88px }`, 44px minimum tap targets, italic styling for `.event-card__status`, sans-family override for `.about-proof__place`, 2×2 mobile grid for `.quick-lanes`, 2×3 mobile grid for `.footer-links`, 1.375rem mobile menu links, animated hamburger-to-X via `body.nav-open .nav-toggle__bar:nth-child(1)`, styled summaries for both `<details>` blocks, and bordered streaming buttons on `.track-card__links a`.

When adding required content or layout invariants, **add the corresponding check** rather than relying on convention.

### Three-file behavior model

- `public/index.html` is the single source of structure. All section IDs (`#top`, `#services`, `#events`, `#past-performances`, `#music`, `#about`, `#testimonials`, `#social`, `#gallery`, `#booking`) are referenced by both the nav and the JS hash handler.
- `public/assets/css/styles.css` declares the design system in `:root` custom properties (`--ink`, `--red`, `--gold`, `--cream`, `--wood`, plus `--display`/`--sans`/`--serif` font stacks). Theme: "Documentary Revival" — dark stage base, revival red, gospel gold, sanctuary cream. Mobile breakpoint is `@media (max-width: 760px)`.
- `public/assets/js/site.js` has exactly three responsibilities: (a) mobile nav toggle with focus trap, Escape-to-close, and click-outside-link-to-close; (b) `<details>` auto-expand when its `id` matches `window.location.hash` (also runs on `hashchange` and same-page anchor clicks); (c) booking form `submit` handler that validates natively, `POST`s the `FormData` to `/api/booking` via `fetch`, surfaces the Worker's status message, and on a network/Worker failure falls back to a `mailto` handoff plus a copy-details button. It never writes `localStorage` (the contract forbids it). No analytics.

Inside the HTML, asset references use site-root-relative paths (`assets/css/styles.css`, `assets/media/foo.jpg`) — those resolve correctly when `public/` is the served root or when `public/index.html` is opened via `file://`. Do not introduce `/public/` into any URL inside the HTML.

The only server code is `src/worker.js` (a Cloudflare Worker); `wrangler.jsonc` binds it to the static `ASSETS` and the `send_email` (`BOOKING_EMAIL`) binding. See **Booking flow**.

### Booking flow

The form `POST`s to a Cloudflare Worker — it is **not** mailto-first; the mailto is only a failure fallback. (`<form ... action="/api/booking" method="post" data-booking-form>`.)

- **Client** (`public/assets/js/site.js`): validates via the Constraint Validation API (with a past-date guard computed in `America/Chicago`), then `fetch`es `POST /api/booking` with the raw `FormData` and `Accept: application/json`. Success → status message + `form.reset()`; `400` → shows the Worker's field message; a thrown/`5xx`/offline error → `openBookingMailto()`, a `mailto:` to both inboxes plus a clipboard copy-details button (`[data-booking-copy]`). It never touches `localStorage`.
- **Worker** (`src/worker.js`): `fetch()` routes `/api/booking` to `handleBookingRequest` and sends everything else to `env.ASSETS.fetch` (the static site). The handler enforces POST + same-origin + `Content-Length ≤ 16 KB`, silently 200s honeypot `website` hits, re-validates every field server-side, then emails each recipient through the `cloudflare:email` `EmailMessage` (`env.BOOKING_EMAIL.send`, fanned out with `Promise.all`). It content-negotiates the reply — JSON for the `fetch`, a full rendered HTML confirmation page for a no-JS form post — so booking still works with JavaScript disabled.
- **Config** (`wrangler.jsonc`): the `send_email` binding `BOOKING_EMAIL` must list every recipient in `allowed_destination_addresses`; vars `BOOKING_FROM` (default `booking@thevoicesofjudah.com`) and `BOOKING_TO` (comma-separated; default `V.O.J@icloud.com,admin@thevoicesofjudah.com`). The same defaults are hard-coded in `worker.js`, and both inboxes are mirrored client-side as `BOOKING_INBOXES` in `site.js`.
- `check-site.mjs` also gates `src/worker.js` and `wrangler.jsonc` (the `EmailMessage` import, the `/api/booking` route, the 16 KB body cap, past-date rejection, and both recipients) — keep those checks in sync when you change booking.

### Content provenance

`WEBSITE_CONTENT.md` is the canonical copy source. If copy needs to change, update it there and reflect in `index.html`. `docs/superpowers/specs/` and `docs/superpowers/plans/` hold the design rationale and prior implementation decisions — read these before making visual or IA changes.

## Working rules

- Keep the **front-end** static (`public/` is hand-written HTML/CSS/JS, no framework or build step). The lone server-side exception is `src/worker.js`, the booking Worker. Do not introduce a package manifest, framework, or bundler unless the user explicitly asks for one.
- Use real photography from `public/assets/media/`. Do not introduce placeholder images, stock art, or generated imagery.
- Do not present past events as upcoming relative to the current date. The "Past performances" section is intentionally distinct from "Upcoming Events," which currently displays a "No upcoming public events at the moment" state.
- Two-space indentation across HTML/CSS/JS. BEM-like class naming (`event-card__status`, `hero-photo-accent--portrait`).
- After any change, run `node scripts/check-site.mjs`. Verify nav/focus/details in a browser (`python3 -m http.server 8080`); for **booking** changes use `npx wrangler dev` instead, so the real `/api/booking` Worker runs (the python server only shows the mailto fallback).
