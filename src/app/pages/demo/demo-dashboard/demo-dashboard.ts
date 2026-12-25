import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [BodyLayout, TitleLayout],
  selector: 'demo-dashboard',
  styleUrl: './demo-dashboard.scss',
  templateUrl: './demo-dashboard.html',
})
export default class DemoDashboard {
  title = Paths.Demo.ko;
  color = Paths.Demo.color;


}
