import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { BOARD_SIZE, BOARDS, KOMI, LEVELS, savedBoard } from '@core/constants/baduk.constants';
import { BadukLevel } from '@core/types/baduk-level.type';
import { Stone } from '@core/types/baduk-stone.type';
import { MoveError } from '@core/types/baduk-move-error.type';
import { SgfError } from '@core/types/baduk-sgf-error.type';
import { fromGtp, toAnalyzeMoves } from '@pages/baduk/engine/gtp';
import { pass, replay, tryPlay } from '@pages/baduk/engine/rules';
import { scoreGame, toggleDead, toggleNeutral } from '@pages/baduk/engine/score';
import { fromSgf, toSgf } from '@pages/baduk/engine/sgf';
import { IAnalysis } from '@pages/baduk/interfaces/i-analysis';
import { IGameState } from '@pages/baduk/interfaces/i-game-state';
import { ILevelOption } from '@pages/baduk/interfaces/i-level-option';
import { IPoint } from '@pages/baduk/interfaces/i-point';
import { BadukAiService } from '@pages/baduk/services/baduk-ai.service';
import { BadukAnalysisService } from '@pages/baduk/services/baduk-analysis.service';
import { BadukCreateService } from '@pages/baduk/services/baduk-create.service';
import { MATERIAL_COMMON } from '@modules/angular-material-modules';
import { MatButtonAppearance } from '@angular/material/button';
import { AlertService } from '@core/services/ui/alert.service';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';
import { Paths } from '@data/menu-data';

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
  imports: [
    BodyLayout,
    TitleLayout,
    ...MATERIAL_COMMON
  ],
  selector: 'baduk-board',
  styleUrl: './baduk-board.scss',
  templateUrl: './baduk-board.html',
})
export default class BadukBoard {
  title = Paths.Baduk.ko;
  color = Paths.Baduk.color;
  readonly createService = inject(BadukCreateService);
  private readonly analysisService = inject(BadukAnalysisService);

  private readonly alertService = inject(AlertService);

  readonly size = BOARD_SIZE;
  readonly komi = KOMI;
  readonly boards = BOARDS;
  // readonly board = signal<string | null>('images/baduk/baduk_maple.svg');
  readonly board = signal(savedBoard());
  readonly lines = Array.from({ length: BOARD_SIZE }, (_, i) => i);
  readonly points: IPoint[] = this.lines.flatMap((y) => this.lines.map((x) => ({ x, y })));
  readonly stars: IPoint[] = [3, 9, 15].flatMap((y) => [3, 9, 15].map((x) => ({ x, y })));

  readonly game = signal(this.createService.createGame(this.size));
  readonly lastMove = computed(() => this.game().moves.at(-1));
  readonly message = signal('');
  readonly buttonStyle = signal<MatButtonAppearance>('filled');

  private readonly aiService = inject(BadukAiService);
  readonly levels: readonly ILevelOption[] = LEVELS;
  readonly level = signal<BadukLevel | null>(null); // null = 혼자 두기
  readonly myStone = signal<Stone>('black');
  // 답을 기다리는 판. 판이 바뀌면 그 답은 버린다.
  private readonly waiting = signal<IGameState | null>(null);
  private requestId = 0; // 가장 최근 요청만 반영한다
  readonly thinking = computed(() => this.waiting() === this.game());
  readonly aiTurn = computed(() => this.level() !== null && this.game().turn !== this.myStone());
  readonly finished = computed(() => {
    const moves = this.game().moves;
    return moves.length > 1 && moves.at(-1)?.point === null && moves.at(-2)?.point === null;
  });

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

  // 판이 바뀌면 앞선 형세는 버린다
  readonly analysis = linkedSignal<unknown, IAnalysis | null>({
    source: () => this.game(),
    computation: () => null,
  });
  readonly analyzing = signal(false);
  readonly analysisText = computed(() => {
    const analysis = this.analysis();
    if (!analysis) return '';
    const { scoreLead, winrate } = analysis;
    const lead = Math.abs(scoreLead);
    const summary =
      lead < 0.5
        ? '팽팽합니다'
        : `${scoreLead > 0 ? '흑' : '백'}이 약 ${lead.toFixed(1)}집 앞섭니다`;
    return `${summary} (흑 승률 ${Math.round(winrate * 100)}%)`;
  });

  async toggleAnalysis() {
    if (this.analysis()) {
      this.analysis.set(null);
      return;
    }
    const game = this.game();
    this.analyzing.set(true);
    this.message.set('');
    try {
      const analysis = await this.analysisService.analyze({
        moves: toAnalyzeMoves(game.moves, this.size),
        komi: KOMI,
      });
      if (game === this.game()) this.analysis.set(analysis); // 그새 두었으면 버린다
    } catch (error) {
      const busy = error instanceof HttpErrorResponse && error.status === 429;
      this.message.set(
        busy
          ? '요청이 많습니다. 1분쯤 뒤에 다시 눌러 주세요.'
          : '형세를 판단하지 못했습니다. 잠시 후 다시 눌러 주세요.',
      );
    } finally {
      this.analyzing.set(false);
    }
  }

