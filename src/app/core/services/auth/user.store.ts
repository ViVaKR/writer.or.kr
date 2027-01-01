import { inject, Service, signal } from '@angular/core';
import { BaseService } from '@core/services/base/base.service';
import { FileUploadService } from '@core/services/file/file-upload-service';

@Service()
export class UserStore extends BaseService {
  private readonly fileUploadService = inject(FileUploadService);
  private static readonly NO_AVATAR = 'writer.webp';
  public readonly defaultAvatar = '/assets/avatars/writer.webp';

  // ── 1. 데이터의 유일한 원천 (Single Source of Truth) ──────────────────
  // private readonly _user = signal<IUserInfoView | null>(null);
  private readonly _isInitialized = signal(false);
}
