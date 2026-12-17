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
const JONG = ['', ...'c cc cq s sv sd g w wc wz we wq wr wf wd z e eq q x a v b t r f d'.split(' ')];
const SYMBOL: Record<string, string> = {
  '×': 'Y', '○': 'U', '□': 'H', "'": 'J', '"': 'K', '·': 'L', ':': ':', '/': '"',
  '―': 'N', '…': 'M', ';': 'P', '?': '?', '!': '!', '(': '(', ')': ')',
};

export function toKeys(text: string): string {
  return [...text].map(ch => {
    const n = ch.charCodeAt(0) - 0xac00;
    if (n < 0 || n > 11171) return SYMBOL[ch] ?? ch;
    return CHO[Math.floor(n / 588)] + JUNG[Math.floor((n % 588) / 28)] + JONG[n % 28];
  }).join('');
}

export interface Item { show: string; keys: string; hint?: string; }
const auto = (list: string[]): Item[] => list.map(show => ({ show, keys: toKeys(show) }));
const raw = (list: [string, string, string?][]): Item[] => list.map(([show, keys, hint]) => ({ show, keys, hint }));

// 팥알 입력기(patim) 옛한글 패치의 낱자 조합
const OLD_CHO: [number, string][] = [
  [0x1140, 'kn'], [0x114c, 'kj'], [0x1159, 'km'], [0x1158, 'kmm'],
  [0x113c, 'ln'], [0x113d, 'lnn'], [0x113e, 'lm'], [0x113f, 'lmm'],
  [0x114e, 'lk'], [0x114f, 'lkk'], [0x1154, 'ok'],
  [0x1150, 'kl'], [0x1151, 'kll'], [0x1155, 'il'],
  [0x112b, ';j'], [0x1157, 'pj'],
];
const OLD_JONG: [number, string][] = [[0x11eb, 'qf'], [0x11f0, 'af'], [0x11f9, 'df']];

export const LESSONS: { name: string; items: Item[] }[] = [
  { name: '자리', items: raw([
    ['ㅇ', 'j', '첫소리'], ['ㄱ', 'k', '첫소리'], ['ㄴ', 'h', '첫소리'], ['ㅈ', 'l', '첫소리'],
    ['ㅏ', 'F', '홀소리만: 윗글쇠'], ['ㅣ', 'D', '홀소리만: 윗글쇠'], ['ㅇ', 'a', '받침'], ['ㄴ', 's', '받침'],
    ['아', 'jf'], ['기', 'kd'], ['는', 'hgs'], ['한', 'mfs'],
  ]) },
  { name: '겹모음', items: auto(['와', '왜', '외', '과', '워', '웨', '위', '귀', '의', '관', '권', '원', '회의', '과일', '왼쪽']) },
  { name: '낱말', items: auto(['나무', '하늘', '바람', '우리말', '의자', '과일', '원두', '값어치', '괜찮다', '글쓰기']) },
  { name: '글월', items: auto(['오늘도 좋은 하루.', '바람이 불고 꽃이 핀다.', '천천히, 그리고 바르게 치자.', '말은 마음의 소리이다.']) },
  { name: '옛글', items: raw([
    ...OLD_CHO.map(([code, keys]): [string, string, string] => [String.fromCharCode(code, 0x1161), keys + 'f', '옛 첫소리']),
    ...OLD_JONG.map(([code, keys]): [string, string, string] => [String.fromCharCode(0x110b, 0x1161, code), 'jf' + keys, '옛 받침']),
    ['ᄒᆞᆫ', 'mzs', '아래아는 z'], ['ᄆᆞᆯ', 'izw'],
    ['아\u302E', 'jfU', '한 점(거성): 글자 먼저, 윗글 U'], ['아\u302F', 'jfY', '두 점(상성): 글자 먼저, 윗글 Y'],
  ]) },
  { name: '기호', items: auto(["'가'", '"나"', '다·라', '○ × □', '마―바', '그리고…', '참?', '낮:밤;', '1/2 (3)!']) },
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
