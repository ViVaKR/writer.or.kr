import { Stone } from '@core/types/baduk-stone.type';
import { IMove } from './i-move';

export interface IGameState {
  size: number;
  board: readonly (Stone | null)[]; // index = y * size + x
  turn: Stone;
  moves: readonly IMove[];
}
