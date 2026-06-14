import { existsSync, readFileSync, statSync } from 'node:fs';

const PUBLIC_DIR = 'public';
const SITE_URL = 'https://thevoicesofjudah.com/';
const SITE_IMAGE_URL = `${SITE_URL}assets/media/hero-ministry.jpg`;

const rootRequiredFiles = [
  'src/worker.js',
  'wrangler.jsonc',
];

const requiredFiles = [
  'index.html',
  'robots.txt',
  'sitemap.xml',
  'assets/css/styles.css',
  'assets/js/site.js',
  'assets/media/favicon.ico',
  'assets/media/brand-logo.svg',
  'assets/media/hero-ministry-960.jpg',
  'assets/media/hero-ministry-1440.jpg',
  'assets/media/hero-ministry.jpg',
  'assets/media/worship-moment-480.jpg',
  'assets/media/worship-moment.jpg',
  'assets/media/dj-lee-portrait-320.jpg',
  'assets/media/dj-lee-portrait.jpg',
  'assets/media/choir-direction-640.jpg',
  'assets/media/choir-direction.jpg',
  'assets/media/event-reunion-480.jpg',
  'assets/media/event-reunion.jpg',
  'assets/media/community-group-480.jpg',
  'assets/media/community-group.jpg',
  'assets/media/gallery-stage-640.jpg',
  'assets/media/gallery-stage.jpg',
  'assets/media/gallery-workshop-640.jpg',
  'assets/media/gallery-workshop.jpg',
  'assets/media/gallery-fellowship-640.jpg',
  'assets/media/gallery-fellowship.jpg',
  'assets/media/gallery-celebration-640.jpg',
  'assets/media/gallery-celebration.jpg',
  'assets/media/gallery-praise-dance-640.jpg',
  'assets/media/gallery-praise-dance.jpg',
  'assets/media/hold-to-gods-unchanging-hand-promo.jpg',
  'assets/media/hold-to-gods-unchanging-hand-promo-640.jpg',
  'assets/media/hold-to-gods-unchanging-hand-cover.jpg',
  'assets/media/hold-to-gods-unchanging-hand-cover-480.jpg',
  'assets/media/im-saved-cover.jpg',
  'assets/media/im-saved-cover-480.jpg',
  'assets/media/i-love-to-praise-him-cover.jpg',
  'assets/media/i-love-to-praise-him-cover-480.jpg',
].map((path) => `${PUBLIC_DIR}/${path}`);

const requiredHtml = [
  'DJ Lee & Voices of Judah',
  'Book the Ministry',
  'Active since 2008',
  'Officially established as DJ Lee &amp; Voices of Judah in 2012',
  'Bring this worship into the room',
  'Start Booking',
  'Listen to Music',
  'View past performances',
  'Stream Music',
  'Book for a church service',
  'Upcoming Events',
  'No upcoming public events at the moment',
  'No upcoming events yet',
  'Past performances',
  'Tickets/RSVP closed',
  'View flyer',
  'Hold to God&#39;s Unchanging Hand',
  'https://music.apple.com/us/album/hold-to-gods-unchanging-hand-single/1893379895',
  'id="new-release"',
  'class="release-band"',
  'New release',
  'Out now',
  'I&#39;m Saved',
  'I Love to Praise Him',
  'See all music',
  'Fall Worship Night',
  '12th Anniversary Reunion Concert',
  'New Year Praise Revival',
  'What people are saying',
  'Heard on social',
  'class="community-grid"',
  'class="community-card"',
  'Real reactions from listeners and supporters',
  'View full gallery',
  'Fellowship and celebration after worship.',
  'Praise dancing before the congregation.',
  'V.O.J@icloud.com',
  'admin@thevoicesofjudah.com',
  'https://open.spotify.com/artist/5WICYLl8MXvOY2x3mkoSqK',
  'https://music.apple.com/us/artist/dj-lee/18270857',
  'https://www.facebook.com/MidWestScreamers/',
  'https://www.instagram.com/iam_djlee/',
  'https://soundcloud.com/dj-lee-voices-of-judah',
  '15,000+',
  '<strong>4</strong><span>Singles released</span>',
  'about-proof__place',
  'event-card__status',
  'Required fields marked with',
  'We usually respond within 24 hours',
  'Your info is only used to reply to your request',
  'Preferred contact method',
  'Best time to contact',
  'Church / organization',
  'Estimated guest count',
  'inputmode="tel"',
  'action="/api/booking"',
  'method="post"',
  'data-booking-copy',
  'booking-organization',
  'booking-best-time',
  'maxlength="1200"',
  'name="website"',
  'nav-menu__meta',
  'nav-menu__contact',
  'brand-mark__logo',
  'logo logo--duo is-entering',
  'data-logo-entering',
  'data-booking-form',
  'data-booking-status',
  'id="social"',
  'class="hero-photo"',
  'hero-photo-accent--worship',
  'hero-photo-accent--portrait',
  '<meta name="robots" content="index, follow, max-image-preview:large">',
  '<meta property="og:site_name" content="DJ Lee &amp; Voices of Judah">',
  '<meta property="og:locale" content="en_US">',
  `<meta property="og:image" content="${SITE_IMAGE_URL}">`,
  '<meta property="og:image:alt" content="Voices of Judah ministering on a church stage">',
  '<meta name="twitter:title" content="DJ Lee &amp; Voices of Judah - Gospel Music Ministry">',
  `<meta name="twitter:image" content="${SITE_IMAGE_URL}">`,
  '<meta name="twitter:image:alt" content="Voices of Judah ministering on a church stage">',
];

