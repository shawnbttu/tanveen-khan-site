# Portfolio Site Design Spec
**Original date:** 2026-03-25
**Current refresh:** 2026-06-03
**Domain:** tanveenkhan.com
**Project folder:** `C:\VScode\tanveen-khan-site`

## Current Direction

The live site is a polished, executive technical portfolio for Tanveen Khan. It positions Tanveen as a Principal Product Manager, Founder & CEO of QuantBreach, and product leader with 15+ years across fintech, SaaS billing, payments, commerce, data intelligence, and quantitative systems.

The site is intentionally resume-backed and avoids sensitive trading disclosures. QuantBreach is framed as a platform, data, backtesting, and execution-infrastructure story rather than a public trading-performance claim.

## Public Runtime

The portfolio runs as a Vite preview service behind Cloudflare Tunnel.

```text
Public URLs:
https://tanveenkhan.com
https://www.tanveenkhan.com

Local origin:
http://127.0.0.1:5174

Cloudflare Tunnel:
tanveen-khan-site
```

Cloudflare handles public HTTPS. The local Vite preview origin remains plain HTTP.

## Tech Stack

- Vite
- Vanilla JavaScript
- CSS split across `src/styles/main.css` and `src/styles/animations.css`
- Static assets in `public/`
- Formspree support through `VITE_FORMSPREE_ID`, with `mailto:` fallback when the environment variable is not configured
- No framework migration and no unnecessary runtime libraries

## Commands

```powershell
npm install
npm run dev
npm run build
npm run preview
npm run preview:public
```

Use `npm run preview:public` when serving the Cloudflare Tunnel origin.

## Project Structure

```text
C:\VScode\tanveen-khan-site\
  index.html
  vite.config.js
  package.json
  package-lock.json
  .gitignore
  README.md
  CHANGELOG.md
  docs\
  public\
    tanveen-hero.png
    favicon.svg
    quantbreach-home.png
    quantbreach-performance.png
    quantbreach-benchmarks.png
    quantbreach-daily-thesis.png
    quantbreach-card-check.png
    logos\
  src\
    main.js
    js\
      animations.js
      particles.js
    styles\
      main.css
      animations.css
```

## Site Sections

### Hero

- Uses `public/tanveen-hero.png` as the primary portrait.
- Headline and summary emphasize product leadership, scale, technical depth, and QuantBreach founder credibility.
- Includes primary CTA, secondary CTA, and high-signal achievement stats.
- Image crop is responsive and tuned for face and upper-torso visibility on mobile and desktop.

### About

- Concise product-leadership narrative with technical depth.
- Highlights fintech/SaaS platform ownership, AI/data systems, billing/payments, commerce, and cross-functional delivery.

### QuantBreach / Selected Work

- Featured as a selected platform project card.
- Focus areas: trading infrastructure, backtesting, tick-data processing, Python, DuckDB, REST APIs, platform architecture, dashboards, and secure operational workflow.
- Uses sanitized dark-mode screenshots only.
- Does not disclose public PnL, account details, prop-firm specifics, or sensitive strategy rules.

### Experience

- Section label is `Career Highlights`.
- Timeline covers QuantBreach, ABC Financial, Active/Aspira, and BPI Technologies.
- Highlights include `$1B+` annual platform ownership, `20%` forecast accuracy improvement through AI pricing models, `100M+` record zero-code Global Mass Updates platform, `500K-700K` user POS/licensing platform, `7%` YoY sales lift, healthcare/life-sciences SaaS delivery, and leadership across `50+` cross-functional contributors and offshore teams up to `120`.

### Skills

Grouped into:

- Product Strategy
- AI/Data
- Delivery
- Platforms
- Domains

### Contact

- Includes email, LinkedIn, GitHub, location, and contact form.
- Preserves Formspree behavior when `VITE_FORMSPREE_ID` is configured.
- Falls back to `mailto:` otherwise.

## Visual Requirements

- Executive technical, premium, clean, and confident.
- Fully responsive across mobile, tablet, and desktop.
- Mobile layout is purpose-built: readable hero, clean nav, stacked content, non-cramped cards, and no awkward image cropping.
- Cards have restrained radii and professional density.
- Dark mode QuantBreach screenshots are used so the project card visually matches the portfolio tone.
- Text encoding must stay clean ASCII-compatible in docs and UI copy.

## Motion Requirements

- Smooth, subtle scroll animations:
  - fade/slide reveals
  - restrained staggered cards and timeline items
  - no flashy effects
- Must respect `prefers-reduced-motion`.
- Particle and scroll-progress effects must not block interaction.

## Vite Host Allowlist

`vite.config.js` must allow both public hostnames for Cloudflare Tunnel usage:

```js
server: {
  allowedHosts: ['tanveenkhan.com', 'www.tanveenkhan.com'],
},
preview: {
  allowedHosts: ['tanveenkhan.com', 'www.tanveenkhan.com'],
},
```

## Validation Checklist

- `npm run build` passes.
- `http://127.0.0.1:5174` loads locally while preview is running.
- `https://tanveenkhan.com` and `https://www.tanveenkhan.com` load publicly.
- Nav anchors, mobile menu, theme toggle, contact form fallback, and external links work.
- Hero crop is acceptable on mobile and desktop.
- QuantBreach screenshots are dark-mode, sanitized, and visually aligned.
- No sensitive trading-performance numbers or strategy details appear.
