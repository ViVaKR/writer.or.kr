// 바둑 규칙. 순수 TypeScript 이며 Angular, HTTP 에 의존하지 않는다.
import { Stone } from '@core/types/baduk-stone.type';
import { IGameState } from '../interfaces/i-game-state';
import { IGroup } from '../interfaces/i-group';
import { IMove } from '../interfaces/i-move';
import { IPlayResult } from '../interfaces/i-play-result';
import { IPoint } from '../interfaces/i-point';

export function neighbors(index: number, size: number): number[] {
  const x = index % size;
  const y = Math.floor(index / size);
  const result: number[] = [];
  if (x > 0) result.push(index - 1);
  if (x < size - 1) result.push(index + 1);
  if (y > 0) result.push(index - size);
  if (y < size - 1) result.push(index + size);
  return result;
}

/** start 에 놓인 돌과 이어진 한 덩어리, 그리고 그 활로 수 */
export function findGroup(board: readonly (Stone | null)[], start: number, size: number): IGroup {
  const color = board[start];
  const stones = [start];
  const seen = new Set(stones);
  const liberties = new Set<number>();

  // stones 는 순회 중에도 늘어난다.
  for (const stone of stones) {
    for (const next of neighbors(stone, size)) {
      if (board[next] === null) {
        liberties.add(next);
      } else if (board[next] === color && !seen.has(next)) {
        seen.add(next);
        stones.push(next);
      }
    }
  }
  return { stones, liberties: liberties.size };
}

export function tryPlay(state: IGameState, point: IPoint): IPlayResult {
  const { size, turn, captures } = state;
  const { x, y } = point;
  if (x < 0 || y < 0 || x >= size || y >= size) return { state, error: 'outside' };

  const index = y * size + x;
  if (state.board[index] !== null) return { state, error: 'occupied' };
  if (state.koIndex === index) return { state, error: 'ko' };

  const opponent: Stone = turn === 'black' ? 'white' : 'black';
  const board = [...state.board];
  board[index] = turn;

  // 1. 활로가 없어진 상대 돌을 먼저 들어낸다.
  const captured: number[] = [];
  for (const next of neighbors(index, size)) {
    if (board[next] !== opponent) continue;
    const group = findGroup(board, next, size);
    if (group.liberties > 0) continue;
    for (const stone of group.stones) board[stone] = null;
    captured.push(...group.stones);
  }

  // 2. 그러고도 내 돌의 활로가 없으면 자살수
  const own = findGroup(board, index, size);
  if (own.liberties === 0) return { state, error: 'suicide' };

  // 3. 패: 한 점을 따냈고, 둔 돌도 외톨이이며 활로가 그 자리 하나뿐
  const isKo = captured.length === 1 && own.stones.length === 1 && own.liberties === 1;

  return {
    error: null,
    state: {
      size,
      board,
      turn: opponent,
      moves: [...state.moves, { point, stone: turn }],
      captures: { ...captures, [turn]: captures[turn] + captured.length },
      koIndex: isKo ? captured[0] : null,
    },
  };
}

/** 착수 포기. 패 금지는 풀린다. */
export function pass(state: IGameState): IGameState {
  return {
    ...state,
    turn: state.turn === 'black' ? 'white' : 'black',
    moves: [...state.moves, { point: null, stone: state.turn }],
    koIndex: null,
  };
}

/** initial 에서 수순을 다시 둔다. 둘 수 없는 수가 있으면 null. */
export function replay(initial: IGameState, moves: readonly IMove[]): IGameState | null {
  let state = initial;
  for (const { point, stone } of moves) {
    const current = { ...state, turn: stone };
    if (point === null) {
      state = pass(current);
      continue;
    }
    const result = tryPlay(current, point);
    if (result.error) return null;
    state = result.state;
  }
  return state;
}
