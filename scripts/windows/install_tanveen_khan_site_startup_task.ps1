param(
    [string]$TaskName = "Tanveen Khan Site Startup",
    [string]$LauncherPath = "C:\VScode\tanveen-khan-site\scripts\windows\start_tanveen_khan_site.ps1",
    [int]$BootDelaySeconds = 75
)

$ErrorActionPreference = "Stop"

$currentIdentity = [Security.Principal.WindowsIdentity]::GetCurrent()
$principalCheck = New-Object Security.Principal.WindowsPrincipal($currentIdentity)
$isAdmin = $principalCheck.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    throw "Run this script from an elevated PowerShell window: Start PowerShell as Administrator, then run this file."
}

if (-not (Test-Path -LiteralPath $LauncherPath)) {
    throw "Tanveen Khan site launcher not found: $LauncherPath"
}

$existing = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
if ($existing) {
    Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false
}

$taskCommand = "Start-Sleep -Seconds $BootDelaySeconds; & '$LauncherPath' -Quiet"
$action = New-ScheduledTaskAction `
    -Execute "powershell.exe" `
    -Argument "-NoProfile -ExecutionPolicy Bypass -Command `"$taskCommand`""

$trigger = New-ScheduledTaskTrigger -AtStartup

$principal = New-ScheduledTaskPrincipal `
    -UserId "SYSTEM" `
    -LogonType ServiceAccount `
    -RunLevel Highest

$settings = New-ScheduledTaskSettingsSet `
    -StartWhenAvailable `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -MultipleInstances IgnoreNew `
    -RestartCount 3 `
    -RestartInterval (New-TimeSpan -Minutes 1) `
    -ExecutionTimeLimit (New-TimeSpan -Minutes 10)

Register-ScheduledTask `
    -TaskName $TaskName `
    -Action $action `
    -Trigger $trigger `
    -Principal $principal `
    -Settings $settings `
    -Description "Starts the Tanveen Khan Vite portfolio preview on port 5174 after reboot without requiring user login." |
    Out-Null

Start-ScheduledTask -TaskName $TaskName

Write-Host "Registered and started scheduled task: $TaskName"
Write-Host "Tanveen Khan site should be listening on port 5174 after the task's boot delay/build completes."
