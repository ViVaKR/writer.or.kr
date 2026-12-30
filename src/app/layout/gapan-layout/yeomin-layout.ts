import { batchim, dhammaPada, ENGLISH, gyeopBatchim, marks, OLD_CHO, OLD_JONG, vowels, words } from "@data/taja-data";

// 가판 여민: 신세벌식 P2에서 받침 네 자리만 옮겼다 (W ㄱ, A ㄹ, D ㅇ, C ㅎ).
// 타건열은 QWERTY 글자로 적는다 (대문자 = 윗글쇠)
export interface Key { k: string; base?: string; vowel?: string; shift?: string; }
const key = (s: string): Key => {
  const [k, base, vowel, shift] = s.split(' ').map(v => (v === '-' ? '' : v));
  return { k, base, vowel, shift };
};

export const ROWS: Key[][] = [
  ['q ㅅ ㅒ', 'w ㄱ ㅑ', 'e ㅂ ㅐ', 'r ㅌ ㅓ', 't ㅋ ㅕ', 'y ㄹ - ×',
    'u ㄷ - ○', 'i ㅁ ㅡ △', 'o ㅊ ㅜ ※', 'p ㅍ ㆍ ;'
  ],
  ['a ㄹ ㅠ', 's ㄴ ㅖ', 'd ㅇ ㅣ', 'f ㅍ ㅏ', 'g ㄷ ㅡ',
    'h ㄴ - □', "j ㅇ - '", 'k ㄱ - "', 'l ㅈ - ·', '; ㅂ - :', "' ㅌ - /"],
  ['z ㅁ ㆍ', 'x ㅆ ㅛ', 'c ㅎ ㅔ', 'v ㅈ ㅗ',
    'b ㅊ ㅜ', 'n ㅅ - ―', 'm ㅎ - …', ', ,', '. .', '/ ㅋ ㅗ ?'],
].map(r => r.map(key));

export const LEFT = 'qwertasdfgzxcvb';

const CHO = "k kk h u uu y i ; ;; n nn j l ll o / ' p m".split(' ');
const JUNG = 'f e w Q r c t s v /f /e /d x b or oc od a g id d'.split(' ');

const JONG = ['', ...'w ww wq s sv sc g a aw az ae aq ar af ac z e eq q x d v b t r f c'.split(' ')];
const JONG_CHAR = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';

// P2 받침 타건열을 여민 글쇠로 바꾼다. 받침 부분에만 써야 한다
const FROM_P2: Record<string, string> = { c: 'w', w: 'a', a: 'd', d: 'c' };
const moveJong = (keys: string) => [...keys].map(k => FROM_P2[k] ?? k).join('');

