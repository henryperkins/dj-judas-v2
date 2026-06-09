# DJ Lee & Voices of Judah Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished static responsive website for DJ Lee & Voices of Judah from `WEBSITE_CONTENT.md`, the approved design spec, and selected R2 photography.

**Architecture:** One static HTML file, one CSS file, one small JavaScript file, and local copied media assets. Content lives inline in `index.html` rather than being loaded from a build step — there is no existing app scaffold or build system in this checkout, and the design spec explicitly targets static delivery.

**Tech Stack:** HTML5, CSS3 (custom properties, grid, flexbox), vanilla JavaScript (no framework), local JPEG assets, Node.js built-in modules for the validation script.

---

## Implementation Constraints

- Do not use git unless the user explicitly asks.
- Do not create a framework scaffold unless the user explicitly asks.
- Do not use a split text/media hero. The spec's "two-column hero" guidance (spec:266) is superseded by the no-split-hero constraint; use an immersive image with content overlay.
- Do not place hero text inside a card.
- Do not create decorative orbs, bokeh blobs, SVG hero illustrations, or gradient-only heroes.
- Do not nest cards inside cards.
- Use real R2 photography as the visual foundation.
- Keep Book, Events, Stream, and Social visible in the first-screen experience.
- All three events in `WEBSITE_CONTENT.md` are dated in the past relative to today (2026-05-25). Render them as an archive ("Past performances") and use the spec's "No upcoming events yet" fallback (spec:204) for the hero Next Event panel. Do not present any of them as upcoming.
- Ensure `index.html` works when opened directly in a browser via `file://`.

## File Structure

- Create: `index.html`
- Create: `assets/css/styles.css`
- Create: `assets/js/site.js`
- Create: `assets/media/hero-ministry.jpg`
- Create: `assets/media/worship-moment.jpg`
- Create: `assets/media/dj-lee-portrait.jpg`
- Create: `assets/media/choir-direction.jpg`
- Create: `assets/media/event-reunion.jpg`
- Create: `assets/media/community-group.jpg`
- Create: `assets/media/gallery-stage.jpg`
- Create: `assets/media/gallery-workshop.jpg`
- Create: `assets/media/gallery-fellowship.jpg`
- Create: `scripts/check-site.mjs`

## Source Asset Mapping

Source files were measured with `file(1)` to record authoritative pixel dimensions; the HTML `width`/`height` attributes in Task 3 use these values directly to prevent CLS during load.

| Destination | Source | Dimensions | Use |
|---|---|---|---|
| `assets/media/hero-ministry.jpg` | `.superpowers/r2-media/gallery/08a169ae-5254-4c1e-82ba-2455b9958b2e.jpg` | 2048×1365 | Hero dominant |
| `assets/media/worship-moment.jpg` | `.superpowers/r2-media/gallery/0534ca44-922f-4697-95c1-9d039fe99428.jpg` | 960×640 | Hero collage accent only |
| `assets/media/dj-lee-portrait.jpg` | `.superpowers/r2-media/gallery/0759dc75-3738-4960-a7f0-6c25122b6eb9.jpg` | 640×639 | Hero collage accent + About portrait |
| `assets/media/choir-direction.jpg` | `.superpowers/r2-media/gallery/3d6c7e47-7773-42ec-8e83-65afce97a695.jpg` | 2048×1364 | Gallery |
| `assets/media/event-reunion.jpg` | `.superpowers/r2-media/events/reunion-12-chicago-2026/reunion-12-chicago-2026.jpg` | 1080×1080 | Event poster |
| `assets/media/community-group.jpg` | `.superpowers/r2-media/gallery/5b6010af-2381-4a1f-993d-270a537c7083.jpg` | 960×640 | Gallery |
| `assets/media/gallery-stage.jpg` | `.superpowers/r2-media/gallery/42cf3aee-4b3c-4255-b69e-df43d425b95b.jpg` | 1920×1279 | Gallery |
| `assets/media/gallery-workshop.jpg` | `.superpowers/r2-media/gallery/94b8ba96-40e6-45f8-b33f-d9bfa5b9a733.jpg` | 1920×1278 | Gallery |
| `assets/media/gallery-fellowship.jpg` | `.superpowers/r2-media/gallery/488c373d-f52e-400c-aa5e-b1fd2de457ca.jpg` | 2048×2048 | Gallery |

## Section Inventory

The homepage contains exactly these sections in this order:

1. `<header class="site-header">` — fixed top bar, brand mark, nav, mobile toggle
2. `<section class="hero" id="top">` — full-bleed dominant photo + two collage accents (worship moment, DJ Lee portrait), brand H1, three CTAs, four mini-panels
3. `<section class="quick-lanes">` — four lanes (Book, Past Performances, Stream, Social)
4. `<section class="services" id="services">` — four service items
5. `<section class="events" id="events">` — three past-performance cards with "No upcoming events yet" lead; each card carries date, summary, venue, price, tags, FAQ, archived ticket/RSVP links, and an explicit archive note
6. `<section class="music" id="music">` — three track cards with Spotify and Apple Music links
7. `<section class="about" id="about">` — origin copy + DJ Lee portrait
8. `<section class="testimonials">` — one featured testimonial + six individual testimonials
9. `<section class="social" id="social">` — four platform cards (Facebook, Instagram, Spotify, Apple Music) + one Total Streams stat card; SoundCloud lives in the music module to avoid duplication
10. `<section class="gallery" id="gallery">` — five curated gallery items, all distinct from the hero / about / event / hero-accent imagery
11. `<section class="booking" id="booking">` — booking form with `data-booking-form` and `data-booking-status`
12. `<footer class="site-footer">` — brand, footer nav, contact

## Task 1: Copy curated R2 media into public assets

**Files:**

- Create: `assets/media/hero-ministry.jpg`
- Create: `assets/media/worship-moment.jpg`
- Create: `assets/media/dj-lee-portrait.jpg`
- Create: `assets/media/choir-direction.jpg`
- Create: `assets/media/event-reunion.jpg`
- Create: `assets/media/community-group.jpg`
- Create: `assets/media/gallery-stage.jpg`
- Create: `assets/media/gallery-workshop.jpg`

- [ ] **Step 1: Create the media directory**

Run:

```bash
mkdir -p assets/media
```

Expected: command exits with code `0`.

- [ ] **Step 2: Copy selected assets**

Run:

```bash
cp .superpowers/r2-media/gallery/08a169ae-5254-4c1e-82ba-2455b9958b2e.jpg assets/media/hero-ministry.jpg
cp .superpowers/r2-media/gallery/0534ca44-922f-4697-95c1-9d039fe99428.jpg assets/media/worship-moment.jpg
cp .superpowers/r2-media/gallery/0759dc75-3738-4960-a7f0-6c25122b6eb9.jpg assets/media/dj-lee-portrait.jpg
cp .superpowers/r2-media/gallery/3d6c7e47-7773-42ec-8e83-65afce97a695.jpg assets/media/choir-direction.jpg
cp .superpowers/r2-media/events/reunion-12-chicago-2026/reunion-12-chicago-2026.jpg assets/media/event-reunion.jpg
cp .superpowers/r2-media/gallery/5b6010af-2381-4a1f-993d-270a537c7083.jpg assets/media/community-group.jpg
cp .superpowers/r2-media/gallery/42cf3aee-4b3c-4255-b69e-df43d425b95b.jpg assets/media/gallery-stage.jpg
cp .superpowers/r2-media/gallery/94b8ba96-40e6-45f8-b33f-d9bfa5b9a733.jpg assets/media/gallery-workshop.jpg
cp .superpowers/r2-media/gallery/488c373d-f52e-400c-aa5e-b1fd2de457ca.jpg assets/media/gallery-fellowship.jpg
```

Expected: command exits with code `0`.

## Task 2: Add site validation script first

**Files:**

- Create: `scripts/check-site.mjs`

- [ ] **Step 1: Create the scripts directory**

Run:

```bash
mkdir -p scripts
```

Expected: command exits with code `0`.

- [ ] **Step 2: Write the validation script**

Create `scripts/check-site.mjs` with exactly this content:

