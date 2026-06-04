$ErrorActionPreference = "Stop"

$logPath = "C:\VScode\.codex-contex\tanveen-khan-site-startup-task-install.log"
$installerPath = "C:\VScode\tanveen-khan-site\scripts\windows\install_tanveen_khan_site_startup_task.ps1"

New-Item -ItemType Directory -Force -Path (Split-Path -Parent $logPath) | Out-Null
Start-Transcript -Path $logPath -Force | Out-Null

try {
    & $installerPath
    Write-Host "Install succeeded."
}
catch {
    Write-Host "Install failed: $($_.Exception.Message)"
    throw
}
finally {
    Stop-Transcript | Out-Null
}
