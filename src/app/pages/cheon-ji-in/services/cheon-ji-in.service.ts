import { Service } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ICheonJiInPayload, ICheonJiInView } from '../interfaces/i-cheon-ji-in';
import { BaseService } from '@services/base/base.service';
import { IResponse } from '../../../core/interfaces/i-response';

@Service()
export class CheonJiInService extends BaseService {

  // ── READ ─────────────────────────────────
  list = httpResource<ICheonJiInView[]>(() => `${this.apiUrl}`);
}
