#Requires -Version 7.0
<#
.SYNOPSIS
    Angular 도메인(CRUD 페이지 묶음)을 한 번에 만든다.

.DESCRIPTION
    src/app/pages/<name>/ 아래에 다음을 생성한다.

        <name>/                 부모 레이아웃 (<router-outlet />)
        <name>-home/            홈
        <name>-list/            목록
        <name>-create/          작성·수정 공용
        <name>-read/            상세
        services/<name>.service.ts   CRUD 서비스
        interfaces/i-<name>.ts       Base / View / Payload
        <name>.routes.ts             lazy 라우트

    이어서 menu-data.ts 의 Paths 와 상위 라우트 파일에 등록하고,
    이번에 건드린 파일만 골라서 git 커밋한다.

    프로젝트마다 다른 부분은 아래 [설정] 블록 한 곳에만 모아 두었다.

.PARAMETER Name
    도메인 이름. 소문자 kebab-case (예: diary, my-diary)

.PARAMETER NoRegister
    menu-data / 라우트 파일 자동 등록을 건너뛴다.

.PARAMETER NoCommit
    git 커밋을 하지 않는다.

.EXAMPLE
    ./scripts/New-Domain.ps1 diary

.EXAMPLE
    ./scripts/New-Domain.ps1 my-diary -NoCommit
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory, Position = 0)]
    [ValidatePattern('^[a-z][a-z0-9]*(-[a-z0-9]+)*$',
        ErrorMessage = '소문자 kebab-case 로 입력하세요. (예: diary, my-diary)')]
    [string]$Name,

    [switch]$NoRegister,
    [switch]$NoCommit
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

# ════════════════════════════════════════════════════════════════
#  설정 — 사이트마다 다르면 여기만 고친다
# ════════════════════════════════════════════════════════════════
$Config = @{
    AppDir            = 'src/app'
    PagesDir          = 'pages'                              # AppDir 아래 페이지 루트
    Parts             = @('home', 'list', 'create', 'read')  # 부모 아래 만들 하위 컴포넌트

    MenuDataFile      = 'src/app/data/menu-data.ts'          # Paths 객체가 있는 파일
    RoutesFiles       = @('src/app/app.routes.sub.ts',       # 위에서부터 먼저 발견된 파일에 등록
        'src/app/app.routes.ts')
    RouteFactory      = 'src/app/pages/route.factor.ts'      # 이 파일이 있으면 buildStandardRoutes 방식 사용

    BaseServiceImport = "import { BaseService } from '@services/base/base.service';"
    ResponseImport    = "import { IResponse } from '@interfaces/api/i-response';"
}

# ════════════════════════════════════════════════════════════════
#  템플릿 — {{Name}} = kebab, {{Pascal}} = PascalCase
# ════════════════════════════════════════════════════════════════
$Tpl = @{}

$Tpl.Interface = @'
export interface I{{Pascal}}Base {
  // TODO: 공통 필드를 채워 넣으세요.
}

export interface I{{Pascal}}View extends I{{Pascal}}Base {
  id: number;
}

export interface I{{Pascal}}Payload extends I{{Pascal}}Base {
  id?: number;
}
'@

$Tpl.Service = @'
import { Service } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
{{ResponseImport}}
{{BaseServiceImport}}
import { I{{Pascal}}Payload, I{{Pascal}}View } from '../interfaces/i-{{Name}}';

@Service()
export class {{Pascal}}Service extends BaseService {

  // ── READ ───────────────────────────────────
  readonly list = httpResource<I{{Pascal}}View[]>(() => this.apiUrl);

  // ── CREATE / UPDATE ────────────────────────
  async upsert(payload: I{{Pascal}}Payload, id?: number): Promise<IResponse> {
    const res = id
      ? await firstValueFrom(this.http.put<IResponse>(`${this.apiUrl}/Update/${id}`, payload))
      : await firstValueFrom(this.http.post<IResponse>(`${this.apiUrl}/Create`, payload));
    if (res.isSuccess) this.list.reload();
    return res;
  }

  // ── DELETE ─────────────────────────────────
  async delete(id: number): Promise<IResponse> {
    const res = await firstValueFrom(this.http.delete<IResponse>(`${this.apiUrl}/Delete/${id}`));
    if (res.isSuccess) this.list.reload();
    return res;
  }
}
'@

# route.factor 가 없는 프로젝트용 — 외부 의존 없이 자급자족
$Tpl.Routes = @'
import { Routes } from '@angular/router';

