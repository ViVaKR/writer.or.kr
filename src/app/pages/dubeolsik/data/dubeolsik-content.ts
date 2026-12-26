
import {
  TypingContentItem,
} from '@core/interfaces/typing/typing-content';

export const DUBEOLSIK_CONTENT: readonly TypingContentItem[] = [

  // 01. Basic Jamo / 기본 자모 조합
  {
    id: 'jamo-001',
    category: 'jamo',
    difficulty: 1,
    title: '기본 자모 조합 1',
    text: '가나다라마바사아자차카타파하',
    tags: ['basic', 'jamo'],
  },
  {
    id: 'jamo-002',
    category: 'jamo',
    difficulty: 1,
    title: '기본 자모 조합 2',
    text: '거너더러머버서어저처커터퍼허',
    tags: ['basic', 'jamo'],
  },

  // 02. Syllables / 음절
  {
    id: 'syllable-001',
    category: 'syllable',
    difficulty: 1,
    title: '기본 음절 1',
    text: '가구고기나무바다',
    tags: ['syllable'],
  },
  {
    id: 'syllable-002',
    category: 'syllable',
    difficulty: 1,
    title: '기본 음절 2',
    text: '도토리마라소라',
    tags: ['syllable'],
  },

  // 03. Complex consonants and vowels
  {
    id: 'complex-001',
    category: 'complex',
    difficulty: 2,
    title: '쌍자음 연습',
    text: '까따빠싸짜 깨때빼쌔째',
    tags: ['double-consonant'],
  },
  {
    id: 'complex-002',
    category: 'complex',
    difficulty: 2,
    title: '복합 모음 연습',
    text: '과와왜외위워웨의',
    tags: ['compound-vowel'],
  },

  // 04. Final consonants / 받침
  {
    id: 'final-001',
    category: 'final-consonant',
    difficulty: 1,
    title: '기본 받침 1',
    text: '강 산 물 별 달 밤',
    tags: ['final-consonant'],
  },
  {
    id: 'final-002',
    category: 'final-consonant',
    difficulty: 2,
    title: '기본 받침 2',
    text: '한국 사람 마음 하늘 바람',
    tags: ['final-consonant'],
  },

  // 05. Double final consonants / 겹받침
  {
    id: 'double-final-001',
    category: 'double-final',
    difficulty: 2,
    title: '겹받침 연습 1',
    text: '읽다 삶 값 앉다 없다',
    tags: ['double-final'],
  },
  {
    id: 'double-final-002',
    category: 'double-final',
    difficulty: 3,
    title: '겹받침 연습 2',
    text: '닭을 삶고 흙을 밟는다',
    tags: ['double-final'],
  },

  // 06. Words / 단어
  {
    id: 'word-001',
    category: 'word',
    difficulty: 1,
    title: '일상 단어',
    text: '사랑 행복 자연 가족 친구',
    tags: ['daily'],
  },
  {
    id: 'word-002',
    category: 'word',
    difficulty: 2,
    title: '생각과 문화',
    text: '지혜 문화 역사 철학 자유',
    tags: ['culture'],
  },

  // 07. Sentences / 문장
  {
    id: 'sentence-001',
    category: 'sentence',
    difficulty: 1,
    title: '한글 문장 1',
    text: '한글은 우리의 소중한 문화유산입니다.',
    tags: ['basic-sentence'],
  },
  {
    id: 'sentence-002',
    category: 'sentence',
    difficulty: 2,
    title: '한글 문장 2',
    text: '꾸준한 연습은 작은 변화를 만들어 냅니다.',
    tags: ['practice'],
  },

  // 08. Long text / 긴 글
  {
    id: 'long-001',
    category: 'long-text',
    difficulty: 2,
    title: '배움의 의미',
    text:
      '배움은 새로운 길을 발견하는 과정입니다. ' +
      '오늘의 작은 노력이 내일의 큰 지혜가 됩니다.',
    tags: ['long-text', 'learning'],
  },
  {
    id: 'long-002',
    category: 'long-text',
    difficulty: 3,
    title: '한글의 아름다움',
    text:
      '한글은 소리와 문자의 원리를 깊이 생각하여 ' +
      '만들어진 문자입니다. 우리는 한글을 배우고 ' +
      '사용하며 다음 세대에 소중한 문화를 전합니다.',
    tags: ['long-text', 'hangul'],
  },

];
