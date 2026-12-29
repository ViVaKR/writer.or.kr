import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@environment/environment';
import { firstValueFrom } from 'rxjs';
import { IAnalysis } from '../interfaces/i-analysis';
import { IAnalyzeRequest } from '../interfaces/i-analyze-request';

/** 형세 판단. 운영은 api.writer.or.kr, 개발은 프록시(/kata)를 거친다. */
@Service()
export class BadukAnalysisService {
  private readonly http = inject(HttpClient);

  analyze(request: IAnalyzeRequest): Promise<IAnalysis> {
    return firstValueFrom(this.http.post<IAnalysis>(environment.api.badukAnalyze, request));
  }
}
