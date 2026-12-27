import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { IAnalysis } from '../interfaces/i-analysis';
import { IAnalyzeRequest } from '../interfaces/i-analyze-request';

/** 형세 판단. 지금은 개발 서버의 프록시(/kata)를 거친다. 운영은 api.writer.or.kr 이 맡을 예정. */
@Service()
export class BadukAnalysisService {
  private readonly http = inject(HttpClient);

  analyze(request: IAnalyzeRequest): Promise<IAnalysis> {
    return firstValueFrom(this.http.post<IAnalysis>('/kata/analyze', request));
  }
}
