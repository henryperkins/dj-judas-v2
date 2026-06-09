# "Hold to God's Unchanging Hand" New Release Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the artist's new single, "Hold to God's Unchanging Hand", to the site at two prominence levels — a dedicated promotional band above `#music`, and as the new lead `track-card--latest` inside `#music` — without breaking the existing static-contract test.

**Architecture:** Static site change only. Four new image assets generated from `newsong.jpeg` and the Apple Music cover-art CDN. `WEBSITE_CONTENT.md` is updated first so the canonical content source reflects the new release. One new `<section class="release-band">` in `public/index.html`. One existing music card replaced and one removed. New CSS rules for `.release-band` plus a `.track-card__media--cover` modifier to allow the square album cover. Contract test in `scripts/check-site.mjs` updated to express the new invariants (new required files, new required HTML strings, new structural rules, new latest-card URL, 5 icon-only platform links) and forbid the obsolete *Starting Point* card.

**Tech Stack:** Plain HTML/CSS, vanilla JS. ffmpeg for image resizing (already on system at `/usr/bin/ffmpeg`). curl for downloading the cover art from Apple's CDN. Node ≥18 for running the contract test.

**Spec:** `docs/superpowers/specs/2026-05-25-new-single-feature-design.md`

---

## File Structure

**Files to create:**
- `public/assets/media/hold-to-gods-unchanging-hand-promo.jpg` — 1080×1080, optimized re-save of `newsong.jpeg`
- `public/assets/media/hold-to-gods-unchanging-hand-promo-640.jpg` — 640×640 responsive variant
- `public/assets/media/hold-to-gods-unchanging-hand-cover.jpg` — 1024×1024 clean album cover from Apple CDN
- `public/assets/media/hold-to-gods-unchanging-hand-cover-480.jpg` — 480×480 responsive variant

**Files to modify:**
- `WEBSITE_CONTENT.md` — update canonical music facts, latest-release copy, and catalog row for the new single
- `scripts/check-site.mjs` — extend `requiredFiles`, `requiredHtml`, `forbiddenHtml`, structural invariants; remove `'Starting Point'` from `requiredHtml`; update the old hard-coded latest-card and platform-link-count assumptions
- `public/index.html` — insert `<section class="release-band">` between `#events` and `#music`; replace lead card in `.track-grid` with the new release; drop the *Starting Point* card; demote *Trust in God* from `track-card--latest`
- `public/assets/css/styles.css` — add `.release-band` ruleset, `.track-card__media--cover` modifier, and mobile breakpoint adjustments

**Files to delete:**
- `newsong.jpeg` at repo root — superseded by the optimized variants inside `public/assets/media/`

---

## Implementation discipline

This project's contract test (`scripts/check-site.mjs`) is the test harness. There is no other test suite. The TDD analogue for this project is:

1. Express the new contract first (update `check-site.mjs`)
2. Run it, observe expected failures
3. Make changes to satisfy each failure
4. Run again, observe PASS

Each task below ends with running the contract test and noting what state it should be in.

---

## Task 1: Generate the four new media assets

**Files:**
- Create: `public/assets/media/hold-to-gods-unchanging-hand-promo.jpg`
- Create: `public/assets/media/hold-to-gods-unchanging-hand-promo-640.jpg`
- Create: `public/assets/media/hold-to-gods-unchanging-hand-cover.jpg`
- Create: `public/assets/media/hold-to-gods-unchanging-hand-cover-480.jpg`

- [ ] **Step 1: Generate the optimized 1080×1080 promo from `newsong.jpeg`**