```js
import { existsSync, readFileSync, statSync } from 'node:fs';

const requiredFiles = [
  'index.html',
  'assets/css/styles.css',
  'assets/js/site.js',
  'assets/media/hero-ministry.jpg',
  'assets/media/worship-moment.jpg',
  'assets/media/dj-lee-portrait.jpg',
  'assets/media/choir-direction.jpg',
  'assets/media/event-reunion.jpg',
  'assets/media/community-group.jpg',
  'assets/media/gallery-stage.jpg',
  'assets/media/gallery-workshop.jpg',
  'assets/media/gallery-fellowship.jpg',
];

const requiredHtml = [
  'DJ Lee & Voices of Judah',
  'Bring this worship into the room',
  'Start Booking',
  'See Events',
  'Stream Music',
  'Quick Booking',
  'Next Event',
  'No upcoming events yet',
  'Past performances',
  'Trust in God',
  'I Love to Praise Him',
  'Starting Point',
  'Fall Worship Night',
  '12th Anniversary Reunion Concert',
  'New Year Praise Revival',
  'Bishop William Crawford',
  'V.O.J@icloud.com',
  'https://open.spotify.com/artist/5WICYLl8MXvOY2x3mkoSqK',
  'https://music.apple.com/us/artist/dj-lee/18270857',
  'https://www.facebook.com/MidWestScreamers/',
  'https://www.instagram.com/iam_djlee/',
  'https://soundcloud.com/dj-lee-voices-of-judah',
  'tickets.djleevoices.com',
  'form.djleevoices.com',
  'data-booking-form',
  'data-booking-status',
  'id="social"',
  'class="hero-photo"',
  'hero-photo-accent--worship',
  'hero-photo-accent--portrait',
];

const forbiddenHtml = [
  'TODO',
  'TBD',
  'Lorem ipsum',
  'placeholder',
  'spotify:track:',
];

const forbiddenCssPatterns = [
  { pattern: /font-size:[^;]*\bvw\b/i, message: 'font-size scaled with vw (spec:339)' },
  { pattern: /letter-spacing:\s*-/i, message: 'negative letter-spacing' },
  { pattern: /border-radius:\s*9999px/i, message: 'pill radius (9999px)' },
  { pattern: /\bbokeh\b/i, message: 'bokeh class or token' },
  { pattern: /(^|[^a-z])orb([^a-z]|$)/i, message: 'orb class or token' },
];

function fail(message) {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
}

for (const file of requiredFiles) {
  if (!existsSync(file)) {
    fail(`${file} is missing`);
  }
}

if (existsSync('index.html')) {
  const html = readFileSync('index.html', 'utf8');

  for (const text of requiredHtml) {
    if (!html.includes(text)) {
      fail(`index.html does not include ${text}`);
    }
  }

  for (const text of forbiddenHtml) {
    if (html.includes(text)) {
      fail(`index.html contains forbidden text ${text}`);
    }
  }

  const heroIndex = html.indexOf('<section class="hero"');
  const lanesIndex = html.indexOf('<section class="quick-lanes"');
  const socialIndex = html.indexOf('id="social"');
  const bookingIndex = html.indexOf('id="booking"');

  if (heroIndex === -1 || lanesIndex === -1 || lanesIndex < heroIndex) {
    fail('hero must be followed by quick-lanes');
  }

  if (socialIndex === -1 || bookingIndex === -1 || socialIndex > bookingIndex) {
    fail('social section must appear before booking section');
  }

  if ((html.match(/<form\b/g) || []).length !== 1) {
    fail('page must include exactly one booking form');
  }

  if (!/<h2\s+id="services-title"/.test(html)) fail('services section must include <h2 id="services-title">');
  if (!/<h2\s+id="events-title"/.test(html)) fail('events section must include <h2 id="events-title">');
  if (!/<h2\s+id="music-title"/.test(html)) fail('music section must include <h2 id="music-title">');
  if (!/<h2\s+id="about-title"/.test(html)) fail('about section must include <h2 id="about-title">');
  if (!/<h2\s+id="testimonials-title"/.test(html)) fail('testimonials section must include <h2 id="testimonials-title">');
  if (!/<h2\s+id="social-title"/.test(html)) fail('social section must include <h2 id="social-title">');
  if (!/<h2\s+id="gallery-title"/.test(html)) fail('gallery section must include <h2 id="gallery-title">');
  if (!/<h2\s+id="booking-title"/.test(html)) fail('booking section must include <h2 id="booking-title">');
}

if (existsSync('assets/css/styles.css')) {
  const css = readFileSync('assets/css/styles.css', 'utf8');

  for (const { pattern, message } of forbiddenCssPatterns) {
    if (pattern.test(css)) {
      fail(`styles.css contains forbidden pattern: ${message}`);
    }
  }

  if (!css.includes('@media (max-width: 760px)')) {
    fail('styles.css must include the mobile breakpoint');
  }

  if (!css.includes('prefers-reduced-motion')) {
    fail('styles.css must respect reduced motion preferences');
  }
}

for (const file of requiredFiles.filter((path) => path.startsWith('assets/media/'))) {
  if (existsSync(file) && statSync(file).size < 20_000) {
    fail(`${file} is unexpectedly small`);
  }
}

if (!process.exitCode) {
  console.log('PASS: static site contract satisfied');
}
```

- [ ] **Step 3: Run the validation script before implementation**

Run:

```bash
node scripts/check-site.mjs
```

Expected: FAIL messages for missing `index.html`, `assets/css/styles.css`, and `assets/js/site.js`. The media files should already exist from Task 1.

## Task 3: Create `index.html` with full content

**Files:**

- Create: `index.html`

- [ ] **Step 1: Write `index.html` in one pass**

