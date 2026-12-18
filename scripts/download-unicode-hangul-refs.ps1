#!/usr/bin/env pwsh

#requires -Version 7.0
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$dest = Join-Path $HOME 'Temp/unicode-hangul-refs'
New-Item -ItemType Directory -Force -Path $dest | Out-Null

$urls = @(
    'https://www.unicode.org/Public/18.0.0/charts/PDF/UAC00.pdf'
    'https://www.unicode.org/Public/18.0.0/charts/PDF/U1100.pdf'
    'https://www.unicode.org/Public/18.0.0/charts/PDF/U3130.pdf'
    'https://www.unicode.org/Public/18.0.0/charts/PDF/UA960.pdf'
    'https://www.unicode.org/Public/18.0.0/charts/PDF/UD7B0.pdf'
    'https://www.unicode.org/Public/18.0.0/charts/PDF/UFF00.pdf'
    'https://www.unicode.org/Public/UNIDATA/Blocks.txt'
)

Write-Host "저장 폴더: $dest" -ForegroundColor Cyan

foreach ($url in $urls) {
    $fileName = Split-Path -Path $url -Leaf
    $outPath = Join-Path -Path $dest -ChildPath $fileName

    try {
        Write-Host "다운로드 중: $fileName ..." -NoNewline
        Invoke-WebRequest -Uri $url -OutFile $outPath -ErrorAction Stop
        Write-Host " 완료" -ForegroundColor Green
    }
    catch {
        Write-Host " 실패" -ForegroundColor Red
        Write-Error "다운로드 중 오류가 발생하여 작업을 중지합니다: $url`n$($_.Exception.Message)" -ErrorAction Continue
        exit 1
    }
}

Write-Host "모든 파일 다운로드 완료." -ForegroundColor Green
