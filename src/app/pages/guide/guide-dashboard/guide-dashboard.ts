import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'guide-dashboard',
  styleUrl: './guide-dashboard.scss',
  templateUrl: './guide-dashboard.html',
})
export default class GuideDashboard {
  title = Paths.Guide.ko;
  color = Paths.Guide.color
}
