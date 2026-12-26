import { Component, computed, inject, signal } from '@angular/core';
import { BOARD_SIZE } from '@core/constants/baduk.constants';
import { MoveError } from '@core/types/baduk-move-error.type';
import { tryPlay } from '@pages/baduk/engine/rules';
import { IPoint } from '@pages/baduk/interfaces/i-point';
import { BadukCreateService } from '@pages/baduk/services/baduk-create.service';

const ERROR_MESSAGES: Record<MoveError, string> = {
  outside: '판 밖입니다.',
  occupied: '이미 돌이 있습니다.',
  suicide: '자살수는 둘 수 없습니다.',
  ko: '패입니다. 다른 곳에 한 수 둔 뒤에 따낼 수 있습니다.',
};

@Component({
  imports: [],
  selector: 'baduk-board',
  styleUrl: './baduk-board.scss',
  templateUrl: './baduk-board.html',
})
export default class BadukBoard {

  readonly createService = inject(BadukCreateService);
  readonly size = BOARD_SIZE;

  readonly lines = Array.from({ length: BOARD_SIZE }, (_, i) => i);

  readonly points: IPoint[] = this.lines.flatMap((y) => this.lines.map((x) => ({ x, y })));
  readonly stars: IPoint[] = [3, 9, 15].flatMap((y) => [3, 9, 15].map((x) => ({ x, y })));

  readonly game = signal(this.createService.createGame(this.size));
  readonly lastMove = computed(() => this.game().moves.at(-1));
  readonly message = signal('');

  stoneAt({ x, y }: IPoint) {
    return this.game().board[y * this.size + x]
  }

  place(point: IPoint) {
    const { state, error } = tryPlay(this.game(), point);
    this.game.set(state);
    this.message.set(error ? ERROR_MESSAGES[error] : '');
  }

  reset() {
    this.game.set(this.createService.createGame(this.size));
    this.message.set('');
  }
}