export default [
  {
    path: '',
    loadComponent: () => import('./{{Name}}/{{Name}}'),
    children: [
      { path: '', pathMatch: 'full', loadComponent: () => import('./{{Name}}-home/{{Name}}-home') },
      { path: 'list', loadComponent: () => import('./{{Name}}-list/{{Name}}-list') },
      { path: 'create', loadComponent: () => import('./{{Name}}-create/{{Name}}-create') },
      { path: 'update/:id', loadComponent: () => import('./{{Name}}-create/{{Name}}-create') },
      { path: 'read/:id', loadComponent: () => import('./{{Name}}-read/{{Name}}-read') },
    ],
  },
] satisfies Routes;
'@

# route.factor 가 있는 프로젝트용
$Tpl.RoutesFactory = @'
import { getTitle } from '{{MenuDataImport}}';
import { buildStandardRoutes } from '{{FactoryImport}}';

export default buildStandardRoutes(['{{Pascal}}'], getTitle);
'@

$Tpl.PathsEntry = @'
  {{Pascal}}: {
    url: '{{Name}}',
    title: '{{Pascal}}',
    ko: '',
    hj: '',
    en: '{{Pascal}}',
    tooltip: '',
  },
'@

$Tpl.RouteEntry = @'
  {
    path: {{PathExpr}},
    loadChildren: () => import('{{RoutesImport}}'),
  },
'@

# ════════════════════════════════════════════════════════════════
#  헬퍼
# ════════════════════════════════════════════════════════════════
$Utf8 = [System.Text.UTF8Encoding]::new($false)   # BOM 없는 UTF-8

function Write-Step([string]$Text) { Write-Host "`n▶ $Text" -ForegroundColor Yellow }
function Write-Ok([string]$Text) { Write-Host "  ✔ $Text" -ForegroundColor Green }
function Write-Warn([string]$Text) { Write-Host "  ⚠ $Text" -ForegroundColor DarkYellow }

function Read-Text([string]$Path) { [IO.File]::ReadAllText($Path, $Utf8) }

function Write-Text([string]$Path, [string]$Content) {
    New-Item -ItemType Directory -Force -Path (Split-Path $Path -Parent) | Out-Null
    [IO.File]::WriteAllText($Path, ($Content -replace "`r`n", "`n"), $Utf8)
}

function Expand-Template([string]$Template, [hashtable]$Values) {
    foreach ($key in $Values.Keys) { $Template = $Template.Replace("{{$key}}", $Values[$key]) }
    $Template
}

function ConvertTo-Pascal([string]$Text) {
    ($Text -split '-' | ForEach-Object { $_.Substring(0, 1).ToUpper() + $_.Substring(1) }) -join ''
}

function Find-WorkspaceRoot {
    $dir = Get-Item -LiteralPath (Get-Location).Path
    while ($dir) {
        if (Test-Path (Join-Path $dir.FullName 'angular.json')) { return $dir.FullName }
        $dir = $dir.Parent
    }
    throw 'angular.json 을 찾을 수 없습니다. Angular 프로젝트 안에서 실행하세요.'
}

function Find-NgBinary([string]$Root) {
    # 프로젝트에 설치된 ng 를 우선 사용 → 프로젝트와 CLI 버전이 항상 일치한다.
    $local = @('node_modules/.bin/ng', 'node_modules/.bin/ng.cmd') |
    ForEach-Object { Join-Path $Root $_ } |
    Where-Object { Test-Path $_ } |
    Select-Object -First 1
    if ($local) { return $local }

    $global = (Get-Command ng -ErrorAction SilentlyContinue)?.Source
    if ($global) { return $global }

    throw 'ng 를 찾을 수 없습니다. 먼저 의존성을 설치하세요. (pnpm install)'
}

function Invoke-Ng {
    $output = & $NgBin @args 2>&1
    if ($LASTEXITCODE -ne 0) {
        $output | ForEach-Object { Write-Host $_ }
        throw "ng $($args -join ' ') 실패"
    }
}

function Get-RelativeImport([string]$From, [string]$To) {
    $rel = [IO.Path]::GetRelativePath((Split-Path $From -Parent), $To) -replace '\\', '/' -replace '\.ts$', ''
    $rel.StartsWith('.') ? $rel : "./$rel"
}

function ConvertTo-DefaultExport([string]$File) {
    Write-Text $File ((Read-Text $File) -replace '(?m)^export class ', 'export default class ')
}

