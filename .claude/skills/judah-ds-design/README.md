# Judah DS — DJ Lee & Voices of Judah Design System

Design system for **DJ Lee & Voices of Judah**, a high-energy gospel music ministry from Gary, Indiana. DJ Lee pairs a gospel DJ with a live vocal ensemble for worship services, weddings, revivals, and milestone events across Northwest Indiana and Chicagoland. Active since 2008; officially established as DJ Lee & Voices of Judah in 2012.

This is a **formalization** of the design language already shipping on `thevoicesofjudah.com`, not a from-scratch rebuild. Tokens, type, color, components, and copy patterns are all extracted from the live site's stylesheet and HTML.

## Sources

- `source/styles.css` — full production stylesheet (1500 lines). The source of truth.
- `source/index.html` — full production single-page site. Reference for component composition and copy voice.
- `assets/dj-lee-portrait.jpg` — provided portrait of DJ Lee, founder and ministry leader.
- Live site: <https://thevoicesofjudah.com>
- Booking email: V.O.J@icloud.com
- Instagram: <https://www.instagram.com/iam_djlee/>
- Facebook: <https://www.facebook.com/MidWestScreamers/>
- Spotify artist: <https://open.spotify.com/artist/5WICYLl8MXvOY2x3mkoSqK>
- Apple Music artist: <https://music.apple.com/us/artist/dj-lee/18270857>

## Stack & constraints

- Plain HTML/CSS/JS. No bundler, no framework, no Sass.
- Tokens ship as **CSS custom properties** on `:root` — never as JS objects or preprocessor variables.
- Single product (one-page marketing site). No multi-brand theming, no dark mode toggle (dark is a section treatment, not a global mode), no cross-platform tokens.
- BEM naming for component variants (`.button--primary`, `.event-card__poster`). Keep this.
- A11y floor: skip-link, `:focus-visible`, semantic landmarks, ARIA labels — already in place. Restyling must not strip them.

## Aesthetic intent

Warm **vintage gospel-poster** look. Impact display + Georgia serif + system-ui sans, on an ink / red / gold / cream palette. The brand reads as Northwest Indiana gospel ministry, not SaaS — keep the warmth, the cream paper, the wood-tone testimonial section, the all-caps display headlines. Do not normalize toward generic "clean modern."

## Index

| File / folder              | What it is                                                                 |
| -------------------------- | -------------------------------------------------------------------------- |
| `README.md`                | This file — context, content fundamentals, visual foundations, iconography. |
| `colors_and_type.css`      | Formalized tokens: colors, type, spacing, z-index, radii, shadows, motion.  |
| `SKILL.md`                 | Agent-skill entry point. Cross-compatible with Claude Code skills.          |
| `assets/`                  | Brand imagery (portrait, etc).                                              |
| `source/`                  | The original `styles.css` + `index.html` for reference.                     |
| `preview/`                 | Design-system preview cards (rendered in the Design System tab).            |
| `ui_kits/website/`         | Pixel-faithful recreation of the thevoicesofjudah.com one-page site.        |

## Content fundamentals

### Voice & tone

- **Warm, reverent, plainspoken.** The site speaks like a ministry leader, not a marketing agency. Sentences are short and declarative. No exclamation points outside of testimonials.
- **"We," not "I."** First-person plural is used throughout — "we'll get back within a day," "we deliver a worship experience." The personal "I" appears only in handles (`iam_djlee`).
- **Direct address to the booker.** "Bring this worship into the room." "Share a few details." "Prefer email?" The reader is a pastor, family member, or event coordinator considering a booking.

### Casing & punctuation

- **Headlines: ALL CAPS, Impact display.** Section H2s and the hero H1 are uppercased via CSS (`text-transform: uppercase`). The source text itself is mixed-case — don't shout in the markup.
- **Eyebrow kickers: ALL CAPS, sans, wide-tracked.** `Gospel Ministry • Active since 2008`, `What we bring`, `Stay connected`. Use `•` (middle dot) as a separator inside kickers and meta lines.
- **Body: sentence case, Georgia serif.** Title-case is reserved for proper nouns, event titles, song titles, and product/place names.
- **Em-dashes** for parenthetical asides and city-state lines (`Gary, IN — Worship Service`). Use `—`, not `--` or `-`.
- **Smart quotes** in testimonials: `"` `"` `'` `'`. The source spells them out as HTML entities (`&ldquo;`, `&rdquo;`).
- **No exclamation points in marketing copy.** Testimonials may use them; the brand's own voice does not.

