# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Single-page static marketing site for DJ Lee & Voices of Judah (gospel ministry, Gary, Indiana). All site files live under `public/`: `public/index.html`, `public/assets/css/styles.css`, `public/assets/js/site.js`. No package manager, no framework, no build step, no dependencies. Must remain openable via `file://` (open `public/index.html` directly) as well as served over HTTP.

The `public/` directory exists so Cloudflare Workers Static Assets can deploy the site root as-is via `wrangler.jsonc` at the repo root, without uploading repo metadata (docs, scripts, agent notes).

`AGENTS.md` is the existing contributor brief; this file complements it with the architectural detail Claude needs to be productive.

## Commands

- `node scripts/check-site.mjs` — static contract validation. Run after **every** change to HTML/CSS/JS/media. Exits non-zero on any failure; the rules it enforces are documented below.
- `python3 -m http.server 8080 -d public` — local server at `http://localhost:8080/`. Use for browser verification of nav/focus/details/booking behavior. The `-d public` flag is required so that URL paths like `/assets/...` resolve correctly.
- `npx wrangler deploy` — deploy `public/` to Cloudflare Workers Static Assets. Configuration lives in `wrangler.jsonc` at the repo root; no `package.json` is required.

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
- `public/assets/js/site.js` has exactly three responsibilities: (a) mobile nav toggle with focus trap, Escape-to-close, and click-outside-link-to-close; (b) `<details>` auto-expand when its `id` matches `window.location.hash` (also runs on `hashchange` and same-page anchor clicks); (c) booking form `submit` handler that builds a `mailto:V.O.J@icloud.com` URL, sets a status message, mirrors the payload to `localStorage` under `djlee:lastBooking`, and navigates to the mailto. There is no server, no fetch, no analytics.

Inside the HTML, asset references use site-root-relative paths (`assets/css/styles.css`, `assets/media/foo.jpg`) — those resolve correctly when `public/` is the served root or when `public/index.html` is opened via `file://`. Do not introduce `/public/` into any URL inside the HTML.

### Booking flow

The booking form is mailto-based. `public/assets/js/site.js:96-156` collects fields, validates required keys (`name`, `email`, `phone`, `eventType`, `eventDate`, `eventTime`, `location`), constructs a structured email body, and hands off via `window.location.href = mailtoUrl`. Inbox is hard-coded as `V.O.J@icloud.com` (`BOOKING_INBOX` constant). The `localStorage` write is best-effort and wrapped in try/catch — do not rely on it.

### Content provenance

`WEBSITE_CONTENT.md` is the canonical copy source. If copy needs to change, update it there and reflect in `index.html`. `docs/superpowers/specs/` and `docs/superpowers/plans/` hold the design rationale and prior implementation decisions — read these before making visual or IA changes.

## Working rules

- Keep the site static. Do not introduce a package manifest, framework, or build step unless the user explicitly asks for one.
- Use real photography from `public/assets/media/`. Do not introduce placeholder images, stock art, or generated imagery.
- Do not present past events as upcoming relative to the current date. The "Past performances" section is intentionally distinct from "Upcoming Events," which currently displays a "No upcoming public events at the moment" state.
- Two-space indentation across HTML/CSS/JS. BEM-like class naming (`event-card__status`, `hero-photo-accent--portrait`).
- After any change, run `node scripts/check-site.mjs`. For nav, focus, details-expansion, or booking changes, also verify in a browser (`python3 -m http.server 8080`).