function Add-RouterOutlet([string]$TsFile, [string]$HtmlFile) {
    $ts = Read-Text $TsFile
    if ($ts -notmatch 'imports:\s*\[\s*\]') {
        Write-Warn "$(Split-Path $TsFile -Leaf): imports 배열을 찾지 못해 RouterOutlet 을 직접 추가해야 합니다."
        return
    }
    $ts = $ts -replace 'imports:\s*\[\s*\]', 'imports: [RouterOutlet]'
    $ts = $ts -replace '(?s)\A(import [^\n]*\n)', "`$1import { RouterOutlet } from '@angular/router';`n"
    Write-Text $TsFile $ts
    Write-Text $HtmlFile "<router-outlet />`n"
}

# 배열/객체의 끝(또는 지정한 앵커) 앞에 항목을 끼워 넣는다. 앞 항목에 쉼표가 없으면 보정한다.
function Add-Entry([string]$File, [string[]]$Anchors, [string]$Snippet) {
    $text = Read-Text $File
    foreach ($pattern in $Anchors) {
        $hits = [regex]::Matches($text, $pattern)
        if ($hits.Count -eq 0) { continue }

        $at = $hits[$hits.Count - 1].Index
        $before = $text.Substring(0, $at)
        $head = $before.TrimEnd()
        $indent = ($before.Substring($head.Length) -split "`n")[-1]   # 앵커 줄의 들여쓰기 보존
        $comma = ($head -match '[\[{,]$') ? '' : ','

        Write-Text $File ($head + $comma + "`n" + $Snippet + "`n" + $indent + $text.Substring($at))
        return $true
    }
    return $false
}

