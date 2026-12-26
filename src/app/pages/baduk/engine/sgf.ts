// SGF(FF[4]) 저장과 불러오기. 본선 수순만 다룬다.
import { KOMI } from '../../../core/constants/baduk.constants';
import { IGameState } from '../interfaces/i-game-state';
import { IMove } from '../interfaces/i-move';
import { ISgfResult } from '../interfaces/i-sgf-result';
import { replay } from './rules';

const LETTERS = 'abcdefghijklmnopqrs';

export function toSgf(state: IGameState, date: string): string {
  const header = `GM[1]FF[4]CA[UTF-8]SZ[${state.size}]KM[${KOMI}]RU[Korean]DT[${date}]`;
  const body = state.moves.map(({ point, stone }) => {
    const color = stone === 'black' ? 'B' : 'W';
    const value = point ? LETTERS[point.x] + LETTERS[point.y] : '';
    return `;${color}[${value}]`;
  });
  return `(;${header}${body.join('')})\n`;
}

export function fromSgf(text: string, initial: IGameState): ISgfResult {
  const fail = (error: ISgfResult['error']): ISgfResult => ({ state: initial, error });
  if (!/^\s*\(\s*;/.test(text)) return fail('format');

  // 속성값(주석 포함)을 먼저 통째로 읽어야 그 안의 괄호에 속지 않는다.
  // 처음 만나는 ')' 에서 멈추면 첫 번째 가지, 곧 본선만 남는다.
  const token = /([A-Za-z]+)((?:\s*\[(?:\\[\s\S]|[^\\\]])*\])+)|([();])|(\s+)|([\s\S])/g;
  const moves: IMove[] = [];
  let closed = false;

  for (const [, rawName, values, mark, space, other] of text.matchAll(token)) {
    if (other) return fail('format');
    if (space) continue;
    if (mark) {
      if (mark !== ')') continue;
      closed = true;
      break;
    }

    const name = rawName.replace(/[a-z]/g, ''); // 옛 형식의 소문자 제거
    const value = values.slice(values.indexOf('[') + 1, values.indexOf(']')).trim();

    if (name === 'SZ' && value !== String(initial.size)) return fail('size');
    if (name === 'AB' || name === 'AW' || name === 'AE') return fail('setup');
    if (name !== 'B' && name !== 'W') continue;

    const stone = name === 'B' ? 'black' : 'white';
    if (value === '' || value === 'tt') {
      moves.push({ point: null, stone });
      continue;
    }
    const x = LETTERS.indexOf(value[0]);
    const y = LETTERS.indexOf(value[1]);
    if (value.length !== 2 || x < 0 || y < 0) return fail('format');
    moves.push({ point: { x, y }, stone });
  }

  if (!closed) return fail('format');
  const state = replay(initial, moves);
  return state ? { state, error: null } : fail('illegal');
}