const SYMBOL: Record<string, string> = {
  '×': 'jkv', '÷': 'jkb', '○': 'U', '□': 'H', "'": 'J', '"': 'K', '·': 'L', ':': ':', '/': '"',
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

export const LESSONS: { name: string; items: Item[]; repeatMissed?: boolean }[] = [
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
      ['ㄹ', 'a', '받침'],
      ['ㅂ', 'e', '받침'],
      ['ㅌ', 'r', '받침'],
      ['ㅋ', 't', '받침'],
      ['ㅇ', 'd', '받침'],
      ['ㄴ', 's', '받침'],
      ['ㅎ', 'c', '받침'],
      ['ㅍ', 'f', '받침'],
      ['ㄷ', 'g', '받침'],
      ['ㅁ', 'z', '받침'],
      ['ㅆ', 'x', '받침'],
      ['ㄱ', 'w', '받침'],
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
      ['글', 'kga'],
      ['말', 'ifa'],
      ['빛', ';db'],
    ])
  },
  { name: '겹모음', repeatMissed: true, items: auto(vowels) },
  { name: '받침', repeatMissed: true, items: auto(batchim) },
  {
    name: '겹받침', repeatMissed: true,
    items: raw(gyeopBatchim.map(([show, hint]): [string, string, string] => [show, toKeys(show), hint])),
  },
  { name: '낱말', items: auto(words) },
  { name: '글월', items: auto(dhammaPada) },
  {
    name: '옛글', items: raw([
      ...OLD_CHO.map((
        [code, keys]): [string, string, string] => [String.fromCharCode(code, 0x1161),
        keys + 'f', '옛 첫소리']),

      ...OLD_JONG.map((
        [code, keys]): [string, string, string] => [String.fromCharCode(0x110b, 0x1161, code),
        'jf' + moveJong(keys), '옛 받침']),

      ['ᄒᆞᆫ', 'mzs', '아래아는 z'],
      ['ᄆᆞᆯ', 'iza'],
      ['ᄡᆞᆯ', ';nza', '쌀'],
      ['ᄠᅳᆺ', ';ugq', '뜻'],
      ['나랏말ᄊᆞ미', 'hfyfqifannzid', '훈민정음 첫머리'],
      ['아\u302E', 'jfU', '한 점(거성): 글자 먼저, 윗글 U'],
      ['아\u302F', 'jfY', '두 점(상성): 글자 먼저, 윗글 Y'],
    ])
  },
  {
    name: '영어 소리', repeatMissed: true,
    items: raw(ENGLISH.map(([show, keys, ipa, word]): [string, string, string] => [show, show === '앙' ? 'jfd' : keys, `[${ipa}] · ${word}`])),
  },
  { name: '기호', items: auto(marks) },

  {
    name: "기호 1·4단", items: raw([
      ["·", "jkf", "1단 K · 문장부호"],
      ["…", "jkg", "1단 K · 문장부호"],
      ["、", "jk,", "1단 K · 문장부호"],
      ["。", "jk.", "1단 K · 문장부호"],
      ["【", "jk[", "1단 K · 오목꺾쇠"],
      ["】", "jk]", "1단 K · 오목꺾쇠"],
      ["㉠", "jkk", "1단 K · 원 자음"],
      ["㉡", "jkh", "1단 K · 원 자음"],
      ["㉢", "jku", "1단 K · 원 자음"],
      ["㉣", "jky", "1단 K · 원 자음"],
      ["㉤", "jki", "1단 K · 원 자음"],
      ["㉥", "jk;", "1단 K · 원 자음"],
      ["㉦", "jkn", "1단 K · 원 자음"],
      ["㉧", "jkj", "1단 K · 원 자음"],
      ["㉨", "jkl", "1단 K · 원 자음"],
      ["㉩", "jko", "1단 K · 원 자음"],
      ["㉪", "jk/", "1단 K · 원 자음"],
      ["㉫", "jk'", "1단 K · 원 자음"],
      ["㉬", "jkp", "1단 K · 원 자음"],
      ["㉭", "jkm", "1단 K · 원 자음"],
      ["Ⅰ", "jk!", "4단 K+Shift · 로마 숫자"],
      ["Ⅱ", "jk@", "4단 K+Shift · 로마 숫자"],
      ["Ⅲ", "jk#", "4단 K+Shift · 로마 숫자"],
      ["Ⅳ", "jk$", "4단 K+Shift · 로마 숫자"],
      ["Ⅴ", "jk%", "4단 K+Shift · 로마 숫자"],
      ["Ⅵ", "jk^", "4단 K+Shift · 로마 숫자"],
      ["Ⅶ", "jk&", "4단 K+Shift · 로마 숫자"],
      ["Ⅷ", "jk*", "4단 K+Shift · 로마 숫자"],
      ["Ⅸ", "jk(", "4단 K+Shift · 로마 숫자"],
      ["Ⅹ", "jk)", "4단 K+Shift · 로마 숫자"],
      ["Ⅺ", "jk_", "4단 K+Shift · 로마 숫자"],
      ["Ⅻ", "jk+", "4단 K+Shift · 로마 숫자"],
      ["○", "jkd", "1단 K · 흰 도형"],
      ["□", "jks", "1단 K · 흰 도형"],
      ["◇", "jka", "1단 K · 흰 도형"],
      ["△", "jke", "1단 K · 흰 도형"],
      ["±", "jk-", "1단 K · 수학"],
      ["≠", "jk=", "1단 K · 수학"],
      ["÷", "jkb", "1단 K · 수학"],
      ["×", "jkv", "1단 K · 수학"],
      ["≤", "jk<", "4단 K+Shift · 부등호·근호"],
      ["≥", "jk>", "4단 K+Shift · 부등호·근호"],
      ["√", "jk?", "4단 K+Shift · 부등호·근호"],
      ["∼", "jk~", "4단 K+Shift · 부등호·근호"],
      ["°", "jkc", "1단 K · 단위"],
      ["㎡", "jk2", "1단 K · 단위"],
      ["㎥", "jk3", "1단 K · 단위"],
      ["￦", "jk4", "1단 K · 단위"],
      ["€", "jk8", "1단 K · 단위"],
      ["™", "jk`", "1단 K · 단위"],
      ["α", "jkA", "4단 K+Shift · 그리스 문자"],
      ["β", "jkB", "4단 K+Shift · 그리스 문자"],
      ["γ", "jkG", "4단 K+Shift · 그리스 문자"],
      ["δ", "jkD", "4단 K+Shift · 그리스 문자"],
      ["π", "jkP", "4단 K+Shift · 그리스 문자"],
      ["σ", "jkS", "4단 K+Shift · 그리스 문자"],
      ["ω", "jkW", "4단 K+Shift · 그리스 문자"],
      ["θ", "jkQ", "4단 K+Shift · 그리스 문자"],
      ["μ", "jkM", "4단 K+Shift · 그리스 문자"],
      ["λ", "jkL", "4단 K+Shift · 그리스 문자"],
    ])
  },
  {
    name: "기호 2·5단", items: raw([
      ["―", "jlg", "2단 L · 문장부호"],
      ["※", "jl/", "2단 L · 문장부호"],
      ["「", "jln", "2단 L · 낫표"],
      ["」", "jlm", "2단 L · 낫표"],
      ["〈", "jl,", "2단 L · 홑화살괄호"],
      ["〉", "jl.", "2단 L · 홑화살괄호"],
      ["〔", "jl[", "2단 L · 거북등괄호"],
      ["〕", "jl]", "2단 L · 거북등괄호"],
      ["‘", "jlj", "2단 L · 작은따옴표"],
      ["’", "jlk", "2단 L · 작은따옴표"],
      ["①", "jl1", "2단 L · 원숫자 ①~⑩"],
      ["②", "jl2", "2단 L · 원숫자 ①~⑩"],
      ["③", "jl3", "2단 L · 원숫자 ①~⑩"],
      ["④", "jl4", "2단 L · 원숫자 ①~⑩"],
      ["⑤", "jl5", "2단 L · 원숫자 ①~⑩"],
      ["⑥", "jl6", "2단 L · 원숫자 ①~⑩"],
      ["⑦", "jl7", "2단 L · 원숫자 ①~⑩"],
      ["⑧", "jl8", "2단 L · 원숫자 ①~⑩"],
      ["⑨", "jl9", "2단 L · 원숫자 ①~⑩"],
      ["⑩", "jl0", "2단 L · 원숫자 ①~⑩"],
      ["←", "jlq", "2단 L · 화살표"],
      ["→", "jlr", "2단 L · 화살표"],
      ["↑", "jle", "2단 L · 화살표"],
      ["↓", "jlw", "2단 L · 화살표"],
      ["↔", "jlt", "2단 L · 화살표"],
      ["↕", "jly", "2단 L · 화살표"],
      ["☆", "jlx", "2단 L · 흰 별·하트"],
      ["♡", "jlz", "2단 L · 흰 별·하트"],
      ["℃", "jli", "2단 L · 단위"],
      ["㈜", "jlu", "2단 L · 단위"],
      ["☐", "jlH", "5단 L+Shift · 체크"],
      ["≈", "jl~", "5단 L+Shift · 수학"],
      ["₁", "jl!", "5단 L+Shift · 아래첨자"],
      ["₂", "jl@", "5단 L+Shift · 아래첨자"],
      ["₃", "jl#", "5단 L+Shift · 아래첨자"],
    ])
  },
  {
    name: "기호 3·6단", items: raw([
      ["『", "j;n", "3단 ; · 겹낫표"],
      ["』", "j;m", "3단 ; · 겹낫표"],
      ["《", "j;,", "3단 ; · 겹화살괄호"],
      ["》", "j;.", "3단 ; · 겹화살괄호"],
      ["“", "j;j", "3단 ; · 큰따옴표"],
      ["”", "j;k", "3단 ; · 큰따옴표"],
      ["⑪", "j;1", "3단 ; · 원숫자 ⑪~⑮"],
      ["⑫", "j;2", "3단 ; · 원숫자 ⑪~⑮"],
      ["⑬", "j;3", "3단 ; · 원숫자 ⑪~⑮"],
      ["⑭", "j;4", "3단 ; · 원숫자 ⑪~⑮"],
      ["⑮", "j;5", "3단 ; · 원숫자 ⑪~⑮"],
      ["⇐", "j;q", "3단 ; · 겹화살표"],
      ["⇒", "j;r", "3단 ; · 겹화살표"],
      ["⇑", "j;e", "3단 ; · 겹화살표"],
      ["⇓", "j;w", "3단 ; · 겹화살표"],
      ["⇔", "j;t", "3단 ; · 겹화살표"],
      ["●", "j;d", "3단 ; · 검은 도형"],
      ["■", "j;s", "3단 ; · 검은 도형"],
      ["◆", "j;a", "3단 ; · 검은 도형"],
      ["★", "j;x", "3단 ; · 검은 별·하트"],
      ["♥", "j;z", "3단 ; · 검은 별·하트"],
      ["✓", "j;h", "3단 ; · 체크"],
      ["☑", "j;H", "6단 ;+Shift · 체크"],
      ["∞", "j;I", "6단 ;+Shift · 수학·논리"],
      ["∴", "j;K", "6단 ;+Shift · 수학·논리"],
      ["∵", "j;J", "6단 ;+Shift · 수학·논리"],
      ["∫", "j;G", "6단 ;+Shift · 수학·논리"],
      ["∅", "j;F", "6단 ;+Shift · 수학·논리"],
      ["∠", "j;Z", "6단 ;+Shift · 수학·논리"],
      ["℉", "j;i", "3단 ; · 단위"],
      ["¹", "j;!", "6단 ;+Shift · 위첨자"],
      ["²", "j;@", "6단 ;+Shift · 위첨자"],
      ["³", "j;#", "6단 ;+Shift · 위첨자"],
    ])
  },
  {
    name: "기호 짝", items: raw([
      ["「", "jln", "짝 2단 L · 낫표"],
      ["『", "j;n", "짝 3단 ; · 겹낫표"],
      ["」", "jlm", "짝 2단 L · 낫표"],
      ["』", "j;m", "짝 3단 ; · 겹낫표"],
      ["〈", "jl,", "짝 2단 L · 화살괄호"],
      ["《", "j;,", "짝 3단 ; · 겹화살괄호"],
      ["〉", "jl.", "짝 2단 L · 화살괄호"],
      ["》", "j;.", "짝 3단 ; · 겹화살괄호"],
      ["‘", "jlj", "짝 2단 L · 작은따옴표"],
      ["“", "j;j", "짝 3단 ; · 큰따옴표"],
      ["’", "jlk", "짝 2단 L · 작은따옴표"],
      ["”", "j;k", "짝 3단 ; · 큰따옴표"],
      ["←", "jlq", "짝 2단 L · 화살표"],
      ["⇐", "j;q", "짝 3단 ; · 겹화살표"],
      ["→", "jlr", "짝 2단 L · 화살표"],
      ["⇒", "j;r", "짝 3단 ; · 겹화살표"],
      ["↑", "jle", "짝 2단 L · 화살표"],
      ["⇑", "j;e", "짝 3단 ; · 겹화살표"],
      ["↓", "jlw", "짝 2단 L · 화살표"],
      ["⇓", "j;w", "짝 3단 ; · 겹화살표"],
      ["↔", "jlt", "짝 2단 L · 화살표"],
      ["⇔", "j;t", "짝 3단 ; · 겹화살표"],
      ["☆", "jlx", "짝 2단 L · 별"],
      ["★", "j;x", "짝 3단 ; · 검은 별"],
      ["♡", "jlz", "짝 2단 L · 하트"],
      ["♥", "j;z", "짝 3단 ; · 검은 하트"],
      ["①", "jl1", "짝 2단 L · 원숫자"],
      ["⑪", "j;1", "짝 3단 ; · 원숫자"],
      ["②", "jl2", "짝 2단 L · 원숫자"],
      ["⑫", "j;2", "짝 3단 ; · 원숫자"],
      ["③", "jl3", "짝 2단 L · 원숫자"],
      ["⑬", "j;3", "짝 3단 ; · 원숫자"],
      ["₁", "jl!", "짝 5단 L+Shift · 아래첨자"],
      ["¹", "j;!", "짝 6단 ;+Shift · 위첨자"],
      ["₂", "jl@", "짝 5단 L+Shift · 아래첨자"],
      ["²", "j;@", "짝 6단 ;+Shift · 위첨자"],
      ["₃", "jl#", "짝 5단 L+Shift · 아래첨자"],
      ["³", "j;#", "짝 6단 ;+Shift · 위첨자"],
      ["☐", "jlH", "짝 5단 L+Shift · 체크 상자"],
      ["☑", "j;H", "짝 6단 ;+Shift · 체크된 상자"],
      ["○", "jkd", "짝 1단 K · 흰 동그라미"],
      ["●", "j;d", "짝 3단 ; · 검은 동그라미"],
      ["□", "jks", "짝 1단 K · 흰 네모"],
      ["■", "j;s", "짝 3단 ; · 검은 네모"],
      ["◇", "jka", "짝 1단 K · 흰 마름모"],
      ["◆", "j;a", "짝 3단 ; · 검은 마름모"],
    ])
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
