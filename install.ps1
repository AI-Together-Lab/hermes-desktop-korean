#Requires -Version 5.1
<#
.SYNOPSIS
    Hermes Agent 데스크톱 앱용 한국어 UI 오버레이 설치 스크립트 (Windows / PowerShell 5.1+)

.DESCRIPTION
    이 저장소의 locales\ko.desktop.yaml 과 desktop-plugins\* 폴더를
    Hermes 홈 디렉터리(기본: %LOCALAPPDATA%\hermes)에 복사합니다.
    기존 파일이 있으면 <파일>.bak_<yyyyMMdd_HHmmss> 로 백업한 뒤 덮어씁니다.
    hermes CLI 가 PATH 에 있으면 display.language 를 ko 로 설정합니다(실패는 경고만).

.PARAMETER HermesHome
    Hermes 홈 디렉터리. 비워 두면 다음 순서로 자동 탐지합니다.
    1) %LOCALAPPDATA%\hermes (존재할 때)  2) $HOME\.hermes

.PARAMETER SourceDir
    이 스크립트가 들어 있는 저장소 폴더. 기본값은 스크립트 위치($PSScriptRoot).

.PARAMETER DryRun
    실제로 아무것도 만들거나 덮어쓰지 않고, 예정된 작업만 출력합니다.

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\install.ps1 -DryRun
.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\install.ps1
#>
[CmdletBinding()]
param(
    [string]$HermesHome,
    [string]$SourceDir,
    [switch]$DryRun
)

$ErrorActionPreference = 'Stop'

try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch { }

function Write-Step {
    param([string]$Message)
    if ($DryRun) { Write-Host ("[dry-run] " + $Message) -ForegroundColor DarkGray }
    else { Write-Host $Message }
}
function Write-Info { param([string]$Message) Write-Host $Message }
function Write-WarnMsg { param([string]$Message) Write-Host ("[경고] " + $Message) -ForegroundColor Yellow }

function Resolve-TargetHermesHome {
    param([string]$Explicit)
    if (-not [string]::IsNullOrWhiteSpace($Explicit)) { return $Explicit }
    if (-not [string]::IsNullOrWhiteSpace($env:LOCALAPPDATA)) {
        $candidate = Join-Path $env:LOCALAPPDATA 'hermes'
        if (Test-Path -LiteralPath $candidate -PathType Container) { return $candidate }
    }
    $homeDir = $HOME
    if ([string]::IsNullOrWhiteSpace($homeDir)) { $homeDir = $env:USERPROFILE }
    if (-not [string]::IsNullOrWhiteSpace($homeDir)) { return (Join-Path $homeDir '.hermes') }
    throw "Hermes 홈 디렉터리를 확인할 수 없습니다. -HermesHome 으로 지정하세요."
}

# ---------------------------------------------------------------------------
# 1. 소스 / 대상 경로 확인
# ---------------------------------------------------------------------------
if ([string]::IsNullOrWhiteSpace($SourceDir)) {
    $sourceRoot = $PSScriptRoot
} else {
    if (-not (Test-Path -LiteralPath $SourceDir -PathType Container)) {
        throw "소스 폴더를 찾을 수 없습니다: $SourceDir"
    }
    $sourceRoot = (Resolve-Path -LiteralPath $SourceDir).Path
}
if ([string]::IsNullOrWhiteSpace($sourceRoot)) {
    throw "스크립트 위치를 확인할 수 없습니다. -SourceDir 로 저장소 폴더를 지정하세요."
}
$sourceRoot = (Resolve-Path -LiteralPath $sourceRoot).Path

$localeSource = Join-Path (Join-Path $sourceRoot 'locales') 'ko.desktop.yaml'
$pluginsSourceRoot = Join-Path $sourceRoot 'desktop-plugins'

if (-not (Test-Path -LiteralPath $localeSource -PathType Leaf)) {
    throw "소스 파일이 없습니다: $localeSource"
}
if (-not (Test-Path -LiteralPath $pluginsSourceRoot -PathType Container)) {
    throw "소스 폴더가 없습니다: $pluginsSourceRoot"
}

$pluginFolders = @()
foreach ($dir in (Get-ChildItem -LiteralPath $pluginsSourceRoot -Directory | Sort-Object Name)) {
    $js = Join-Path $dir.FullName 'plugin.js'
    if (Test-Path -LiteralPath $js -PathType Leaf) {
        $pluginFolders += [pscustomobject]@{ Name = $dir.Name; File = $js }
    }
}
if ($pluginFolders.Count -eq 0) {
    throw "desktop-plugins 아래에 plugin.js 를 가진 플러그인 폴더가 없습니다: $pluginsSourceRoot"
}

$hermesHomePath = Resolve-TargetHermesHome -Explicit $HermesHome
if (-not (Test-Path -LiteralPath $hermesHomePath -PathType Container)) {
    throw ("Hermes 홈 디렉터리를 찾을 수 없습니다: " + $hermesHomePath + "`n" +
           "Hermes Agent 데스크톱 앱을 먼저 한 번 실행했는지 확인하거나, -HermesHome 으로 경로를 지정하세요.")
}
$hermesHomePath = (Resolve-Path -LiteralPath $hermesHomePath).Path

