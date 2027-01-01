import { Component } from '@angular/core';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'grove-dashboard',
  styleUrl: './grove-dashboard.scss',
  templateUrl: './grove-dashboard.html',
})
export default class GroveDashboard {
}
