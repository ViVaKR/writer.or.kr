import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'yeomin-dashboard',
  styleUrl: './yeomin-dashboard.scss',
  templateUrl: './yeomin-dashboard.html',
})
export default class YeominDashboard {
  title = Paths.Grove.ko;
  color = Paths.Grove.color;
}
