import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { environment } from '@environment/environment';
import { BaseNavigatorService } from './base-navigator.service';
import { AlertService } from '@core/services/ui/alert.service';

@Service()
export abstract class BaseService {
  protected http = inject(HttpClient);
  protected apiUrl = environment.api.main;
  public loading = signal<boolean>(false);
  protected alertService = inject(AlertService);
  protected navigator = inject(BaseNavigatorService);
}
