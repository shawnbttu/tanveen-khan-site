# Architecture

## Overview

This is a standalone Vite-based portfolio site with a single-page frontend experience and supporting static assets. The public site is served locally from this workstation and exposed through a Cloudflare Tunnel.

## Main Areas

- `index.html` - single-page content structure and section anchors.
- `src/main.js` - navigation, theme toggle, form behavior, and scroll reveal behavior.
- `src/styles/main.css` - primary responsive layout and visual system.
- `src/styles/animations.css` - subtle animation helpers.
- `public/` - static images, logos, hero portrait, and QuantBreach screenshots.
- `docs/` - architecture, decisions, runbook, handoff, and design notes.

## Build Model

- Local development uses `npm run dev`.
- Production output is generated with `npm run build`.
- Public local serving uses `npm run preview:public`, which runs Vite preview on `0.0.0.0:5174`.

## Public Hosting

Cloudflare Tunnel `tanveen-khan-site` routes public traffic to:

```text
http://127.0.0.1:5174
```

Configured public hostnames:

```text
tanveenkhan.com
www.tanveenkhan.com
```

Vite blocks unknown host headers by default, so `vite.config.js` explicitly allows both public hostnames under `server.allowedHosts` and `preview.allowedHosts`.

## Content Model

The site is resume-backed and intentionally avoids public trading PnL, account details, prop-firm specifics, and sensitive strategy rules. QuantBreach is framed as product/platform infrastructure: backtesting, tick-data processing, Python, DuckDB, REST APIs, market-data workflows, observability, and production-grade architecture.
