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
      captures: { black: 0, white: 0 },
      koIndex: null,
    }
  }
}
