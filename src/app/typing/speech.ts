// 맞게 친 뒤 들려 줄 소리. 브라우저의 음성 합성(Web Speech API)을 쓴다.

import { ENGLISH } from '@data/taja-data';

export interface Part { lang: string; text: string; pitch?: number; }
export interface Sound { label: string; parts: Part[]; }

const ko = (text: string, pitch?: number): Part => ({ lang: 'ko-KR', text, pitch });

// 겹받침 낱말의 표준 발음. 철자 대신 이 소리를 읽혀 확실하게 한다
export const PRON: Record<string, string> = Object.fromEntries(`
곬:골 외곬:외골 물곬:물꼴 돐:돌 읊다:읍따 읊조리다:읍쪼리다
핥다:할따 훑다:훌따 벼훑이:벼훌치 겉핥기:거탈끼 섟:석 삯:삭 넋:넉 몫:목
섧다:설따 떫다:떨따 엷다:열따 짧다:짤따 여덟:여덜 밟다:밥따
곪다:곰따 옮다:옴따 굶다:굼따 닮다:담따 앎:암
곯다:골타 닳다:달타 꿇다:꿀타 뚫다:뚤타 잃다:일타
삵:삭 옭다:옥따 칡:칙 긁다:극따 늙다:늑따
얹다:언따 끼얹다:끼언따 앉다:안따
언짢다:언짠타 점잖다:점잔타 귀찮다:귀찬타 끊다:끈타
가엾다:가엽따 실없다:시럽따 값:갑
`.trim().split(/\s+/).map(p => p.split(':')));

// 옛 낱자의 근사음: 외국어 낱말 속의 비슷한 소리 (script/yethangul.sh 와 같은 방식)
const like = (lang: string, name: string, text: string, ipa: string): Sound =>
  ({ label: `근사음 ≈ ${name} ${text} [${ipa}]`, parts: [{ lang, text }] });
const BETA = like('es-ES', '스페인어', 'lobo', 'β');
const F = like('en-US', '영어', 'fan', 'f');
const Z = like('en-US', '영어', 'zoo', 'z');
const NG = like('en-US', '영어', 'sing', 'ŋ');
const STOP = like('en-US', '영어', 'uh-oh', 'ʔ');

const OLD: Record<number, Sound> = {
  0x1119: like('en-US', '영어', 'light', 'l'), 0x112b: BETA, 0x1157: F, 0x1140: Z, 0x11eb: Z, 0x114c: NG, 0x11f0: NG, 0x1159: STOP, 0x11f9: STOP,
  0x113c: like('zh-CN', '중국어', '四', 's'), 0x113e: like('zh-CN', '중국어', '是', 'ʂ'),
  0x114e: like('zh-CN', '중국어', '字', 'ts'), 0x1150: like('zh-CN', '중국어', '至', 'tʂ'),
  0x1154: like('zh-CN', '중국어', '次', 'tsʰ'), 0x1155: like('zh-CN', '중국어', '吃', 'tʂʰ'),
};

// 옛 낱말은 오늘날의 소리로, 방점은 높낮이를 흉내 낸다
const today = (text: string): Sound => ({ label: `오늘날 소리: ${text}`, parts: [ko(text)] });
const OLD_WORDS: Record<string, Sound> = {
  'ᄒᆞᆫ': today('한'), 'ᄆᆞᆯ': today('말'), 'ᄡᆞᆯ': today('쌀'), 'ᄠᅳᆺ': today('뜻'),
  '나랏말ᄊᆞ미': today('나랏말싸미'),
  '아\u302E': { label: '거성 흉내: 높은 소리', parts: [ko('아', 1.5)] },
  '아\u302F': { label: '상성 흉내: 낮았다가 높게', parts: [ko('아', 0.6), ko('아', 1.5)] },
};

// 영어 소리 단계는 영국식 음성으로 예 낱말을 들려 준다
const EN: Record<string, Sound> = Object.fromEntries(ENGLISH.map(([show, , ipa, word]) =>
  [show, { label: `${word} [${ipa}]`, parts: [{ lang: 'en-GB', text: word }] }]));

export function soundOf(show: string, lesson: string): Sound | null {
  if (lesson.startsWith('기호')) return null;
  if (lesson === '영어 소리') return EN[show] ?? null;
  if (lesson === '옛글') {
    if (OLD_WORDS[show]) return OLD_WORDS[show];
    // 첫소리 낱자는 첫 코드, 받침 낱자는 셋째 코드
    return OLD[show.charCodeAt(0)] ?? OLD[show.charCodeAt(2)] ?? null;
  }
  const pron = PRON[show];
  if (lesson === '겹받침' && pron) return { label: `소리 [${pron}]`, parts: [ko(pron)] };
  return { label: '', parts: [ko(show)] };
}

const KEY = 'taja.sound';
export const canSpeak = () => typeof speechSynthesis !== 'undefined';
export function loadSound(): boolean {
  try { return localStorage.getItem(KEY) !== 'off'; } catch { return true; }
}
export function saveSound(on: boolean) {
  try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* 저장하지 못해도 동작한다 */ }
}

export function speak(sound: Sound | null) {
  if (!sound || !canSpeak()) return;
  speechSynthesis.cancel(); // 빨리 칠 때 소리가 밀리지 않게
  const voices = speechSynthesis.getVoices();
  for (const p of sound.parts) {
    const u = new SpeechSynthesisUtterance(p.text);
    const same = voices.filter(v => v.lang.replace('_', '-') === p.lang);
    u.voice = same.find(v => /premium|enhanced|프리미엄|고품질|향상/i.test(v.name))
      ?? same.find(v => v.default) ?? same.find(v => /Yuna|Samantha|Monica|Mónica|Tingting|Google/.test(v.name))
      ?? same[0] ?? null;
    u.lang = p.lang;
    u.rate = 0.85;
    u.pitch = p.pitch ?? 1;
    speechSynthesis.speak(u);
  }
}
