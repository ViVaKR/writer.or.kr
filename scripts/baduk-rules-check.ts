// 실행: pnpm dlx tsx scripts/baduk-rules-check.ts
import { deepStrictEqual } from 'node:assert';
import { readFileSync } from 'node:fs';
import { pass, replay, tryPlay } from '../src/app/pages/baduk/engine/rules';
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
