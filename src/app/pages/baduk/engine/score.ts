// 계가 (한국 규칙): 집 + 따낸 돌(사석 포함), 백은 덤을 더한다.
// 죽은 돌과 빅은 자동으로 판정하지 않고, 사람이 표시한 대로 센다.
import { Stone } from '@core/types/baduk-stone.type';
import { IGameState } from '../interfaces/i-game-state';
import { IScore } from '../interfaces/i-score';
import { findGroup, neighbors } from './rules';

/** index 의 돌 덩어리를 사석으로 표시하거나 되돌린다. */
export function toggleDead(state: IGameState, dead: ReadonlySet<number>, index: number): Set<number> {
  const next = new Set(dead);
  if (state.board[index] === null) return next;
  const { stones } = findGroup(state.board, index, state.size);
  const marked = next.has(index);
  for (const stone of stones) {
    if (marked) next.delete(stone);
    else next.add(stone);
  }
  return next;
}

/** 사석을 들어낸 판에서 start 와 이어진 빈 곳, 그리고 그 둘레의 돌 색 */
function findRegion(board: readonly (Stone | null)[], start: number, size: number) {
  const points = [start];
  const seen = new Set(points);
  const borders = new Set<Stone>();

  // points 는 순회 중에도 늘어난다.
  for (const point of points) {
    for (const next of neighbors(point, size)) {
      const stone = board[next];
      if (stone) {
        borders.add(stone);
      } else if (!seen.has(next)) {
        seen.add(next);
        points.push(next);
      }
    }
  }
  return { points, borders };
}

function removeDead(state: IGameState, dead: ReadonlySet<number>) {
  return state.board.map((stone, index) => (dead.has(index) ? null : stone));
}

/** index 가 속한 빈 곳을 집에서 빼거나(빅) 다시 넣는다. */
export function toggleNeutral(
  state: IGameState,
  dead: ReadonlySet<number>,
  neutral: ReadonlySet<number>,
  index: number,
): Set<number> {
  const next = new Set(neutral);
  const board = removeDead(state, dead);
  if (board[index] !== null) return next;
  const { points } = findRegion(board, index, state.size);
  if (points.some((p) => next.has(p))) {
    for (const point of points) next.delete(point);
  } else {
    next.add(index);
  }
  return next;
}

export function scoreGame(
  state: IGameState,
  dead: ReadonlySet<number>,
  neutral: ReadonlySet<number>,
  komi: number,
): IScore {
  const board = removeDead(state, dead);
  const owner: (Stone | null)[] = Array(board.length).fill(null);
  const territory = { black: 0, white: 0 };
  const visited = new Set<number>();

  board.forEach((stone, start) => {
    if (stone !== null || visited.has(start)) return;
    const { points, borders } = findRegion(board, start, state.size);
    for (const point of points) visited.add(point);
    // 한 가지 색에만 닿은 곳이 그 색의 집. 나머지는 공배.
    if (borders.size !== 1 || points.some((p) => neutral.has(p))) return;
    const [color] = borders;
    territory[color] += points.length;
    for (const point of points) owner[point] = color;
  });

  const prisoners = { ...state.captures };
  for (const index of dead) {
    prisoners[state.board[index] === 'black' ? 'white' : 'black']++;
  }

  return {
    owner,
    black: {
      territory: territory.black,
      prisoners: prisoners.black,
      total: territory.black + prisoners.black,
    },
    white: {
      territory: territory.white,
      prisoners: prisoners.white,
      total: territory.white + prisoners.white + komi,
    },
  };
}
