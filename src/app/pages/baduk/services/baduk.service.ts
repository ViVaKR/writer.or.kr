import { Service } from '@angular/core';
import { BaseService } from '@services/base/base.service';

@Service()
export class BadukService extends BaseService {


  // // ── READ ─────────────────────────────────
  // list = httpResource<IBadukView[]>(() => `${this.apiUrl}`);

  // // ── CREATE / UPDATE ──────────────────────
  // async upsert(payload: IBadukPayload, id?: number): Promise<IResponse> {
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