Create `index.html` with exactly this content. Every section is complete — do not abbreviate.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>DJ Lee & Voices of Judah - Gospel Music Ministry | Book Live Performances</title>
    <meta name="description" content="DJ Lee & Voices of Judah - A gospel music ministry bringing uplifting worship through powerful vocals and live performances. Book us for services, concerts, and special events.">
    <meta name="keywords" content="gospel music, DJ Lee, Voices of Judah, worship music, Christian music, live performances, gospel concerts, church events, wedding music, funeral music">
    <meta property="og:title" content="DJ Lee & Voices of Judah - Gospel Music Ministry">
    <meta property="og:description" content="Experience powerful gospel music and worship. Book DJ Lee & Voices of Judah for your church service, wedding, or special event. Listen to our latest releases on all platforms.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://thevoicesofjudah.com">
    <meta property="og:image" content="assets/media/hero-ministry.jpg">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:description" content="Experience powerful gospel music and worship. Book us for your church service, wedding, or special event.">
    <link rel="canonical" href="https://thevoicesofjudah.com">
    <link rel="stylesheet" href="assets/css/styles.css">
    <script src="assets/js/site.js" defer></script>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <nav class="nav" aria-label="Primary navigation">
        <a class="brand-mark" href="#top" aria-label="DJ Lee & Voices of Judah home">
          <span class="brand-mark__name">DJ Lee &amp; Voices of Judah</span>
          <span class="brand-mark__meta">Gary, Indiana</span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-menu" data-nav-toggle>
          <span class="nav-toggle__bar" aria-hidden="true"></span>
          <span class="nav-toggle__bar" aria-hidden="true"></span>
          <span class="nav-toggle__bar" aria-hidden="true"></span>
          <span class="sr-only">Menu</span>
        </button>
        <div class="nav-links" id="site-menu" data-nav-menu>
          <a href="#booking">Book</a>
          <a href="#events">Events</a>
          <a href="#music">Music</a>
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#booking">Contact</a>
          <a class="nav-cta" href="#booking">Start Booking</a>
        </div>
      </nav>
    </header>
    <main id="main">
      <section class="hero" id="top" aria-labelledby="hero-title">
        <img class="hero-photo" src="assets/media/hero-ministry.jpg" alt="Voices of Judah ministering on a church stage" width="2048" height="1365">
        <img class="hero-photo-accent hero-photo-accent--worship" src="assets/media/worship-moment.jpg" alt="" aria-hidden="true" width="960" height="640">
        <img class="hero-photo-accent hero-photo-accent--portrait" src="assets/media/dj-lee-portrait.jpg" alt="" aria-hidden="true" width="640" height="639">
        <div class="hero-shade" aria-hidden="true"></div>
        <div class="hero-content">
          <p class="section-kicker">Gospel Ministry &bull; Est. 2008</p>
          <h1 id="hero-title">DJ Lee &amp; Voices of Judah</h1>
          <p class="hero-tagline">Bring this worship into the room.</p>
          <p class="hero-copy">High-energy gospel DJ and vocal ensemble for church services, weddings, reunions, revivals, funerals, concerts, and community events across Northwest Indiana and Chicagoland.</p>
          <div class="hero-actions" aria-label="Primary actions">
            <a class="button button--primary" href="#booking">Start Booking</a>
            <a class="button button--gold" href="#events">See Events</a>
            <a class="button button--ghost" href="#music">Stream Music</a>
          </div>
        </div>
        <div class="hero-widgets" aria-label="Featured quick links">
          <article class="mini-panel mini-panel--booking">
            <p class="mini-panel__label">Quick Booking</p>
            <h2>24hr response</h2>
            <p>Name, event type, date, time, and location.</p>
            <a href="#booking">Open form</a>
          </article>
          <article class="mini-panel mini-panel--event">
            <p class="mini-panel__label">Next Event</p>
            <h2>No upcoming events yet</h2>
            <p>Check back soon for the next date. Past performances are archived below.</p>
            <a href="#events">View archive</a>
          </article>
          <article class="mini-panel mini-panel--stream">
            <p class="mini-panel__label">Latest Release</p>
            <h2>Trust in God</h2>
            <p>Stream the latest single on Spotify and Apple Music.</p>
            <a href="#music">Listen now</a>
          </article>
          <article class="mini-panel mini-panel--social">
            <p class="mini-panel__label">Social</p>
            <h2>Follow the ministry</h2>
            <p>Photos, reels, announcements, and community updates.</p>
            <a href="#social">Follow along</a>
          </article>
        </div>
      </section>

      <section class="quick-lanes" aria-label="Quick actions">
        <a class="lane lane--booking" href="#booking">
          <strong>Book Us</strong>
          <span>Quick form, 24hr response</span>
        </a>
        <a class="lane lane--events" href="#events">
          <strong>Past Performances</strong>
          <span>Archive of recent ministry events</span>
        </a>
        <a class="lane lane--music" href="#music">
          <strong>Stream Music</strong>
          <span>Spotify, Apple Music, SoundCloud</span>
        </a>
        <a class="lane lane--social" href="#social">
          <strong>Latest Updates</strong>
          <span>Facebook and Instagram</span>
        </a>
      </section>

      <section class="services" id="services" aria-labelledby="services-title">
        <div class="section-inner">
          <p class="section-kicker">What we bring</p>
          <h2 id="services-title">Ministry services</h2>
          <div class="service-grid">
            <article class="service-item">
              <h3>Church Services</h3>
              <p>Anointed worship ministry for Sunday services, revivals, and special church events throughout Northwest Indiana.</p>
            </article>
            <article class="service-item">
              <h3>Gospel Concerts &amp; Festivals</h3>
              <p>Dynamic performances for gospel concerts, community festivals, and Christian conferences.</p>
            </article>
            <article class="service-item">
              <h3>Youth Choir Training</h3>
              <p>Mentoring and developing young voices in gospel music through workshops and masterclasses.</p>
            </article>
            <article class="service-item">
              <h3>Special Occasions</h3>
              <p>Ministry through music for weddings, funerals, anniversaries, and milestone celebrations.</p>
            </article>
          </div>
        </div>
      </section>

      <section class="events" id="events" aria-labelledby="events-title">
        <div class="section-inner">
          <p class="section-kicker">Past performances</p>
          <h2 id="events-title">Recent ministry events</h2>
          <p class="section-lead">No upcoming events yet. Check back soon for the next date. In the meantime, here are recent moments from the road.</p>
          <div class="event-grid">
            <article class="event-card">
              <img class="event-card__poster" src="assets/media/event-reunion.jpg" alt="12th Anniversary Reunion Concert poster artwork" width="1080" height="1080">
              <div class="event-card__body">
                <p class="event-card__date">January 10, 2026 &bull; 6:00 PM CST</p>
                <h3>12th Anniversary Reunion Concert</h3>
                <p>Celebrate 12 years of ministry with a full choir reunion, live band, and special alumni features in Chicago.</p>
                <p class="event-card__venue">House of Hope Chicago, 752 E 114th St, Chicago, IL</p>
                <p class="event-card__price">Early bird $20 &bull; At the door $30 &mdash; VIP meet &amp; greet packages include reserved seating and signed merch.</p>
                <ul class="event-card__tags" aria-label="Tags">
                  <li>anniversary</li>
                  <li>concert</li>
                  <li>chicago</li>
                </ul>
                <details class="event-card__faq">
                  <summary>What time did doors open?</summary>
                  <p>Doors opened at 5:00 PM with a pre-show fellowship lounge. VIP guests checked in starting at 4:30 PM.</p>
                </details>
                <p class="event-card__links">
                  <a href="https://tickets.djleevoices.com/reunion-12">Ticket page (archived)</a>
                  <a href="https://form.djleevoices.com/reunion-12">RSVP (archived)</a>
                </p>
                <p class="event-card__archive">Archived event &mdash; past performance.</p>
              </div>
            </article>
            <article class="event-card">
              <div class="event-card__body">
                <p class="event-card__date">January 2, 2026 &bull; 6:30 PM EST</p>
                <h3>New Year Praise Revival</h3>
                <p>Launched 2026 with a high-energy revival night featuring DJ Lee &amp; The Voices of Judah and guest worship leaders from Atlanta.</p>
                <p class="event-card__venue">New Life Cathedral, 4025 Welcome All Rd, Atlanta, GA</p>
                <p class="event-card__price">General $30 &bull; VIP $55 &mdash; VIP included early entry, reserved front-row seating, and post-service photo opportunity.</p>
                <ul class="event-card__tags" aria-label="Tags">
                  <li>revival</li>
                  <li>atlanta</li>
                  <li>worship</li>
                </ul>
                <details class="event-card__faq">
                  <summary>Was there a livestream?</summary>
                  <p>Yes. A pay-per-view livestream was available worldwide; details were emailed to registered guests.</p>
                </details>
                <p class="event-card__links">
                  <a href="https://tickets.djleevoices.com/new-year-praise">Ticket page (archived)</a>
                  <a href="https://form.djleevoices.com/new-year-praise">RSVP (archived)</a>
                </p>
                <p class="event-card__archive">Archived event &mdash; past performance.</p>
              </div>
            </article>
            <article class="event-card">
              <div class="event-card__body">
                <p class="event-card__date">October 18, 2025 &bull; 7:00 PM EDT</p>
                <h3>Fall Worship Night</h3>
                <p>An intimate evening of worship featuring new arrangements and testimonies from the road in Indianapolis.</p>
                <p class="event-card__venue">Calvary Community Church, 4400 N High School Rd, Indianapolis, IN</p>
                <p class="event-card__price">Advance $25 &bull; At the door $35 &mdash; Group bundles available for ministries of 10 or more.</p>
                <ul class="event-card__tags" aria-label="Tags">
                  <li>worship night</li>
                  <li>choir</li>
                  <li>indianapolis</li>
                </ul>
                <details class="event-card__faq">
                  <summary>Were seats reserved?</summary>
                  <p>All tickets were general admission. Doors opened at 6:00 PM and seating was first come, first served.</p>
                </details>
                <p class="event-card__links">
                  <a href="https://tickets.djleevoices.com/fall-worship-night">Ticket page (archived)</a>
                  <a href="https://form.djleevoices.com/fall-worship-night">RSVP (archived)</a>
                </p>
                <p class="event-card__archive">Archived event &mdash; past performance.</p>
              </div>
            </article>
          </div>
          <p class="events-cta">Booking a new date? <a href="#booking">Start booking</a>.</p>
        </div>
      </section>

      <section class="music" id="music" aria-labelledby="music-title">
        <div class="section-inner">
          <p class="section-kicker">Stream the catalog</p>
          <h2 id="music-title">Music</h2>
          <p class="section-lead">Choose your streaming platform. Stream or purchase to support the artist.</p>
          <div class="track-grid">
            <article class="track-card track-card--latest">
              <p class="track-card__year">2025</p>
              <h3>Trust in God</h3>
              <p class="track-card__artist">DJ Lee</p>
              <p class="track-card__badge">Latest release</p>
              <ul class="track-card__links" aria-label="Streaming platforms">
                <li><a href="https://open.spotify.com/track/3xQZ7uX9vNngNXBgEQWVd7">Listen on Spotify</a></li>
                <li><a href="https://music.apple.com/us/album/trust-in-god-single/1815332243">Listen on Apple Music</a></li>
              </ul>
            </article>
            <article class="track-card">
              <p class="track-card__year">2022</p>
              <h3>I Love to Praise Him</h3>
              <p class="track-card__artist">DJ Lee &amp; Voices of Judah</p>
              <ul class="track-card__links" aria-label="Streaming platforms">
                <li><a href="https://open.spotify.com/track/2VTudgmPqyqO9lJ1FMULc7">Listen on Spotify</a></li>
                <li><a href="https://music.apple.com/us/album/i-love-to-praise-him/1612314848">Listen on Apple Music</a></li>
              </ul>
            </article>
            <article class="track-card">
              <p class="track-card__year">2020</p>
              <h3>Starting Point</h3>
              <p class="track-card__artist">DJ Lee</p>
              <ul class="track-card__links" aria-label="Streaming platforms">
                <li><a href="https://open.spotify.com/track/4vlipJtap5vgkfhuYXHTzA">Listen on Spotify</a></li>
                <li><a href="https://music.apple.com/us/album/starting-point-single/1540816225">Listen on Apple Music</a></li>
              </ul>
            </article>
          </div>
          <p class="music-cta">
            Full catalog on
            <a href="https://open.spotify.com/artist/5WICYLl8MXvOY2x3mkoSqK">Spotify</a>,
            <a href="https://music.apple.com/us/artist/dj-lee/18270857">Apple Music</a>, and
            <a href="https://soundcloud.com/dj-lee-voices-of-judah">SoundCloud</a>.
          </p>
        </div>
      </section>

      <section class="about" id="about" aria-labelledby="about-title">
        <div class="section-inner about-inner">
          <div class="about-copy">
            <p class="section-kicker">Origin story</p>
            <h2 id="about-title">From a school choir to a Gary, Indiana ministry</h2>
            <p>DJ Lee &amp; The Voices of Judah was established in 2012 in Gary, Indiana, when D.J. Lee was given the opportunity to form a gospel choir within his high school. What started as a school choir has grown into a powerful gospel music ministry that has been touching lives for over 16 years.</p>
            <p>Based in Gary, Indiana, our mission is to inspire, encourage, and bring hope through gospel music that speaks to the heart and soul. From traditional hymns to contemporary gospel, we deliver a worship experience that brings people closer to God. Our music, including hits like &ldquo;I Love to Praise Him&rdquo; and &ldquo;King&rsquo;s Motorcade,&rdquo; continues to reach audiences across the nation.</p>
            <ul class="about-proof" aria-label="Proof points">
              <li><strong>16+</strong><span>Years performing</span></li>
              <li><strong>3</strong><span>Singles released</span></li>
              <li><strong>Gary, IN</strong><span>Home base</span></li>
            </ul>
          </div>
          <figure class="about-portrait">
            <img src="assets/media/dj-lee-portrait.jpg" alt="DJ Lee at the piano" width="640" height="639">
            <figcaption>DJ Lee at the piano.</figcaption>
          </figure>
        </div>
      </section>

      <section class="testimonials" aria-labelledby="testimonials-title">
        <div class="section-inner">
          <p class="section-kicker">What ministry partners say</p>
          <h2 id="testimonials-title">Testimonials</h2>
          <blockquote class="testimonial-featured">
            <p>&ldquo;For over a decade, DJ Lee &amp; Voices of Judah have been a cornerstone of gospel music in Northwest Indiana. Their dedication to ministry and excellence in worship is unmatched.&rdquo;</p>
            <footer>
              <strong>Bishop William Crawford</strong>
              <span>Presiding Bishop, Greater Faith Community Church</span>
            </footer>
          </blockquote>
          <div class="testimonial-grid">
            <blockquote class="testimonial">
              <p>&ldquo;DJ Lee &amp; Voices of Judah brought such an anointed atmosphere to our church service. Their ministry through music truly touched every heart in the congregation.&rdquo;</p>
              <footer>
                <strong>Pastor Michael Johnson</strong>
                <span>Senior Pastor, Gary, IN &mdash; Worship Service</span>
              </footer>
            </blockquote>
            <blockquote class="testimonial">
              <p>&ldquo;The choir&rsquo;s performance at our community gospel fest was absolutely phenomenal. They had everyone on their feet praising God!&rdquo;</p>
              <footer>
                <strong>Sarah Williams</strong>
                <span>Event Coordinator, Chicago, IL &mdash; Gospel Concert</span>
              </footer>
            </blockquote>
            <blockquote class="testimonial">
              <p>&ldquo;We&rsquo;ve been blessed to have DJ Lee &amp; Voices of Judah minister at our annual revival for three years running. They never disappoint!&rdquo;</p>
              <footer>
                <strong>Deacon Robert Davis</strong>
                <span>Music Ministry Director, Hammond, IN &mdash; Church Revival</span>
              </footer>
            </blockquote>
            <blockquote class="testimonial">
              <p>&ldquo;Their rendition of &lsquo;I Love to Praise Him&rsquo; during our wedding ceremony was absolutely beautiful. It was exactly what we envisioned for our special day.&rdquo;</p>
              <footer>
                <strong>Marcus &amp; Angela Thompson</strong>
                <span>Newlyweds, Merrillville, IN &mdash; Wedding Ceremony</span>
              </footer>
            </blockquote>
            <blockquote class="testimonial">
              <p>&ldquo;The youth were so inspired by their performance and testimony. DJ Lee has a gift for connecting with young people through gospel music.&rdquo;</p>
              <footer>
                <strong>Minister Tracey Brooks</strong>
                <span>Youth Pastor, East Chicago, IN &mdash; Youth Conference</span>
              </footer>
            </blockquote>
            <blockquote class="testimonial">
              <p>&ldquo;Having them minister at my mother&rsquo;s homegoing service brought such comfort to our family. Their voices truly carried the presence of God.&rdquo;</p>
              <footer>
                <strong>James Mitchell</strong>
                <span>Family Member, Gary, IN &mdash; Funeral Service</span>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section class="social" id="social" aria-labelledby="social-title">
        <div class="section-inner">
          <p class="section-kicker">Stay connected</p>
          <h2 id="social-title">Join our growing community</h2>
          <p class="section-lead">Be part of our ministry through music across all platforms. Follow for new photos, reels, announcements, and community updates.</p>
          <ul class="social-grid" aria-label="Social and streaming platforms">
            <li class="social-item">
              <a href="https://www.facebook.com/MidWestScreamers/">
                <strong>Facebook</strong>
                <span>~1.6K following</span>
              </a>
            </li>
            <li class="social-item">
              <a href="https://www.instagram.com/iam_djlee/">
                <strong>Instagram</strong>
                <span>~2.3K following</span>
              </a>
            </li>
            <li class="social-item">
              <a href="https://open.spotify.com/artist/5WICYLl8MXvOY2x3mkoSqK">
                <strong>Spotify</strong>
                <span>~850 monthly listeners</span>
              </a>
            </li>
            <li class="social-item">
              <a href="https://music.apple.com/us/artist/dj-lee/18270857">
                <strong>Apple Music</strong>
                <span>~1.2K following</span>
              </a>
            </li>
            <li class="social-item social-item--stat">
              <strong>~15,000</strong>
              <span>Total streams</span>
            </li>
          </ul>
          <p class="social-meta">Active since 2008 &bull; Gary, Indiana &bull; Growing community</p>
        </div>
      </section>

      <section class="gallery" id="gallery" aria-labelledby="gallery-title">
        <div class="section-inner">
          <p class="section-kicker">Moments from the ministry</p>
          <h2 id="gallery-title">Gallery</h2>
          <div class="gallery-grid">
            <figure class="gallery-item">
              <img src="assets/media/choir-direction.jpg" alt="Choir director guiding vocalists through a dynamic rehearsal moment" width="2048" height="1364">
              <figcaption>Thursday Night Rehearsal at Greater Faith Community.</figcaption>
            </figure>
            <figure class="gallery-item">
              <img src="assets/media/gallery-fellowship.jpg" alt="Voices of Judah posing with supporters after a community concert" width="2048" height="2048">
              <figcaption>Voices of Judah with supporters after a community concert.</figcaption>
            </figure>
            <figure class="gallery-item">
              <img src="assets/media/community-group.jpg" alt="Volunteers serving meals during a Gary community outreach event" width="960" height="640">
              <figcaption>Gary Community Outreach &mdash; Feeding the Homeless.</figcaption>
            </figure>
            <figure class="gallery-item">
              <img src="assets/media/gallery-stage.jpg" alt="Voices of Judah leading an outdoor worship set in Gary, Indiana" width="1920" height="1279">
              <figcaption>Gary Gospel Fest 2024 &mdash; Main Stage Performance.</figcaption>
            </figure>
            <figure class="gallery-item">
              <img src="assets/media/gallery-workshop.jpg" alt="Northwest Indiana youth choir clinic focused on harmony work" width="1920" height="1278">
              <figcaption>Northwest Indiana Youth Choir Workshop 2024.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section class="booking" id="booking" aria-labelledby="booking-title">
        <div class="section-inner booking-inner">
          <div class="booking-copy">
            <p class="section-kicker">Let&rsquo;s plan your event</p>
            <h2 id="booking-title">Book DJ Lee &amp; Voices of Judah</h2>
            <p>Share a few details and we&rsquo;ll get back within a day. Prefer email? Reach us directly at <a href="mailto:V.O.J@icloud.com">V.O.J@icloud.com</a>.</p>
            <ul class="booking-trust" aria-label="What to expect">
              <li>Quick form, 24hr response.</li>
              <li>Friendly fit conversation for ministry, wedding, funeral, revival, concert, and community bookings.</li>
              <li>Travel from Gary, Indiana across Northwest Indiana and Chicagoland.</li>
            </ul>
          </div>
          <form class="booking-form" data-booking-form novalidate>
            <div class="field">
              <label for="booking-name">Name</label>
              <input id="booking-name" name="name" type="text" autocomplete="name" required>
            </div>
            <div class="field">
              <label for="booking-email">Email</label>
              <input id="booking-email" name="email" type="email" autocomplete="email" required>
            </div>
            <div class="field">
              <label for="booking-phone">Phone</label>
              <input id="booking-phone" name="phone" type="tel" autocomplete="tel" required>
            </div>
            <div class="field">
              <label for="booking-event-type">Event type</label>
              <select id="booking-event-type" name="eventType" required>
                <option value="">Select an event type</option>
                <option>Worship Service</option>
                <option>Gospel Concert</option>
                <option>Wedding Ceremony</option>
                <option>Funeral Service</option>
                <option>Conference/Revival</option>
                <option>Community Event</option>
                <option>Other</option>
              </select>
            </div>
            <div class="field">
              <label for="booking-event-date">Event date</label>
              <input id="booking-event-date" name="eventDate" type="date" required>
            </div>
            <div class="field">
              <label for="booking-event-time">Event time</label>
              <input id="booking-event-time" name="eventTime" type="time" required>
            </div>
            <div class="field field--full">
              <label for="booking-location">Location</label>
              <input id="booking-location" name="location" type="text" autocomplete="street-address" required>
            </div>
            <div class="field field--full">
              <label for="booking-message">Message (optional)</label>
              <textarea id="booking-message" name="message" rows="4"></textarea>
            </div>
            <div class="field field--full booking-actions">
              <button type="submit" class="button button--primary">Send Booking Request</button>
              <p class="form-status" data-booking-status role="status" aria-live="polite"></p>
            </div>
          </form>
        </div>
      </section>
    </main>
    <footer class="site-footer">
      <div class="section-inner footer-inner">
        <div class="footer-brand">
          <strong>DJ Lee &amp; Voices of Judah</strong>
          <span>Gospel Ministry &bull; Est. 2008 &bull; Gary, Indiana</span>
        </div>
        <nav class="footer-links" aria-label="Footer navigation">
          <a href="#booking">Book</a>
          <a href="#events">Events</a>
          <a href="#music">Music</a>
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#social">Social</a>
        </nav>
        <div class="footer-contact">
          <p>Booking: <a href="mailto:V.O.J@icloud.com">V.O.J@icloud.com</a></p>
          <p>Web: <a href="https://thevoicesofjudah.com">thevoicesofjudah.com</a></p>
        </div>
      </div>
    </footer>
  </body>
