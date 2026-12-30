import { Service } from '@angular/core';
import { BaseService } from '@services/base/base.service';
// import { httpResource } from '@angular/common/http';
// import { IResponse } from '@core/interfaces/i-response';
// import { firstValueFrom } from 'rxjs';
// import { IGuidePayload } from '../interfaces/i-guide-payload';
// import { IGuideView } from '../interfaces/i-guide-view';

@Service()
export class GuideService extends BaseService {

  // list = httpResource<IGuideView[]>(() => `${this.apiUrl}`);

  // async upsert(payload: IGuidePayload, id?: number): Promise<IResponse> {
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