The source is 1254×1254 / 345 KB. We re-save at 1080×1080 with JPEG quality 2 (high-quality, ffmpeg's `-q:v` is inverse: lower = better):

```bash
ffmpeg -y -i newsong.jpeg -vf scale=1080:1080 -q:v 2 \
  public/assets/media/hold-to-gods-unchanging-hand-promo.jpg
```

- [ ] **Step 2: Generate the 640×640 promo variant**

```bash
ffmpeg -y -i newsong.jpeg -vf scale=640:640 -q:v 2 \
  public/assets/media/hold-to-gods-unchanging-hand-promo-640.jpg
```

- [ ] **Step 3: Download the 1024×1024 cover art directly from Apple's CDN**

The cover art base URL was identified via song.link on the spec date. The path-segment `/1024x1024bb.jpg` is Apple's image-proxy convention for the requested size:

```bash
curl -sL -o public/assets/media/hold-to-gods-unchanging-hand-cover.jpg \
  "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8e/51/d5/8e51d500-196d-c95e-0c0b-ab449529c236/823000319329.png/1024x1024bb.jpg"
```

- [ ] **Step 4: Download the 480×480 cover variant from Apple's CDN**

```bash
curl -sL -o public/assets/media/hold-to-gods-unchanging-hand-cover-480.jpg \
  "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8e/51/d5/8e51d500-196d-c95e-0c0b-ab449529c236/823000319329.png/480x480bb.jpg"
```

- [ ] **Step 5: Verify all four files exist and meet the contract test's minimum-size tiers**

The contract test enforces ≥20 KB for non-`-320.*` files. Check:

```bash
ls -la public/assets/media/hold-to-gods-unchanging-hand-* | awk '{print $5, $9}'
```

Expected: four lines, each with byte count ≥ 20,000.

- [ ] **Step 6: Delete the root-level `newsong.jpeg`**

It's been superseded by the optimized variants and sits outside the deployed `public/` tree (so it never deployed anyway — it's just clutter):

```bash
rm newsong.jpeg
```

- [ ] **Step 7: Run the contract test — expect PASS still**

```bash
node scripts/check-site.mjs
```

Expected: `PASS: static site contract satisfied`. The contract has not yet been extended to require the new files, so it still passes against the unchanged HTML.

- [ ] **Step 8: Record changed files**

This checkout is not currently a Git repository. Do not run local `git add`, `git rm`, or `git commit` commands here. The file changes from this task are:

```text
created public/assets/media/hold-to-gods-unchanging-hand-promo.jpg
created public/assets/media/hold-to-gods-unchanging-hand-promo-640.jpg
created public/assets/media/hold-to-gods-unchanging-hand-cover.jpg
created public/assets/media/hold-to-gods-unchanging-hand-cover-480.jpg
deleted newsong.jpeg
```

---

## Task 2: Update the canonical content source and contract test

**Files:**
- Modify: `WEBSITE_CONTENT.md`
- Modify: `scripts/check-site.mjs`

- [ ] **Step 1: Update `WEBSITE_CONTENT.md` with the new release facts**

Edit `WEBSITE_CONTENT.md` so the canonical content source matches the new public site state.

In the "Brand facts and proof points" list, replace:

```markdown
- 3 singles released in the current catalog.
- Latest release currently points to January 2025.
```

with:

```markdown
- 4 singles released in the current catalog.
- Latest release is "Hold to God's Unchanging Hand," released April 30, 2026.
```

In the `## Music` catalog table, add the new single as the newest row after the table header and before `I Love to Praise Him`:

```markdown
| Hold to God's Unchanging Hand | DJ Lee & Voices of Judah | 2026-04-30 |  | https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895 |
```

Leave the Spotify cell empty for now because the spec verified Apple Music and Pandora only at launch; Spotify is out of scope until it publicly propagates.

- [ ] **Step 2: Add the new files to `requiredFiles`**

Edit `scripts/check-site.mjs`. In the `requiredFiles` array (the one mapped over with `${PUBLIC_DIR}/${path}` at the bottom), insert four new entries before the closing `]`. The exact insertion target is the line `'assets/media/gallery-fellowship.jpg',` near line 28:

```js
  'assets/media/gallery-fellowship-640.jpg',
  'assets/media/gallery-fellowship.jpg',
  'assets/media/hold-to-gods-unchanging-hand-promo.jpg',
  'assets/media/hold-to-gods-unchanging-hand-promo-640.jpg',
  'assets/media/hold-to-gods-unchanging-hand-cover.jpg',
  'assets/media/hold-to-gods-unchanging-hand-cover-480.jpg',
].map((path) => `${PUBLIC_DIR}/${path}`);
```

- [ ] **Step 3: Add new required HTML substrings and forbid stale `Starting Point` HTML**

In the `requiredHtml` array, **delete** the line `'Starting Point',` and **add** these six entries (any position; idiomatic to keep them grouped near the existing music entries):

```js
  'Hold to God&#39;s Unchanging Hand',
  'https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895',
  'id="new-release"',
  'class="release-band"',
  'New release',
  'Out April 30, 2026',
```

Then add `Starting Point` to `forbiddenHtml` so the contract enforces the spec's "removed entirely" requirement:

```js
  'Starting Point',
```

- [ ] **Step 4: Add structural invariants and update stale music-card assumptions**

After the existing structural checks block (the cluster of `if (!/.../.test(html)) fail(...)` lines around line 160-178), add three new invariants. Insert the block immediately before the `const trackCards = html.match(...)` line near line 181:

```js
  const releaseBandIndex = html.indexOf('class="release-band"');
  const musicSectionIndex = html.indexOf('id="music"');
  if (releaseBandIndex === -1 || musicSectionIndex === -1 || releaseBandIndex > musicSectionIndex) {
    fail('release-band section must appear before the music section');
  }

  if (!/<h2\s+id="new-release-title"/.test(html)) fail('release-band section must include <h2 id="new-release-title">');
  if (!/<img[^>]*hold-to-gods-unchanging-hand-promo[^>]+loading="lazy"[^>]+decoding="async"/.test(html)) {
    fail('release-band promo image must be lazy-loaded');
  }
```

Also replace the existing hard-coded latest-media check:

```js
  if (!/<a class="track-card__media"[^>]+href="https:\/\/open\.spotify\.com\/track\/3xQZ7uX9vNngNXBgEQWVd7"/.test(html)) fail('latest music media must link to the track');
```

with the new latest-card invariant:

```js
  if (!/<a class="track-card__media track-card__media--cover"[^>]+href="https:\/\/music\.apple\.com\/us\/album\/hold-to-gods-unchanging-hand-single\/1893379895"/.test(html)) {
    fail('latest music media must link to Hold to God&#39;s Unchanging Hand on Apple Music');
  }
```

Finally, update the icon-only track link count from 6 to 5 because the new single has only one verified launch platform while Trust in God and I Love to Praise Him keep two each:

```js
  if (iconOnlyTrackLinks.length !== 5) {
    fail('icon-only track platform links must keep accessible aria-labels');
  }
```

- [ ] **Step 5: Run the contract test — expect MULTIPLE failures**

```bash
node scripts/check-site.mjs
```

Expected: Non-zero exit. Failure lines should include:
- `FAIL: index.html does not include Hold to God's Unchanging Hand` (or `&#39;`-encoded form)
- `FAIL: index.html does not include https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895`
- `FAIL: index.html does not include id="new-release"`
- `FAIL: index.html does not include class="release-band"`
- `FAIL: index.html does not include New release`
- `FAIL: index.html does not include Out April 30, 2026`
- `FAIL: release-band section must appear before the music section`
- `FAIL: release-band section must include <h2 id="new-release-title">`
- `FAIL: release-band promo image must be lazy-loaded`
- `FAIL: index.html contains forbidden text Starting Point`
- `FAIL: latest music media must link to Hold to God&#39;s Unchanging Hand on Apple Music`
- `FAIL: icon-only track platform links must keep accessible aria-labels`

(The stale music-card failures are intentional here: Task 4 clears them by replacing the latest card, demoting *Trust in God*, and removing *Starting Point*.)

- [ ] **Step 6: Record changed files**

This checkout is not currently a Git repository. Do not run local `git add` or `git commit` commands here. The file changes from this task are:

```text
modified WEBSITE_CONTENT.md
modified scripts/check-site.mjs
```

---

## Task 3: Add the release-band section to `public/index.html`

**Files:**
- Modify: `public/index.html` — insert new section between the `</section>` that closes events and the `<section class="music" id="music" ...>` opener

- [ ] **Step 1: Locate the insertion point**

Find the line `<section class="music" id="music" aria-labelledby="music-title">` (currently line 184). The new release-band section goes immediately before it. Use grep to confirm position:

```bash
grep -n '<section class="music"' public/index.html
```

Expected: one match.

- [ ] **Step 2: Insert the release-band section**

Use Edit to put the new section before the music opener. The `old_string` is the music opener line plus one line of leading whitespace to anchor uniquely; the `new_string` prepends the entire release-band markup.

`old_string`:
```html
      <section class="music" id="music" aria-labelledby="music-title">
```