</html>
```

## Task 4: Create `assets/css/styles.css` with full styling

**Files:**

- Create: `assets/css/styles.css`

- [ ] **Step 1: Write `assets/css/styles.css` in one pass**

Create `assets/css/styles.css` with exactly this content:

```css
:root {
  --ink: #080706;
  --ink-soft: #16110d;
  --red: #cf201b;
  --red-deep: #9b1310;
  --gold: #f4c550;
  --gold-soft: #f7dfb0;
  --cream: #f5ead8;
  --paper: #fffaf1;
  --wood: #3c1d07;
  --text: #1c1712;
  --muted: #6f6256;
  --line: rgba(28, 23, 18, 0.16);
  --shadow: 0 12px 32px rgba(8, 7, 6, 0.18);
  --shadow-lift: 0 24px 60px rgba(8, 7, 6, 0.32);
  --white: #ffffff;
  --focus: #42a5ff;
  --max: 1180px;
  --radius: 8px;
  --display: Impact, "Helvetica Neue Condensed", "Arial Narrow", sans-serif;
  --sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
  --serif: Georgia, "Times New Roman", serif;
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  color: var(--text);
  background: var(--paper);
  font-family: var(--serif);
  line-height: 1.5;
}

body.nav-open { overflow: hidden; }

a { color: inherit; }

