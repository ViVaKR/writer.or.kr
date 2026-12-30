import { Service } from '@angular/core';
// import { httpResource } from '@angular/common/http';
// import { firstValueFrom } from 'rxjs';
// import { IYeominPayload, IYeominView } from '../interfaces/i-yeomin';
// import { IResponse } from '@core/interfaces/i-response';
import { BaseService } from '@services/base/base.service';

@Service()
export class YeominService extends BaseService {

  // // ── READ ─────────────────────────────────
  // list = httpResource<IYeominView[]>( () => `${this.apiUrl}`);

  // // ── CREATE / UPDATE ──────────────────────
  // async upsert(payload: IYeominPayload, id?: number): Promise<IResponse> {
  //   const res = id
  //     ? await firstValueFrom(this.http.put<IResponse>(`${this.apiUrl}/Update/${id}`, payload))
  //     : await firstValueFrom(this.http.post<IResponse>(`${this.apiUrl}/Create`, payload));
  //   if (res.isSuccess) this.list.reload();
  //   return res;
  // }

  // // ── DELETE ───────────────────────────────
  // async delete(id: number): Promise<IResponse> {
  //   const res = await firstValueFrom(
  //     this.http.delete<IResponse>(`${this.apiUrl}/Delete/${id}`)
  //   );
  //   if (res.isSuccess) this.list.reload();
  //   return res;
  // }
}
