# DJ Lee & Voices of Judah Website Design

Date: 2026-05-25

## Status

Approved design direction, ready for implementation planning after user review.

## Source Material

Primary copy source: `WEBSITE_CONTENT.md`.

Primary visual source: Cloudflare R2 bucket `dj-judas-media`, reviewed on 2026-05-25.

The bucket contained 25 objects and 16 unique image files after ETag dedupe. The useful visual themes were church ministry, worship/dance moments, choir direction, community group photos, DJ Lee portrait photography, and event poster artwork.

## Design Direction

The approved direction is **Documentary Revival**.

This keeps the energy of the earlier Midwest Gospel Stage concept, but grounds it in real ministry photography. The site should feel bold, warm, active, and credible: a live gospel ministry people can book, attend, stream, and follow.

## Goals

- Make booking DJ Lee & Voices of Judah the primary conversion path.
- Make events co-prominent, not buried below the fold.
- Keep streaming and social engagement visible through one or two widgets near the first screen.
- Use R2 photography as a core brand asset instead of relying on abstract gradients.
- Present the ministry as suitable for churches, weddings, funerals, revivals, concerts, youth workshops, and community events.
- Preserve SEO and social metadata from the content source.
- Build a responsive site that works well on desktop and mobile.

## Non-Goals

- Do not build an admin interface.
- Do not require a store or checkout in the initial design.
- Do not invent new copy beyond light connective UI text.
- Do not make streaming or social feeds more important than booking and events.
- Do not use the event poster as the homepage hero image.

## Visual System

The page should use a high-contrast stage base with sanctuary warmth.

Core palette:

- Near-black stage base: `#080706`
- Revival red: `#cf201b`
- Gospel gold: `#f4c550`
- Sanctuary cream: `#f5ead8`
- Warm wood/brown accent: `#3c1d07`
- Soft gold text: `#f7dfb0`

Typography direction:

- Large condensed display type for headlines.
- Warm readable serif or humanist text style for story sections.
- Tight uppercase label text for section markers.

Visual treatment:

- Use real R2 images in the hero collage and editorial sections.
- Use red and gold gradients as lighting overlays, not as the main artwork.
- Use rounded editorial photo cards with strong shadows.
- Use cream/paper sections to create relief between dark high-energy sections.
- Keep motion purposeful: subtle load-in, photo reveal, and CTA hover states only.

## Asset Usage

Hero and first-screen collage:

- Use a church stage or group ministry photo as the dominant image.
- Pair it with a worship/dance moment and DJ Lee portrait.
- Crop images intentionally for faces, bodies, and worship energy.

Events:

- Use the anniversary poster artwork inside event cards.
- Include event date, location, ticket/RSVP links, price, and one FAQ teaser.

About and trust:

- Use DJ Lee portrait in the About or booking trust panel.
- Do not use the portrait as the entire hero.

Gallery:

- Curate duplicate and near-duplicate photos.
- Favor variety: worship, choir direction, community, stage, group, portrait.

## Information Architecture

Primary navigation:

- Book
- Events
- Music
- About
- Gallery
- Contact

Primary CTA:

- Start Booking

Secondary CTAs:

- See Events
- Stream Music

The navigation should remain concise. Booking should be available in the nav and repeated in the hero and lower page.

## Homepage Structure

The homepage should present four lanes immediately:

- Book
- Events
- Stream
- Social

Section order:

1. Hero with real photo collage and three CTAs: Start Booking, See Events, Stream Music.
2. Above-fold quick cards: Quick Booking and Next Event.
3. Streaming/social widget strip near the first-screen collage.
4. Service fit cards for church services, gospel concerts, youth choir training, weddings, funerals, revivals, conferences, and community events.
5. Expanded events module with poster art, ticket/RSVP actions, venue, price, and FAQ teaser.
6. Music module with latest release, catalog entries, Spotify, Apple Music, and SoundCloud links.
7. About/story module with origin, Gary, Indiana grounding, and ministry mission.
8. Testimonials module with the featured testimonial and selected individual reviews.
9. Curated gallery module using non-duplicate R2 photos.
10. Full booking form with fallback email.
11. Footer with contact, social links, streaming links, and canonical site information.

## Hero Design

The hero should communicate booking and ministry energy in one screen.

Hero headline:

`Bring this worship into the room.`

Supporting copy:

Use the content-source positioning around high-energy gospel DJ and vocal ensemble for church services, weddings, reunions, revivals, funerals, concerts, and community events.

Hero actions:

- Start Booking
- See Events
- Stream Music

Hero supporting modules:

- Quick Booking: "24hr response", with event type/date/location summary.
- Next Event: feature the next relevant event with Tickets/RSVP action.
- Streaming widget: Spotify-forward latest release or catalog prompt.
- Social widget: Instagram/Facebook latest updates prompt.

## Booking Experience

Booking should feel fast and low-friction.

Required fields:

- Name
- Email
- Phone
- Event type
- Event date
- Event time
- Location

Optional field:

- Message

Success state:

Use the content-source success language around "Booking Request Sent" and a 24-hour follow-up.

Fallback:

Use `V.O.J@icloud.com`.

## Events Experience

Events should be co-prominent with booking.

Event cards should include:

- Event title
- Summary
- Date and time
- Venue
- City/state
- Price
- Tags
- Tickets link
- RSVP link
- One FAQ teaser

Homepage should feature the next event prominently and provide a More Events path.

If no upcoming events are available, use the content-source fallback copy: "No upcoming events yet. Check back soon for the next date."