img { max-width: 100%; display: block; }

:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 3px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.skip-link {
  position: fixed;
  left: 1rem;
  top: 1rem;
  z-index: 1000;
  transform: translateY(-140%);
  background: var(--gold);
  color: var(--ink);
  padding: 0.75rem 1rem;
  font-weight: 700;
  border-radius: var(--radius);
  text-decoration: none;
  transition: transform 140ms ease;
}

.skip-link:focus { transform: translateY(0); }

.section-inner {
  max-width: var(--max);
  margin: 0 auto;
  padding: 4rem 1.5rem;
}

.section-kicker {
  font-family: var(--sans);
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--red);
  margin: 0 0 0.75rem;
}

.section-lead {
  font-size: 1.125rem;
  color: var(--muted);
  max-width: 60ch;
  margin: 0 0 2rem;
}

/* Buttons */
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.875rem 1.5rem;
  border-radius: var(--radius);
  font-weight: 700;
  font-family: var(--sans);
  font-size: 1rem;
  text-decoration: none;
  border: 2px solid transparent;
  cursor: pointer;
  transition: transform 120ms ease, background 120ms ease, color 120ms ease, border-color 120ms ease;
}

.button:hover { transform: translateY(-1px); }

.button--primary {
  background: var(--red);
  color: var(--white);
}

.button--primary:hover { background: var(--red-deep); }

.button--gold {
  background: var(--gold);
  color: var(--ink);
}

.button--gold:hover { background: var(--gold-soft); }

.button--ghost {
  background: transparent;
  color: var(--white);
  border-color: var(--white);
}

.button--ghost:hover { background: rgba(255, 255, 255, 0.12); }

/* Header */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background: rgba(8, 7, 6, 0.9);
  backdrop-filter: blur(6px);
  color: var(--cream);
}

.nav {
  max-width: var(--max);
  margin: 0 auto;
  padding: 0.875rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.brand-mark {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  line-height: 1.1;
}

.brand-mark__name {
  font-size: 1.0625rem;
  font-weight: 700;
}

.brand-mark__meta {
  font-family: var(--sans);
  font-size: 0.6875rem;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--gold-soft);
  margin-top: 0.125rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  font-family: var(--sans);
}

.nav-links a {
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9375rem;
}

.nav-links a:hover { color: var(--gold); }

.nav-cta {
  background: var(--red);
  color: var(--white) !important;
  padding: 0.5rem 0.875rem;
  border-radius: var(--radius);
  transition: background 120ms ease;
}

.nav-cta:hover { background: var(--red-deep); color: var(--white) !important; }

.nav-toggle {
  display: none;
  position: relative;
  z-index: 2;
  background: transparent;
  border: 0;
  padding: 0.5rem;
  cursor: pointer;
  grid-template-rows: repeat(3, 2px);
  gap: 5px;
  width: 36px;
  height: 30px;
}

.nav-toggle__bar {
  background: var(--cream);
  height: 2px;
  width: 100%;
  display: block;
}

/* Hero */
.hero {
  position: relative;
  min-height: 86vh;
  display: grid;
  grid-template-rows: 1fr auto;
  padding: 6.5rem 1.5rem 1.5rem;
  color: var(--white);
  overflow: hidden;
}

.hero-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.hero-shade {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(180deg, rgba(8, 7, 6, 0.55) 0%, rgba(8, 7, 6, 0.35) 40%, rgba(8, 7, 6, 0.88) 100%),
    linear-gradient(135deg, rgba(207, 32, 27, 0.22) 0%, rgba(244, 197, 80, 0.08) 60%);
}

.hero-photo-accent {
  position: absolute;
  z-index: 1;
  border-radius: var(--radius);
  box-shadow: var(--shadow-lift);
  border: 3px solid rgba(244, 197, 80, 0.55);
  object-fit: cover;
}

.hero-photo-accent--worship {
  top: 7.5rem;
  right: 4%;
  width: clamp(180px, 22%, 280px);
  aspect-ratio: 4 / 3;
  transform: rotate(-2deg);
}

