// 개발 서버 전용. /kata 요청을 M1 의 중계 서비스(baduk-bridge)로 넘기며 API 키를 붙인다.
// 키는 저장소에 넣지 않고 환경 변수 BADUK_API_KEY 나 ~/.baduk-api.key 에서 읽는다.
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

function apiKey() {
  if (process.env.BADUK_API_KEY) return process.env.BADUK_API_KEY;
  try {
    return readFileSync(join(homedir(), '.baduk-api.key'), 'utf8').trim();
  } catch {
    return ''; // 키가 없으면 형세 판단만 401 로 실패한다
  }
}

export default {
  '/kata': {
    target: process.env.KATA_BRIDGE_URL ?? 'http://192.168.0.8:5077',
    pathRewrite: { '^/kata': '' },
    headers: { 'X-Api-Key': apiKey() },
  },
};
