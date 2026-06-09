# Feature: "Hold to God's Unchanging Hand" New Release

Date: 2026-05-25

## Status

Approved design, awaiting implementation plan.

## Goal

Feature the artist's new single, "Hold to God's Unchanging Hand" (released April 30, 2026), on the marketing site at two prominence levels: a dedicated promotional band above the music section, and as the new lead card inside the music section.

## Verified Release Metadata

- **Title:** Hold to God's Unchanging Hand
- **Artist credit (site form):** DJ Lee & Voices of Judah (Apple Music canonical: "DJ Lee and Voices of Judah"; the site uses the ampersand form already established by the contract test)
- **Release date:** April 30, 2026
- **Apple Music URL:** `https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895`
- **Pandora URL (verified, not used at launch):** `https://www.pandora.com/AL:65093028`
- **Cover art source:** Apple Music CDN (`https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8e/51/d5/8e51d500-196d-c95e-0c0b-ab449529c236/823000319329.png/1024x1024bb.jpg`) — clean 1024×1024, no flyer overlay
- **Promotional flyer:** `newsong.jpeg` at the repo root (1080×1080), supplied by the user

Per song.link cross-reference on 2026-05-25, only Apple Music and Pandora carry the release. Spotify, YouTube, Amazon Music, and TIDAL are advertised on the flyer but not yet propagated to public indexes.

## Page-Level Changes

Insert a new `<section class="release-band" id="new-release">` between the existing `#events` and `#music` sections. Section order becomes:

```
hero → quick-lanes → services → events → release-band (NEW) → music → about → testimonials → social → gallery → booking
```

The release band is not added to the nav. It is discoverable via scroll and via the `#new-release` anchor (linkable from social posts or future hero CTAs).

## Release Band Design

### Layout

- Desktop (≥761px): two-column grid inside `.section-inner`. Left column holds the flyer image at ~520px max-width; right column holds the textual copy and CTA.
- Mobile (≤760px): single column, flyer first, copy below. Flyer uses 100vw with side padding consistent with adjacent sections.
- Background: `--ink` (matches surrounding sections — no new color tokens).

### Markup outline

```html
<section class="release-band" id="new-release" aria-labelledby="new-release-title">
  <div class="section-inner release-band__inner">
    <a class="release-band__art" href="https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895">
      <img src="assets/media/hold-to-gods-unchanging-hand-promo.jpg"
           srcset="assets/media/hold-to-gods-unchanging-hand-promo-640.jpg 640w,
                   assets/media/hold-to-gods-unchanging-hand-promo.jpg 1080w"
           sizes="(max-width: 760px) 100vw, 520px"
           alt="Promotional art for Hold to God's Unchanging Hand by DJ Lee & Voices of Judah, released April 30, 2026"
           width="1080" height="1080"
           loading="lazy" decoding="async">
    </a>
    <div class="release-band__copy">
      <p class="section-kicker">New release</p>
      <h2 id="new-release-title">Hold to God&#39;s Unchanging Hand</h2>
      <p class="release-band__meta">DJ Lee &amp; Voices of Judah · Out April 30, 2026</p>
      <p class="release-band__cta">
        <a aria-label="Stream Hold to God's Unchanging Hand on Apple Music"
           href="https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895">
          <img class="brand-icon" src="assets/icons/brands/apple-music.svg" alt="" aria-hidden="true">
          Apple Music
        </a>
      </p>
      <p class="release-band__note">More platforms rolling out — check back soon.</p>
    </div>
  </div>
</section>
```

### Accessibility notes

- All flyer text content is duplicated in real HTML below the image (title, artist, release date) so screen readers and search crawlers do not depend on the rasterized text.
- `alt` text on the flyer describes its content and purpose.
- The Apple Music CTA uses an icon + text label "Apple Music" rather than "Listen on Apple Music" to avoid the existing contract-test forbidden pattern (`>Listen on Apple Music</a>`) while staying readable.

## Music Section Changes

### Card order (final)

1. **Hold to God's Unchanging Hand** — 2026, DJ Lee & Voices of Judah, badge "Latest release", **square album cover** thumbnail, Apple Music icon only in `track-card__links`. This is the new `track-card--latest`.
2. **Trust in God** — 2025, DJ Lee. Demoted from latest: drop the `--latest` modifier and the "Latest release" badge. Spotify + Apple Music icons preserved as currently shipped.
3. **I Love to Praise Him** — 2022, DJ Lee & Voices of Judah. Unchanged.

### Card removed

**Starting Point** (2020) card is removed entirely. This is the deliberate consequence of preserving the existing 3-card cap.

### New card markup outline

```html
<article class="track-card track-card--latest">
  <a class="track-card__media" href="https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895"
     aria-label="Listen to Hold to God's Unchanging Hand on Apple Music">
    <img src="assets/media/hold-to-gods-unchanging-hand-cover.jpg"
         srcset="assets/media/hold-to-gods-unchanging-hand-cover-480.jpg 480w,
                 assets/media/hold-to-gods-unchanging-hand-cover.jpg 1024w"
         sizes="(max-width: 760px) 100vw, 33vw"
         alt="" width="1024" height="1024"
         loading="lazy" decoding="async">
    <span class="play-mark" aria-hidden="true"></span>
  </a>
  <p class="track-card__year">2026</p>
  <h3>Hold to God&#39;s Unchanging Hand</h3>
  <p class="track-card__artist">DJ Lee &amp; Voices of Judah</p>
  <p class="track-card__badge">Latest release</p>
  <ul class="track-card__links" aria-label="Streaming platforms">
    <li><a aria-label="Listen to Hold to God's Unchanging Hand on Apple Music"
           href="https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895">
        <img class="brand-icon" src="assets/icons/brands/apple-music.svg" alt="" aria-hidden="true">
      </a></li>
  </ul>
</article>
```

