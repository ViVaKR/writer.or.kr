import { Stone } from '@core/types/baduk-stone.type';
import { IPoint } from '@pages/baduk/interfaces/i-point';

export interface IMove {
  point: IPoint | null; // null = 착수 포기
  stone: Stone;
}
