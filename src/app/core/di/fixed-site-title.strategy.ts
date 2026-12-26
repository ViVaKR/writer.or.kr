import { Injectable } from '@angular/core';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

@Injectable()
export class FixedSiteTitleStrategy extends TitleStrategy {

  private readonly siteTitle = document.title;
  override updateTitle(_snapshot: RouterStateSnapshot): void {
    document.title = this.siteTitle;
  }
}