`new_string`:
```html
      <section class="release-band" id="new-release" aria-labelledby="new-release-title">
        <div class="section-inner release-band__inner">
          <a class="release-band__art" href="https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895">
            <img src="assets/media/hold-to-gods-unchanging-hand-promo.jpg"
                 srcset="assets/media/hold-to-gods-unchanging-hand-promo-640.jpg 640w, assets/media/hold-to-gods-unchanging-hand-promo.jpg 1080w"
                 sizes="(max-width: 760px) 100vw, 520px"
                 alt="Promotional art for Hold to God&#39;s Unchanging Hand by DJ Lee &amp; Voices of Judah, released April 30, 2026"
                 width="1080" height="1080"
                 loading="lazy" decoding="async">
          </a>
          <div class="release-band__copy">
            <p class="section-kicker">New release</p>
            <h2 id="new-release-title">Hold to God&#39;s Unchanging Hand</h2>
            <p class="release-band__meta">DJ Lee &amp; Voices of Judah · Out April 30, 2026</p>
            <p class="release-band__cta">
              <a aria-label="Stream Hold to God&#39;s Unchanging Hand on Apple Music"
                 href="https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895">
                <img class="brand-icon" src="assets/icons/brands/apple-music.svg" alt="" aria-hidden="true">
                Apple Music
              </a>
            </p>
            <p class="release-band__note">More platforms rolling out — check back soon.</p>
          </div>
        </div>
      </section>

      <section class="music" id="music" aria-labelledby="music-title">
```

- [ ] **Step 3: Run the contract test — expect only music-card failures**

```bash
node scripts/check-site.mjs
```

Expected:

```text
FAIL: index.html contains forbidden text Starting Point
FAIL: latest music media must link to Hold to God&#39;s Unchanging Hand on Apple Music
FAIL: icon-only track platform links must keep accessible aria-labels
```

All release-band failures should be cleared — the new section satisfies the new required strings, the structural invariant (release-band before music), the h2-id check, and the lazy-load check. The remaining failures are expected because Task 4 has not updated the music section yet.

- [ ] **Step 4: Record changed files**

This checkout is not currently a Git repository. Do not run local `git add` or `git commit` commands here. The file changes from this task are:

```text
modified public/index.html
```

---

## Task 4: Update the music section cards

**Files:**
- Modify: `public/index.html` — replace lead card, drop *Starting Point*, demote *Trust in God*

- [ ] **Step 1: Replace the lead card (was Trust in God) with the new single**

Edit `public/index.html`. The `old_string` is the entire existing first card; the `new_string` is the new card.

`old_string`:
```html
            <article class="track-card track-card--latest">
              <a class="track-card__media" href="https://open.spotify.com/track/3xQZ7uX9vNngNXBgEQWVd7" aria-label="Listen to Trust in God on Spotify">
                <img src="assets/media/worship-moment.jpg" srcset="assets/media/worship-moment-480.jpg 480w, assets/media/worship-moment.jpg 960w" sizes="(max-width: 760px) 100vw, 33vw" alt="" width="960" height="640" loading="lazy" decoding="async">
                <span class="play-mark" aria-hidden="true"></span>
              </a>
              <p class="track-card__year">2025</p>
              <h3>Trust in God</h3>
              <p class="track-card__artist">DJ Lee</p>
              <p class="track-card__badge">Latest release</p>
              <ul class="track-card__links" aria-label="Streaming platforms">
                <li><a aria-label="Listen to Trust in God on Spotify" href="https://open.spotify.com/track/3xQZ7uX9vNngNXBgEQWVd7"><img class="brand-icon" src="assets/icons/brands/spotify.svg" alt="" aria-hidden="true"></a></li>
                <li><a aria-label="Listen to Trust in God on Apple Music" href="https://music.apple.com/us/album/trust-in-god-single/1815332243"><img class="brand-icon" src="assets/icons/brands/apple-music.svg" alt="" aria-hidden="true"></a></li>
              </ul>
            </article>
```