### Examples of voice

> "Bring this worship into the room."
> *— hero tagline; the entire brand promise in six words.*

> "High-energy gospel DJ and vocal ensemble for worship services and milestone events across Northwest Indiana and Chicagoland."
> *— hero copy. Geographically specific. No hedging.*

> "No upcoming public events at the moment. Start a booking to put one on the calendar."
> *— empty-state copy. States the situation, then offers the action. No apologies.*

> "We usually respond within 24 hours."
> *— stated twice: in the trust list and as form reassurance. Repetition is the message.*

> "Anointed worship ministry for Sunday services, revivals, and special church events throughout Northwest Indiana."
> *— service-card body. "Anointed" is the gospel-vocabulary tell; commit to it, don't water it down.*

### Vocabulary the brand uses

- **Ministry** (not "act," not "group," not "performance"). The word does load-bearing work.
- **Anointed**, **worship**, **revival**, **homegoing**, **praise** — gospel vernacular. Don't substitute generic synonyms.
- **Voices of Judah**, **the ministry**, **DJ Lee & Voices of Judah** — the three ways to name the entity. Pick by length and context.
- Cities are always named: **Gary, IN**, **Hammond, IN**, **East Chicago, IN**, **Merrillville, IN**, **Chicago, IL**, **Atlanta, GA**, **Indianapolis, IN**. Geographic specificity is part of the brand.

### Emoji & icons in copy

- **No emoji.** Heroicons solid (MIT) cover the glyph role; never substitute emoji for them.
- **Body copy is glyph-light.** The middle dot (`•`) and em dash (`—`) appear in text. Lane `→` arrows and the play-mark triangle stay as CSS pseudo-content. UI icons (calendar, map-pin, envelope, etc.) live in markup as `<span class="icon icon--<name>" aria-hidden="true">` next to their text label — see the **Iconography** section below.

## Visual foundations

### Color

Four-color core palette plus near-black ink, cream paper, and wood tone for tertiary dark surfaces:

- **Ink** `#080706` — base dark. Used for the fixed header (with 0.9 alpha + backdrop blur), the music section, the social section, the footer.
- **Ink-soft** `#16110d` — card surface on dark sections. Slight warm shift from pure ink.
- **Wood** `#3c1d07` — testimonials section background. Reads as varnished wood, not brown.
- **Red** `#cf201b` — primary action, kicker accent, archive border, required-marker. The pulse color.
- **Red-deep** `#9b1310` — primary-button hover only.
- **Gold** `#f4c550` — highlights on dark, focus accent, latest-release border, play-mark fill, archive disclosure caret.
- **Gold-soft** `#f7dfb0` — secondary text on dark surfaces.
- **Cream** `#f5ead8` — `quick-lanes` strip background, events section, booking section. Header text on dark.
- **Paper** `#fffaf1` — page baseline. Off-white with a warm cast; never use `#fff` for page bg.
- **White** `#fff` — card fills on light sections, button text on red, headings on dark.

Rule of thumb: each section commits to either a **light treatment** (paper/cream bg, ink text, red accents) or a **dark treatment** (ink/wood bg, cream/gold text, gold accents). The page alternates between the two for rhythm.

### Type

Three families, each with one job:

- `--display` → **Impact** (with `Helvetica Neue Condensed`, `Arial Narrow` fallbacks). Used for hero H1, all section H2s, stat numbers. ALWAYS `text-transform: uppercase`. Tight tracking, line-height 1.0–1.05.
- `--serif` → **Georgia** (with `Times New Roman` fallback). The body face. Used for paragraphs, hero copy, testimonials, taglines. Line-height 1.5–1.6.
- `--sans` → **system-ui** stack. Used for UI chrome: buttons, kickers, labels, badges, navigation, form fields, tags, footer links. Often uppercased with wide tracking.

Why the substitution-proof stack: the system fonts ship everywhere and the visual character comes from how they're set (Impact's density, Georgia's warmth, system-ui's neutrality), not from custom webfonts. **No webfont files to ship.**

Size scale is formalized in `colors_and_type.css` as `--text-2xs` through `--text-display`. Half-step values (0.875, 0.9375, 1.0625, 1.1875 rem) are kept intentionally — the existing system uses them.

### Spacing

`--space-*` scale from 0 to 6rem, with half-steps preserved (0.125, 0.625, 0.875, 1.125 rem). Section vertical rhythm is `4rem` (--space-16) top/bottom inside `.section-inner`, with `1.5rem` gutter. Card padding is typically `1.25rem 1.5rem`. Hero pads `6.5rem` on top to clear the fixed header.

