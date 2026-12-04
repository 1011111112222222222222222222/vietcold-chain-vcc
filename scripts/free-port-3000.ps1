$ErrorActionPreference = 'SilentlyContinue'

$connnections = Get-NetTCPConnection -State Listen -LocalPort 3000
if ($connnections) {
    $processIds = $connnections | Select-Object -ExpandProperty OwningProcess -Unique
    foreach ($processId in $processIds) {
        Stop-Process -Id $processId -Force
    }

    Start-Sleep -Milliseconds 500
}

$remaining = Get-NetTCPConnection -State Listen -LocalPort 3000
if ($remaining) {
    throw 'Could not free port 3000.'
}

Write-Output 'Port 3000 is available.'
