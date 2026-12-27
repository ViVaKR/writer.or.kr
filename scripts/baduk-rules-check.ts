// 실행: pnpm dlx tsx scripts/baduk-rules-check.ts
import { deepStrictEqual } from 'node:assert';
import { readFileSync } from 'node:fs';
import { toAnalyzeMoves } from '../src/app/pages/baduk/engine/gtp';
import { pass, replay, tryPlay } from '../src/app/pages/baduk/engine/rules';
import { scoreGame, toggleDead, toggleNeutral } from '../src/app/pages/baduk/engine/score';
import { fromSgf, toSgf } from '../src/app/pages/baduk/engine/sgf';

const cases = JSON.parse(readFileSync(new URL('./baduk-rules.cases.json', import.meta.url), 'utf8'));
const toStone = (c: string) => (c === 'X' ? 'black' : c === 'O' ? 'white' : null);
const toBoard = (rows: string[]) => rows.flatMap((row) => [...row].map(toStone));

for (const c of cases) {
  let state: Parameters<typeof tryPlay>[0] = {
    size: c.board.length,
    board: toBoard(c.board),
    turn: c.turn,
    moves: [],
    captures: { black: 0, white: 0 },
    koIndex: null,
  };
  let error: string | null = null;
  for (const [x, y] of c.moves) {
    deepStrictEqual(error, null, `${c.name}: 중간 수가 거절됨`);
    ({ state, error } = tryPlay(state, { x, y }));
  }
  deepStrictEqual(error, c.lastError, c.name);
  deepStrictEqual(state.captures, c.captures, c.name);
  if (c.after) deepStrictEqual(state.board, toBoard(c.after), c.name);
  console.log('통과', c.name);
}
console.log(`전체 ${cases.length}건 통과`);

// ── 기보: 착수 포기, 무르기, SGF ──
const empty: Parameters<typeof tryPlay>[0] = {
  size: 19,
  board: Array(361).fill(null),
  turn: 'black',
  moves: [],
  captures: { black: 0, white: 0 },
  koIndex: null,
};
const at = (x: number, y: number) => ({ x, y });
const play = (state: typeof empty, x: number, y: number) => tryPlay(state, at(x, y)).state;

// 패 모양에서 흑이 따낸 직후
let ko = empty;
for (const [x, y] of [[1,0],[2,0],[0,1],[3,1],[1,2],[2,2],[9,9],[1,1],[2,1]]) ko = play(ko, x, y);
deepStrictEqual(tryPlay(ko, at(1, 1)).error, 'ko');
deepStrictEqual(pass(ko).koIndex, null, '쉬면 패 금지가 풀림');
deepStrictEqual(replay(empty, pass(ko).moves.slice(0, -1)), ko, '무르면 패와 따낸 돌까지 복원');
console.log('통과 착수 포기와 무르기');

const saved = toSgf(pass(ko), '2026-12-26');
deepStrictEqual(fromSgf(saved, empty), { state: pass(ko), error: null });
console.log('통과 SGF 저장 후 불러오기');

const branched = String.raw`(;GM[1]SZ[19]C[주석 (괄호) 와 \] 문자];B[pd](;W[dp];B[tt])(;W[dd]))`;
deepStrictEqual(
  fromSgf(branched, empty).state.moves.map((m) => m.point),
  [at(15, 3), at(3, 15), null],
);
console.log('통과 SGF 주석과 변화도 (본선만)');

for (const [text, error] of [
  ['안녕하세요', 'format'],
  ['(;SZ[19];B[pd]', 'format'],
  ['(;SZ[9];B[cc])', 'size'],
  ['(;SZ[19]AB[pd][dp];W[dd])', 'setup'],
  ['(;SZ[19];B[pd];W[pd])', 'illegal'],
]) {
  deepStrictEqual(fromSgf(text, empty).error, error, text);
}
console.log('통과 잘못된 기보 거절');

// ── 계가: 9줄, 가운데에 흑 담(x=3)과 백 담(x=4) ──
const walls = {
  ...empty,
  size: 9,
  board: toBoard(Array(9).fill('...XO....')),
  captures: { black: 2, white: 1 },
};
const none = new Set<number>();
const plain = scoreGame(walls, none, none, 6.5);
deepStrictEqual(plain.black, { territory: 27, prisoners: 2, total: 29 });
deepStrictEqual(plain.white, { territory: 36, prisoners: 1, total: 43.5 });
console.log('통과 계가: 집 + 따낸 돌 + 덤');

// 흑집 안의 백돌 두 점 (붙어 있는 한 덩어리)
const invaded = { ...walls, board: walls.board.map((s, i) => (i === 10 || i === 11 ? 'white' : s)) };
deepStrictEqual(scoreGame(invaded, none, none, 6.5).black.territory, 0, '표시 전에는 공배');
const dead = toggleDead(invaded, none, 10);
deepStrictEqual([...dead].sort(), [10, 11], '덩어리째 표시');
deepStrictEqual(scoreGame(invaded, dead, none, 6.5).black, { territory: 27, prisoners: 4, total: 31 });
deepStrictEqual(toggleDead(invaded, dead, 11).size, 0, '다시 누르면 해제');
console.log('통과 계가: 사석');

const neutral = toggleNeutral(walls, none, none, 0);
deepStrictEqual(scoreGame(walls, none, neutral, 6.5).black.territory, 0);
deepStrictEqual(toggleNeutral(walls, none, neutral, 20).size, 0, '같은 곳 어디를 눌러도 해제');
console.log('통과 계가: 빅 (집에서 빼기)');

// ── 분석 좌표: I 를 건너뛰고, 세로는 아래가 1 ──
deepStrictEqual(
  toAnalyzeMoves(
    [
      { point: at(15, 3), stone: 'black' },
      { point: at(8, 18), stone: 'white' },
      { point: null, stone: 'black' },
    ],
    19,
  ),
  [['B', 'Q16'], ['W', 'J1'], ['B', 'pass']],
);
console.log('통과 분석 좌표');
