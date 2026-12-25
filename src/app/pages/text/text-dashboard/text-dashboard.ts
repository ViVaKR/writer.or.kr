import { Component } from '@angular/core';
import { injectBaseContext } from '@core/contexts/base-context';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'text-dashboard',
  styleUrl: './text-dashboard.scss',
  templateUrl: './text-dashboard.html',
})
export default class TextDashboard {
  title = Paths.Text.ko;
  color = Paths.Text.color;
  protected base = injectBaseContext();
}
