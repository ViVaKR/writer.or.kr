import { SgfError } from '@core/types/baduk-sgf-error.type';
import { IGameState } from './i-game-state';

export interface ISgfResult {
  state: IGameState; // 실패하면 받은 초기 상태 그대로
  error: SgfError | null;
}
