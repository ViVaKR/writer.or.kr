import { inject, Service } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

@Service()
export class IconService {
  private matIconRegistry = inject(MatIconRegistry);
  private sanitizer = inject(DomSanitizer);


  registerIcons() {
    this.matIconRegistry.addSvgIcon(
      'logo',
      this.sanitizer.bypassSecurityTrustResourceUrl('logo/logo.svg')
    );
    this.matIconRegistry.addSvgIcon(
      'logo-dark',
      this.sanitizer.bypassSecurityTrustResourceUrl('logo/logo-dark.svg')
    )
  }
}
