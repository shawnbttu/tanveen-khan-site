# Runbook

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Public Preview Runtime

The Cloudflare Tunnel origin expects the site on port `5174`.

```bash
npm run build
npm run preview:public
```

Expected local URL:

```text
http://127.0.0.1:5174
```

Expected public URLs:

```text
https://tanveenkhan.com
https://www.tanveenkhan.com
```

## No-Login Windows Startup

The machine-level startup task is:

```text
Tanveen Khan Site Startup
```

It runs as `SYSTEM` at computer startup, waits briefly for boot services to settle, then invokes:

```powershell
C:\VScode\tanveen-khan-site\scripts\windows\start_tanveen_khan_site.ps1 -Quiet
```

The launcher:

- stops any existing process listening on port `5174`
- runs a Vite production build
- starts `vite preview --host 0.0.0.0 --port 5174` as a hidden process

Install or refresh the task from an elevated PowerShell window:

```powershell
& 'C:\VScode\tanveen-khan-site\scripts\windows\install_tanveen_khan_site_startup_task.ps1'
```

If launching through UAC from a non-elevated shell, use:

```powershell
Start-Process powershell.exe -Verb RunAs -ArgumentList '-NoProfile -ExecutionPolicy Bypass -File "C:\VScode\tanveen-khan-site\scripts\windows\install_tanveen_khan_site_startup_task_elevated.ps1"'
```

Start it manually:

```powershell
Start-ScheduledTask -TaskName 'Tanveen Khan Site Startup'
```

Check task status:

```powershell
Get-ScheduledTask -TaskName 'Tanveen Khan Site Startup'
Get-ScheduledTaskInfo -TaskName 'Tanveen Khan Site Startup'
```

Logs:

```text
C:\VScode\.codex-contex\tanveen-khan-site-server.log
C:\VScode\.codex-contex\tanveen-khan-site-runtime.log
C:\VScode\.codex-contex\tanveen-khan-site-runtime.err.log
C:\VScode\.codex-contex\tanveen-khan-site-startup-task-install.log
```

## Cloudflare Tunnel

Tunnel name:

```text
tanveen-khan-site
```

Published application routes:

```text
tanveenkhan.com      -> HTTP 127.0.0.1:5174
www.tanveenkhan.com  -> HTTP 127.0.0.1:5174
```

Cloudflare provides public HTTPS. The local service should remain HTTP.

## DNS Notes

- The apex record should be a Cloudflare Tunnel record for `tanveen-khan-site`.
- `www` should also route to the tunnel.
- Remove registrar parking records such as `parkingpage.namecheap.com`.
- If the site shows Vite's blocked-host message, confirm `vite.config.js` includes both public hostnames in `preview.allowedHosts`.

## Verification

```powershell
Invoke-WebRequest -UseBasicParsing http://127.0.0.1:5174
Invoke-WebRequest -UseBasicParsing https://www.tanveenkhan.com
```

Expected title:

```text
Tanveen Khan | Principal Product Manager
```

## Troubleshooting

- `ERR_SSL_PROTOCOL_ERROR` on `localhost`: use `http://localhost:5174`, not HTTPS.
- Cloudflare timeout: confirm Vite preview is running and the tunnel route targets `HTTP 127.0.0.1:5174`.
- Site offline after reboot: check the `Tanveen Khan Site Startup` scheduled task and launcher logs.
- Namecheap parking page: delete stale `www` or apex DNS records that point to Namecheap parking.
- Vite blocked host: restart the preview server after updating `vite.config.js`.

## Notes

- Check `docs/HANDOVER.md` and the dated plan/spec notes before resuming larger redesign work.
