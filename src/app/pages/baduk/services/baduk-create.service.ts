import { Service } from '@angular/core';
import { IGameState } from '@pages/baduk/interfaces/i-game-state';

@Service()
export class BadukCreateService {

  public createGame(size = 19): IGameState {
    return {
      size,
      board: Array(size * size).fill(null),
      turn: 'black',
      moves: [],
    }
  }

  /** 착수. 둘 수 없는 자리면 받은 상태를 그대로 돌려준다. */

}
