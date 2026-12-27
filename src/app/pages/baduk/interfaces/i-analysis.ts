export interface IAnalysis {
  scoreLead: number; // 집 차이. 양수면 흑이 앞섬
  winrate: number; // 흑의 승률 0~1
  best: string; // 추천 수 (GTP 좌표)
  ownership: number[]; // -1(백) ~ 1(흑). index = y * size + x
}