`new_string`:
```html
            <article class="track-card track-card--latest">
              <a class="track-card__media track-card__media--cover" href="https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895" aria-label="Listen to Hold to God&#39;s Unchanging Hand on Apple Music">
                <img src="assets/media/hold-to-gods-unchanging-hand-cover.jpg" srcset="assets/media/hold-to-gods-unchanging-hand-cover-480.jpg 480w, assets/media/hold-to-gods-unchanging-hand-cover.jpg 1024w" sizes="(max-width: 760px) 100vw, 33vw" alt="" width="1024" height="1024" loading="lazy" decoding="async">
                <span class="play-mark" aria-hidden="true"></span>
              </a>
              <p class="track-card__year">2026</p>
              <h3>Hold to God&#39;s Unchanging Hand</h3>
              <p class="track-card__artist">DJ Lee &amp; Voices of Judah</p>
              <p class="track-card__badge">Latest release</p>
              <ul class="track-card__links" aria-label="Streaming platforms">
                <li><a aria-label="Listen to Hold to God&#39;s Unchanging Hand on Apple Music" href="https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895"><img class="brand-icon" src="assets/icons/brands/apple-music.svg" alt="" aria-hidden="true"></a></li>
              </ul>
            </article>
            <article class="track-card">
              <a class="track-card__media" href="https://open.spotify.com/track/3xQZ7uX9vNngNXBgEQWVd7" aria-label="Listen to Trust in God on Spotify">
                <img src="assets/media/worship-moment.jpg" srcset="assets/media/worship-moment-480.jpg 480w, assets/media/worship-moment.jpg 960w" sizes="(max-width: 760px) 100vw, 33vw" alt="" width="960" height="640" loading="lazy" decoding="async">
                <span class="play-mark" aria-hidden="true"></span>
              </a>
              <p class="track-card__year">2025</p>
              <h3>Trust in God</h3>
              <p class="track-card__artist">DJ Lee</p>
              <ul class="track-card__links" aria-label="Streaming platforms">
                <li><a aria-label="Listen to Trust in God on Spotify" href="https://open.spotify.com/track/3xQZ7uX9vNngNXBgEQWVd7"><img class="brand-icon" src="assets/icons/brands/spotify.svg" alt="" aria-hidden="true"></a></li>
                <li><a aria-label="Listen to Trust in God on Apple Music" href="https://music.apple.com/us/album/trust-in-god-single/1815332243"><img class="brand-icon" src="assets/icons/brands/apple-music.svg" alt="" aria-hidden="true"></a></li>
              </ul>
            </article>
```

This single Edit performs two changes at once: replaces the old lead card with the new single's card AND adds the demoted *Trust in God* card right after it (without the `--latest` modifier and without the "Latest release" badge). After the Edit, the file temporarily has 4 cards in the grid (new + Trust in God + I Love + Starting Point).

- [ ] **Step 2: Run the contract test — expect ONE failure**

```bash
node scripts/check-site.mjs
```

Expected:
```
FAIL: each music track card must include a linked thumbnail media block
FAIL: index.html contains forbidden text Starting Point
FAIL: icon-only track platform links must keep accessible aria-labels
```

This is because there are now 4 cards, *Starting Point* is still present, and the temporary icon-link count is 7 while the final contract requires 5. The next step fixes all three conditions.

- [ ] **Step 3: Remove the *Starting Point* card**

Edit `public/index.html`. The `old_string` removes the *Starting Point* `<article>` entirely along with its trailing newline.

`old_string`:
```html
            <article class="track-card">
              <a class="track-card__media" href="https://open.spotify.com/track/4vlipJtap5vgkfhuYXHTzA" aria-label="Listen to Starting Point on Spotify">
                <img src="assets/media/dj-lee-portrait.jpg" srcset="assets/media/dj-lee-portrait-320.jpg 320w, assets/media/dj-lee-portrait.jpg 640w" sizes="(max-width: 760px) 100vw, 33vw" alt="" width="640" height="639" loading="lazy" decoding="async">
                <span class="play-mark" aria-hidden="true"></span>
              </a>
              <p class="track-card__year">2020</p>
              <h3>Starting Point</h3>
              <p class="track-card__artist">DJ Lee</p>
              <ul class="track-card__links" aria-label="Streaming platforms">
                <li><a aria-label="Listen to Starting Point on Spotify" href="https://open.spotify.com/track/4vlipJtap5vgkfhuYXHTzA"><img class="brand-icon" src="assets/icons/brands/spotify.svg" alt="" aria-hidden="true"></a></li>
                <li><a aria-label="Listen to Starting Point on Apple Music" href="https://music.apple.com/us/album/starting-point-single/1540816225"><img class="brand-icon" src="assets/icons/brands/apple-music.svg" alt="" aria-hidden="true"></a></li>
              </ul>
            </article>
          </div>
```

`new_string`:
```html
          </div>
```

- [ ] **Step 4: Run the contract test — expect PASS**

```bash
node scripts/check-site.mjs
```

Expected: `PASS: static site contract satisfied`

