# writer.or.kr

## Create

```bash
ng new writer-or-kr --skip-tests --routing --style=scss --package-manager=pnpm --ssr=false --ai-config=none


```

## backup to `iCloud Drive`

```bash

# 1. git bundle
cd ~/Writer/writer-or-kr
git bundle create "$HOME/Library/Mobile Documents/com~apple~CloudDocs/Backup/writer-or-kr/writer-or-kr-$(date +%Y%m%d).bundle" --all

# 1. 복구
git clone writer-or-kr-20261010.bundle writer-or-kr

```

## analytics settings

```bash
ng analytics info          # 현재 설정 확인
ng analytics disable       # 이 프로젝트에서 끄기
ng analytics disable --global   # 내 계정 전체에서 끄기
ng analytics enable        # 다시 켜기
```
