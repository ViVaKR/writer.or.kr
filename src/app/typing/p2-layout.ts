import { dhammaPada, OLD_CHO, OLD_JONG, words } from "@data/taja-data";

// 신세벌식 P2. 타건열은 QWERTY 글자로 적는다 (대문자 = 윗글쇠)
export interface Key { k: string; base?: string; vowel?: string; shift?: string; }
const key = (s: string): Key => {
  const [k, base, vowel, shift] = s.split(' ').map(v => (v === '-' ? '' : v));
  return { k, base, vowel, shift };
};

export const ROWS: Key[][] = [
  ['q ㅅ ㅒ', 'w ㄹ ㅑ', 'e ㅂ ㅐ', 'r ㅌ ㅓ', 't ㅋ ㅕ', 'y ㄹ - ×', 'u ㄷ - ○', 'i ㅁ ㅡ', 'o ㅊ ㅜ', 'p ㅍ ㆍ ;'],
  ['a ㅇ ㅠ', 's ㄴ ㅖ', 'd ㅎ ㅣ', 'f ㅍ ㅏ', 'g ㄷ ㅡ', 'h ㄴ - □', "j ㅇ - '", 'k ㄱ - "', 'l ㅈ - ·', '; ㅂ - :', "' ㅌ - /"],
  ['z ㅁ ㆍ', 'x ㅆ ㅛ', 'c ㄱ ㅔ', 'v ㅈ ㅗ', 'b ㅊ ㅜ', 'n ㅅ - ―', 'm ㅎ - …', ', ,', '. .', '/ ㅋ ㅗ ?'],
].map(r => r.map(key));
export const LEFT = 'qwertasdfgzxcvb';

const CHO = "k kk h u uu y i ; ;; n nn j l ll o / ' p m".split(' ');
const JUNG = 'f e w Q r c t s v /f /e /d x b or oc od a g id d'.split(' ');

// const JONG = ['', ...'c cc cq s sv sd g w wc wz we wq wr wf wd z e eq q x a v b t r f d'.split(' ')];
const JONG = ['', ...'c cc cq s sv sd g w wc wz we wq wr wf wd z e eq q x a v b t r f d'.split(' ')];
const JONG_CHAR = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
const SYMBOL: Record<string, string> = {
  '×': 'Y', '○': 'U', '□': 'H', "'": 'J', '"': 'K', '·': 'L', ':': ':', '/': '"',
  '―': 'N', '…': 'M', ';': 'P', '?': '?', '!': '!', '(': '(', ')': ')',
};

// export function toKeys(text: string): string {
//   return [...text].map(ch => {
//     const n = ch.charCodeAt(0) - 0xac00;
//     if (n < 0 || n > 11171) return SYMBOL[ch] ?? ch;
//     return CHO[Math.floor(n / 588)] + JUNG[Math.floor((n % 588) / 28)] + JONG[n % 28];
//   }).join('');
// }
export function toKeys(text: string): string {
  return [...text].map(ch => {
    const j = JONG_CHAR.indexOf(ch);
    if (j > 0) return JONG[j];
    const n = ch.charCodeAt(0) - 0xac00;
    if (n < 0 || n > 11171) return SYMBOL[ch] ?? ch;
    return CHO[Math.floor(n / 588)] + JUNG[Math.floor((n % 588) / 28)] + JONG[n % 28];
  }).join('');
}
export interface Item { show: string; keys: string; hint?: string; }
const auto = (list: string[]): Item[] => list.map(show => ({ show, keys: toKeys(show) }));
const raw = (list: [string, string, string?][]): Item[] => list.map(([show, keys, hint]) => ({ show, keys, hint }));

;