The square album cover on the lead card is a deliberate visual departure from the landscape stage photos used on the other two cards — it reinforces the "Latest release" badge by visually mimicking an actual album cover in a streaming UI.

## Media Assets

All four new files live under `public/assets/media/`.

| File | Source | Dimensions |
|---|---|---|
| `hold-to-gods-unchanging-hand-promo.jpg` | `newsong.jpeg` (re-saved, JPEG quality ~85) | 1080×1080 |
| `hold-to-gods-unchanging-hand-promo-640.jpg` | Downscaled from above | 640×640 |
| `hold-to-gods-unchanging-hand-cover.jpg` | Apple Music CDN at `1024x1024bb.jpg` | 1024×1024 |
| `hold-to-gods-unchanging-hand-cover-480.jpg` | Downscaled from above | 480×480 |

After the new media files are in `public/assets/media/`, the source `newsong.jpeg` at the repo root is deleted — it's outside the deployed `public/` tree, so it would not be served regardless, and its job is done once the optimized variants are in place.

## CSS Additions

Add a `.release-band` block to `public/assets/css/styles.css` covering:

- `.release-band` — section background (`--ink`), vertical padding consistent with other sections, `scroll-margin-top: 88px` (inherited from the existing global `section` rule, no override needed).
- `.release-band__inner` — desktop two-column grid (`grid-template-columns: minmax(0, 520px) 1fr`), gap consistent with other sections, mobile single-column at the 760px breakpoint.
- `.release-band__art` — block link wrapper, image fills container, subtle hover state matching the existing `track-card__media` interaction.
- `.release-band__copy` — text container, kicker / h2 / meta / cta / note stacking with the section's existing spacing scale.
- `.release-band__meta` — sans family, muted color consistent with other meta labels.
- `.release-band__cta a` — same icon-link styling as `.music-platforms a` and `.track-card__links a` (no new button system).
- `.release-band__note` — small, muted, no decorative icons.

No new custom properties. No new color tokens.

## Contract Test (`scripts/check-site.mjs`) Changes

### `requiredFiles` — add (each prefixed with `public/` per existing pattern)

- `assets/media/hold-to-gods-unchanging-hand-promo.jpg`
- `assets/media/hold-to-gods-unchanging-hand-promo-640.jpg`
- `assets/media/hold-to-gods-unchanging-hand-cover.jpg`
- `assets/media/hold-to-gods-unchanging-hand-cover-480.jpg`

The existing minimum-size rule (`-480.*` and `-640.*` qualify under the 20KB tier; only `-320.*` gets the 5KB tier) applies as written and needs no change.

### `requiredHtml` — add

- `Hold to God&#39;s Unchanging Hand`
- `https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895`
- `id="new-release"`
- `class="release-band"`
- `New release`
- `Out April 30, 2026`

### `requiredHtml` — remove

- `Starting Point`

### Structural invariants — add

- The release band must appear before the music section: `html.indexOf('class="release-band"') < html.indexOf('id="music"')`.
- The release band must contain exactly one `<h2 id="new-release-title">`.
- The promo image must use `loading="lazy"` and `decoding="async"` (it's below the fold).

### Forbidden HTML — no additions needed

The existing `'>Listen on Spotify</a>'` and `'>Listen on Apple Music</a>'` forbidden patterns are preserved; the new band's CTA uses the label `Apple Music` (not `Listen on Apple Music`), and the music card uses icon-only links matching the established pattern.

## Out of Scope

The following are flagged here but explicitly not part of this feature:

- Updating `linktr.ee/VoicesOfJudah` — the Linktree's most recent music link is "Starting Point" (2020), making it stale across all the artist's 2025 and 2026 releases. This is a marketing-ops task, not a website task.
- Adding `@dj_voj` (ministry Instagram) to the site's social section — the site currently only links `@iam_djlee` (personal).
- Backfilling Spotify, YouTube, Amazon Music, and TIDAL URLs once they propagate. The markup is structured so each new platform is a paste-in-five-lines extension to both the band's CTA list and the new card's `track-card__links` list.
- Adding the release to the nav. The band is anchor-linkable but not nav-visible.

## Validation

- `node scripts/check-site.mjs` must report `PASS: static site contract satisfied` after implementation, including the new file, copy, and structural rules above.
- Manual browser check at `python3 -m http.server 8080 -d public`:
  - Band renders correctly desktop and mobile.
  - Apple Music link opens to the verified album page.
  - Music card order reflects the new card → Trust in God → I Love to Praise Him.
  - `#new-release` anchor scrolls into view correctly (88px scroll-margin honored).
- After verification, redeploy via `npx wrangler deploy`.
