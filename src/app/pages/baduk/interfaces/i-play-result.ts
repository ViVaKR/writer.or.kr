import { MoveError } from '@core/types/baduk-move-error.type';
import { IGameState } from './i-game-state';

export interface IPlayResult {
  state: IGameState; // 둘 수 없으면 받은 상태 그대로
  error: MoveError | null;
}
