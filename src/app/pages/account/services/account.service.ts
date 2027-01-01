import { httpResource } from '@angular/common/http';
import { Service } from '@angular/core';
import { IResponse } from '@core/interfaces/i-response';
import { BaseService } from '@services/base/base.service';
import { firstValueFrom } from 'rxjs';
import { IAccountPayload } from '../interfaces/i-account-payload';
import { IAccountView } from '../interfaces/i-account-view';

@Service()
export class AccountService extends BaseService {

  list = httpResource<IAccountView[]>(() => `${this.apiUrl}`);

  async upsert(payload: IAccountPayload, id?: number): Promise<IResponse> {
    const res = id
      ? await firstValueFrom(this.http.put<IResponse>(`${this.apiUrl}/Update/${id}`, payload))
      : await firstValueFrom(this.http.post<IResponse>(`${this.apiUrl}/Create`, payload));
    if (res.isSuccess) this.list.reload();
    return res;
  }

  async delete(id: number): Promise<IResponse> {
    const res = await firstValueFrom(this.http.delete<IResponse>(`${this.apiUrl}/Delete/${id}`));
    if (res.isSuccess) this.list.reload();
    return res;
  }
}
