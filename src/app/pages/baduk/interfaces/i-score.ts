import { Stone } from '@core/types/baduk-stone.type';
import { IScoreSide } from './i-score-side';

export interface IScore {
  black: IScoreSide;
  white: IScoreSide;
  owner: readonly (Stone | null)[]; // 집으로 센 자리의 임자. index = y * size + x
}