- [ ] **Step 5: Record changed files**

This checkout is not currently a Git repository. Do not run local `git add` or `git commit` commands here. The file changes from this task are:

```text
modified public/index.html
```

---

## Task 5: Add CSS for the release band and the square-cover modifier

**Files:**
- Modify: `public/assets/css/styles.css`

- [ ] **Step 1: Add the `.track-card__media--cover` modifier**

Find the `.track-card__media` rule (currently line 900). Insert the new modifier rule directly after the existing `.track-card__media img` block (currently ends at line 913). Use Edit:

`old_string`:
```css
.track-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

`new_string`:
```css
.track-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.track-card__media--cover {
  aspect-ratio: 1 / 1;
}

.track-card__media--cover img {
  object-fit: contain;
  background: var(--ink);
}
```

This makes the lead card's thumbnail square (matching the album cover's native aspect ratio) and prevents cropping of the title art at the top/bottom of the image. The other two cards retain the existing 4:3 landscape framing.

- [ ] **Step 2: Add the `.release-band` ruleset**

The new ruleset goes immediately after the `.music-more` rule's closing brace and immediately before the `/* About */` comment that begins the about-section block. The `/* About */` comment is a unique string in the file, so use it as the anchor.

Edit `public/assets/css/styles.css`:

`old_string`:
```css
.music-more {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-left: 0;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.22em;
}

/* About */
```

`new_string`:
```css
.music-more {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-left: 0;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.22em;
}

/* Release band — promotional band for the newest single, above #music */
.release-band {
  background: var(--ink);
  color: var(--cream);
}

.release-band__inner {
  display: grid;
  grid-template-columns: minmax(0, 520px) 1fr;
  gap: var(--space-8);
  align-items: center;
}

.release-band__art {
  display: block;
  border-radius: var(--radius);
  overflow: hidden;
  text-decoration: none;
  background: var(--ink-soft);
}

.release-band__art img {
  display: block;
  width: 100%;
  height: auto;
}

.release-band__copy .section-kicker {
  color: var(--gold);
}

.release-band__copy h2 {
  font-family: var(--display);
  font-size: var(--text-6xl);
  text-transform: uppercase;
  margin: 0 0 var(--space-4);
  color: var(--white);
  line-height: var(--leading-snug);
  text-wrap: balance;
}

.release-band__meta {
  font-family: var(--sans);
  color: var(--gold-soft);
  margin: 0 0 var(--space-5);
}

.release-band__cta {
  margin: 0 0 var(--space-3);
}

.release-band__cta a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 44px;
  padding: var(--space-2-5) var(--space-4);
  border: 1px solid var(--line-dark-strong);
  border-radius: var(--radius);
  color: var(--gold);
  font-family: var(--sans);
  font-weight: var(--weight-bold);
  text-decoration: none;
  background: rgba(244, 197, 80, 0.06);
  transition: background var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease);
}

.release-band__cta a:hover {
  background: rgba(244, 197, 80, 0.14);
  border-color: var(--gold);
}

.release-band__note {
  font-family: var(--sans);
  font-size: var(--text-sm);
  color: var(--gold-soft);
  margin: 0;
}

/* About */
```

- [ ] **Step 3: Add the mobile-breakpoint rule for the release band**

Inside the existing `@media (max-width: 760px)` block, add a stacked-column override for the release band immediately before the block's closing brace. The last rule in that block is the `.lane:has(.lane__icon)` selector, so use that plus its surrounding context as the unique anchor.

Edit `public/assets/css/styles.css`:

`old_string`:
```css
  .lane:has(.lane__icon) {
    padding-left: 2.75rem;
  }
}

@media (max-width: 760px) and (max-height: 640px) {
```

`new_string`:
```css
  .lane:has(.lane__icon) {
    padding-left: 2.75rem;
  }

  .release-band__inner {
    grid-template-columns: 1fr;
    gap: var(--space-6);
  }
}

