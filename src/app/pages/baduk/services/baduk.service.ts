import { Service } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { IBadukPayload, IBadukView } from '../interfaces/i-baduk';
import { IResponse } from '@core/interfaces/i-response';
import { BaseService } from '@services/base/base.service';
import { IGameState } from '@pages/baduk/interfaces/i-game-state';
import { IPoint } from '@pages/baduk/interfaces/i-point';

@Service()
export class BadukService extends BaseService {


  play(state: IGameState, point: IPoint): IGameState {
    const { size, turn } = state;
    const { x, y } = point;
    if (x < 0 || y < 0 || x >= size || y >= size) return state;
    const index = y * size + x;
    if (state.board[index] !== null) return state;

    // TODO(2번): 따냄, 자살수 금지, 패
    const board = [...state.board];
    board[index] = turn;

    return {
      size,
      board,
      turn: turn === 'black' ? 'white' : 'black',
      moves: [...state.moves, { point, stone: turn }],
    }
  }

  // ── READ ─────────────────────────────────
  list = httpResource<IBadukView[]>(() => `${this.apiUrl}`);

  // ── CREATE / UPDATE ──────────────────────
  async upsert(payload: IBadukPayload, id?: number): Promise<IResponse> {
    const res = id
      ? await firstValueFrom(this.http.put<IResponse>(`${this.apiUrl}/Update/${id}`, payload))
      : await firstValueFrom(this.http.post<IResponse>(`${this.apiUrl}/Create`, payload));
    if (res.isSuccess) this.list.reload();
    return res;
  }

  // ── DELETE ───────────────────────────────
  async delete(id: number): Promise<IResponse> {
    const res = await firstValueFrom(
      this.http.delete<IResponse>(`${this.apiUrl}/Delete/${id}`)
    );
    if (res.isSuccess) this.list.reload();
    return res;
  }
}