### Backgrounds

- **No gradients in the brand palette.** The single exception is the hero's shade overlay, a two-layer dark gradient applied over the hero photo to keep text legible. That's it.
- **Full-bleed photography** in the hero, plus two tilted "polaroid" accent photos (gold border, `transform: rotate(-2deg)` and `rotate(3deg)`, hidden on tablet).
- **Solid section bands.** Paper → Cream → Paper → Ink → Paper → Wood → Ink → Paper → Cream. The rhythm of warm light vs warm dark is the texture.
- **No noise, no grain, no patterns.** The vintage feel comes from color + type + tilted photo accents, not from texture overlays.

### Animation & motion

- **Two durations only:** 120ms (fast — buttons, hovers, focus) and 140ms (normal — nav-toggle bars).
- **One easing:** `ease`. No custom cubic-bezier. No spring.
- **Hover idiom:** `transform: translateY(-1px)` on buttons and cards; color shift on links/lanes. Subtle.
- **No fades on scroll, no parallax, no bounces.**
- Honors `prefers-reduced-motion: reduce` — overrides transitions to 0.01ms and disables smooth scroll.

### Hover & press states

- **Primary button (red):** background shifts `--red` → `--red-deep`, plus 1px translateY.
- **Ghost button (transparent over hero):** white border, background fills to `rgba(255,255,255,0.12)`.
- **Lane cards:** background shifts `--white` → `--paper`, plus 1px translateY.
- **Nav link:** color shifts `--cream` → `--gold`.
- **Track-card streaming link:** background `rgba(244,197,80,0.06)` → `rgba(244,197,80,0.14)`, border `--line-dark-strong` → `--gold`.
- **Archive summary:** background fills to solid `--red`, all child text inverts to white.
- **Focus visible:** `outline: 3px solid var(--focus); outline-offset: 3px` — applied universally via `:focus-visible`.

No press/active states defined — the brand intentionally doesn't shrink on tap.

### Borders & dividers

- **Hairline:** `1px solid rgba(28,23,18,0.16)` on light surfaces (cards, fields, lanes, tag pills).
- **Hairline dark:** `1px solid rgba(244,197,80,0.18)` on dark surfaces (track cards, social tiles, testimonials).
- **Emphasis border:** `2px solid var(--red)` on the events-archive disclosure summary.
- **Accent stripe:** `border-left: 4px solid var(--red)` on the events-empty card; `border-left: 4px solid var(--gold)` on the featured testimonial. Used for the two "this is important" callouts only — do not generalize.

### Shadows

Two-tier system, both warm/black, both downward-cast:

- `--shadow: 0 12px 32px rgba(8,7,6,0.18)` — default card lift (event cards, service items, track media, gallery items, booking form, play-mark).
- `--shadow-lift: 0 24px 60px rgba(8,7,6,0.32)` — heavy lift for the hero accent polaroids and the about-portrait figure.

No inner shadows. No colored shadows.

### Transparency & blur

- **Header:** `background: rgba(8,7,6,0.9); backdrop-filter: blur(6px)`. The only blur in the system.
- **Hero shade:** stacked dark gradients at ~0.8/0.6/0.2 alpha for legibility.
- **Hero accent polaroids:** `border: 3px solid rgba(244,197,80,0.55)` — semi-transparent gold edge so the photo reads through.
- **Track-card streaming links:** `background: rgba(244,197,80,0.06)` resting, `0.14` on hover. Always layered over `--ink-soft`.
- **Testimonial cards on wood:** `background: rgba(245,234,216,0.06)` — cream cast at ~6% alpha.

### Layout & rules

- **Max content width:** 1180px (`--max`). Centered inside each section.
- **Section pattern:** `<section>` → `.section-inner` (max-width + 4rem vertical pad + 1.5rem horizontal pad) → kicker → H2 → lead → content.
- **Fixed header** is the only positioned chrome. `scroll-margin-top: 88px` on sections so anchor jumps clear it.
- **Two-column splits** (about, booking) collapse to single column at 760px.
- **Card grids:** 3-col on desktop (events, music, gallery, testimonials), 2-col on tablet (≤1000px), 1-col on mobile (≤760px). Quick-lanes are 4-col → 2-col → 2-col.

### Corner radii

**One value across the system: `--radius: 8px`.** Applied uniformly to buttons, cards, fields, tags, lanes, polaroids, the play-mark's wrapper context (the play-mark itself is `border-radius: 50%`, the system's only circle). Do not introduce a second radius.

