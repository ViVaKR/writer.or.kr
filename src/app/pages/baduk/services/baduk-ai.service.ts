import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '@environment/environment';
import { firstValueFrom } from 'rxjs';
import { IAiMove } from '../interfaces/i-ai-move';
import { IMoveRequest } from '../interfaces/i-move-request';

/** AI 대국. 급수에 맞는 다음 수를 받아 온다. */
@Service()
export class BadukAiService {
  private readonly http = inject(HttpClient);

  nextMove(request: IMoveRequest): Promise<IAiMove> {
    return firstValueFrom(this.http.post<IAiMove>(environment.api.badukMove, request));
  }
}
