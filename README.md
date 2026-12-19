# writer.or.kr

## Gaapna(proneunce "Ga-pan", 가판)

- 한글의 직관적인 배열을 담은 세벌식 키보드 레이아웃
- 기존의 신세벌식 P2 계승

## 신세벌식

신세벌식 P와 신세벌식 P2는 모두 자판 연구가 ‘팥알(pat.im)’ 님이 만든 자판으로, P2는 P의 공식 개선판입니다. [1] (https://pat.im/1136)

신세벌식의 여러 연도별 버전은 원작자의 개량과 후대 연구가들의 변형이 이어지면서 생긴 계보입니다. [1] (https://ko.wikipedia.org/wiki/%EC%84%B8%EB%B2%8C%EC%8B%9D_%EC%9E%90%ED%8C%90%EC%9D%98_%EC%A2%85%EB%A5%98)

1. 신세벌식 P와 P2의 관계 (개발자: 팥알)

- 개발자 동일: 두 자판 모두 ‘글걸이(pat.im)’ 블로그를 운영하는 자판 연구가 팥알 님이 설계했습니다. 이름의 P는 개발자 닉네임(Pat)에서 따온 것입니다

- 신세벌식 P (2015~2016): 1995년 신광조 원안을 바탕으로 기호 확장 기능과 옛한글 입력 등을 더해 현대화한 버전입니다.

- 신세벌식 P2 (2016~2018): 신세벌식 P를 사용하면서 발견된 손가락 피로도와 배열의 어색한 부분을 다듬은 개량판입니다. 2016년 8월에 처음 발표되었고, 2018년 4월에 기호 자리 일부를 수정하며 현재의 형태가 완성되었습니다. [1] (https://ds1tpt.tistory.com/29), [2] (https://pat.im/1136)

2. 공식 문서에 여러 연도가 나오는 이유 (신세벌식 계보)

신세벌식은 한 번에 고정된 자판이 아니라 여러 연구자에 의해 발전해 왔기 때문에 발표 연도가 다릅니다. [1] (https://ko.wikipedia.org/wiki/%EC%84%B8%EB%B2%8C%EC%8B%9D_%EC%9E%90%ED%8C%90%EC%9D%98_%EC%A2%85%EB%A5%98)

- 신세벌식 원안 (1995): 申광조 님이 PC통신 하이텔에 처음 발표한 오리지널 신세벌식입니다. (여기서 '신'은 새로운[新]이라는 뜻과 개발자 성씨[申]의 중의적 의미를 담고 있습니다.) [1] (https://ko.wikipedia.org/wiki/%EC%84%B8%EB%B2%8C%EC%8B%9D_%EC%9E%90%ED%8C%90), [2] (https://ko.wikipedia.org/wiki/%EC%84%B8%EB%B2%8C%EC%8B%9D_%EC%9E%90%ED%8C%90%EC%9D%98_%EC%A2%85%EB%A5%98), [3] (https://namu.wiki/w/%EC%84%B8%EB%B2%8C%EC%8B%9D/%EC%9E%90%ED%8C%90%20%EC%A2%85%EB%A5%98)

- 박경남 수정 신세벌식 (2003): 초기 변형판인 박경남 신세벌식에서 영문 쿼티(QWERTY) 기호 호환성을 맞춘 버전입니다. [1] (https://ko.wikipedia.org/wiki/%EC%84%B8%EB%B2%8C%EC%8B%9D_%EC%9E%90%ED%8C%90%EC%9D%98_%EC%A2%85%EB%A5%98)

- 신세벌식 2015 / 신세벌식 M (2010년대 중반): 팥알 님이 신광조 원안을 복원·정리한 '신세벌식 2015'와, 다른 연구자가 제안한 '신세벌식 M' 등이 이 시기에 함께 등장했습니다. [1] (https://ko.wikipedia.org/wiki/%EC%84%B8%EB%B2%8C%EC%8B%9D_%EC%9E%90%ED%8C%90%EC%9D%98_%EC%A2%85%EB%A5%98), [2] (https://ko.wikipedia.org/wiki/%EC%84%B8%EB%B2%8C%EC%8B%9D_%EC%9E%90%ED%8C%90)

- 신세벌식 P2 (2016~2018): 현재 신세벌식 계열에서 가장 널리 쓰이는 대표 격인 배열입니다. [1] (https://ds1tpt.tistory.com/29), [2] (https://pat.im/1136)
-  신세벌식 HS (2023): 기존 신세벌식과 P2, M 등의 장점을 조합해 최근에 나온 파생 배열입니다. [1] (https://namu.wiki/w/%EC%84%B8%EB%B2%8C%EC%8B%9D/%EC%9E%90%ED%8C%90%20%EC%A2%85%EB%A5%98)
따라서 사용자님의 가판 세벌식(gaapan-keyboard)은 1995년 신광조 원안 → 팥알님의 신세벌식 P(2015) → 신세벌식 P2(2018)로 이어지는 정통 계보의 최신 흐름을 잇는 후속 프로젝트라고 소개하시면 맥락이 아주 정확하게 맞아떨어집니다. [1] (https://ko.wikipedia.org/wiki/%EC%84%B8%EB%B2%8C%EC%8B%9D_%EC%9E%90%ED%8C%90%EC%9D%98_%EC%A2%85%EB%A5%98), [2] (https://pat.im/1136)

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