.hero-photo-accent--portrait {
  top: 19rem;
  right: 11%;
  width: clamp(140px, 16%, 220px);
  aspect-ratio: 4 / 5;
  transform: rotate(3deg);
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 62ch;
  align-self: center;
  width: 100%;
  margin-left: max(1.5rem, calc((100% - var(--max)) / 2));
  padding-right: 1rem;
}

.hero-content .section-kicker {
  color: var(--gold);
}

.hero-content h1 {
  font-family: var(--display);
  font-size: 4.5rem;
  line-height: 1.0;
  margin: 0 0 1rem;
  text-transform: uppercase;
}

.hero-tagline {
  font-style: italic;
  font-size: 1.375rem;
  margin: 0 0 1rem;
  color: var(--gold-soft);
}

.hero-copy {
  font-size: 1.0625rem;
  margin: 0 0 1.5rem;
  color: var(--cream);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.hero-widgets {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.875rem;
  max-width: var(--max);
  width: 100%;
  margin: 2rem auto 0;
}

.mini-panel {
  background: rgba(8, 7, 6, 0.78);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(244, 197, 80, 0.25);
  border-radius: var(--radius);
  padding: 1rem 1.125rem;
  color: var(--cream);
}

.mini-panel__label {
  font-family: var(--sans);
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--gold);
  margin: 0 0 0.375rem;
}

.mini-panel h2 {
  font-family: var(--sans);
  font-size: 1rem;
  font-weight: 700;
  margin: 0 0 0.375rem;
  line-height: 1.2;
  color: var(--white);
}

.mini-panel p {
  font-size: 0.875rem;
  margin: 0 0 0.5rem;
  color: var(--gold-soft);
}

.mini-panel a {
  font-family: var(--sans);
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--gold);
  text-decoration: underline;
}

/* Quick lanes */
.quick-lanes {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
  background: var(--ink);
  color: var(--cream);
  padding: 1.25rem 1.5rem;
}

.lane {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  text-decoration: none;
  padding: 1rem 1.25rem;
  border-radius: var(--radius);
  background: var(--ink-soft);
  transition: background 120ms ease, transform 120ms ease;
}

.lane:hover { background: rgba(244, 197, 80, 0.12); transform: translateY(-1px); }

.lane strong {
  font-family: var(--sans);
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--gold);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.lane span {
  font-size: 0.875rem;
  color: var(--gold-soft);
}

/* Services */
.services { background: var(--paper); }

.services h2 {
  font-family: var(--display);
  font-size: 2.5rem;
  text-transform: uppercase;
  margin: 0 0 1.5rem;
  line-height: 1.05;
}

.service-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.service-item {
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 1.5rem;
  box-shadow: var(--shadow);
}

.service-item h3 {
  font-family: var(--sans);
  font-size: 1.25rem;
  margin: 0 0 0.5rem;
  color: var(--ink);
}

.service-item p { margin: 0; color: var(--muted); }

/* Events */
.events {
  background: var(--cream);
  color: var(--ink);
}

.events h2 {
  font-family: var(--display);
  font-size: 2.5rem;
  text-transform: uppercase;
  margin: 0 0 1rem;
  line-height: 1.05;
}

.event-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

.event-card {
  background: var(--white);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
}

.event-card__poster {
  width: 100%;
  height: 240px;
  object-fit: cover;
}

.event-card__body {
  padding: 1.25rem 1.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

.event-card__date {
  font-family: var(--sans);
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--red);
  margin: 0;
}

.event-card h3 {
  font-family: var(--sans);
  font-size: 1.25rem;
  margin: 0;
  color: var(--ink);
}

.event-card__venue,
.event-card__price {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--muted);
}

.event-card__price { color: var(--ink); }

.event-card__tags {
  list-style: none;
  padding: 0;
  margin: 0.25rem 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
}

.event-card__tags li {
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 0.125rem 0.5rem;
  font-family: var(--sans);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
}

.event-card__faq summary {
  font-family: var(--sans);
  font-weight: 700;
  cursor: pointer;
  font-size: 0.9375rem;
  color: var(--ink);
  margin-top: 0.5rem;
}

.event-card__faq p { margin: 0.5rem 0 0; color: var(--muted); font-size: 0.9375rem; }

.event-card__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 0.5rem 0 0;
}

.event-card__links a {
  font-family: var(--sans);
  font-weight: 700;
  font-size: 0.875rem;
  color: var(--red);
  text-decoration: underline;
}

.event-card__archive {
  margin-top: auto;
  padding-top: 0.75rem;
  font-size: 0.8125rem;
  color: var(--muted);
  font-style: italic;
}

.events-cta {
  margin: 1.5rem 0 0;
  font-size: 1rem;
}

.events-cta a {
  color: var(--red);
  font-weight: 700;
}

/* Music */
.music {
  background: var(--ink);
  color: var(--cream);
}

.music h2 {
  font-family: var(--display);
  font-size: 2.5rem;
  text-transform: uppercase;
  margin: 0 0 1rem;
  color: var(--white);
  line-height: 1.05;
}

.music .section-kicker { color: var(--gold); }
.music .section-lead { color: var(--gold-soft); }

.track-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.track-card {
  background: var(--ink-soft);
  border: 1px solid rgba(244, 197, 80, 0.18);
  border-radius: var(--radius);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.track-card--latest { border-color: var(--gold); }

.track-card__year {
  font-family: var(--sans);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--gold);
  margin: 0;
}

.track-card h3 {
  font-family: var(--sans);
  font-size: 1.5rem;
  margin: 0;
  color: var(--white);
}

.track-card__artist {
  margin: 0;
  color: var(--gold-soft);
  font-size: 0.9375rem;
}

.track-card__badge {
  align-self: flex-start;
  background: var(--red);
  color: var(--white);
  padding: 0.125rem 0.5rem;
  border-radius: var(--radius);
  font-family: var(--sans);
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  margin: 0;
}

