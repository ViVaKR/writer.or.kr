import { BadukLevel } from '@core/types/baduk-level.type';
import { IAnalyzeRequest } from './i-analyze-request';

export interface IMoveRequest extends IAnalyzeRequest {
  level: BadukLevel;
}
