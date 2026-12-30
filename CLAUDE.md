# CLAUDE.md

writer.or.kr(일필 · 한붓): 비상업 글터 웹사이트. 한국어로 소통하고, 서두르지 않고 튼튼하게 조금씩 만든다.

## 구조

- `src/app/pages/<도메인>/`: 도메인별 화면. `<도메인>.routes.ts`는 대개 `buildStandardRoutes`(`pages/route.factor.ts`)를 쓴다.
- 라우트 옵션 `pages`(만들 CRUD 화면), `menu`(auto·custom·both). `route.data` 타입은 `IRouteData`.
- 새 CRUD 도메인은 `./gen.sh <이름>`. 실행하면 `git add .` 후 커밋하므로, 먼저 작업 트리를 비운다.
- 메뉴: `data/menu-data.ts`의 `Paths`, 상단 메뉴는 `core/services/menu/menu-data.service.ts`의 `rootGroup`.
- 도메인 라우트 등록: `app.routes.sub.ts`.
- CRUD 외의 화면은 `buildStandardRoutes`의 `extraGroups`(왼쪽 메뉴), `extraChildren`(라우트)으로 더한다.
- 백엔드: `https://api.writer.or.kr` (ASP.NET Core, JWT Identity, PostgreSQL 예정). 이 저장소는 프런트엔드만 담는다.

## 코드 규칙

- 인터페이스는 하나당 파일 하나(`interfaces/i-*.ts`). 컴포넌트나 서비스 안에 선언하지 않는다.
- 공용 타입은 `core/types`, 상수는 `core/constants`.
- Zoneless + signals. 서비스는 `@Service()`.
- `.prettierrc`, `.editorconfig`를 따른다.
- `BaseService`를 상속한 서비스는 API 전담이다. `httpResource` 필드는 서비스가 생성되면 바로 요청한다.

## 주의

- 공개 저장소다. 서명 키, 비밀번호, 접속 정보는 커밋하지 않는다.
- `routeAccessGuard`는 현재 항상 `true`다. 권한 검사는 API에서도 해야 한다.

## 작업을 마칠 때

1. `pnpm build` (바둑 규칙을 건드렸으면 규칙 시험도).
2. `CHANGELOG.md`의 `[Unreleased]`에 한 줄 추가.
3. 결정이나 진행 상황이 바뀌면 해당 도메인의 `CLAUDE.md` 갱신.

## 도메인 안내

- 바둑: `src/app/pages/baduk/CLAUDE.md`