### Card anatomy

A canonical card on this system:

- Background: `var(--white)` on light sections, `var(--ink-soft)` on dark.
- Border: hairline (light or dark variant).
- Radius: 8px.
- Shadow: `--shadow` (drop), no inner shadow.
- Padding: typically `1.25rem 1.5rem` for content cards; `1rem 1.25rem` for tile-style social cards.
- No rounded-left-border-accent pattern (the AI-slop trope). The two exceptions — events-empty and testimonial-featured — use a full vertical accent stripe deliberately.

## Iconography

The system uses **Heroicons (solid)** for monochrome glyphs and **real brand SVGs** for streaming/social platforms. Both ship as static SVG files in `assets/icons/`.

### Monochrome (Heroicons solid)

- **Source set:** [Heroicons](https://heroicons.com/) solid variant, MIT-licensed. 24×24 viewBox, single color, `fill="currentColor"`. Files pulled from `tailwindlabs/heroicons` `optimized/24/solid/`.
- **Recoloring:** SVGs are masked through CSS, not embedded inline, so they pick up the parent's `currentColor` automatically. Drop an icon with `<span class="icon icon--<name>" aria-hidden="true"></span>`. Set color by setting `color` on the parent or the `.icon` element directly.
- **Default color:** red on light surfaces, gold on dark surfaces, matching the brand's accent roles.
- **Sizes:** `1em` baseline (inherits font-size). Use `.icon--xs/--sm/--md/--lg/--xl/--2xl` for specific scales.
- **Where they appear in production:** nav links, quick lanes (left of strong label, via `.lane__icon`), service-card headers (via `.service-item__icon` badge), event-card meta rows (date/venue/status), events-empty heading, events-archive caret, footer contact lines, structural booking form labels (email, phone, date, time, location, venue).
- **Where they intentionally do NOT appear:** section kickers (kept text-only — they're tiny 13px eyebrows and the design tool itself flagged "every kicker getting an icon" as risky for noise), non-structural booking labels (name, message, event-type, contact-method, guest-count).

### Brand marks (multi-color)

- **Facebook, Instagram, Spotify, Apple Music** — colored SVGs built from `simple-icons` paths (MIT) with each brand's canonical color injected (Facebook `#1877F2`, Spotify `#1DB954`, Instagram's official 5-stop gradient, Apple Music's pink gradient).
- **Usage:** `<img class="brand-icon" src="assets/icons/brands/<name>.svg" alt="" aria-hidden="true">`. They are NOT recolored — the brand color is the recognition signal.
- **Where they appear:** social grid (icon-first treatment via `.social-item--iconic`), track-card streaming buttons.

### Special-case glyphs (still CSS pseudo-content)

Some existing brand idioms predate the icon system and stay as CSS pseudo-content, not Heroicons:

- **Play mark** on track cards — the gold circle with the black triangle. Drawn entirely in CSS (`::before` triangle, 50% radius). It is the only circle in the system; don't replace with a Heroicon.
- **Hamburger** — three `<span class="nav-toggle__bar">` divs animated into an X.
- **Required marker** — the red `*` on form labels stays as text, not an icon.
- **Lane `::after` chevron** — the `→` glyph stays as pseudo-content; the lane also gets a leading `.lane__icon` (Heroicon) on the left.
- **Middle dot** `·` and **em dash** `—` in copy stay as unicode in the text.

### Rules

- **Heroicons solid only** — don't mix in outline or duotone variants. The brand reads heavy and filled.
- **Brand marks are inviolable** — never recolor Spotify green to red, never strip Instagram's gradient.
- **No emoji.** Still the rule. Heroicons replace what emoji might otherwise have done.
- **Icons pair with text by default**, except in the social grid where the brand mark dominates and the platform name drops to a small caption underneath.
- **Decorative icons use `aria-hidden="true"`.** They duplicate the adjacent text label for sighted users — don't double-announce them.
- **Kickers are exempt.** Don't dust an icon onto every section kicker — the design intent is functional affordance, not decoration.

### Logos

There is **no logotype mark** in the source — the brand is rendered every time as type:

```
DJ Lee & Voices of Judah
GARY, INDIANA
```

— stacked, in a sans-serif heavy weight (--text-lg-2 / 19px), with the location meta in uppercase wide-tracked gold-soft below. This is the brand-mark, and `colors_and_type.css` carries it as `.judah-meta`-pattern composition. Don't invent a logomark; use the typeset name.
