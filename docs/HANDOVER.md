# Handover - tanveen-khan-site
**Updated:** 2026-06-04

## Current Status
The site is running as a vanilla Vite single-page portfolio in:
`C:\VScode\tanveen-khan-site`

The app has been built and verified with `npm run build`. The public site is served through Cloudflare Tunnel `tanveen-khan-site` from the local Vite preview origin `http://127.0.0.1:5174`.

Public URLs:
- `https://tanveenkhan.com`
- `https://www.tanveenkhan.com`

## What Was Completed
- Refreshed the site into a resume-backed Principal Product Manager portfolio.
- Added updated hero portrait `public/tanveen-hero.png`.
- Added a single favicon asset at `public/favicon.svg`.
- Built/refined the hero, about, QuantBreach selected-work, experience, skills, contact, and footer sections.
- Implemented theme toggle, scroll progress, mobile menu, scroll spy, reveal animations, particle background, and contact form behavior.
- Added experience company logos with fallbacks under `public/logos/`.
- Replaced the QuantBreach project imagery with sanitized dark-mode screenshots sourced from the local QuantBreach site.
- Added a load-position fix in `src/main.js` so a normal reload opens at the top of the page instead of restoring an old mid-page scroll position.
- Added Vite host allowlists for `tanveenkhan.com` and `www.tanveenkhan.com`.
- Added `npm run preview:public` for the Cloudflare Tunnel runtime.
- Added no-login Windows startup automation through scheduled task `Tanveen Khan Site Startup`.

## Key Files
- App shell: `C:\VScode\tanveen-khan-site\index.html`
- Vite config: `C:\VScode\tanveen-khan-site\vite.config.js`
- Main behavior: `C:\VScode\tanveen-khan-site\src\main.js`
- Particle effect: `C:\VScode\tanveen-khan-site\src\js\particles.js`
- Reveal animation logic: `C:\VScode\tanveen-khan-site\src\js\animations.js`
- Main styles: `C:\VScode\tanveen-khan-site\src\styles\main.css`
- Animation styles: `C:\VScode\tanveen-khan-site\src\styles\animations.css`
- Build plan / implementation note: `C:\VScode\tanveen-khan-site\docs\superpowers\plans\2026-03-25-portfolio-site.md`
- Spec: `C:\VScode\tanveen-khan-site\docs\superpowers\specs\2026-03-25-portfolio-site-design.md`
- Startup launcher: `C:\VScode\tanveen-khan-site\scripts\windows\start_tanveen_khan_site.ps1`
- Startup task installer: `C:\VScode\tanveen-khan-site\scripts\windows\install_tanveen_khan_site_startup_task.ps1`
- Elevated installer wrapper: `C:\VScode\tanveen-khan-site\scripts\windows\install_tanveen_khan_site_startup_task_elevated.ps1`

## QuantBreach Collage Assets
These were captured from the local QuantBreach site in dark mode, then sanitized to avoid publishing performance numbers or sensitive trading details:
- `C:\VScode\tanveen-khan-site\public\quantbreach-home.png`
- `C:\VScode\tanveen-khan-site\public\quantbreach-performance.png`
- `C:\VScode\tanveen-khan-site\public\quantbreach-benchmarks.png`
- `C:\VScode\tanveen-khan-site\public\quantbreach-daily-thesis.png`
- `C:\VScode\tanveen-khan-site\public\quantbreach-card-check.png`

Source site path for future recaptures:
`C:\VScode\quantbreach-site-refined`

## Recent Fixes
- Added a Windows scheduled task that runs as `SYSTEM` at computer startup, rebuilds the site, and starts Vite preview on port `5174` without requiring user login.
- Updated the Experience section heading to `Career Highlights`.
- Fixed Vite blocked-host behavior for Cloudflare Tunnel by allowing `tanveenkhan.com` and `www.tanveenkhan.com`.
- Removed stale Namecheap parking DNS from the public route flow and confirmed `www.tanveenkhan.com` serves the portfolio.
- Adjusted experience logo presentation so ABC, Active Network, and BPI render more cleanly.
- Fixed the apparent "page starts in Projects" regression by preventing normal reloads from restoring an old scroll position.
- Verified the QuantBreach collage renders cleanly inside the project card.

## How To Resume
1. Start in `C:\VScode`.
2. Open `C:\VScode\.codex-contex\CONTINUITY.md`.
3. Work in `C:\VScode\tanveen-khan-site`.
4. Run `npm run dev` for local development or `npm run preview:public` for the Cloudflare Tunnel runtime.

## Public Runtime
To serve the public tunnel target:

```powershell
cd C:\VScode\tanveen-khan-site
npm run build
npm run preview:public
```

Expected local URL:
`http://127.0.0.1:5174`

## Startup Task

Task name:
`Tanveen Khan Site Startup`

Installer:

```powershell
& 'C:\VScode\tanveen-khan-site\scripts\windows\install_tanveen_khan_site_startup_task.ps1'
```

Logs:

```text
C:\VScode\.codex-contex\tanveen-khan-site-server.log
C:\VScode\.codex-contex\tanveen-khan-site-runtime.log
C:\VScode\.codex-contex\tanveen-khan-site-runtime.err.log
C:\VScode\.codex-contex\tanveen-khan-site-startup-task-install.log
```

## Recommended Next Steps
- Add `.env.local` with `VITE_FORMSPREE_ID=...` if live contact submissions are needed.

## Notes
- Use `C:\VScode\tanveen-khan-site` as the canonical project path.
- Do not publish trading PnL, prop-firm specifics, account details, or sensitive strategy rules in QuantBreach screenshots or copy.
