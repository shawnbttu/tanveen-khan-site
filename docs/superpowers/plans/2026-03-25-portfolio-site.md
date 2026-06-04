# tanveen-khan-site Implementation Note

## Summary
The portfolio site has been implemented in `C:\VScode\tanveen-khan-site` as a vanilla Vite single-page application. It was refreshed on 2026-06-03 into a resume-backed Principal Product Manager portfolio and is now public through Cloudflare Tunnel `tanveen-khan-site`.

## Delivered
- Vite scaffold with `index.html`, `package.json`, `vite.config.js`, `public/`, and `src/`
- Design system and responsive styles in `src/styles/main.css` and `src/styles/animations.css`
- JS behavior in `src/main.js`, `src/js/animations.js`, and `src/js/particles.js`
- Updated hero portrait in `public/tanveen-hero.png`
- Favicon in `public/favicon.svg`
- Experience logos in `public/logos/`
- QuantBreach collage assets in:
  - `public/quantbreach-home.png`
  - `public/quantbreach-performance.png`
  - `public/quantbreach-benchmarks.png`
  - `public/quantbreach-daily-thesis.png`
  - `public/quantbreach-card-check.png`

## Notable Implementation Details
- Social links are LinkedIn and GitHub only.
- Contact submission uses Formspree when `VITE_FORMSPREE_ID` is present and falls back to a JS-composed `mailto:` flow otherwise.
- Experience cards support graceful logo fallback behavior if an asset fails to load.
- The QuantBreach card no longer uses a text monogram; it now renders a four-panel visual collage from the local QuantBreach site.
- QuantBreach screenshots are dark-mode and sanitized so public imagery does not expose PnL, account details, prop-firm details, or sensitive strategy rules.
- Public serving uses `npm run preview:public` on `0.0.0.0:5174` behind Cloudflare Tunnel.
- `vite.config.js` allowlists `tanveenkhan.com` and `www.tanveenkhan.com` for Vite host-header checks.
- `src/main.js` includes a scroll-restoration guard so a normal reload opens at the top of the page unless a hash is explicitly present.

## Verification
- `npm install` completed successfully.
- `npm run build` passes successfully.
- `https://www.tanveenkhan.com` returns the portfolio through Cloudflare Tunnel.
- The built output is generated in `C:\VScode\tanveen-khan-site\dist`.
- The QuantBreach project card was visually checked after the collage integration.

## Next Steps
- Add a startup task for `npm run preview:public` if the public site should recover automatically after reboot.
- Add `.env.local` with `VITE_FORMSPREE_ID` for live contact submissions.
