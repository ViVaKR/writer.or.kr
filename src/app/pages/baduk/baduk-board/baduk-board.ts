import { Component, computed, inject, signal } from '@angular/core';
import { BOARD_SIZE, KOMI } from '@core/constants/baduk.constants';
import { MoveError } from '@core/types/baduk-move-error.type';
import { SgfError } from '@core/types/baduk-sgf-error.type';
import { pass, replay, tryPlay } from '@pages/baduk/engine/rules';
import { scoreGame, toggleDead, toggleNeutral } from '@pages/baduk/engine/score';
import { fromSgf, toSgf } from '@pages/baduk/engine/sgf';
import { IPoint } from '@pages/baduk/interfaces/i-point';
import { BadukCreateService } from '@pages/baduk/services/baduk-create.service';

const ERROR_MESSAGES: Record<MoveError, string> = {
  outside: '판 밖입니다.',
  occupied: '이미 돌이 있습니다.',
  suicide: '자살수는 둘 수 없습니다.',
  ko: '패입니다. 다른 곳에 한 수 둔 뒤에 따낼 수 있습니다.',
};

const SGF_MESSAGES: Record<SgfError, string> = {
  format: '기보 파일을 읽을 수 없습니다.',
  size: '19줄 기보만 불러올 수 있습니다.',
  setup: '접바둑 기보는 아직 불러올 수 없습니다.',
  illegal: '둘 수 없는 수가 있는 기보입니다.',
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
  readonly komi = KOMI;

  readonly lines = Array.from({ length: BOARD_SIZE }, (_, i) => i);

  readonly points: IPoint[] = this.lines.flatMap((y) => this.lines.map((x) => ({ x, y })));
  readonly stars: IPoint[] = [3, 9, 15].flatMap((y) => [3, 9, 15].map((x) => ({ x, y })));

  readonly game = signal(this.createService.createGame(this.size));
  readonly lastMove = computed(() => this.game().moves.at(-1));
  readonly message = signal('');

  readonly scoring = signal(false);
  readonly dead = signal<ReadonlySet<number>>(new Set());
  readonly neutral = signal<ReadonlySet<number>>(new Set());
  readonly score = computed(() =>
    this.scoring() ? scoreGame(this.game(), this.dead(), this.neutral(), KOMI) : null,
  );
  readonly result = computed(() => {
    const score = this.score();
    if (!score) return '';
    const margin = score.black.total - score.white.total;
    if (margin === 0) return '비겼습니다.';
    return `${margin > 0 ? '흑' : '백'} ${Math.abs(margin)}집 승`;
  });

  indexOf({ x, y }: IPoint) {
    return y * this.size + x;
  }

  stoneAt(point: IPoint) {
    return this.game().board[this.indexOf(point)];
  }

  startScoring() {
    this.scoring.set(true);
    this.message.set('');
  }

  stopScoring() {
    this.scoring.set(false);
    this.dead.set(new Set());
    this.neutral.set(new Set());
    this.message.set('');
  }

  /** 계가 중에 판을 누름: 돌이면 사석 표시, 빈 곳이면 빅 표시 */
  mark(point: IPoint) {
    const index = this.indexOf(point);
    if (this.stoneAt(point)) {
      this.dead.set(toggleDead(this.game(), this.dead(), index));
    } else {
      this.neutral.set(toggleNeutral(this.game(), this.dead(), this.neutral(), index));
    }
  }

  place(point: IPoint) {
    if (this.scoring()) {
      this.mark(point);
      return;
    }
    const { state, error } = tryPlay(this.game(), point);
    this.game.set(state);
    this.message.set(error ? ERROR_MESSAGES[error] : '');
  }

  passTurn() {
    const color = this.game().turn === 'black' ? '흑' : '백';
    this.game.set(pass(this.game()));
    const moves = this.game().moves;
    const bothPassed = moves.length > 1 && moves.at(-2)?.point === null;
    this.message.set(
      bothPassed ? '양쪽 모두 쉬었습니다. 끝났으면 「계가」를 누르세요.' : `${color}이 한 수 쉬었습니다.`,
    );
  }

  undo() {
    const previous = replay(
      this.createService.createGame(this.size),
      this.game().moves.slice(0, -1),
    );
    if (!previous) return;
    this.game.set(previous);
    this.message.set('');
  }

  save() {
    const date = new Date().toLocaleDateString('sv-SE'); // YYYY-MM-DD, 내 시간대
    const blob = new Blob([toSgf(this.game(), date)], { type: 'application/x-go-sgf' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `baduk-${date}.sgf`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href));
  }

  async load(input: HTMLInputElement) {
    const file = input.files?.[0];
    input.value = ''; // 같은 파일을 다시 고를 수 있게
    if (!file || !this.confirmDiscard()) return;

    const { state, error } = fromSgf(await file.text(), this.createService.createGame(this.size));
    if (!error) {
      this.stopScoring();
      this.game.set(state);
    }
    this.message.set(error ? SGF_MESSAGES[error] : `${state.moves.length}수를 불러왔습니다.`);
  }

  reset() {
    if (!this.confirmDiscard()) return;
    this.stopScoring();
    this.game.set(this.createService.createGame(this.size));
    this.message.set('');
  }

  private confirmDiscard() {
    return this.game().moves.length === 0 || confirm('지금 두던 판이 사라집니다. 계속할까요?');
  }
}
