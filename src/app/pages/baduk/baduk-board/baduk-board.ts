import { Component, computed, inject, signal } from '@angular/core';
import { BOARD_SIZE } from '@core/constants/baduk.constants';
import { IPoint } from '@pages/baduk/interfaces/i-point';
import { BadukCreateService } from '@pages/baduk/services/baduk-create.service';
import { BadukService } from '@pages/baduk/services/baduk.service';

@Component({
  imports: [],
  selector: 'baduk-board',
  styleUrl: './baduk-board.scss',
  templateUrl: './baduk-board.html',
})
export default class BadukBoard {

  readonly badukServive = inject(BadukService);
  readonly createService = inject(BadukCreateService);
  readonly size = BOARD_SIZE;

  readonly lines = Array.from({ length: BOARD_SIZE }, (_, i) => i);

  readonly points: IPoint[] = this.lines.flatMap((y) => this.lines.map((x) => ({ x, y })));
  readonly stars: IPoint[] = [3, 9, 15].flatMap((y) => [3, 9, 15].map((x) => ({ x, y })));

  readonly game = signal(this.createService.createGame(this.size));
  readonly lastMove = computed(() => this.game().moves.at(-1));

  stoneAt({ x, y }: IPoint) {
    return this.game().board[y * this.size + x]
  }

  place(point: IPoint) {
    this.game.update((state) => this.badukServive.play(state, point));
  }

  reset() {
    this.game.set(this.createService.createGame(this.size));
  }
}