  /** 형세 표시: 임자가 어느 정도 분명한 자리만, 확실할수록 크게 */
  territoryAt(point: IPoint) {
    const value = this.analysis()?.ownership[this.indexOf(point)] ?? 0;
    const strength = Math.abs(value);
    const color = value > 0 ? 'black' : 'white';
    // 제 편 돌 위에는 그리지 않는다. 남은 표시가 있는 돌은 잡힐 가능성이 큰 돌.
    if (strength < 0.3 || this.stoneAt(point) === color) return null;
    return { color, size: 0.14 + 0.3 * strength };
  }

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

  chooseLevel(value: string) {
    this.level.set(this.levels.find((l) => l.value === value)?.value ?? null);
    this.cancelAi(); // 앞선 요청의 답은 버리고 다시 묻는다
    void this.playAi();
  }

  chooseStone(value: string) {
    this.myStone.set(value === 'white' ? 'white' : 'black');
    this.cancelAi();
    void this.playAi();
  }

  chooseBoard(value: string) {
    this.board.set(value);
    try {
      localStorage.setItem('baduk-board', value);
    } catch {
      // 저장이 막혀도 판은 바뀐다
    }
  }

  place(point: IPoint) {
    if (this.scoring()) {
      this.mark(point);
      return;
    }
    if (this.aiTurn()) return;
    const { state, error } = tryPlay(this.game(), point);
    this.game.set(state);
    this.message.set(error ? ERROR_MESSAGES[error] : '');
    if (!error) void this.playAi();
  }

  private cancelAi() {
    this.requestId++;
    this.waiting.set(null);
  }

  /** AI 차례면 다음 수를 받아 둔다 */
  async playAi() {
    const level = this.level();
    const game = this.game();
    if (!level || !this.aiTurn() || this.finished() || this.scoring() || this.thinking()) return;

    const id = ++this.requestId;
    const current = () => id === this.requestId && this.game() === game;
    this.waiting.set(game);
    this.message.set('');
    try {
      const { move } = await this.aiService.nextMove({
        moves: toAnalyzeMoves(game.moves, this.size),
        komi: KOMI,
        level,
      });
      if (!current() || !this.aiTurn() || this.scoring()) return;

      if (move === 'pass') {
        this.game.set(pass(game));
        this.message.set(
          this.finished()
            ? '양쪽 모두 쉬었습니다. 「계가」를 누르세요.'
            : '상대가 한 수 쉬었습니다. 더 둘 곳이 없으면 「한 수 쉼」을 누르세요.',
        );
        return;
      }
      const point = fromGtp(move, this.size);
      const result = point ? tryPlay(game, point) : null;
      if (!result || result.error) {
        this.message.set('상대의 수를 읽지 못했습니다. 「상대 차례 진행」을 눌러 주세요.');
        return;
      }
      this.game.set(result.state);
    } catch (error) {
      if (!current()) return;
      const busy = error instanceof HttpErrorResponse && error.status === 429;
      this.message.set(
        busy
          ? '요청이 많습니다. 1분쯤 뒤에 다시 눌러 주세요.'
          : '상대가 응답하지 않습니다. 잠시 후 다시 눌러 주세요.',
      );
    } finally {
      if (id === this.requestId) this.waiting.set(null);
    }
  }

  passTurn() {
    if (this.aiTurn()) return;
    const color = this.game().turn === 'black' ? '흑' : '백';
    this.game.set(pass(this.game()));
    const moves = this.game().moves;
    const bothPassed = moves.length > 1 && moves.at(-2)?.point === null;
    this.message.set(
      bothPassed
        ? '양쪽 모두 쉬었습니다. 끝났으면 「계가」를 누르세요.'
        : `${color}이 한 수 쉬었습니다.`,
    );
    void this.playAi();
  }

  undo() {
    const moves = this.game().moves;
    // AI 대국에서는 내 차례가 돌아올 때까지 (상대 수와 내 수를) 함께 무른다
    const two = this.level() !== null && moves.at(-1)?.stone !== this.myStone();
    const previous = replay(
      this.createService.createGame(this.size),
      moves.slice(0, two ? -2 : -1),
    );
    if (!previous) return;
    this.game.set(previous);
    this.message.set('');
    void this.playAi();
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
    input.value = '';

    if (!file || !(await this.confirmDiscard())) return;

    const { state, error } = fromSgf(await file.text(), this.createService.createGame(this.size));
    if (!error) {
      this.stopScoring();
      this.game.set(state);
    }
    this.message.set(error ? SGF_MESSAGES[error] : `${state.moves.length}수를 불러왔습니다.`);
  }

  async reset() {
    if (!(await this.confirmDiscard())) return;
    this.stopScoring();
    this.game.set(this.createService.createGame(this.size));
    this.message.set('');
    void this.playAi();
  }

  private async confirmDiscard() {
    if (this.game().moves.length === 0) return true;
    return await this.alertService.openConfirm('지금 두시던 판이 사라집니다. 계속할까요?');

    // return this.game().moves.length === 0 || result;
    // confirm('지금 두던 판이 사라집니다. 계속할까요?');
  }

  // readonly dialog = inject(MatDialog);

  // private openDialog(enterAnimationDuration: string, exitAnimationDuration: string): void {

  //   this.dialog.open(BadukConfirmDialog, {
  //     width: '250px',
  //     enterAnimationDuration,
  //     exitAnimationDuration,
  //   })
  // }
}
