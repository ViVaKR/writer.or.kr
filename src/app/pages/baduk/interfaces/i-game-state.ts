import { Stone } from '@core/types/baduk-stone.type';
import { ICaptures } from './i-captures';
import { IMove } from './i-move';

export interface IGameState {
  size: number;
  board: readonly (Stone | null)[]; // index = y * size + x
  turn: Stone;
  moves: readonly IMove[];
  captures: ICaptures;
  koIndex: number | null; // 패: 이번 차례에 둘 수 없는 자리
}
