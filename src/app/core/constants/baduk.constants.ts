export const BOARD_SIZE = 19;
export const LEVELS = [
  { value: '18k', label: '입문 (18급)' },
  { value: '17k', label: '입문 (17급)' },
  { value: '16k', label: '입문 (16급)' },
  { value: '15k', label: '초급 (15급)' },
  { value: '14k', label: '초급 (14급)' },
  { value: '13k', label: '초급 (13급)' },
  { value: '12k', label: '초급 (12급)' },
  { value: '11k', label: '초급 (11급)' },
  { value: '10k', label: '초급 (10급)' },
  { value: '9k', label: '중급 (9급)' },
  { value: '8k', label: '중급 (8급)' },
  { value: '7k', label: '중급 (7급)' },
  { value: '6k', label: '중급 (6급)' },
  { value: '5k', label: '중급 (5급)' },
  { value: '4k', label: '중급 (4급)' },
  { value: '3k', label: '고급 (3급)' },
  { value: '2k', label: '고급 (2급)' },
  { value: '1k', label: '고급 (1급)' },
  { value: '1d', label: '유단 (1단)' },
  { value: '2d', label: '유단 (2단)' },
  { value: '3d', label: '유단 (3단)' },
  { value: '4d', label: '유단 (4단)' },
  { value: '5d', label: '유단 (5단)' },
  { value: '6d', label: '유단 (6단)' },
  { value: '7d', label: '유단 (7단)' },
  { value: '8d', label: '유단 (8단)' },
  { value: '9d', label: '유단 (9단)' },
] as const;
export const KOMI = 6.5; // 덤 (백에게 더한다)

export const BOARDS = [
  { value: 'images/baduk/baduk_sansu.svg', label: '한붓 산수' },
  { value: 'images/baduk/baduk_solbaram.svg', label: '솔바람' },
  { value: 'images/baduk/baduk_dalbit.svg', label: '달빛' },
  { value: 'images/baduk/baduk_maple.svg', label: '단풍' },
  { value: 'images/baduk/baduk_mokhyang.svg', label: '묵향' },
  { value: 'images/baduk/gomok.svg', label: '옹이결' },
];

export function savedBoard(): string {
  try {
    const saved = localStorage.getItem('baduk-board');
    return BOARDS.find((b) => b.value === saved)?.value ?? BOARDS[0].value;
  } catch {
    return BOARDS[0].value;
  }
}
