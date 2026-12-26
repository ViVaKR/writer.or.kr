// 실행: pnpm dlx tsx scripts/baduk-rules-check.ts
import { deepStrictEqual } from 'node:assert';
import { readFileSync } from 'node:fs';
import { tryPlay } from '../src/app/pages/baduk/engine/rules';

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
