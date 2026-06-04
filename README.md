# Tanveen Khan Site

Single-page portfolio site for Tanveen Khan, focused on Principal Product Manager positioning, fintech/SaaS scale, AI/data product leadership, and QuantBreach as a selected trading-technology platform story.

## Status

- Local project: `C:\VScode\tanveen-khan-site`
- Public URL: `https://www.tanveenkhan.com`
- Tunnel target: `http://127.0.0.1:5174`
- Runtime: Vite preview behind Cloudflare Tunnel `tanveen-khan-site`
- Startup automation: Windows scheduled task `Tanveen Khan Site Startup`

## Current Site

- Hero uses `public/tanveen-hero.png`.
- Resume-backed content highlights ABC Financial, Active/Aspira, BPI Technologies, and QuantBreach.
- QuantBreach imagery uses sanitized dark-mode screenshots from the local QuantBreach site.
- Public Vite preview hostnames are allowlisted in `vite.config.js` for `tanveenkhan.com` and `www.tanveenkhan.com`.

## Stack

- Vite
- Vanilla JavaScript
- CSS modules split under `src/styles/`
- Static assets in `public/`

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run preview:public
```

Use `npm run preview:public` for the Cloudflare Tunnel-backed runtime.

## Windows Startup

The no-login startup task is managed by:

```powershell
C:\VScode\tanveen-khan-site\scripts\windows\install_tanveen_khan_site_startup_task.ps1
C:\VScode\tanveen-khan-site\scripts\windows\start_tanveen_khan_site.ps1
```

The task runs as `SYSTEM` at computer startup, builds the Vite bundle, then starts preview on port `5174`.

## Documentation

- `docs/ARCHITECTURE.md`
- `docs/DECISIONS.md`
- `docs/RUNBOOK.md`
- `docs/HANDOVER.md`
