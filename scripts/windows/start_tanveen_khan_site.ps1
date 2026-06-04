param(
    [switch]$Quiet
)

$ErrorActionPreference = "Stop"

$projectRoot = "C:\VScode\tanveen-khan-site"
$launcherLogPath = "C:\VScode\.codex-contex\tanveen-khan-site-server.log"
$runtimeOutLogPath = "C:\VScode\.codex-contex\tanveen-khan-site-runtime.log"
$runtimeErrLogPath = "C:\VScode\.codex-contex\tanveen-khan-site-runtime.err.log"
$port = 5174
$nodePath = "C:\Program Files\nodejs\node.exe"
$viteCliPath = Join-Path $projectRoot "node_modules\vite\bin\vite.js"

function Write-Log {
    param([string]$Message)

    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $entry = "[$timestamp] $Message"

    try {
        [System.IO.File]::AppendAllText($launcherLogPath, "$entry`r`n")
    }
    catch {
        Write-Warning "Tanveen Khan site launcher log write failed: $($_.Exception.Message)"
    }
}

New-Item -ItemType Directory -Force -Path (Split-Path -Parent $launcherLogPath) | Out-Null
New-Item -ItemType Directory -Force -Path (Split-Path -Parent $runtimeOutLogPath) | Out-Null
New-Item -ItemType Directory -Force -Path (Split-Path -Parent $runtimeErrLogPath) | Out-Null
Write-Log "Launcher invoked."

if (-not (Test-Path -LiteralPath $nodePath)) {
    Write-Log "Node executable not found: $nodePath"
    throw "Node executable not found: $nodePath"
}

if (-not (Test-Path -LiteralPath $viteCliPath)) {
    Write-Log "Vite CLI not found. Run npm install in $projectRoot first."
    throw "Vite CLI not found. Run npm install in $projectRoot first."
}

$existing = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique

if ($existing) {
    foreach ($procId in $existing) {
        if ($procId -le 0) {
            continue
        }

        try {
            Stop-Process -Id $procId -Force -ErrorAction Stop
            Write-Log "Stopped existing process on port $port (PID $procId)."
        }
        catch {
            Write-Log "Failed to stop PID $procId on port ${port}: $($_.Exception.Message)"
        }
    }
}

Write-Log "Running Vite build..."
$buildProc = Start-Process -FilePath $nodePath `
    -ArgumentList $viteCliPath, "build" `
    -WorkingDirectory $projectRoot `
    -WindowStyle Hidden `
    -Wait `
    -PassThru

if ($buildProc.ExitCode -ne 0) {
    Write-Log "Build failed with exit code $($buildProc.ExitCode). Aborting launch."
    throw "Tanveen Khan site build failed. Server not started."
}

Write-Log "Build succeeded."
Write-Log "Starting Vite preview on 0.0.0.0:$port..."

$process = Start-Process -FilePath $nodePath `
    -ArgumentList $viteCliPath, "preview", "--host", "0.0.0.0", "--port", "$port" `
    -WorkingDirectory $projectRoot `
    -WindowStyle Hidden `
    -RedirectStandardOutput $runtimeOutLogPath `
    -RedirectStandardError $runtimeErrLogPath `
    -PassThru

Write-Log "Started Tanveen Khan site preview PID $($process.Id)."

if (-not $Quiet) {
    Write-Output "Tanveen Khan site launcher started. Port: $port. PID: $($process.Id)"
}
