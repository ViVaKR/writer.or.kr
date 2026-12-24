import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { environment } from '@environment/environment';
import { AlertService } from '../ui/alert.service';
import { LoaderService } from '../ui/loader.service';
import { BaseNavigatorService } from './base-navigator.service';

@Service()
export abstract class BaseService {
  protected http = inject(HttpClient);
  protected apiUrl = environment.api.main;
  protected aiSession = environment.api.aiSession;
  protected chatUrl = environment.api.chat;
  protected publicIp = environment.api.publicIp;
  protected clientInfo = environment.api.clientInfo;
  public loading = signal<boolean>(false);
  protected alertService = inject(AlertService);
  protected loader = inject(LoaderService);
  protected navigator = inject(BaseNavigatorService);
}
