export const BOARD_SIZE = 19;
export const LEVELS = [
  { value: '18k', label: '입문 (18급)' },
  { value: '12k', label: '초급 (12급)' },
  { value: '6k', label: '중급 (6급)' },
  { value: '1k', label: '고급 (1급)' },
  { value: '3d', label: '유단 (3단)' },
] as const;
export const KOMI = 6.5; // 덤 (백에게 더한다)