$targetLocalesDir = Join-Path $hermesHomePath 'locales'
$targetLocale = Join-Path $targetLocalesDir 'ko.desktop.yaml'
$targetPluginsDir = Join-Path $hermesHomePath 'desktop-plugins'

$stamp = Get-Date -Format 'yyyyMMdd_HHmmss'

# ---------------------------------------------------------------------------
# 헤더
# ---------------------------------------------------------------------------
$modeLabel = "설치"
if ($DryRun) { $modeLabel = "설치 (dry-run: 실제 변경 없음)" }
Write-Info "== Hermes 데스크톱 한국어 UI 오버레이 $modeLabel =="
Write-Info "소스       : $sourceRoot"
Write-Info "Hermes 홈  : $hermesHomePath"
Write-Info ""

$createdDirs = @()
$copiedFiles = @()
$backupFiles = @()

# ---------------------------------------------------------------------------
# 2. 대상 폴더 생성
# ---------------------------------------------------------------------------
$neededDirs = @($targetLocalesDir, $targetPluginsDir)
foreach ($pf in $pluginFolders) {
    $neededDirs += (Join-Path $targetPluginsDir $pf.Name)
}
foreach ($d in $neededDirs) {
    if (Test-Path -LiteralPath $d -PathType Container) { continue }
    Write-Step "폴더 생성: $d"
    if (-not $DryRun) { New-Item -ItemType Directory -Path $d -Force | Out-Null }
    $createdDirs += $d
}

# ---------------------------------------------------------------------------
# 3. 파일 복사 (기존 파일은 타임스탬프 백업 후 덮어쓰기)
# ---------------------------------------------------------------------------
function Install-OneFile {
    param([string]$Source, [string]$Destination)
    if (Test-Path -LiteralPath $Destination -PathType Leaf) {
        $existingBak = $Destination + '.bak_' + $stamp
        Write-Step "백업: $Destination -> $existingBak"
        if (-not $DryRun) { Copy-Item -LiteralPath $Destination -Destination $existingBak -Force }
        $script:backupFiles += $existingBak
    } else {
        Write-Step "신규: $Destination"
    }
    Write-Step "복사: $Source -> $Destination"
    if (-not $DryRun) { Copy-Item -LiteralPath $Source -Destination $Destination -Force }
    $script:copiedFiles += $Destination
}

Install-OneFile -Source $localeSource -Destination $targetLocale
foreach ($pf in $pluginFolders) {
    $destJs = Join-Path (Join-Path $targetPluginsDir $pf.Name) 'plugin.js'
    Install-OneFile -Source $pf.File -Destination $destJs
}

# ---------------------------------------------------------------------------
# 4. display.language 설정 (hermes CLI 가 있을 때만, 실패는 경고)
# ---------------------------------------------------------------------------
Write-Info ""
$hermesCmd = $null
try {
    $hermesCmd = Get-Command -Name 'hermes' -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
} catch {
    $hermesCmd = $null
}

if ($null -eq $hermesCmd) {
    Write-WarnMsg "hermes CLI 를 PATH 에서 찾지 못해 display.language 설정을 건너뜁니다. 앱 설정에서 언어를 '한국어'로 직접 선택하세요."
} elseif ($DryRun) {
    Write-Step "실행 예정: hermes config set display.language ko"
} else {
    try {
        $cliOutput = & $hermesCmd.Source config set display.language ko 2>&1
        $cliCode = $LASTEXITCODE
        if ($cliCode -ne 0) {
            Write-WarnMsg ("hermes config set display.language ko 가 코드 " + $cliCode + " 로 종료되었습니다. 앱 설정에서 언어를 '한국어'로 직접 선택하세요.")
            if ($cliOutput) { Write-Info (([string]($cliOutput | Out-String)).Trim()) }
        } else {
            Write-Info "CLI 설정 완료: display.language = ko"
        }
    } catch {
        Write-WarnMsg ("hermes config 명령 실행 실패: " + $_.Exception.Message)
    }
}

# ---------------------------------------------------------------------------
# 5. 요약
# ---------------------------------------------------------------------------
Write-Info ""
Write-Info "== 요약 =="
if ($DryRun) { Write-Info "모드: dry-run (파일/폴더/설정 변경 없음)" }
else { Write-Info "모드: 실제 설치 완료" }

Write-Info ("복사할/복사된 파일: " + $copiedFiles.Count + "개")
foreach ($f in $copiedFiles) { Write-Info ("  - " + $f) }

if ($backupFiles.Count -gt 0) {
    Write-Info ("백업 생성: " + $backupFiles.Count + "개")
    foreach ($b in $backupFiles) { Write-Info ("  - " + $b) }
} else {
    Write-Info "백업 생성: 없음 (덮어쓴 기존 파일 없음)"
}

if ($createdDirs.Count -gt 0) {
    Write-Info ("폴더 생성: " + $createdDirs.Count + "개")
    foreach ($d in $createdDirs) { Write-Info ("  - " + $d) }
}

Write-Info ""
Write-Info "다음 단계: Hermes 데스크톱 앱을 트레이/작업 관리자에서 완전히 종료한 뒤 다시 실행하세요."
Write-Info "  (창만 닫는 것으로는 부족합니다. 앱이 백그라운드에 남아 있으면 변경 사항이 반영되지 않습니다.)"
