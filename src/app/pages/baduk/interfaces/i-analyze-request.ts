export interface IAnalyzeRequest {
  moves: [color: 'B' | 'W', point: string][]; // 예: ['B', 'Q16'], ['W', 'pass']
  komi: number;
}
