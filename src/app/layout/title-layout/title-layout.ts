import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { injectBaseContext } from '@core/contexts/base-context';

@Component({
  imports: [
    CommonModule,
  ],
  selector: 'title-layout',
  styleUrl: './title-layout.scss',
  templateUrl: './title-layout.html',
})
export class TitleLayout {
  protected base = injectBaseContext();
}
