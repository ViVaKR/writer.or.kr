# writer.or.kr — 일필(一筆) · 한붓

마음껏 쓰고, 나누고, 기록하는 비상업 글터. <https://writer.or.kr>

## 메뉴

| 메뉴 | 경로 | 내용 |
|---|---|---|
| 글숲 (Grove) | `/Grove` | 누구나 모든 장르의 글을 올리는 곳 |
| 가판 (Gapan) | `/Gapan` | 가판 신세벌식 P2 |
| 타자 (Taja) | `/Taja` | 신세벌식 타자 연습장 |
| 여민 (Yeomin) | `/Yeomin` | 신세벌식 P2 수정 시험판 |
| 바둑 (Baduk) | `/Baduk` | 인공지능 바둑 (개발 중) |

구궁(`/Gugung`, 천지인 키보드 시험판)은 경로만 있고 상단 메뉴에는 없다.

**가판(Ga-pan)**: 한글의 직관적인 배열을 담은 세벌식 키보드 레이아웃으로, 신세벌식 P2를 계승한다.
계보 메모는 [notes/gapan-history.md](notes/gapan-history.md).

## 개발

Angular 22 (zoneless, signals), Tailwind CSS 4, Angular Material, pnpm.

```bash
pnpm install
pnpm start                                   # 개발 서버
pnpm build                                   # 운영 빌드
pnpm dlx tsx scripts/baduk-rules-check.ts    # 바둑 규칙 시험
./gen.sh <도메인>                             # CRUD 도메인 생성 (macOS, 자동 커밋 포함)
./publish.sh                                 # 빌드 후 서버 배포
```

## 문서

- [CLAUDE.md](CLAUDE.md): 이어서 작업할 때 먼저 읽는 안내
- [src/app/pages/baduk/CLAUDE.md](src/app/pages/baduk/CLAUDE.md): 바둑의 목표, 결정, 진행 상황
- [CHANGELOG.md](CHANGELOG.md): 변경 기록

## 라이선스

별내면 라이선스 v1.0. [LICENSE](LICENSE) 참고.

---

## Create

```bash
ng new writer-or-kr --skip-tests --routing --style=scss --package-manager=pnpm --ssr=false --ai-config=none


```

## backup to `iCloud Drive`

```bash

# 1. git bundle
cd ~/Writer/writer-or-kr
git bundle create "$HOME/Library/Mobile Documents/com~apple~CloudDocs/Backup/writer-or-kr/writer-or-kr-$(date +%Y%m%d).bundle" --all

# 2. 복구
git clone writer-or-kr-20261010.bundle writer-or-kr

```

## analytics settings

```bash
ng analytics info          # 현재 설정 확인
ng analytics disable       # 이 프로젝트에서 끄기
ng analytics disable --global   # 내 계정 전체에서 끄기
ng analytics enable        # 다시 켜기
```