const forbiddenHtml = [
  'TODO',
  'TBD',
  'Lorem ipsum',
  'placeholder',
  'spotify:track:',
  '~15,000',
  'Ticket page (archived)',
  'RSVP (archived)',
  'tickets.djleevoices.com',
  'form.djleevoices.com',
  'button--gold',
  'hero-widgets',
  'mini-panel',
  'Send Booking Request',
  'class="event-card__links">Tickets/RSVP closed',
  'Est. 2008',
  'DJ Lee &amp; The Voices of Judah',
  'DJ Lee & The Voices of Judah',
  'D.J. Lee',
  'DJ Lee at the piano',
  '>Listen on Spotify</a>',
  '>Listen on Apple Music</a>',
  'Starting Point',
  '<strong>3</strong><span>Singles released</span>',
  'Bishop William Crawford',
  'Pastor Michael Johnson',
  'Sarah Williams',
  'Deacon Robert Davis',
  'Marcus &amp; Angela Thompson',
  'Minister Tracey Brooks',
  'James Mitchell',
  'testimonial-extra',
  'testimonial-featured',
  'Read more testimonials',
  'What ministry partners say',
  'novalidate',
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

function extractJsonLd(html) {
  const scripts = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  return scripts.map((script) => {
    try {
      return JSON.parse(script[1].trim());
    } catch (error) {
      fail(`index.html contains invalid JSON-LD: ${error.message}`);
      return null;
    }
  }).filter(Boolean);
}

function flattenSchemaNodes(node) {
  if (!node || typeof node !== 'object') return [];
  if (Array.isArray(node)) return node.flatMap(flattenSchemaNodes);

  const graph = Array.isArray(node['@graph']) ? node['@graph'] : [];
  return [node, ...graph.flatMap(flattenSchemaNodes)];
}

for (const file of requiredFiles) {
  if (!existsSync(file)) {
    fail(`${file} is missing`);
  }
}

for (const file of rootRequiredFiles) {
  if (!existsSync(file)) {
    fail(`${file} is missing`);
  }
}

if (existsSync(`${PUBLIC_DIR}/index.html`)) {
  const html = readFileSync(`${PUBLIC_DIR}/index.html`, 'utf8');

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
  if (/<h2[^>]*>24hr response<\/h2>/.test(html)) fail('hero widget copy must not appear in the H2 outline');
  if (!/<link\s+rel="icon"\s+href="assets\/media\/favicon.ico"/.test(html)) fail('page must include favicon link');
  if (!/<link\s+rel="canonical"\s+href="https:\/\/thevoicesofjudah\.com\/"/.test(html)) fail('page must use the canonical URL with a trailing slash');
  if (html.includes('property="og:image" content="assets/')) fail('Open Graph image must be an absolute URL');
  if (html.includes('name="twitter:image" content="assets/')) fail('Twitter image must be an absolute URL');
  if (!/<img class="hero-photo"[^>]+fetchpriority="high"/.test(html)) fail('hero image must have fetchpriority="high"');
  if (!/<img class="hero-photo-accent hero-photo-accent--worship"[^>]+loading="lazy"[^>]+decoding="async"/.test(html)) fail('worship hero accent must be lazy-loaded');
  if (!/<img class="hero-photo-accent hero-photo-accent--portrait"[^>]+loading="lazy"[^>]+decoding="async"/.test(html)) fail('portrait hero accent must be lazy-loaded');
  if (!/<span class="hero-actions__separator" aria-hidden="true">&bull;<\/span>/.test(html)) fail('hero secondary action separator must be targetable for mobile wrapping');
  if ((html.match(/loading="lazy"/g) || []).length < 6) fail('below-fold images must use lazy loading');
  if ((html.match(/srcset="/g) || []).length < 6) fail('responsive images must include srcset');
  if ((html.match(/<details class="gallery-extra"/g) || []).length !== 1) fail('extra gallery images must be collapsed behind one details control');
  if ((html.match(/<blockquote class="community-card"/g) || []).length < 6) fail('community section must surface at least 6 quotes');
  const releaseBandIndex = html.indexOf('class="release-band"');
  const musicSectionIndex = html.indexOf('id="music"');
  if (releaseBandIndex === -1 || musicSectionIndex === -1 || releaseBandIndex > musicSectionIndex) {
    fail('release-band section must appear before the music section');
  }

  if (!/<h2\s+id="new-release-title"/.test(html)) fail('release-band section must include <h2 id="new-release-title">');
  if (!/<img[^>]*hold-to-gods-unchanging-hand-promo[^>]+loading="lazy"[^>]+decoding="async"/.test(html)) {
    fail('release-band promo image must be lazy-loaded');
  }
  if (!/<a class="track-card__media track-card__media--cover"[^>]+href="https:\/\/music\.apple\.com\/us\/album\/hold-to-gods-unchanging-hand-single\/1893379895"/.test(html)) {
    fail('latest music media must link to Hold to God&#39;s Unchanging Hand on Apple Music');
  }
  if (!/<img class="event-card__poster" src="assets\/media\/gallery-stage\.jpg"/.test(html)) fail('first event card should use clean stage photo instead of flyer art');
  if (!html.includes('booking-fieldset--required') || !html.includes('booking-fieldset--optional')) fail('booking fields must be grouped into required and optional chunks');
  if (!/<form class="booking-form" action="\/api\/booking" method="post" data-booking-form>/.test(html)) fail('booking form must post to the Worker endpoint');
  if (!/<input id="booking-event-date"[^>]+type="date"[^>]+required/.test(html)) fail('booking date must remain required');
  if (!/<textarea id="booking-message"[^>]+maxlength="1200"/.test(html)) fail('booking message must have a mailto-safe length limit');
  if (!/<button type="button" class="button booking-copy-button" data-booking-copy hidden>/.test(html)) fail('booking fallback copy button is missing');

  const trackCards = html.match(/<article class="track-card/g) || [];
  const trackMedia = html.match(/<a class="[^"]*\btrack-card__media\b[^"]*"/g) || [];
  if (trackCards.length !== 3 || trackMedia.length !== trackCards.length) {
    fail('each music track card must include a linked thumbnail media block');
  }

  const iconOnlyTrackLinks = html.match(/<li><a aria-label="Listen to [^"]+ on (?:Spotify|Apple Music)" href="https:\/\/(?:open\.spotify\.com\/track|music\.apple\.com\/us\/album)/g) || [];
  if (iconOnlyTrackLinks.length !== 4) {
    fail('icon-only track platform links must keep accessible aria-labels');
  }

  // Footer (sign-off marquee): display sign-off, consolidated brand marks, copyright, back-to-top.
  if (!/<strong class="footer-wordmark">DJ Lee &amp; Voices of Judah<\/strong>/.test(html)) {
    fail('footer must sign off with the ministry wordmark');
  }
  if (!/<div class="footer-social">[\s\S]*?brands\/spotify\.svg[\s\S]*?brands\/apple-music\.svg[\s\S]*?brands\/instagram\.svg[\s\S]*?brands\/facebook\.svg/.test(html)) {
    fail('footer must surface the streaming and social brand marks');
  }
  if (!/&copy; \d{4} DJ Lee &amp; Voices of Judah/.test(html)) {
    fail('footer must carry a copyright line');
  }
  if (!/<a class="footer-totop" href="#top">/.test(html)) {
    fail('footer must include a back-to-top link to the page top');
  }

  const schemaNodes = extractJsonLd(html).flatMap(flattenSchemaNodes);
  const websiteSchema = schemaNodes.find((node) => node['@type'] === 'WebSite');
  const musicGroupSchema = schemaNodes.find((node) => node['@type'] === 'MusicGroup');

  if (!websiteSchema) fail('index.html must include WebSite JSON-LD');
  if (websiteSchema && websiteSchema.name !== 'DJ Lee & Voices of Judah') fail('WebSite JSON-LD must use the ministry site name');
  if (websiteSchema && websiteSchema.url !== SITE_URL) fail('WebSite JSON-LD must use the canonical site URL');
  if (websiteSchema && !Array.isArray(websiteSchema.alternateName)) fail('WebSite JSON-LD must include alternate names');

  if (!musicGroupSchema) fail('index.html must include MusicGroup JSON-LD');
  if (musicGroupSchema && musicGroupSchema.url !== SITE_URL) fail('MusicGroup JSON-LD must use the canonical site URL');
  if (musicGroupSchema && musicGroupSchema.image !== SITE_IMAGE_URL) fail('MusicGroup JSON-LD must use the canonical hero image URL');
  if (musicGroupSchema && !Array.isArray(musicGroupSchema.sameAs)) fail('MusicGroup JSON-LD must include sameAs social/music profiles');
  if (musicGroupSchema && !musicGroupSchema.sameAs.includes('https://www.facebook.com/MidWestScreamers/')) fail('MusicGroup JSON-LD must include Facebook profile');
  if (musicGroupSchema && !musicGroupSchema.sameAs.includes('https://www.instagram.com/iam_djlee/')) fail('MusicGroup JSON-LD must include Instagram profile');
  if (musicGroupSchema && !musicGroupSchema.sameAs.includes('https://music.apple.com/us/artist/dj-lee/18270857')) fail('MusicGroup JSON-LD must include Apple Music profile');
  if (musicGroupSchema && !musicGroupSchema.sameAs.includes('https://open.spotify.com/artist/5WICYLl8MXvOY2x3mkoSqK')) fail('MusicGroup JSON-LD must include Spotify profile');
}

if (existsSync(`${PUBLIC_DIR}/robots.txt`)) {
  const robots = readFileSync(`${PUBLIC_DIR}/robots.txt`, 'utf8');

  if (!robots.includes('User-agent: *')) fail('robots.txt must address all crawlers');
  if (!robots.includes('Allow: /')) fail('robots.txt must allow the public site');
  if (!robots.includes(`Sitemap: ${SITE_URL}sitemap.xml`)) fail('robots.txt must advertise the XML sitemap');
}

if (existsSync(`${PUBLIC_DIR}/sitemap.xml`)) {
  const sitemap = readFileSync(`${PUBLIC_DIR}/sitemap.xml`, 'utf8');

  if (!sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')) fail('sitemap.xml must use the sitemap XML namespace');
  if (!sitemap.includes(`<loc>${SITE_URL}</loc>`)) fail('sitemap.xml must include the canonical home page URL');
  if (!/<lastmod>2026-05-26<\/lastmod>/.test(sitemap)) fail('sitemap.xml must include the current lastmod date');
}

if (existsSync(`${PUBLIC_DIR}/assets/css/styles.css`)) {
  const css = readFileSync(`${PUBLIC_DIR}/assets/css/styles.css`, 'utf8');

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

  if (!css.includes('--logo-s') || !css.includes('--logo-m') || !css.includes('--logo-l')) {
    fail('styles.css must expose responsive logo size tokens');
  }

  if (!/\.logo--mono\s+\.main[\s\S]*\.logo--duo\s+\.main/is.test(css)) {
    fail('styles.css must include mono and duotone logo variant utilities');
  }

  if (!/\.hero-photo-accent\s*\{[^}]*height:\s*auto/is.test(css)) {
    fail('hero accent photos must let aspect-ratio override HTML image height attributes');
  }

  if (!/@media \(prefers-reduced-motion:\s*no-preference\)[\s\S]*@keyframes logoIn/is.test(css)) {
    fail('logo micro-animation must be scoped to no-preference motion users');
  }

  if (!/section\s*\{[^}]*scroll-margin-top:\s*88px/is.test(css)) {
    fail('styles.css must set 88px scroll-margin-top for section anchors');
  }

  if (!/min-height:\s*44px/i.test(css)) {
    fail('styles.css must provide 44px tap targets for small links');
  }

  if (!/\.event-card__status\s*\{[^}]*font-style:\s*italic/is.test(css)) {
    fail('archived event status must be styled as muted italic status text');
  }

  if (!/\.about-proof__place\s*\{[^}]*font-family:\s*var\(--sans\)/is.test(css)) {
    fail('Home base proof item must use constrained sans styling');
  }

  if (!/@media \(max-width: 760px\)[\s\S]*\.quick-lanes\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/i.test(css)) {
    fail('mobile quick lanes must use a compact 2x2 grid');
  }

  if (!/@media \(max-width: 820px\)[\s\S]*\.nav-toggle\s*\{[^}]*display:\s*inline-grid/is.test(css)) {
    fail('tablet nav must switch to the fullscreen menu before the desktop CTA clips');
  }

  if (!/@media \(max-width: 820px\)[\s\S]*\.quick-lanes\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/i.test(css)) {
    fail('tablet quick lanes must switch to a balanced 2x2 grid');
  }

  if (!/@media \(max-width: 420px\)[\s\S]*\.lane::after\s*\{[^}]*display:\s*none/is.test(css)) {
    fail('narrow quick lanes must hide decorative arrows before labels collide');
  }

  if (!/@media \(max-width: 360px\)[\s\S]*\.quick-lanes\s*\{[^}]*grid-template-columns:\s*1fr/i.test(css)) {
    fail('small-phone quick lanes must stack to preserve full labels');
  }

  if (!/@media \(max-width: 760px\)[\s\S]*\.lane\s*\{[^}]*min-height:\s*3rem/is.test(css)) {
    fail('mobile quick lanes must use compact 3rem tap targets');
  }

  if (!/@media \(max-width: 760px\)[\s\S]*\.lane\s*\{[^}]*display:\s*grid[^}]*grid-template-columns:\s*var\(--space-5\)\s+minmax\(0,\s*1fr\)\s+auto/is.test(css)) {
    fail('mobile quick lanes must use an explicit icon-label-arrow grid');
  }

  if (!/@media \(max-width: 760px\)[\s\S]*\.lane__icon\s*\{[^}]*position:\s*static/is.test(css)) {
    fail('mobile quick lane icons must participate in the grid instead of overlapping text');
  }

  if (!/@media \(max-width: 760px\)[\s\S]*\.lane\s+span:not\(\.lane__icon\)\s*\{[^}]*position:\s*absolute[^}]*clip:\s*rect\(0,\s*0,\s*0,\s*0\)/is.test(css)) {
    fail('mobile quick lanes must visually hide secondary text without adding height');
  }

  if (!/@media \(max-width: 760px\)[\s\S]*\.footer-links\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/i.test(css)) {
    fail('mobile footer links must use a balanced 2x3 grid');
  }

  if (!/@media \(max-width: 760px\)[\s\S]*\.nav-links\s+a\s*\{[^}]*font-size:\s*1\.375rem/i.test(css)) {
    fail('mobile menu links must be larger in the fullscreen menu');
  }

  if (!/@media \(max-width: 760px\)[\s\S]*\.nav-links\s*\{[^}]*height:\s*100dvh/i.test(css)) {
    fail('mobile menu overlay must use dynamic viewport height');
  }

  if (!/@media \(max-width: 760px\)[\s\S]*\.nav-links\s*\{[^}]*overflow-y:\s*auto/i.test(css)) {
    fail('mobile menu overlay must scroll internally on short viewports');
  }

  if (!/@media \(max-width: 760px\)[\s\S]*\.nav-links\s*\{[^}]*-webkit-overflow-scrolling:\s*touch/i.test(css)) {
    fail('mobile menu overlay must preserve momentum scrolling on iOS');
  }

  if (!/@media \(max-width: 760px\)[\s\S]*\.hero-actions__separator\s*\{[^}]*display:\s*none/is.test(css)) {
    fail('mobile hero action separator must hide when secondary links wrap');
  }

  if (!/body\.nav-open\s+\.nav-toggle__bar:nth-child\(1\)/.test(css)) {
    fail('mobile menu toggle must transform into a close icon');
  }

  if (!/\.gallery-extra\s*>\s*summary/is.test(css)) {
    fail('collapsed gallery summary must be styled');
  }

  if (!/\.community-card\s*\{/i.test(css)) {
    fail('community-card must be styled');
  }

  if (!/\.track-card__links\s+a\s*\{[^}]*border:/is.test(css)) {
    fail('streaming links must be styled as platform buttons');
  }

  if (!/\.music-cta\s+a\s*\{[^}]*min-height:\s*44px/is.test(css)) {
    fail('music footer links must meet the 44px tap target contract');
  }

  if (!/\.events-cta\s+a\s*\{[^}]*min-height:\s*44px/is.test(css)) {
    fail('events booking link must meet the 44px tap target contract');
  }

  if (!/\.booking-email-link\s*\{[^}]*min-height:\s*44px/is.test(css)) {
    fail('booking fallback email must meet the 44px tap target contract');
  }

  if (!/@media \(max-width: 760px\)[\s\S]*\.social-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/i.test(css)) {
    fail('mobile social proof must use a compact 2-column grid');
  }

  if (!/\.field--honeypot\s*\{[^}]*left:\s*-100vw/is.test(css)) {
    fail('booking honeypot must be visually hidden');
  }

  if (!/\.booking-copy-button\s*\{[^}]*align-self:\s*flex-start/is.test(css)) {
    fail('booking copy fallback button must be styled');
  }

  if (!/\.footer-wordmark\s*\{[^}]*font-family:\s*var\(--display\)/is.test(css)) {
    fail('footer sign-off wordmark must use the display type face');
  }

  if (!/\.footer-baseline\s*\{[^}]*border-top:\s*1px solid var\(--line-dark\)/is.test(css)) {
    fail('footer baseline strip must be separated by the dark hairline');
  }

  if (!/\.footer-totop\s*\{[^}]*min-height:\s*44px/is.test(css)) {
    fail('footer back-to-top must meet the 44px tap target contract');
  }
}

if (existsSync(`${PUBLIC_DIR}/assets/js/site.js`)) {
  const js = readFileSync(`${PUBLIC_DIR}/assets/js/site.js`, 'utf8');
  const constraintValidationIndex = js.search(/checkValidity\(\)|:invalid|validity\.valid/);
  const mailtoHandoffIndex = js.indexOf("openBookingMailto(fields, 'The direct booking handoff is not available right now.')");

  if (constraintValidationIndex === -1) {
    fail('booking form must validate malformed field values before handoff');
  }

  if (mailtoHandoffIndex !== -1 && constraintValidationIndex > mailtoHandoffIndex) {
    fail('booking field validation must run before the mailto handoff is built');
  }

  if (!/reportValidity\(\)/.test(js)) {
    fail('booking form must surface native validation feedback for malformed fields');
  }

  if (!js.includes('Please enter a valid email address.')) {
    fail('booking form must show a stable invalid-email status message');
  }

  if (js.includes('localStorage')) {
    fail('booking form must not store personal booking details in localStorage');
  }

  if (!js.includes("fetch(bookingForm.action")) {
    fail('booking form must try the Worker endpoint before falling back');
  }

  if (!js.includes('getTodayDateValue') || !js.includes('Choose today or a future date.')) {
    fail('booking form must prevent past event dates');
  }

  if (!js.includes('navigator.clipboard') || !js.includes('data-booking-copy')) {
    fail('booking form must provide a copy-details fallback');
  }
}

if (existsSync('src/worker.js')) {
  const worker = readFileSync('src/worker.js', 'utf8');

  if (!worker.includes("import { EmailMessage } from 'cloudflare:email';")) {
    fail('Worker must use Cloudflare EmailMessage for direct booking delivery');
  }

  if (!worker.includes("url.pathname === '/api/booking'")) {
    fail('Worker must route /api/booking');
  }

  if (!worker.includes('env.ASSETS.fetch(request)')) {
    fail('Worker must pass non-API requests to static assets');
  }

  if (!worker.includes('Content-Length') || !worker.includes('MAX_BODY_BYTES')) {
    fail('Worker must bound booking form body size');
  }

  if (!worker.includes('Please choose today or a future date.')) {
    fail('Worker must reject past booking dates');
  }

  if (!worker.includes('DEFAULT_BOOKING_RECIPIENTS') || !worker.includes('admin@thevoicesofjudah.com')) {
    fail('Worker must send booking requests to both booking recipients');
  }

  if (!worker.includes('Promise.all(bookingRecipients.map')) {
    fail('Worker must send a booking email to each configured recipient');
  }
}

if (existsSync('wrangler.jsonc')) {
  const wrangler = readFileSync('wrangler.jsonc', 'utf8');

  if (!wrangler.includes('"main": "./src/worker.js"')) fail('wrangler must point at the booking Worker');
  if (!wrangler.includes('"binding": "ASSETS"')) fail('wrangler must expose static assets to the Worker');
  if (!wrangler.includes('"send_email"')) fail('wrangler must configure the booking email binding');
  if (!wrangler.includes('"name": "BOOKING_EMAIL"')) fail('wrangler send_email binding must be named BOOKING_EMAIL');
  if (!wrangler.includes('"allowed_destination_addresses"')) fail('wrangler send_email binding must allow multiple booking recipients');
  if (!wrangler.includes('"admin@thevoicesofjudah.com"')) fail('wrangler send_email binding must include admin@thevoicesofjudah.com');
}

for (const file of requiredFiles.filter((path) => path.includes('/assets/media/'))) {
  const minSize = file.endsWith('.svg') ? 1_000 : file.endsWith('.ico') ? 100 : file.includes('-320.') ? 5_000 : 20_000;
  if (existsSync(file) && statSync(file).size < minSize) {
    fail(`${file} is unexpectedly small`);
  }
}

if (existsSync(`${PUBLIC_DIR}/assets/media/brand-logo.svg`)) {
  const logo = readFileSync(`${PUBLIC_DIR}/assets/media/brand-logo.svg`, 'utf8');
  if (!logo.includes('DJ LEE') || !logo.includes('VOICES OF JUDAH')) {
    fail('brand-logo.svg must preserve the ministry wordmark text');
  }
  if (!logo.includes('class="main') || !logo.includes('class="accent')) {
    fail('brand-logo.svg must expose main and accent layers for variants');
  }
  if (!logo.includes('logo__arch') || !logo.includes('logo__ribbon')) {
    fail('brand-logo.svg must use the selected Sanctuary Wordmark treatment');
  }
  if (logo.includes('logo__staff')) {
    fail('brand-logo.svg must not use the unselected Choir Energy treatment');
  }
  if (!logo.includes('#cf201b') || !logo.includes('#f4c550') || !logo.includes('#f5ead8')) {
    fail('brand-logo.svg must use the current site red, gold, and cream palette');
  }
}

if (!process.exitCode) {
  console.log('PASS: static site contract satisfied');
}
