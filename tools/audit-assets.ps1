<#
.SYNOPSIS
    [VA-02] Audit Asset e Stili CSS per AMICO 5 Creative Suite
.DESCRIPTION
    Scansiona le cartelle asset e temi dei moduli AMICO 5 verificando:
    - Dimensioni standard delle icone PNG (16, 24, 32, 48, 64, 128 px)
    - Nomi file puliti (solo minuscole, numeri, trattini e underscore)
    - Integrita' delle immagini e dimensione > 0 byte
    - Assenza di UTF-8 BOM nei file .css, .svg e .json
.EXAMPLE
    .\audit-assets.ps1 -RootPath "C:\Progetti\AMICO5"
#>

param (
    [string]$RootPath = (Resolve-Path "$PSScriptRoot\..").Path,
    [string]$ReportPath = "$PSScriptRoot\..\docs\plans\audit-assets-report.txt"
)

Add-Type -AssemblyName System.Drawing

$AllowedIconSizes = @(16, 24, 32, 48, 64, 128)
$ImageExtensions = @(".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico")
$TextExtensions  = @(".css", ".svg", ".json")
$ExcludedDirs    = @("node_modules", ".git", "dist", "build", ".vite")

$Issues = [System.Collections.Generic.List[string]]::new()
$Stats = @{
    PngChecked  = 0
    CssChecked  = 0
    BomFound    = 0
    SizeWarning = 0
    NameWarning = 0
    CorruptFile = 0
}

function Test-HasUtf8Bom {
    param ([string]$FilePath)
    $bytes = [System.IO.File]::ReadAllBytes($FilePath)
    if ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
        return $true
    }
    return $false
}

Write-Host "=== [VA-02] AVVIO AUDIT ASSET & CSS AMICO 5 ===" -ForegroundColor Cyan
Write-Host "Cartella radice: $RootPath`n" -ForegroundColor Gray

# Recupera tutti i file escludendo cartelle di sistema/build
$AllFiles = Get-ChildItem -Path $RootPath -Recurse -File -ErrorAction SilentlyContinue | Where-Object {
    $fullPath = $_.FullName
    $skip = $false
    foreach ($ex in $ExcludedDirs) {
        if ($fullPath -match "[\\/]$ex([\\/]|$)") {
            $skip = $true
            break
        }
    }
    -not $skip
}

foreach ($file in $AllFiles) {
    $relPath = $file.FullName.Substring($RootPath.Length).TrimStart('\', '/')
    $ext = $file.Extension.ToLower()

    # 1. Controllo file vuoti
    if ($file.Length -eq 0) {
        $Issues.Add("[ERRORE-VUOTO] File da 0 byte: $relPath")
        $Stats.CorruptFile++
        continue
    }

    # 2. Controllo convenzione nomi su asset e stili
    if ($ImageExtensions -contains $ext -or $TextExtensions -contains $ext) {
        if ($file.Name -cmatch "[^a-z0-9._-]") {
            $Issues.Add("[NOME-FILE] Caratteri maiuscoli o spazi non consigliati: $relPath")
            $Stats.NameWarning++
        }
    }

    # 3. Controllo immagini PNG (soprattutto nelle cartelle icon / ui / assets)
    if ($ext -eq ".png") {
        $Stats.PngChecked++
        try {
            $img = [System.Drawing.Image]::FromFile($file.FullName)
            $w = $img.Width
            $h = $img.Height
            $img.Dispose()

            # Verifica se e' un'icona o elemento UI
            if ($relPath -match "(icon|ui|tool|cursor)") {
                if ($w -ne $h -or ($AllowedIconSizes -notcontains $w)) {
                    $Issues.Add("[DIMENSIONE-ICONA] ${w}x${h} px (atteso 16/24/32/48/64/128 quadrato): $relPath")
                    $Stats.SizeWarning++
                }
            }
        }
        catch {
            $Issues.Add("[IMMAGINE-CORROTTA] Impossibile leggere PNG: $relPath")
            $Stats.CorruptFile++
        }
    }

    # 4. Controllo UTF-8 senza BOM per CSS, SVG e JSON
    if ($TextExtensions -contains $ext) {
        if ($ext -eq ".css") { $Stats.CssChecked++ }
        if (Test-HasUtf8Bom -FilePath $file.FullName) {
            $Issues.Add("[UTF8-BOM] Rilevato BOM non ammesso: $relPath")
            $Stats.BomFound++
        }
    }
}

# Costruzione Report
$Header = @(
    "REPORT AUDIT ASSET & CSS - AMICO 5 CREATIVE SUITE ([VA-02])",
    "Data: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')",
    "Percorso: $RootPath",
    "------------------------------------------------------------",
    "PNG analizzati       : $($Stats.PngChecked)",
    "CSS analizzati       : $($Stats.CssChecked)",
    "Avvisi dimensioni    : $($Stats.SizeWarning)",
    "Avvisi nomi file     : $($Stats.NameWarning)",
    "File con UTF-8 BOM   : $($Stats.BomFound)",
    "File corrotti/vuoti  : $($Stats.CorruptFile)",
    "------------------------------------------------------------",
    ""
)

$ReportLines = $Header + $(if ($Issues.Count -gt 0) { $Issues } else { @("Nessuna anomalia rilevata! Tutti gli asset rispettano gli standard.") })

# Assicura che la cartella del report esista e salva in UTF-8 senza BOM
$ReportDir = Split-Path -Parent $ReportPath
if (-not (Test-Path $ReportDir)) {
    New-Item -ItemType Directory -Path $ReportDir -Force | Out-Null
}
$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllLines($ReportPath, $ReportLines, $Utf8NoBom)

# Output a console
$Header | ForEach-Object { Write-Host $_ }
if ($Issues.Count -gt 0) {
    Write-Host "Rilevate $($Issues.Count) segnalazioni. Prime 15:" -ForegroundColor Yellow
    $Issues | Select-Object -First 15 | ForEach-Object { Write-Host "  $_" -ForegroundColor DarkYellow }
    Write-Host "`nReport completo salvato in: $ReportPath" -ForegroundColor Cyan
} else {
    Write-Host "Audit superato senza errori!" -ForegroundColor Green
}