.track-card__links {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.track-card__links a {
  color: var(--gold);
  font-weight: 700;
  text-decoration: underline;
  font-family: var(--sans);
  font-size: 0.9375rem;
}

.music-cta {
  margin: 1.5rem 0 0;
  color: var(--gold-soft);
}

.music-cta a {
  color: var(--gold);
  font-weight: 700;
}

/* About */
.about { background: var(--paper); }

.about-inner {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 2.5rem;
  align-items: center;
}

.about h2 {
  font-family: var(--display);
  font-size: 2.5rem;
  text-transform: uppercase;
  margin: 0 0 1rem;
  line-height: 1.05;
}

.about-copy p { margin: 0 0 1rem; font-size: 1.0625rem; }

.about-proof {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  list-style: none;
  padding: 0;
  margin: 1.5rem 0 0;
}

.about-proof li {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
}

.about-proof strong {
  font-family: var(--display);
  font-size: 1.75rem;
  color: var(--red);
  line-height: 1;
}

.about-proof span {
  font-family: var(--sans);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.about-portrait { margin: 0; }

.about-portrait img {
  width: 100%;
  height: auto;
  border-radius: var(--radius);
  box-shadow: var(--shadow-lift);
}

.about-portrait figcaption {
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: var(--muted);
  font-style: italic;
}

/* Testimonials */
.testimonials {
  background: var(--wood);
  color: var(--cream);
}

.testimonials h2 {
  font-family: var(--display);
  font-size: 2.5rem;
  text-transform: uppercase;
  margin: 0 0 1.5rem;
  color: var(--white);
  line-height: 1.05;
}

.testimonials .section-kicker { color: var(--gold); }

.testimonial-featured {
  background: var(--ink-soft);
  border-left: 4px solid var(--gold);
  border-radius: var(--radius);
  padding: 2rem;
  margin: 0 0 2rem;
}

.testimonial-featured p {
  font-size: 1.375rem;
  line-height: 1.4;
  margin: 0 0 1rem;
  color: var(--white);
}

.testimonial-featured footer {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}

.testimonial-featured strong { color: var(--gold); }
.testimonial-featured span { color: var(--gold-soft); font-size: 0.9375rem; }

.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.testimonial {
  background: rgba(245, 234, 216, 0.06);
  border: 1px solid rgba(244, 197, 80, 0.18);
  border-radius: var(--radius);
  padding: 1.25rem;
  margin: 0;
}

.testimonial p {
  font-size: 0.9375rem;
  line-height: 1.5;
  margin: 0 0 0.75rem;
}

.testimonial footer { display: flex; flex-direction: column; gap: 0.125rem; }
.testimonial strong { color: var(--gold); }
.testimonial span { color: var(--gold-soft); font-size: 0.8125rem; }

/* Social */
.social {
  background: var(--ink);
  color: var(--cream);
}

.social h2 {
  font-family: var(--display);
  font-size: 2.5rem;
  text-transform: uppercase;
  margin: 0 0 1rem;
  color: var(--white);
  line-height: 1.05;
}

.social .section-kicker { color: var(--gold); }
.social .section-lead { color: var(--gold-soft); }

.social-grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.75rem;
}

.social-item a {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem 1.25rem;
  background: var(--ink-soft);
  border: 1px solid rgba(244, 197, 80, 0.2);
  border-radius: var(--radius);
  text-decoration: none;
  transition: background 120ms ease, transform 120ms ease;
}

.social-item a:hover { background: rgba(244, 197, 80, 0.12); transform: translateY(-1px); }

.social-item strong {
  font-family: var(--sans);
  color: var(--gold);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.875rem;
}

.social-item span {
  color: var(--gold-soft);
  font-size: 0.875rem;
}

.social-item--stat {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.25rem;
  padding: 1rem 1.25rem;
  background: var(--ink-soft);
  border: 1px solid var(--gold);
  border-radius: var(--radius);
}

.social-item--stat strong {
  font-family: var(--display);
  font-size: 2rem;
  color: var(--gold);
  line-height: 1;
  letter-spacing: 0;
}

.social-item--stat span {
  font-family: var(--sans);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.75rem;
  color: var(--gold-soft);
}

.social-meta {
  margin: 1.5rem 0 0;
  color: var(--gold-soft);
  font-size: 0.9375rem;
}

/* Gallery */
.gallery { background: var(--paper); }

.gallery h2 {
  font-family: var(--display);
  font-size: 2.5rem;
  text-transform: uppercase;
  margin: 0 0 1.5rem;
  line-height: 1.05;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.875rem;
}

.gallery-item {
  margin: 0;
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  background: var(--white);
}

.gallery-item img {
  width: 100%;
  height: 280px;
  object-fit: cover;
}

.gallery-item figcaption {
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  color: var(--muted);
}

/* Booking */
.booking { background: var(--cream); }

.booking-inner {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 2.5rem;
  align-items: start;
}

.booking h2 {
  font-family: var(--display);
  font-size: 2.5rem;
  text-transform: uppercase;
  margin: 0 0 1rem;
  line-height: 1.05;
}

.booking-copy p { margin: 0 0 1rem; color: var(--muted); }
.booking-copy a { color: var(--red); font-weight: 700; }

.booking-trust {
  list-style: disc;
  padding-left: 1.25rem;
  margin: 0;
  color: var(--ink);
  font-size: 0.9375rem;
}

.booking-trust li { margin-bottom: 0.5rem; }

.booking-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  background: var(--white);
  padding: 1.5rem;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.field--full { grid-column: 1 / -1; }

.field label {
  font-family: var(--sans);
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--ink);
}

.field input,
.field select,
.field textarea {
  font: inherit;
  padding: 0.625rem 0.75rem;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--paper);
  color: var(--ink);
  min-height: 2.75rem;
}

.field textarea { min-height: 6rem; resize: vertical; }

.booking-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.form-status {
  margin: 0;
  font-size: 0.9375rem;
  min-height: 1.5rem;
  color: var(--muted);
}

.form-status[data-state="error"] { color: var(--red); font-weight: 700; }

