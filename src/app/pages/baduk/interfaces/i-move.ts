import { Stone } from '@core/types/baduk-stone.type';
import { IPoint } from '@pages/baduk/interfaces/i-point';

export interface IMove {
  point: IPoint;
  stone: Stone;
}
