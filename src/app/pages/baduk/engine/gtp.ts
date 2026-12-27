// KataGo(GTP) 좌표. 가로는 I 를 뺀 알파벳, 세로는 아래가 1.
import { IMove } from '../interfaces/i-move';
import { IAnalyzeRequest } from '../interfaces/i-analyze-request';

const COLUMNS = 'ABCDEFGHJKLMNOPQRST';

export function toAnalyzeMoves(moves: readonly IMove[], size: number): IAnalyzeRequest['moves'] {
  return moves.map(({ point, stone }) => [
    stone === 'black' ? 'B' : 'W',
    point ? `${COLUMNS[point.x]}${size - point.y}` : 'pass',
  ]);
}
