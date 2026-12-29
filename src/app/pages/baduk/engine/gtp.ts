// KataGo(GTP) 좌표. 가로는 I 를 뺀 알파벳, 세로는 아래가 1.
import { IMove } from '../interfaces/i-move';
import { IAnalyzeRequest } from '../interfaces/i-analyze-request';
import { IPoint } from '../interfaces/i-point';

const COLUMNS = 'ABCDEFGHJKLMNOPQRST';

/** 'Q16' → 좌표. 'pass' 나 알 수 없는 값은 null. */
export function fromGtp(move: string, size: number): IPoint | null {
  const x = COLUMNS.indexOf(move.charAt(0).toUpperCase());
  const y = size - Number(move.slice(1));
  return x >= 0 && x < size && Number.isInteger(y) && y >= 0 && y < size ? { x, y } : null;
}

export function toAnalyzeMoves(moves: readonly IMove[], size: number): IAnalyzeRequest['moves'] {
  return moves.map(({ point, stone }) => [
    stone === 'black' ? 'B' : 'W',
    point ? `${COLUMNS[point.x]}${size - point.y}` : 'pass',
  ]);
}
