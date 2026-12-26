#Requires -Version 5.1
<#
.SYNOPSIS
    Hermes Agent 데스크톱 앱용 한국어 UI 오버레이 제거 스크립트 (Windows / PowerShell 5.1+)

.DESCRIPTION
    Hermes 홈 디렉터리에서 locales\ko.desktop.yaml 과
    desktop-plugins 아래의 ko-* 폴더(plugin.js가 있는 폴더)를 모두 삭제합니다.
    플러그인 목록은 하드코딩하지 않고 대상 desktop-plugins 폴더를 그때그때 열거합니다.
    설치 시 만들어진 *.bak_* 백업 파일은 건드리지 않습니다.

.PARAMETER HermesHome
    Hermes 홈 디렉터리. 비워 두면 %LOCALAPPDATA%\hermes (존재할 때) 또는 $HOME\.hermes.

.PARAMETER DryRun
    실제로 삭제하지 않고, 삭제 예정 항목만 출력합니다.

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\uninstall.ps1 -DryRun
.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\uninstall.ps1
#>
[CmdletBinding()]
param(
    [string]$HermesHome,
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

$hermesHomePath = Resolve-TargetHermesHome -Explicit $HermesHome
if (-not (Test-Path -LiteralPath $hermesHomePath -PathType Container)) {
    throw ("Hermes 홈 디렉터리를 찾을 수 없습니다: " + $hermesHomePath + "`n" +
           "-HermesHome 으로 경로를 지정하세요.")
}
$hermesHomePath = (Resolve-Path -LiteralPath $hermesHomePath).Path

$targetLocale = Join-Path (Join-Path $hermesHomePath 'locales') 'ko.desktop.yaml'
$targetPluginsDir = Join-Path $hermesHomePath 'desktop-plugins'

$modeLabel = "제거"
if ($DryRun) { $modeLabel = "제거 (dry-run: 실제 삭제 없음)" }
Write-Info "== Hermes 데스크톱 한국어 UI 오버레이 $modeLabel =="
Write-Info "Hermes 홈  : $hermesHomePath"
Write-Info ""

$removedItems = @()
$missingItems = @()

if (Test-Path -LiteralPath $targetLocale -PathType Leaf) {
    Write-Step "삭제: $targetLocale"
    if (-not $DryRun) { Remove-Item -LiteralPath $targetLocale -Force }
    $removedItems += $targetLocale
} else {
    $missingItems += $targetLocale
}

# plugin.js 를 가진 ko-* 하위 폴더를 동적으로 열거합니다 (하드코딩된 목록 없음).
$pluginFolders = @()
if (Test-Path -LiteralPath $targetPluginsDir -PathType Container) {
    $pluginFolders = @(
        Get-ChildItem -LiteralPath $targetPluginsDir -Directory |
            Where-Object { $_.Name -like 'ko-*' } |
            Where-Object { Test-Path -LiteralPath (Join-Path $_.FullName 'plugin.js') -PathType Leaf } |
            Sort-Object Name
    )
}

foreach ($dir in $pluginFolders) {
    $folder = $dir.FullName
    Write-Step "삭제 폴더: $folder"
    if (-not $DryRun) { Remove-Item -LiteralPath $folder -Recurse -Force }
    $removedItems += $folder
}

if ($pluginFolders.Count -eq 0) {
    Write-Info ("desktop-plugins 아래에 plugin.js 를 가진 ko-* 폴더가 없습니다: " + $targetPluginsDir)
}

Write-Info ""
Write-Info "== 요약 =="
if ($DryRun) { Write-Info "모드: dry-run (파일/폴더 삭제 없음)" }
else { Write-Info "모드: 실제 제거 완료" }
Write-Info ("삭제할/삭제된 항목: " + $removedItems.Count + "개")
foreach ($r in $removedItems) { Write-Info ("  - " + $r) }
if ($missingItems.Count -gt 0) {
    Write-Info ("이미 없는 항목: " + $missingItems.Count + "개")
    foreach ($m in $missingItems) { Write-Info ("  - " + $m) }
}
Write-Info ""
Write-Info "설치 시 만든 *.bak_* 백업 파일은 그대로 남겨 두었습니다. 필요 없으면 직접 삭제하세요."
Write-Info "언어 설정을 되돌리려면(선택): hermes config set display.language en"
Write-Info "Hermes 데스크톱 앱을 완전히 종료한 뒤 다시 실행하세요."
