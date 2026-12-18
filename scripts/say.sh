#!/usr/bin/env zsh
set -u

command -v say >/dev/null || { echo "macOS 의 say 명령이 필요합니다."; exit 1; }

# say -v '?' 에서 이름만 추출 (중복 제거)
voices_for() {
    local locale="$1"
    say -v '?' \
        | grep -E "[[:space:]]+${locale}[[:space:]]+#" \
        | sed -E "s/[[:space:]]+${locale}[[:space:]]+#.*//; s/[[:space:]]+$//" \
        | awk '!seen[$0]++'
}

pick() {
    local locale="$1"; shift
    local list pref hit
    list=$(voices_for "$locale")
    [[ -z "$list" ]] && return 0

    for pref in "$@"; do
        hit=$(printf '%s\n' "$list" | grep -m1 -F "$pref" || true)
        if [[ -n "$hit" ]]; then
            printf '%s\n' "$hit"
            return 0
        fi
    done

    printf '%s\n' "$list" | head -n 1
}

EN=$(pick en_US "Samantha (영어(미국))" "Ava" "Allison" "Samantha")
ES=$(pick es_ES "Mónica (스페인어(스페인))" "Mónica" "Marisol" "Jorge")
ZH=$(pick zh_CN "Tingting (중국어(중국 본토))" "Tingting" "Lili")

echo "사용 음성: EN=${EN:-없음} / ES=${ES:-없음} / ZH=${ZH:-없음}"

speak() {
    local voice="$1" word="$2"
    if [[ -z "$voice" ]]; then
        echo "  (이 언어의 음성이 없습니다. 시스템 설정 > 손쉬운 사용에서 음성을 내려받으세요)"
        return
    fi
    say -v "$voice" -r 130 "$word"
}

while true; do
    cat <<'MENU'

  1) ㅸ  [β]  스페인어 lobo        (두 입술을 살짝 떼고 내는 ㅂ)
  2) ㅸ  [v]  영어 very / berry    (비교용: 순치 마찰음)
  3) ㆄ  [f]  영어 fan / pan       (요즘 외래어 표기 제안)
  4) ㅿ  [z]  영어 zoo / Sue
  5) ᄙ  [l]  영어 light / right    (설측음과 r 의 차이)
  6) ㆁ  [ŋ]  영어 sing
  7) ㆆ  [ʔ]  영어 uh-oh           (성문파열음)
  8) ᄼ / ᄾ   중국어 四 (si) / 是 (shi)
  9) ᅎ / ᅐ   중국어 字 (zi) / 至 (zhi)
  q) 끝내기
MENU
    read -r "n?번호: " || break

    case "$n" in
        1) speak "$ES" "lobo" ;;
        2) speak "$EN" "very"; speak "$EN" "berry" ;;
        3) speak "$EN" "fan"; speak "$EN" "pan" ;;
        4) speak "$EN" "zoo"; speak "$EN" "Sue" ;;
        5) speak "$EN" "light"; speak "$EN" "right" ;;
        6) speak "$EN" "sing" ;;
        7) speak "$EN" "uh-oh" ;;
        8) speak "$ZH" "四"; speak "$ZH" "是" ;;
        9) speak "$ZH" "字"; speak "$ZH" "至" ;;
        q) break ;;
        *) echo "  1~9 또는 q 를 누르세요." ;;
    esac
done
