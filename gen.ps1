#!/usr/bin/env pwsh
<#
.SYNOPSIS
  표준 라우팅 도메인을 만든다.
.EXAMPLE
  ./gen.ps1 canon                                  # CRUD 전부, 기본 메뉴
.EXAMPLE
  ./gen.ps1 notice -Pages dashboard,list -Ko 알림 -TopMenu
.EXAMPLE
  ./gen.ps1 study -Pages dashboard -Menu custom -Ko 공부
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory, Position = 0)][string]$Domain,     # 소문자-kebab
    [ValidateSet('dashboard', 'list', 'create', 'update', 'read')]
    [string[]]$Pages = @('dashboard', 'list', 'create', 'update', 'read'),
    [ValidateSet('auto', 'custom', 'both')][string]$Menu = 'auto',
    [string]$Ko = '',
    [switch]$TopMenu,      # 상단 메뉴에도 올린다
    [switch]$NoCommit
)
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $true

if ($Domain -cnotmatch '^[a-z][a-z0-9]*(-[a-z][a-z0-9]*)*$') { throw "도메인 이름은 소문자-kebab: $Domain" }
$Pages = @($Pages | ForEach-Object ToLower | Select-Object -Unique)
$name = -join ($Domain -split '-' | ForEach-Object { $_.Substring(0, 1).ToUpper() + $_.Substring(1) })
if (-not $Ko) { $Ko = $name }
$Ko = $Ko.Replace("'", "\'")

