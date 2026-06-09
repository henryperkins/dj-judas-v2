---
name: judah-ds-design
description: Use this skill to generate well-branded interfaces and assets for DJ Lee & Voices of Judah (Judah DS) — high-energy gospel music ministry from Gary, Indiana. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping and production work.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick orientation

- **Brand**: DJ Lee & Voices of Judah — gospel music ministry. Northwest Indiana / Chicagoland. Active since 2008.
- **Aesthetic**: warm vintage gospel-poster look. Impact display + Georgia serif + system-ui sans. Ink / red / gold / cream palette. Not SaaS-clean. Do not normalize.
- **Stack**: plain HTML / CSS / JS. No bundler, no framework, no Sass. Tokens are CSS custom properties only.
- **Naming**: BEM (`.button--primary`, `.event-card__poster`). Preserve.
- **Accessibility floor**: skip-link, `:focus-visible`, semantic landmarks, ARIA labels. Do not strip when restyling.

## Where to look

| Looking for                       | File                                  |
| --------------------------------- | ------------------------------------- |
| Tokens (color, type, spacing, z)  | `colors_and_type.css`                 |
| Voice, tone, copy patterns        | `README.md` → Content fundamentals    |
| Layout / shadow / motion rules    | `README.md` → Visual foundations      |
| Icon policy                       | `README.md` → Iconography             |
| Production CSS source of truth    | `source/styles.css`                   |
| Production HTML (single page)     | `source/index.html`                   |
| Pixel-faithful recreation         | `ui_kits/website/index.html`          |
| Brand portrait                    | `assets/dj-lee-portrait.jpg`          |

## Rules you should not break

1. **No webfonts.** The system uses Impact / Georgia / system-ui — fonts that ship everywhere. Don't introduce a Google Font.
2. **Icons: Heroicons solid + brand SVGs only.** Monochrome glyphs come from the Heroicons solid set, recolored via CSS mask + `currentColor`. Streaming/social platforms use the real brand SVGs from `assets/icons/brands/` and are never recolored. No emoji, no icon fonts, no outline Heroicons. The lane `::after` arrow, hamburger bars, and CSS-triangle play-mark stay as CSS pseudo-content — they predate the icon system. Don't dust icons on section kickers; they're text-only by design.
3. **No new colors.** The palette is fixed: ink / ink-soft / wood / red / red-deep / gold / gold-soft / cream / paper / white. Use the tokens; do not invent shades.
4. **One radius: 8px.** Plus 50% for the play-mark. Do not introduce a third value.
5. **No gradients in the palette.** The only gradient in the system is the dark legibility shade over the hero photo. Do not add gradients to cards, buttons, or backgrounds.
6. **Section bands, not noise.** Visual rhythm comes from alternating paper / cream / ink / wood section backgrounds. Do not add grain, patterns, or texture overlays.
7. **Two-tier shadows only.** `--shadow` for cards, `--shadow-lift` for hero accents and the about-portrait. No inner shadows, no colored shadows.
8. **No first-person singular.** The brand voice is "we." Reserve "I" for handles and quoted voices.
9. **No exclamation points** in brand-voice copy. Testimonials may use them.
10. **Geographic specificity is part of the brand.** Name the city and state when relevant: Gary, IN. Hammond, IN. Chicago, IL.

## Common composition pattern

```html
<section class="<name>">
  <div class="section-inner">
    <p class="section-kicker">UPPERCASE EYEBROW</p>
    <h2>Mixed-case title (CSS uppercases it)</h2>
    <p class="section-lead">One serif sentence describing the section.</p>
    <!-- content grid here -->
    <p class="section-cta"><a href="#booking">Action verb the noun</a></p>
  </div>
</section>
```

Wrap the section in `.events`, `.music`, `.about`, etc. to inherit the right background band.

## Building new artifacts

For a slide, mock, or throwaway prototype:

1. Copy `colors_and_type.css` into the artifact folder and link it.
2. Copy any needed imagery from `assets/`.
3. Set `body { background: var(--paper); font-family: var(--serif); color: var(--fg-text); }`.
4. Build with the section-band rhythm and the type-family roles described above.
5. Reach for existing component patterns from `source/styles.css` before inventing new ones.

For production work on thevoicesofjudah.com:

1. Read `source/styles.css` end-to-end — the tokens are at the top, components follow.
2. Use `colors_and_type.css` as the formalization layer if you need new tokens; do not duplicate the existing `:root` block.
3. New components follow BEM and the section-band convention.