## Music and Streaming Experience

Music should support engagement and credibility.

Feature:

- Latest release: `Trust in God`
- Catalog: `I Love to Praise Him`, `Starting Point`, `Trust in God`
- Spotify artist link
- Apple Music artist link
- SoundCloud link

The first-screen streaming widget can be compact, while the full music section should provide platform CTAs for each track where available.

## Social Experience

Social should be visible but not dominant.

Use a compact first-screen widget for Instagram/Facebook.

Use a fuller social/community section later with:

- Facebook
- Instagram
- Spotify
- Apple Music
- Total streams
- Growing community
- Gary, Indiana

If live feeds are not implemented, use static off-site CTAs and the content-source fallback copy.

## Store and Checkout Treatment

The content source includes store and checkout copy, but the initial site should not make store a primary lane.

If products are unavailable, show a small future-ready merch/music panel or omit store from primary navigation.

Store and checkout can be implemented later without changing the core homepage hierarchy.

## SEO and Metadata

Use the content-source SEO values:

- Page title
- Meta description
- Keywords
- Open Graph title
- Open Graph description
- Twitter description
- Canonical site

The homepage should include structured, crawlable text for location, services, booking, music, and events.

## Responsive Behavior

Desktop:

- Two-column hero with copy/cards on one side and photo collage/widgets on the other.
- Events and booking visible above the first major scroll.

Tablet:

- Stack hero content above photo collage.
- Keep Quick Booking and Next Event cards side by side when space allows.

Mobile:

- Place headline, primary CTA, and quick booking card first.
- Show Next Event immediately after quick booking.
- Collapse streaming/social widgets into compact stacked cards.
- Avoid oversized image grids before the user reaches booking and event actions.

## Accessibility

- Maintain strong contrast on red, gold, black, and cream sections.
- Use real text for all CTAs, event details, and booking fields.
- Provide descriptive alt text for photos.
- Ensure keyboard focus states are visible.
- Keep animations respectful of reduced-motion preferences.
- Do not rely on color alone to distinguish actions.

## Implementation Assumption

This checkout currently has content and brainstorming artifacts only. The practical implementation target is a polished responsive static site, starting with `index.html`, unless the user requests a framework scaffold.

The implementation should keep source content centralized enough that events, tracks, testimonials, and gallery assets can be updated without editing many separate markup regions.

## Frontend Implementation Guidance

The implementation must follow the user's frontend guidance.

Audience empathy:

- Design for churches, families, event planners, gospel music listeners, and community organizers.
- The site should feel like a usable ministry website first, not a generic marketing template.
- Booking, events, streaming, and social actions must be immediately usable instead of only described.

Hero rules:

- Use a relevant real R2 photo as the hero background or immersive first-viewport image treatment.
- Do not use a split text/media hero where text is on one side and media is on the other.
- Do not place the hero text or primary experience inside a card.
- Do not use a gradient-only, SVG-only, or abstract illustration hero.
- The first viewport must clearly signal the brand/person/ministry, not only through small nav text.
- The hero must leave a visible hint of the next content on desktop and mobile.
- The H1 should be the brand/ministry name or a literal offer/category; descriptive value props belong in supporting copy.

Layout rules:

- Do not put UI cards inside other cards.
- Do not style page sections as floating cards.
- Use full-width bands or unframed layouts with constrained inner content for page sections.
- Use cards only for repeated items, modals, event/music/testimonial/gallery items, and genuinely framed widgets.
- Keep card radius at 8px or less unless a specific visual treatment requires otherwise.
- Do not use decorative orbs, gradient orbs, or bokeh blobs.
- Avoid one-note palettes; the final CSS should balance black, red, gold, cream, white, and photo-derived colors without reading as a single hue theme.

Interaction and controls:

- Use familiar controls and icons where relevant.
- If icons are used in buttons, prefer lucide icons when a build setup supports it.
- Do not use visible in-app instructional text to explain how to use the site.
- Use clear action text for commands such as booking, tickets, RSVP, and streaming.
- Build natural states for forms, links, loading, success, and unavailable events/products.

Typography and sizing:

- Do not scale font size directly with viewport width.
- Do not use negative letter spacing.
- Match type scale to context: large display type only for true hero/section moments, tighter headings inside compact modules.
- Ensure text fits within buttons, cards, widgets, and event panels on mobile and desktop.
- Define stable responsive dimensions for fixed-format UI elements so hover states and dynamic labels do not shift layout.

Media rules:

- Websites must use visual assets.
- R2 photography should reveal the actual ministry, people, event energy, or poster artwork.
- Avoid overly dark, blurred, cropped, stock-like, or purely atmospheric media when the real subject should be inspectable.
- Curate duplicates before building the gallery.

Runtime guidance:

- If implemented as a static HTML file that works directly in the browser, provide a link to the HTML file.
- If implemented with a dev server or build tooling, start the local dev server after implementation and provide the URL.

## Acceptance Criteria

- Homepage clearly presents Book, Events, Stream, and Social in the first-screen experience.
- Booking remains the most prominent action.
- Events are visible as a co-primary lane with a next-event card and expanded module.
- R2 photography drives the visual system.
- Streaming/social widgets are present but do not overpower booking and events.
- All public content is sourced from `WEBSITE_CONTENT.md` or the reviewed R2 assets.
- The site is responsive across desktop and mobile.
- The design avoids duplicate gallery images.
- The design can support future store/checkout content without making it primary now.