Push-Location $PSScriptRoot
try {
    $base = "src/app/pages/$Domain"
    $menuData = 'src/app/data/menu-data.ts'
    $subRoutes = 'src/app/app.routes.sub.ts'
    $menuService = 'src/app/core/services/menu/menu-data.service.ts'
    $topPattern = '(?s)(rootGroup: IMenuItem\[\] = \[.*?),?(\r?\n\s*\];)'

    # ── 사전 점검: 하나라도 걸리면 아무것도 만들지 않는다
    if (Test-Path $base) { throw "이미 있는 도메인: $base" }
    if ((Get-Content $menuData -Raw) -cmatch "(?m)^\s*$name\s*:") { throw "Paths.$name 이 이미 있음" }
    if ((Get-Content $menuData -Raw) -notmatch '\} as const satisfies') { throw "$menuData 삽입 자리를 못 찾음" }
    if ((Get-Content $subRoutes -Raw) -notmatch '\] as Routes;') { throw "$subRoutes 삽입 자리를 못 찾음" }
    if ($TopMenu -and (Get-Content $menuService -Raw) -notmatch $topPattern) { throw "rootGroup 을 못 찾음" }
    if (-not $NoCommit -and (git status --porcelain)) { throw '작업 트리를 먼저 비우거나 -NoCommit 을 쓰세요' }

    function New-Component([string]$comp, [switch]$Default) {
        pnpm exec ng generate component "pages/$Domain/$comp" --selector $comp
        if ($Default) {
            $file = "$base/$comp/$comp.ts"
            (Get-Content $file -Raw) -creplace 'export class', 'export default class' | Set-Content $file -NoNewline
        }
    }

    # ── 1. 부모 레이아웃 + 고른 화면만 (route.factor 가 모두 default export 로 읽는다)
    New-Component $Domain -Default
    foreach ($page in $Pages) { New-Component "$Domain-$page" -Default }

    # ── 2. 서비스와 인터페이스
    foreach ($svc in "$Domain-create", "$Domain.command", "$Domain.config") {
        pnpm exec ng generate service "pages/$Domain/services/$svc"
    }
    New-Item "$base/interfaces" -ItemType Directory -Force | Out-Null
    foreach ($kind in 'base', 'view', 'payload') {
        $type = $kind.Substring(0, 1).ToUpper() + $kind.Substring(1)
        $body = switch ($kind) {
            'base'    { "export interface I${name}Base {`n  // TODO: 필드`n}" }
            'view'    { "import { I${name}Base } from './i-$Domain-base';`n`nexport interface I${name}View extends I${name}Base {`n  id: number;`n}" }
            'payload' { "import { I${name}Base } from './i-$Domain-base';`n`nexport interface I${name}Payload extends I${name}Base {`n  id?: number;`n}" }
        }
        Set-Content "$base/interfaces/i-$Domain-$kind.ts" $body
    }
    $service = @'
import { httpResource } from '@angular/common/http';
import { Service } from '@angular/core';
import { IResponse } from '@core/interfaces/i-response';
import { BaseService } from '@services/base/base.service';
import { firstValueFrom } from 'rxjs';
import { I__N__Payload } from '../interfaces/i-__D__-payload';
import { I__N__View } from '../interfaces/i-__D__-view';

@Service()
export class __N__Service extends BaseService {

  list = httpResource<I__N__View[]>(() => `${this.apiUrl}`);

  async upsert(payload: I__N__Payload, id?: number): Promise<IResponse> {
    const res = id
      ? await firstValueFrom(this.http.put<IResponse>(`${this.apiUrl}/Update/${id}`, payload))
      : await firstValueFrom(this.http.post<IResponse>(`${this.apiUrl}/Create`, payload));
    if (res.isSuccess) this.list.reload();
    return res;
  }

  async delete(id: number): Promise<IResponse> {
    const res = await firstValueFrom(this.http.delete<IResponse>(`${this.apiUrl}/Delete/${id}`));
    if (res.isSuccess) this.list.reload();
    return res;
  }
}
'@
    Set-Content "$base/services/$Domain.service.ts" $service.Replace('__N__', $name).Replace('__D__', $Domain)

    # ── 3. 라우트: 기본값과 다른 옵션만 적는다
    $options = @()
    if ($Pages.Count -lt 5) { $options += "pages: [$(($Pages | ForEach-Object { "'$_'" }) -join ', ')]" }
    if ($Pages -notcontains 'dashboard') { $options += "defaultPath: '$($Pages[0])'" }
    if ($Menu -ne 'auto') { $options += "menu: '$Menu'" }

    $imports = "import { getTitle, Paths } from '@data/menu-data';`nimport { buildStandardRoutes } from '@pages/route.factor';"
    $first = "[Paths.$name.url], getTitle"
    if ($Menu -ne 'auto') {
        $imports += "`nimport { Icons } from '@shared/icon.constants';"
        $first += @"
,
  () => [
    {
      id: '$Domain',
      title: '$Ko',
      icon: Icons.Prayer,
      expanded: true,
      children: () => [
        { id: 0, ...Paths.$name, url: '$($Pages[0])' },
      ],
    },
  ],
  []
"@
    }
    elseif ($options) { $first += ', undefined, undefined' }
    $tail = if ($options) { ", {`n  $($options -join ",`n  "),`n}" } else { '' }
    Set-Content "$base/$Domain.routes.ts" "$imports`n`nexport default buildStandardRoutes($first$tail);"

    # ── 4. 등록
    $entry = @"
  ${name}: {
    url: '$name',
    title: '$name',
    ko: '$Ko',
    en: '$name',
    navKey: 'dashboard' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '$Ko',
  },
} as const satisfies
"@
    (Get-Content $menuData -Raw).Replace('} as const satisfies', $entry.TrimEnd()) | Set-Content $menuData -NoNewline

    $route = "    {`n        path: Paths.$name.url,`n        loadChildren: () => import('@pages/$Domain/$Domain.routes')`n    },`n] as Routes;"
    (Get-Content $subRoutes -Raw).Replace('] as Routes;', $route) | Set-Content $subRoutes -NoNewline

    if ($TopMenu) {
        (Get-Content $menuService -Raw) -replace $topPattern, "`${1},`n    Paths.$name`${2}" | Set-Content $menuService -NoNewline
    }

    if (-not $NoCommit) {
        git add -- $base $menuData $subRoutes $menuService
        git commit -m "feat: $Domain 도메인 생성"
    }
    Write-Host "✅ $Domain ($($Pages -join ', ') · menu=$Menu) → /$name" -ForegroundColor Green
}
finally { Pop-Location }
