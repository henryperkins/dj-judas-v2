# Repository Guidelines

## Project Structure & Module Organization

This is a static website for DJ Lee & Voices of Judah. All site files live under `public/` so the directory can be deployed to Cloudflare Workers Static Assets as-is. The production page is `public/index.html`, with styles in `public/assets/css/styles.css` and behavior in `public/assets/js/site.js`. Images, favicon, and responsive media variants live in `public/assets/media/`. Use `WEBSITE_CONTENT.md` as the canonical copy source, and consult `docs/superpowers/specs/` and `docs/superpowers/plans/` for prior design and implementation decisions. `scripts/check-site.mjs` is the static contract test for required files, copy, section order, and accessibility-oriented markup. `wrangler.jsonc` at the repo root configures the Cloudflare deploy.

## Build, Test, and Development Commands

There is no package manifest or framework build step in this checkout.

- `node scripts/check-site.mjs` validates the static site contract.
- `python3 -m http.server 8080 -d public` serves the site locally at `http://localhost:8080/`. The `-d public` flag is required so that root-relative URLs (`/assets/...`) resolve correctly.
- Opening `public/index.html` directly should also work; preserve `file://` compatibility.
- `npx wrangler deploy` publishes `public/` to Cloudflare Workers Static Assets.

## Coding Style & Naming Conventions

Use two-space indentation in HTML, CSS, and JavaScript. Keep class names descriptive and BEM-like, as in `event-card__status` and `hero-photo-accent--portrait`. Prefer semantic HTML sections with stable IDs for navigation and tests. CSS should continue using custom properties from `:root`, responsive media queries, and accessible focus states. JavaScript is vanilla browser code; avoid adding dependencies unless the project gains a package manifest.

## Testing Guidelines

Run `node scripts/check-site.mjs` after changes to markup, styles, scripts, or assets. Add checks there when introducing required content, required media, or layout invariants. For interaction changes, also verify in a browser: mobile navigation focus behavior, details expansion from hash links, and booking form mailto handoff.

## Commit & Pull Request Guidelines

This directory is not currently a Git repository, so no local commit history is available. If contributing through an upstream repo, use concise imperative subjects such as `fix mobile nav focus trap` or `docs update contributor guide`. Pull requests should describe the user-facing change, list validation performed, link any relevant issue, and include screenshots for visual changes on desktop and mobile.

## Agent-Specific Notes

Keep the site static unless explicitly asked to add a framework or build system. Preserve real photography as the visual foundation, avoid placeholder content, and do not present past events as upcoming relative to the current date.
