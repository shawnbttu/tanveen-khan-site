# Changelog

All notable changes to this project should be recorded here.

## 2026-06-04

- Added versioned Windows startup scripts for the portfolio preview runtime.
- Registered no-login startup automation through scheduled task `Tanveen Khan Site Startup`.
- Documented startup task operations, logs, and recovery commands.

## 2026-06-03

- Refreshed the portfolio into a hiring-manager-focused Principal Product Manager site using the updated 2026 resume as source content.
- Repositioned the hero around fintech, SaaS billing, payments, commerce, AI/data, and quantitative trading systems.
- Added the updated hero portrait at `public/tanveen-hero.png`.
- Rebuilt the QuantBreach selected-work section as a platform/product execution story rather than a trading-performance disclosure.
- Replaced QuantBreach screenshots with sanitized dark-mode assets aligned with the portfolio visual direction.
- Added responsive mobile-first refinements for the hero, project card, timeline, skills, and contact areas.
- Added subtle scroll reveal animations with reduced-motion support.
- Fixed stale project-card JavaScript selectors after the redesign.
- Added Vite `preview.allowedHosts` and `server.allowedHosts` entries for `tanveenkhan.com` and `www.tanveenkhan.com`.
- Added `npm run preview:public` to serve the built site on `0.0.0.0:5174` for Cloudflare Tunnel.
- Published the site through Cloudflare Tunnel `tanveen-khan-site` with the local origin `http://127.0.0.1:5174`.

## 2026-04-01

- Added baseline project documentation set for workspace organization and future maintenance.