.form-status[data-state="success"] { color: #1a7d2c; font-weight: 700; }

/* Footer */
.site-footer {
  background: var(--ink);
  color: var(--cream);
}

.footer-inner {
  padding: 2.5rem 1.5rem;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1.5rem;
  align-items: start;
}

.footer-brand { display: flex; flex-direction: column; gap: 0.25rem; }

.footer-brand strong {
  font-family: var(--sans);
  font-size: 1.0625rem;
  color: var(--white);
}

.footer-brand span {
  font-size: 0.875rem;
  color: var(--gold-soft);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
  font-family: var(--sans);
}

.footer-links a {
  color: var(--gold);
  text-decoration: none;
  font-weight: 700;
  font-size: 0.9375rem;
}

.footer-links a:hover { text-decoration: underline; }

.footer-contact p { margin: 0 0 0.25rem; font-size: 0.9375rem; }

.footer-contact a { color: var(--gold); font-weight: 700; }

/* Responsive */
@media (max-width: 1000px) {
  .event-grid,
  .track-grid,
  .testimonial-grid,
  .gallery-grid,
  .social-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero-widgets {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero-photo-accent { display: none; }
}

@media (max-width: 760px) {
  .nav-links {
    position: fixed;
    inset: 0;
    display: none;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1.25rem;
    padding: 2rem;
    background: rgba(8, 7, 6, 0.97);
    color: var(--white);
    font-size: 1.25rem;
  }

  body.nav-open .nav-links { display: flex; }

  .nav-toggle { display: inline-grid; }

  .hero {
    min-height: 92svh;
    padding: 6rem 1rem 1.25rem;
  }

  .hero-content {
    margin-left: 0;
    padding-right: 0;
  }

  .hero-content h1 {
    font-size: 2.75rem;
  }

  .hero-tagline { font-size: 1.125rem; }

  .hero-widgets,
  .quick-lanes,
  .service-grid,
  .event-grid,
  .track-grid,
  .gallery-grid,
  .testimonial-grid,
  .social-grid,
  .about-proof,
  .footer-inner {
    grid-template-columns: 1fr;
  }

  .about-inner,
  .booking-inner {
    grid-template-columns: 1fr;
  }

  .booking-form { grid-template-columns: 1fr; }

  .section-inner { padding: 2.5rem 1rem; }

  .services h2,
  .events h2,
  .music h2,
  .about h2,
  .testimonials h2,
  .social h2,
  .gallery h2,
  .booking h2 {
    font-size: 2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Task 5: Add JavaScript interactions

**Files:**

- Create: `assets/js/site.js`

- [ ] **Step 1: Write `assets/js/site.js` in one pass**

Create `assets/js/site.js` with exactly this content:

```js
const navToggle = document.querySelector('[data-nav-toggle]');
const navMenu = document.querySelector('[data-nav-menu]');
const bookingForm = document.querySelector('[data-booking-form]');
const bookingStatus = document.querySelector('[data-booking-status]');

const BOOKING_INBOX = 'V.O.J@icloud.com';
const BOOKING_BACKUP_KEY = 'djlee:lastBooking';

function closeMenu() {
  if (!navToggle) return;
  navToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('nav-open');
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    document.body.classList.toggle('nav-open', !isOpen);
  });

  navMenu.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.closest('a')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

if (bookingForm && bookingStatus) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const fields = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      eventType: String(formData.get('eventType') || '').trim(),
      eventDate: String(formData.get('eventDate') || '').trim(),
      eventTime: String(formData.get('eventTime') || '').trim(),
      location: String(formData.get('location') || '').trim(),
      message: String(formData.get('message') || '').trim(),
    };

    const requiredKeys = ['name', 'email', 'phone', 'eventType', 'eventDate', 'eventTime', 'location'];
    if (requiredKeys.some((key) => !fields[key])) {
      bookingStatus.textContent = 'Please complete your name, email, phone, event type, event date, event time, and location.';
      bookingStatus.dataset.state = 'error';
      return;
    }

    try {
      localStorage.setItem(BOOKING_BACKUP_KEY, JSON.stringify({ ...fields, savedAt: new Date().toISOString() }));
    } catch (storageError) {
      // localStorage may be unavailable (private mode, quota). Continue regardless — mailto is the primary handoff.
    }

    const subject = `Booking request: ${fields.eventType} on ${fields.eventDate}`;
    const bodyLines = [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone}`,
      `Event type: ${fields.eventType}`,
      `Event date: ${fields.eventDate}`,
      `Event time: ${fields.eventTime}`,
      `Location: ${fields.location}`,
    ];
    if (fields.message) {
      bodyLines.push('', 'Message:', fields.message);
    }
    bodyLines.push('', '— Sent from thevoicesofjudah.com booking form');

    const mailtoUrl = `mailto:${BOOKING_INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    bookingStatus.textContent = `Got it! Your email client is opening with the booking details addressed to ${BOOKING_INBOX}. Send the email to finalize your request. If nothing opens, please email ${BOOKING_INBOX} directly.`;
    bookingStatus.dataset.state = 'success';

    window.location.href = mailtoUrl;
  });
}
```

## Task 6: Run static validation

**Files:**

- Test: `scripts/check-site.mjs`

- [ ] **Step 1: Run the site contract check**

Run:

```bash
node scripts/check-site.mjs
```

Expected:

```text
PASS: static site contract satisfied
```

- [ ] **Step 2: Fix failures by editing the named file**

If the script reports a missing file, create that exact file from the source asset mapping (Task 1) or the file contents (Tasks 3–5).

If the script reports missing HTML text, find the missing string in `WEBSITE_CONTENT.md` or this plan and add it to the exact section called out in the Section Inventory.

If the script reports forbidden CSS, replace the flagged pattern in `assets/css/styles.css`. The most common cause is using `vw` inside a `font-size` declaration — switch to `rem` or `clamp(rem, …, rem)` instead.

Run the script again after each fix. Do not move on until it prints `PASS`.

## Task 7: Browser review and handoff

**Files:**

- Verify: `index.html`

- [ ] **Step 1: Open the static file in a browser**

Open the absolute file path:

```text
/home/dev/dj-judas-v2/index.html
```

If the Playwright MCP server is available, use:

```text
mcp__plugin_playwright_playwright__browser_navigate to file:///home/dev/dj-judas-v2/index.html
mcp__plugin_playwright_playwright__browser_resize 1280 800
mcp__plugin_playwright_playwright__browser_take_screenshot
```

Expected at desktop width (1280×800):

- Hero shows the real ministry photo with dark/red shade overlay.
- Brand name H1 is visible in the first viewport.
- Tagline "Bring this worship into the room." is visible directly under the H1.
- Start Booking, See Events, and Stream Music are visible in the first viewport.
- All four hero mini-panels (Quick Booking, Next Event, Latest Release, Social) are visible at the bottom of the hero or immediately on first scroll.
- Quick-lanes band is visible immediately below the hero.
- No hero text is inside a card.

- [ ] **Step 2: Check mobile layout**

Resize the viewport to 390×844 (iPhone 14 size):

```text
mcp__plugin_playwright_playwright__browser_resize 390 844
mcp__plugin_playwright_playwright__browser_take_screenshot
```

Expected:

- Text does not overlap.
- Buttons wrap cleanly without cutting off labels.
- The hamburger menu opens and closes (tap the toggle, verify aria-expanded and that links are visible; tap a link, verify the menu closes).
- Quick Booking and Next Event panels are visible at the bottom of the hero or with one small scroll.
- Booking form fields are full-width and labels are above inputs.
- Gallery images do not appear before booking is reachable in the page flow.

- [ ] **Step 3: Verify the booking form**

In the browser, scroll to the booking section and submit the form with an empty Name field.

Expected: Status message reads "Please complete your name, email, phone, event type, event date, event time, and location." in red.

Fill all seven required fields (name, email, phone, event type, event date, event time, location) and submit.

Expected:
- Status message starts with "Got it! Your email client is opening with the booking details addressed to V.O.J@icloud.com." in green.
- The browser triggers a `mailto:V.O.J@icloud.com` navigation with a `subject` of "Booking request: <event type> on <event date>" and a body containing each field on its own line.
- A backup of the submission is written to `localStorage` under the key `djlee:lastBooking` (verify with `localStorage.getItem('djlee:lastBooking')` in DevTools — should return the JSON serialization of the submitted fields plus a `savedAt` ISO timestamp).
- The form is *not* reset; the user can resend or copy details if their email client failed to open.

Notes:
- The mailto navigation may pop a "choose application" dialog or fail silently in headless browsers without a configured email client. The status-message + localStorage signals are the reliable verification surfaces.
- If the browser blocks the navigation (some headless contexts do), the status message and localStorage entry are still set, which is the expected fallback behavior.

- [ ] **Step 4: Provide the final handoff**

Report exactly:

```text
Implemented static website at /home/dev/dj-judas-v2/index.html.
Open it directly in a browser via file:///home/dev/dj-judas-v2/index.html.
Validation command: node scripts/check-site.mjs
```

## Self-Review Notes

- **Event staleness:** All three events are dated in the past relative to today (2026-05-25). The plan renders them as "Past performances" with the hero Next Event panel using the spec's "No upcoming events yet" fallback (spec:204). The validator enforces both the fallback copy and the three event titles, locking in the archive framing.
- **Event card completeness (spec:191):** Each event card carries title, summary, date and time, venue, city/state, price, tags, FAQ teaser, ticket link, and RSVP link. The ticket and RSVP links are labeled "Ticket page (archived)" and "RSVP (archived)" because the events are past, but the spec-required link types are present, and the URL substrings `tickets.djleevoices.com` and `form.djleevoices.com` are validator-required to prevent regression.
- **Hero collage (spec:70):** The hero uses a full-bleed dominant ministry photo plus two collage accent photos (worship moment, DJ Lee portrait) absolutely positioned in the upper-right area with subtle rotation and gold border. Mobile and tablet (`max-width: 1000px`) hide the accents to avoid widget overlap. The accents are decorative (`alt=""`, `aria-hidden="true"`); the dominant `.hero-photo` carries the descriptive alt text.
- **Booking form completeness (spec:165):** All seven spec-required fields (name, email, phone, event type, event date, event time, location) carry the `required` attribute. JS validation rejects submission unless all seven are filled. Message remains optional.
- **Booking form handoff (static-site constraint):** On valid submission the JS (a) writes a JSON backup of the submission to `localStorage` under `djlee:lastBooking` so nothing is lost if the email handoff fails, (b) builds a `mailto:V.O.J@icloud.com` URL with `subject` "Booking request: <event type> on <event date>" and a body containing each field on its own line, and (c) navigates to that mailto URL via `window.location.href`. The status message ("Got it! Your email client is opening with the booking details…") explicitly does not claim the email was *sent* — it claims the email *client* opened, which is the truth for a static-site mailto handoff. The fallback email is restated in-message so users without an email client can still complete the request manually. The form is intentionally not reset after submission so users can copy or resend if needed.
- **Total Streams stat (spec:228):** The social section now contains a Total Streams stat card (`~15,000` from WEBSITE_CONTENT.md:391) styled distinctly from the platform cards via `.social-item--stat`. SoundCloud was moved out of social into the music module's CTA only, eliminating the cross-section duplicate the reviewer flagged.
- **Image dimensions (CLS):** All `width`/`height` attributes in the HTML now match the source files measured via `file(1)` (recorded in the Source Asset Mapping table). About-portrait was the highest-risk case — its CSS uses `height: auto`, so the browser uses the intrinsic ratio for layout; matching the file (640×639) prevents the layout shift the reviewer flagged. For images whose CSS forces a fixed height (gallery items, event poster), correct attrs are documentation and a safety net rather than a hard layout-shift fix.
- **Spec headline preserved:** Hero H1 is the brand name (per the H1 rule at spec:314). The spec's "Bring this worship into the room." line appears as `.hero-tagline` directly under the H1 and is validator-required.
- **Social section anchor:** `<section id="social">` now exists between testimonials and gallery, satisfying the four hero/quick-lane `#social` links and the spec's social/community section (spec:222).
- **Form hooks:** `data-booking-form` and `data-booking-status` appear in the HTML (Task 3) and the validator (Task 2), so the JS bindings in Task 5 cannot silently no-op.
- **Music links:** Track cards use web URLs (`https://open.spotify.com/track/<id>`) converted from the URI form in `WEBSITE_CONTENT.md`. The validator's `forbiddenHtml` includes `spotify:track:` to catch any accidental literal URI.
- **Forbidden CSS:** The forbidden-pattern check is regex-based (`/font-size:[^;]*\bvw\b/`) so legitimate `100vw` and percentage-clamp usage in widths is allowed.
- **Gallery curation:** Gallery contains five non-duplicate images sourced from `choir-direction`, `gallery-fellowship`, `community-group`, `gallery-stage`, and `gallery-workshop`. None of these are reused as hero / about / event / hero-accent imagery, satisfying both the spec's no-duplicate-gallery-images acceptance criterion (spec:363) and this plan's own Section Inventory promise. The new `gallery-fellowship.jpg` (2048×2048) sourced from `488c373d-…` replaces the previous worship-moment overlap with the hero collage accent.
- **Contact:** Nav includes a Contact link pointing to `#booking` (the primary contact path), and the footer repeats the booking email.
- **Section H2s:** Every section with `aria-labelledby` has the matching `<h2 id="…-title">` heading, and the validator enforces this with per-section regex checks.
- **Reduced motion:** `prefers-reduced-motion` block neutralizes transitions, animations, and smooth scroll. `body.nav-open` overflow lock and the mobile-menu fixed positioning match between CSS and JS. The mobile nav-toggle carries `position: relative; z-index: 2` so it remains tappable when the fullscreen menu overlay is open.
