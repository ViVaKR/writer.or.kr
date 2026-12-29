# 바둑 (Baduk)

## 목표

- 55세 이후 어르신이 부담 없이 즐기는 두뇌 활동. 광고와 상업 요소 없음.
- 핵심은 일반인 vs AI 대국으로 실력 향상. 사람끼리 대국은 그다음.
- "치매 예방"처럼 효과를 단정하는 문구는 쓰지 않는다.

## 순서와 상태 (2026-12-27)

5번(계가, 형세 판단)을 4번(AI 대국)보다 먼저 한다. 대국 상대 방식은 그 뒤에 고른다.

1. [x] 판과 착수
2. [x] 규칙: 따냄, 자살수 금지, 패
3. [x] 기보: 착수 포기, 무르기, SGF 저장과 불러오기
4. [ ] AI 대국 (코드 작성, 실제 대국 확인과 급수 조정이 남음)
5. [ ] 계가(완료), 형세 판단(운영 연결 코드 작성, 사석 자동 제안이 남음)
6. [ ] 회원, DB
7. [ ] 사람끼리 대국

## 코드

- `engine/rules.ts`: `tryPlay`, `pass`, `replay`. 순수 TypeScript. Angular, HTTP를 넣지 않는다.
- `engine/score.ts`: `scoreGame`, `toggleDead`, `toggleNeutral`. 한국 규칙(집 + 따낸 돌, 백 덤 6.5). 사석과 빅은 사람이 표시한다. 순수 TypeScript.
- `engine/gtp.ts`: 수순을 KataGo 좌표로 바꾼다.
- `services/baduk-analysis.service.ts`: 주소는 `environment.api.badukAnalyze`. 운영은 `api.writer.or.kr/baduk/analyze`, 개발은 `/kata/analyze`. 개발 서버의 `proxy.conf.mjs`가 M1의 `baduk-bridge`(별도 프로젝트, 5077)로 넘긴다. 키는 `~/.baduk-api.key` (커밋 금지). 운영의 키는 API 서버에만 있다.
- `engine/sgf.ts`: `toSgf`, `fromSgf`. 본선만 읽고, 19줄만 지원한다. 저장 때 덤 6.5, 한국 규칙으로 적는다.
- 무르기는 처음부터 수순을 다시 두어 만든다.
- `services/baduk-create.service.ts`: 새 판 생성.
- `services/baduk.service.ts`: API 전담 (`interfaces/i-baduk.ts`는 아직 비어 있다).
- 시험: `scripts/baduk-rules.cases.json` (나중에 C#에서도 같은 사례를 쓴다).

## 규칙의 현재 범위

- 단순 패만 판정한다. 삼패는 아직 없다.
- 접바둑(AB/AW) 기보는 불러오지 못한다. 불러온 기보의 대국자 이름, 주석, 변화도는 다시 저장하면 빠진다.
- 판 상태는 컴포넌트에만 있어, 화면을 벗어나면 사라진다.

## 설계 방향 (미구현)

- CRUD 대응: `create` 새 대국(상대 급수, 접바둑, 덤), `list` 내 기보, `read/:id` 복기, `update` 제목과 메모. 대국 화면은 `play/:id`를 `extraChildren`으로.
- KataGo는 M1 macOS 본체(VM 밖, Metal)에서 `analysis` 모드로 돌리고, 작은 중계 서비스를 두어 API 서버가 사설망으로 호출한다. 포트를 인터넷에 열지 않는다. 주소는 설정값으로 둔다.
- 상대 급수는 KataGo Human SL 모델(`humanSLProfile`)을 쓰고, 실제 체감에 맞춰 조정한다.
- 형세 판단은 `includeOwnership`, `scoreLead`. 사석은 자동 제안 후 사람이 확정한다.
- 착수의 옳고 그름은 서버에서도 검사한다.
- 회원은 로컬 가입만 (구글, 깃헙 로그인 없음).
- 사람끼리 대국: AI 도움의 완전한 차단은 불가능하다. 대국 중 서버가 분석 요청을 거절하고, 자동 처벌은 하지 않는다.
