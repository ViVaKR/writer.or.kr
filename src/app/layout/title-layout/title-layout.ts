import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { injectBaseContext } from '@core/contexts/base-context';
import { Icons } from '@shared/icon.constants';

@Component({
  imports: [
    CommonModule,
  ],
  selector: 'title-layout',
  styleUrl: './title-layout.scss',
  templateUrl: './title-layout.html',
})
export class TitleLayout {
  title = input<string | null>(null);
  color = input<string | null>(null);
  icon = input<string | null>(Icons.AutoStories);
  protected base = injectBaseContext();
}