@media (max-width: 760px) and (max-height: 640px) {
```

Two-space indent on the new rule because it's inside the `@media` block, matching the file's existing convention.

- [ ] **Step 4: Run the contract test — expect PASS**

```bash
node scripts/check-site.mjs
```

Expected: `PASS: static site contract satisfied`

The contract test does not validate CSS structurally beyond the existing forbidden patterns (e.g., no `vw` font sizing, no `9999px` radius). The new rules use none of those.

- [ ] **Step 5: Record changed files**

This checkout is not currently a Git repository. Do not run local `git add` or `git commit` commands here. The file changes from this task are:

```text
modified public/assets/css/styles.css
```

---

## Task 6: Visual verification in the browser

**Files:**
- None (browser test only)

- [ ] **Step 1: Start the local server**

```bash
python3 -m http.server 8765 -d public
```

Run this in the background. (Port 8080 is sometimes already in use on this host; 8765 was used in prior session and is generally free.)

- [ ] **Step 2: Visually verify each surface**

Open `http://localhost:8765/` in a browser and check:

- The release band appears between the events section and the music section, with the flyer image on the left (desktop) and copy on the right.
- The H2 reads "Hold to God's Unchanging Hand" with the correct curly-rendered apostrophe.
- The Apple Music CTA link goes to `https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895` (check via right-click → copy link).
- The music section's first card shows the album cover (not the worship-moment photo), has the "Latest release" badge, and shows year 2026.
- The second music card is *Trust in God* without a badge.
- The third music card is *I Love to Praise Him*.
- *Starting Point* no longer appears anywhere.

Then resize the window narrower than 760px (or use DevTools mobile emulation) and confirm:

- Release band stacks vertically (flyer on top, copy below).
- Music cards stack into a single column.
- The new card's square cover scales correctly without distortion.

- [ ] **Step 3: Verify the `#new-release` anchor scrolls correctly**

Navigate to `http://localhost:8765/#new-release` directly. The release band should scroll into view with the standard 88px top offset (inherited from the global `section { scroll-margin-top: 88px }` rule).

- [ ] **Step 4: Stop the local server**

If running in the background, terminate it via the TaskStop tool (the task id will have been returned when the server started).

- [ ] **Step 5: No commit needed**

Browser verification produces no file changes. Just confirm everything looks right before deploy.

---

## Task 7: Deploy to Cloudflare

**Files:**
- None (deploy step)

- [ ] **Step 1: Re-run the contract test as a final guard**

```bash
node scripts/check-site.mjs
```

Expected: `PASS: static site contract satisfied`

- [ ] **Step 2: Deploy**

```bash
npx wrangler deploy
```

Expected: success output ending with `Deployed djlee-voices-of-judah triggers` and the URL `https://djlee-voices-of-judah.lfd.workers.dev`. Cloudflare uploads only the changed files (the 4 new media assets, the modified index.html, the modified styles.css).

- [ ] **Step 3: Verify the live site**

```bash
curl -sI https://djlee-voices-of-judah.lfd.workers.dev/ | head -3
curl -s https://djlee-voices-of-judah.lfd.workers.dev/ | grep -c "Hold to God"
curl -sI https://djlee-voices-of-judah.lfd.workers.dev/assets/media/hold-to-gods-unchanging-hand-cover.jpg | head -3
```

Expected:
- Root returns `HTTP/2 200`.
- The title string appears in the served HTML at least once (likely 3+ times: in the release-band h2, in the music card h3, and in alt text).
- The cover image returns `HTTP/2 200` with `content-type: image/jpeg`.

No commit step — `wrangler deploy` itself does not change the repo.

---

## Self-Review Notes

Spec coverage check (run mentally against `docs/superpowers/specs/2026-05-25-new-single-feature-design.md`):

- §"Verified Release Metadata" → consumed by Task 1 (cover URL) and Task 3 (Apple Music URL). ✓
- §"Page-Level Changes" (section order) → Task 3 places the new section between `#events` and `#music`; Task 2 step 3 invariant enforces it. ✓
- §"Release Band Design" (markup outline) → Task 3 step 2 contains the exact markup. ✓
- §"Music Section Changes" (card order, demote, drop) → Task 4 steps 1 and 3. ✓
- §"Media Assets" (four files, dimensions, sources) → Task 1 steps 1-4. ✓
- §"CSS Additions" → Task 5 steps 1-3. ✓
- §"Contract Test Changes" → Task 2 steps 2-4. ✓
- Canonical content source freshness → Task 2 step 1 updates `WEBSITE_CONTENT.md` before public markup changes. ✓
- §"Out of Scope" → explicitly not addressed (as intended). ✓
- §"Validation" → Tasks 6 and 7. ✓

No placeholders, no TBDs, every code block has actual content, no "see Task N" cross-references that hide work.
