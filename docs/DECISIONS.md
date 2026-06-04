# Decisions

## 2026-06-03

### Decision

Serve the public portfolio through Cloudflare Tunnel using Vite preview on `0.0.0.0:5174`.

### Why

The site is static and lightweight, so Vite preview is sufficient for this local tunnel-backed deployment. Cloudflare terminates public HTTPS while the local origin remains plain HTTP at `127.0.0.1:5174`.

### Impact

- Public Cloudflare Tunnel routes target `http://127.0.0.1:5174`.
- The local preview process must stay running for the public site to stay online.
- `vite.config.js` must allow `tanveenkhan.com` and `www.tanveenkhan.com` host headers.

## 2026-06-03

### Decision

Use the updated portrait at `public/tanveen-hero.png` and sanitized dark-mode QuantBreach screenshots.

### Why

The portrait is a stronger current hero image, and dark-mode QuantBreach screenshots match the executive technical visual direction. Sanitizing the screenshots keeps the selected-work card focused on platform execution without disclosing performance numbers or sensitive trading details.

### Impact

- Do not replace QuantBreach screenshots with images exposing PnL, account details, strategy rules, or prop-firm-specific data.
- If screenshots are refreshed, capture from the local QuantBreach dark UI and mask sensitive metrics before publishing.

## 2026-06-03

### Decision

Keep the portfolio as a single-page Vite site rather than migrating frameworks.

### Why

The requested portfolio does not need server-side rendering or a heavier app framework. A single-page Vite app keeps the site fast, simple to operate, and easy to expose through the existing Cloudflare Tunnel pattern.

### Impact

- Continue using `npm run dev`, `npm run build`, and Vite preview.
- Keep contact form behavior in client-side JavaScript with Formspree support and `mailto:` fallback.

## 2026-04-01

### Decision

Keep this project documented as a standalone portfolio app with its own design notes and handoff material.

### Why

It has an independent frontend surface and should not rely on workspace memory to explain how it was built.

### Impact

- New UI changes should be captured in changelog entries or linked planning notes.
- Existing design references under `docs/superpowers/` remain part of the project record.