export const LESSONS: { name: string; items: Item[] }[] = [
  {
    name: '자리', items: raw([
      ['ㅇ', 'j', '첫소리'],
      ['ㄱ', 'k', '첫소리'],
      ['ㄴ', 'h', '첫소리'],
      ['ㅈ', 'l', '첫소리'],
      ['ㅏ', 'F', '홀소리만: 윗글쇠'],
      ['ㅣ', 'D', '홀소리만: 윗글쇠'],
      ['ㅇ', 'a', '받침'],
      ['ㄴ', 's', '받침'],
      ['아', 'jf'],
      ['기', 'kd'],
      ['는', 'hgs'],
      ['한', 'mfs'],
    ])
  },
  {
    name: '겹모음',
    items: auto([
      '와',
      '왜', '외', '과',
      '워', '웨', '위',
      '귀', '의',
      '관', '권', '원',
      '회의', '과일',
      '왼쪽'
    ])
  },
  {
    name: '받침',
    items: auto([
      'ㄱ',
      '책', '학교', '국화',
      'ㄲ',
      '밖', '묶음', '겪다',
      'ㄳ',
      '몫', '넋', '삯',
      'ㄴ', '산', '눈물', '안녕',
      'ㄵ', '앉다', '얹다', '앉음새',
      'ㄶ', '많다', '괜찮다', '끊다',
      'ㄷ', '듣다', '걷다', '믿음',
      'ㄹ', '물', '글쓰기', '하늘',
      'ㄺ', '닭', '흙', '읽다',
      'ㄻ', '삶', '젊다', '옮기다',
      'ㄼ', '여덟', '넓다', '밟다',
      'ㄽ', '곬', '외곬',
      'ㄾ', '핥다', '훑다', '훑어보기',
      'ㄿ', '읊다', '읊조리다', '읊조림',
      'ㅀ', '앓다', '옳다', '싫다',
      'ㅁ', '밤', '사람', '마음',
      'ㅂ', '밥', '집', '입술',
      'ㅄ', '값', '없다', '값어치',
      'ㅅ', '옷', '빗', '웃음',
      'ㅆ', '있다', '했다', '왔노라',
      'ㅇ', '강', '공부', '빵',
      'ㅈ', '낮', '늦다', '잦다',
      'ㅊ', '꽃', '닻', '빛',
      'ㅋ', '부엌', '동녘', '새벽녘',
      'ㅌ', '밭', '겉멋', '같이',
      'ㅍ', '앞', '깊다', '높이',
      'ㅎ', '좋다', '낳다', '놓다',
    ])
  },
  {
    name: '낱말', items: auto(words)
  },
  {
    name: '글월', items: auto(dhammaPada)
  },
  {
    name: '옛글', items: raw([
      ...OLD_CHO.map((
        [code, keys]): [string, string, string] => [String.fromCharCode(code, 0x1161),
        keys + 'f', '옛 첫소리']),

      ...OLD_JONG.map((
        [code, keys]): [string, string, string] => [String.fromCharCode(0x110b, 0x1161, code),
        'jf' + keys, '옛 받침']),

      ['ᄒᆞᆫ', 'mzs', '아래아는 z'],
      ['ᄆᆞᆯ', 'izw'],
      ['ᄡᆞᆯ', ';nzw', '쌀'],
      ['ᄠᅳᆺ', ';ugq', '뜻'],
      ['나랏말ᄊᆞ미', 'hfyfqifwnnzid', '훈민정음 첫머리'],
      ['아\u302E', 'jfU', '한 점(거성): 글자 먼저, 윗글 U'],
      ['아\u302F', 'jfY', '두 점(상성): 글자 먼저, 윗글 Y'],
    ])
  },
  {
    name: '기호', items: auto([
      "'가'", '"나"', '다·라', '○ × □',
      '마―바', '그리고…', '참?', '낮:밤;',
      '1/2 (3)!'])
  },
];

const CODES: Record<string, string> = {
  Semicolon: ';:', Quote: '\'"', Comma: ',<', Period: '.>', Slash: '/?', Space: '  ',
  Minus: '-_', Equal: '=+', BracketLeft: '[{', BracketRight: ']}', Backquote: '`~',
};

// e.code를 쓰므로 운영체제 입력기 설정과 상관없이 QWERTY 글자를 돌려준다
export function readKey(e: KeyboardEvent): string | undefined {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return undefined;
  const s = e.shiftKey ? 1 : 0;
  if (e.code.startsWith('Key')) return s ? e.code[3] : e.code[3].toLowerCase();
  if (e.code.startsWith('Digit')) return s ? ')!@#$%^&*('[+e.code[5]] : e.code[5];
  return CODES[e.code]?.[s];
}

export function codeKey(c: string): string | undefined {
  return Object.values(CODES).find(v => v[1] === c)?.[0];
}