# ════════════════════════════════════════════════════════════════
#  실행
# ════════════════════════════════════════════════════════════════
try {
    $Root = Find-WorkspaceRoot
    Push-Location $Root

    $NgBin = Find-NgBinary $Root
    $Pascal = ConvertTo-Pascal $Name
    $DomainDir = Join-Path $Root "$($Config.AppDir)/$($Config.PagesDir)/$Name"
    $Values = @{
        Name              = $Name
        Pascal            = $Pascal
        BaseServiceImport = $Config.BaseServiceImport
        ResponseImport    = $Config.ResponseImport
    }

    if (Test-Path $DomainDir) {
        throw "'$Name' 도메인이 이미 있습니다: $($DomainDir.Replace($Root, '.'))`n   직접 수정한 코드를 지킬 수 있도록 덮어쓰지 않습니다. 폴더를 지우고 다시 실행하세요."
    }

    # 등록 대상 파일 확인
    $MenuFile = Join-Path $Root $Config.MenuDataFile
    $RoutesFile = $Config.RoutesFiles | ForEach-Object { Join-Path $Root $_ } | Where-Object { Test-Path $_ } | Select-Object -First 1
    $FactoryFile = Join-Path $Root $Config.RouteFactory
    $UseFactory = Test-Path $FactoryFile
    $RegisterFiles = @()
    if (-not $NoRegister) {
        if (Test-Path $MenuFile) { $RegisterFiles += $MenuFile }
        if ($RoutesFile) { $RegisterFiles += $RoutesFile }
    }

    # 커밋 안전장치: 등록 대상 파일에 내 작업 중인 변경이 있으면 섞이지 않도록 중단
    $InGit = (git -C $Root rev-parse --is-inside-work-tree 2>$null) -eq 'true'
    if ($InGit -and -not $NoCommit -and $RegisterFiles) {
        $dirty = git -C $Root status --porcelain -- $RegisterFiles
        if ($dirty) {
            throw "커밋되지 않은 변경이 있는 파일을 수정해야 합니다. 먼저 커밋하거나 -NoCommit 으로 실행하세요.`n$($dirty -join "`n")"
        }
    }

    Write-Host "🖋️  '$Name' 도메인 생성을 시작합니다." -ForegroundColor Cyan

    # 1. 컴포넌트 (부모 + 하위)
    Write-Step '컴포넌트 생성'
    $components = @($Name) + ($Config.Parts | ForEach-Object { "$Name-$_" })
    foreach ($c in $components) {
        Invoke-Ng generate component "$($Config.PagesDir)/$Name/$c"
        ConvertTo-DefaultExport (Join-Path $DomainDir "$c/$c.ts")   # lazy 라우트용 export default
        Write-Ok $c
    }
    if (-not $UseFactory) {
        Add-RouterOutlet (Join-Path $DomainDir "$Name/$Name.ts") (Join-Path $DomainDir "$Name/$Name.html")
    }

    # 2. 인터페이스 · 서비스 · 라우트
    Write-Step '인터페이스 · 서비스 · 라우트 파일'
    Write-Text (Join-Path $DomainDir "interfaces/i-$Name.ts")       (Expand-Template $Tpl.Interface $Values)
    Write-Ok "interfaces/i-$Name.ts"
    Write-Text (Join-Path $DomainDir "services/$Name.service.ts")   (Expand-Template $Tpl.Service $Values)
    Write-Ok "services/$Name.service.ts"

    $DomainRoutes = Join-Path $DomainDir "$Name.routes.ts"
    if ($UseFactory) {
        $Values.MenuDataImport = Get-RelativeImport $DomainRoutes $MenuFile
        $Values.FactoryImport = Get-RelativeImport $DomainRoutes $FactoryFile
        Write-Text $DomainRoutes (Expand-Template $Tpl.RoutesFactory $Values)
    }
    else {
        Write-Text $DomainRoutes (Expand-Template $Tpl.Routes $Values)
    }
    Write-Ok "$Name.routes.ts  ($($UseFactory ? 'buildStandardRoutes' : 'standalone'))"

    # 3. 등록
    if (-not $NoRegister) {
        Write-Step 'menu-data / 라우트 등록'

        if (Test-Path $MenuFile) {
            if ((Read-Text $MenuFile) -match "(?m)^\s*$Pascal\s*:\s*\{") {
                Write-Warn "menu-data: $Pascal 이(가) 이미 있어 건너뜁니다."
            }
            elseif (Add-Entry $MenuFile @('\}\s*as const satisfies') (Expand-Template $Tpl.PathsEntry $Values)) {
                Write-Ok "menu-data.ts  Paths.$Pascal"
            }
            else { Write-Warn 'menu-data: Paths 객체의 끝(`} as const satisfies`)을 찾지 못했습니다. 직접 추가하세요.' }
        }
        else { Write-Warn "menu-data 파일이 없어 건너뜁니다: $($Config.MenuDataFile)" }

        if ($RoutesFile) {
            $routesText = Read-Text $RoutesFile
            $routeValues = @{
                PathExpr     = ($routesText -match '\bPaths\b') ? "Paths.$Pascal.url" : "'$Name'"
                RoutesImport = Get-RelativeImport $RoutesFile $DomainRoutes
            }
            $anchors = @(
                '\{\s*path:\s*[''"]\*\*[''"]',                      # 와일드카드가 있으면 그 앞에
                '\]\s*(?:(?:as|satisfies)\s+Routes)?\s*;'           # 없으면 배열 끝에
            )
            if ($routesText -match [regex]::Escape($routeValues.RoutesImport)) {
                Write-Warn "$(Split-Path $RoutesFile -Leaf): 이미 등록되어 있어 건너뜁니다."
            }
            elseif (Add-Entry $RoutesFile $anchors (Expand-Template $Tpl.RouteEntry $routeValues)) {
                Write-Ok "$(Split-Path $RoutesFile -Leaf)  → $Name"
            }
            else { Write-Warn "$(Split-Path $RoutesFile -Leaf): 배열의 끝을 찾지 못했습니다. 직접 추가하세요." }
        }
        else { Write-Warn "라우트 파일을 찾지 못해 건너뜁니다: $($Config.RoutesFiles -join ', ')" }
    }

    # 4. 커밋 — 이번에 만든 것만
    if ($InGit -and -not $NoCommit) {
        Write-Step 'git 커밋'
        $paths = @($DomainDir) + $RegisterFiles
        git -C $Root add -- $paths | Out-Null
        git -C $Root commit -m "feat: scaffold $Name domain" -- $paths | Out-Null
        if ($LASTEXITCODE -ne 0) { throw 'git commit 실패' }
        Write-Ok "feat: scaffold $Name domain"
    }

    # 결과
    Write-Host "`n✅ '$Name' 도메인 생성 완료!" -ForegroundColor Green
    Write-Host @"

   $($Config.PagesDir)/$Name/
   ├── $Name/               부모 레이아웃
   ├── $Name-home/          홈
   ├── $Name-list/          목록
   ├── $Name-create/        작성 · 수정 공용
   ├── $Name-read/          상세
   ├── interfaces/i-$Name.ts
   ├── services/$Name.service.ts
   └── $Name.routes.ts

"@
}
catch {
    Write-Host "`n❌ $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
finally {
    Pop-Location -ErrorAction SilentlyContinue
}


<#
# 프로젝트의 scripts/ 폴더에 넣고, 프로젝트 안 어디서든 실행
./scripts/New-Domain.ps1 diary
./scripts/New-Domain.ps1 my-notes -NoCommit     # 커밋 없이
./scripts/New-Domain.ps1 diary -NoRegister      # menu-data, 라우트 자동 등록 없이

#>
