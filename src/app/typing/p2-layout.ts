import { batchim, dhammaPada, marks, OLD_CHO, OLD_JONG, vowels, words } from "@data/taja-data";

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

export const LESSONS: { name: string; items: Item[] }[] = [
  {
    name: '자리', items: raw([
      // 첫소리 (가운뎃줄)
      ['ㄴ', 'h', '첫소리 (오른손 검지 안쪽)'],
      ['ㅇ', 'j', '첫소리 (오른손 검지)'],
      ['ㄱ', 'k', '첫소리 (오른손 중지)'],
      ['ㅈ', 'l', '첫소리 (오른손 약지)'],
      ['ㅂ', ';', '첫소리 (오른손 새끼)'],
      ['ㅌ', "'", '첫소리 (오른손 새끼 바깥)'],

      // 첫소리 (윗줄)
      ['ㄹ', 'y', '첫소리 (오른손 검지 안쪽 위)'],
      ['ㄷ', 'u', '첫소리 (오른손 검지 위)'],
      ['ㅁ', 'i', '첫소리 (오른손 중지 위)'],
      ['ㅊ', 'o', '첫소리 (오른손 약지 위)'],
      ['ㅍ', 'p', '첫소리 (오른손 새끼 위)'],

      // 첫소리 (아랫줄) — ',' 와 '.' 는 기호 자리
      ['ㅅ', 'n', '첫소리 (오른손 검지 아래 안쪽)'],
      ['ㅎ', 'm', '첫소리 (오른손 검지 아래)'],
      ['ㅋ', '/', '첫소리 (오른손 새끼 아래)'],

      // 홀소리 (단독 입력 시 윗글쇠)
      ['ㅒ', 'Q', '홀소리만: 윗글쇠'],
      ['ㅑ', 'W', '홀소리만: 윗글쇠'],
      ['ㅐ', 'E', '홀소리만: 윗글쇠'],
      ['ㅓ', 'R', '홀소리만: 윗글쇠'],
      ['ㅕ', 'T', '홀소리만: 윗글쇠'],
      ['ㅠ', 'A', '홀소리만: 윗글쇠'],
      ['ㅖ', 'S', '홀소리만: 윗글쇠'],
      ['ㅣ', 'D', '홀소리만: 윗글쇠'],
      ['ㅏ', 'F', '홀소리만: 윗글쇠'],
      ['ㅡ', 'G', '홀소리만: 윗글쇠'],
      ['ㅛ', 'X', '홀소리만: 윗글쇠'],
      ['ㅔ', 'C', '홀소리만: 윗글쇠'],
      ['ㅗ', 'V', '홀소리만: 윗글쇠'],
      ['ㅜ', 'B', '홀소리만: 윗글쇠'],

      // 받침 (왼손)
      ['ㅅ', 'q', '받침'],
      ['ㄹ', 'w', '받침'],
      ['ㅂ', 'e', '받침'],
      ['ㅌ', 'r', '받침'],
      ['ㅋ', 't', '받침'],
      ['ㅇ', 'a', '받침'],
      ['ㄴ', 's', '받침'],
      ['ㅎ', 'd', '받침'],
      ['ㅍ', 'f', '받침'],
      ['ㄷ', 'g', '받침'],
      ['ㅁ', 'z', '받침'],
      ['ㅆ', 'x', '받침'],
      ['ㄱ', 'c', '받침'],
      ['ㅈ', 'v', '받침'],
      ['ㅊ', 'b', '받침'],

      // 기본 조합 (첫소리 → 홀소리(윗글쇠 없이) → 받침)
      ['아', 'jf'],
      ['기', 'kd'],
      ['는', 'hgs'],
      ['한', 'mfs'],
      ['가', 'kf'],
      ['나', 'hf'],
      ['다', 'uf'],
      ['라', 'yf'],
      ['마', 'if'],
      ['바', ';f'],
      ['사', 'nf'],
      ['자', 'lf'],
      ['하', 'mf'],
      ['글', 'kgw'],
      ['말', 'ifw'],
      ['빛', ';db'],
    ])
  },
  { name: '겹모음', items: auto(vowels) },
  { name: '받침', items: auto(batchim) },
  { name: '낱말', items: auto(words) },
  { name: '글월', items: auto(dhammaPada) },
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
  { name: '기호', items: auto(marks) },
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

export function codeKey(c: string): string | undefined { return Object.values(CODES).find(v => v[1] === c)?.[0]; }
