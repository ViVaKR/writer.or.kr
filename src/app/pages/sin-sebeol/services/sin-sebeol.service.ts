import { Service } from '@angular/core';
import { BaseService } from '@services/base/base.service';
// import { httpResource } from '@angular/common/http';
// import { IResponse } from '@core/interfaces/i-response';
// import { firstValueFrom } from 'rxjs';
// import { ISinSebeolPayload } from '../interfaces/i-sin-sebeol-payload';
// import { ISinSebeolView } from '../interfaces/i-sin-sebeol-view';

@Service()
export class SinSebeolService extends BaseService {

  // list = httpResource<ISinSebeolView[]>(() => `${this.apiUrl}`);

  // async upsert(payload: ISinSebeolPayload, id?: number): Promise<IResponse> {
  //   const res = id
  //     ? await firstValueFrom(this.http.put<IResponse>(`${this.apiUrl}/Update/${id}`, payload))
  //     : await firstValueFrom(this.http.post<IResponse>(`${this.apiUrl}/Create`, payload));
  //   if (res.isSuccess) this.list.reload();
  //   return res;
  // }

  // async delete(id: number): Promise<IResponse> {
  //   const res = await firstValueFrom(this.http.delete<IResponse>(`${this.apiUrl}/Delete/${id}`));
  //   if (res.isSuccess) this.list.reload();
  //   return res;
  // }
}
